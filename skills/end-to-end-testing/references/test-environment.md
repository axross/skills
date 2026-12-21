# E2E Test Environment and Fixtures

Use these choices for runtime fidelity, deterministic inputs and shared setup. For individual cases see [conventions.md](./conventions.md).

## Drive the Real System Under Test

The suite must fail where a real user or client would. A substitute can drift and hide those failures.

**Guidelines:**

- MUST exercise the system through the client it actually exposes (browser driver, device driver, or the real SDK/protocol client), not a hand-rolled request that bypasses the real session, negotiation, or transport.
- MUST assert against a real running build, not mocked-out internals; mocking the thing under test turns an e2e test back into a unit test.
- SHOULD connect one shared client/context per test file (in a before-all hook) and close it in an after-all hook; per-test clients re-negotiate for no benefit.

**Example — one shared protocol client per file:**

```ts
import { afterAll, beforeAll } from "vitest";

let client: Client;

beforeAll(async () => {
  client = new Client({ name: "e2e", version: "0.0.0" });
  await client.connect(new StreamableHTTPClientTransport(new URL(endpoint)));
});

afterAll(async () => {
  await client.close();
});
```

## Own the Server Lifecycle in One Place

Before the first test, establish which process is ready. A foreign server can answer on a shared port. Never rely on sleep. Test files import the base URL and never boot servers.

**Guidelines:**

- MUST start the system under test from one place (a global-setup module, or the runner's built-in server block) and expose its base URL to the test files.
- MUST poll a readiness signal with a bounded deadline. When the suite launches a server on a shared address, verify that the ready response came from that launch.
- MUST stop your server and wait for exit on setup failure and after the run so later runs inherit no listener.
- SHOULD prefer built-in lifecycle support like Playwright's [webServer](https://playwright.dev/docs/test-webserver) to avoid custom cleanup. Write spawn-and-poll setup only if the runner lacks an equivalent.

**Example — spawn, poll until ready, tear down:**

The example server exposes `GET /__test/ready` after initialization. It responds with HTTP 200 and the exact value of its own `TEST_SERVER_ID` environment variable as plain text. Each launch gets a new ID, and the probe sends no ID for another server to echo.

```ts
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { setTimeout as sleep } from "node:timers/promises";

const PORT = 3100;
export const BASE_URL = `http://localhost:${PORT}`;
let stopServer: (() => Promise<void>) | undefined;

export async function setup() {
  const id = randomUUID();
  const server = spawn("node", ["./server", "--port", String(PORT)], {
    env: { ...process.env, TEST_SERVER_ID: id },
    stdio: ["ignore", "inherit", "inherit"],
  });
  const startup = new AbortController();
  server.once("error", (error) => startup.abort(error));
  const closed = new Promise<void>((resolve) => {
    server.once("close", (code, signal) => {
      startup.abort(new Error(`Server exited (${signal ?? `code ${code}`}).`));
      resolve();
    });
  });
  stopServer = async () => {
    server.kill();
    const force = setTimeout(() => server.kill("SIGKILL"), 1_000);
    try {
      await closed;
    } finally {
      clearTimeout(force);
    }
  };

  const deadline = setTimeout(() => {
    startup.abort(new Error(`Server at ${BASE_URL} was not ready in time.`));
  }, 60_000);
  try {
    while (true) {
      try {
        const response = await fetch(`${BASE_URL}/__test/ready`, {
          signal: AbortSignal.any([startup.signal, AbortSignal.timeout(1_000)]),
          redirect: "error",
        });
        if (response.status === 200 && (await response.text()) === id) return;
      } catch {
        // Retry connection failures and individual probe timeouts.
      }
      await sleep(500, undefined, { signal: startup.signal });
    }
  } catch (error) {
    const cause = startup.signal.reason ?? error;
    await teardown();
    throw cause;
  } finally {
    clearTimeout(deadline);
  }
}

export async function teardown() {
  await stopServer?.();
  stopServer = undefined;
}
```

## Deterministic by Default

The E2E suite runs on every merge. Use offline-safe failure fixtures so third-party outages cannot break it. Check external journeys manually.

**Guidelines:**

- MUST NOT depend on a live external website or third-party service in the automated suite; a single outage elsewhere should never redden this build.
- SHOULD exercise failure paths with deterministic inputs — reserved-TLD hostnames (`.invalid`, RFC 2606) for unresolvable-host journeys, guard-blocked addresses for refusal journeys — rather than real endpoints.
- MUST verify journeys that require the external network by hand. When tracking [scenario coverage](./scenario-coverage.md), mark those catalog entries as `manual`.
- MUST NOT weaken a guard under test to reach a fixture. Even a test-only SSRF bypass invalidates that check.

## Reuse One Authenticated Session

Repeated logins add time and unrelated failures. Protect credentials and [saved sessions](https://playwright.dev/docs/auth) from repository access.

**Guidelines:**

- SHOULD authenticate once in a dedicated setup step, persist the session (a saved storage state, a token), and reuse it across tests rather than logging in per test.
- SHOULD make API/data helpers share the same authenticated session as the UI driver, so a helper request carries the test's credentials.
- SHOULD read test credentials from environment variables, never hard-coded, and store any persisted session under the e2e temp directory, not in version control.

**Example — reuse a saved authenticated state:**

```ts
import { test } from "@playwright/test";
import { authenticatedStorageState } from "@/e2e/helpers/api/auth";

test.use({ storageState: authenticatedStorageState });
```

## Reusable Data and API Helpers

Content changes can invalidate hard-coded expectations. Centralize authentication, URL construction and validation in named helpers so tests describe behavior.

**Guidelines:**

- SHOULD fetch expected values from the system's own API and compare them against the UI, rather than hard-coding values that drift.
- MUST define API/data helpers in a shared location (for example `e2e/helpers/api/`), kebab-case file names, named exports. Shared paths and consistent casing make files predictable. Named exports make imports searchable.
- SHOULD validate the response shape in the helper (a schema parse) so a drifted API surfaces as a clear helper failure, not a confusing assertion mismatch.
- SHOULD call data helpers from a before-each hook rather than the test body for case-independent data to keep setup out of the behavior.

**Example — a validated, auth-sharing data helper:**

```ts
export async function getExampleItem({ page, testInfo }) {
  const url = new URL("/api/items/example", testInfo.project.use.baseURL);

  // Share the test's authenticated session for the request.
  const response = await page.request.get(`${url}`);
  if (!response.ok()) {
    throw new Error("Failed to get the example item (non-200 response).");
  }

  // Validate the shape so a drifted API fails loudly and locally.
  return ItemSchema.parse(await response.json());
}
```
