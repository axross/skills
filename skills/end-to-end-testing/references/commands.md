# E2E Test Commands

Replace the example wrapper `npm run test:e2e` with the project script or direct runner command (`npx playwright test`, `npx cypress run`, `npx vitest run --config vitest.e2e.config.ts` or `maestro test e2e/flows`).

## Running E2E Tests

A focused run can miss regressions elsewhere. Verify locally with the full suite.

```bash
npm run test:e2e
```

**Guidelines:**

- MUST run the full e2e suite after a change affects a user-facing output surface, an endpoint the suite drives, or e2e coverage.
- MUST report a skipped run and why (e.g. missing simulator or browser binary) if the environment cannot run the suite. Never claim unperformed E2E verification.
- SHOULD run only the affected file or a tagged subset while iterating, then finish with the full run before claiming completion.

**Example — running one journey while iterating**

[Playwright grep](https://playwright.dev/docs/api/class-testconfig#test-config-grep) matches a regex against space-separated fields including tags. Escape the dot and bound the full tag to exclude similar IDs.

```bash
npx playwright test --grep '/(^|\s)@scenario:cards\.browse(\s|$)/'
```

Without a catalog, run the file that asserts the journey, such as the card-list spec below. Smoke tags select groups ([Maestro tags](https://docs.maestro.dev/maestro-flows/workspace-management/test-discovery-and-tags)).

```bash
npx playwright test e2e/tests/routes/cards/page.test.ts
npx playwright test --grep "@smoke"

# Maestro: one flow or the smoke group
maestro test e2e/flows/app-launch.yaml
maestro test --include-tags "smoke" e2e/flows
```

After either focused run, use the full-suite command above for final verification.

## Iterating Without Rebuilding

For a [production build](./test-environment.md), every full run rebuilds. Reuse output to save time only while app code stays unchanged.

**Guidelines:**

- SHOULD use the iteration run (skip the build, reuse the prior build output) while authoring or debugging tests whose application code has not changed.
- MUST re-run the full command (build included) when the change touches application code — an iteration run exercises a stale build and can pass against code that no longer exists.

**Example:**

```bash
# Full run: build, then test against the built app
npm run test:e2e

# Iteration run: reuse the existing build (requires a prior build)
npx vitest run --config vitest.e2e.config.ts
```

## Updating Snapshots

Regenerating a baseline can bless a defect. Review the new expectation as carefully as the code.

```bash
npm run test:e2e -- --update-snapshots
```

**Guidelines:**

- MUST update visual or serialized snapshots only for intentional changes. Treat unexpected diffs as regressions.
- MUST review the regenerated baseline before committing it, the same as any other change.
- SHOULD state why the expected output changed in the change description so reviewers can judge intent.

## Targeting an Environment

Default to a local server so an override cannot silently redirect tests. A base-URL variable can retarget external-server suites without edits.

**Guidelines:**

- SHOULD run against a local production build (build, start, then test) when verifying production-only behavior that the dev server does not reproduce.
- MUST keep that server up throughout the run if the runner doesn't start it.
- SHOULD set the base-URL environment variable only when intentionally testing a deployed environment instead of the local app.
- MUST NOT target deployments from a suite that boots and owns its server. It controls only the local process.

**Example — local production build, then a deployed target:**

```bash
# Verify production-only behavior against a local production build
npm run build && npm run start   # in one terminal
npm run test:e2e                 # in a second terminal

# For a suite configured to use an external server
E2E_BASE_URL=https://example.com npm run test:e2e
```
