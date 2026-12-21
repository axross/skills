# E2E Test Conventions

Translate Playwright examples (`getByTestId`, `getByRole`, `expect.poll`, `test.step`) to the project's runner. The same choices apply.

## Locator Fallback Hierarchy

Prefer hooks that survive wording and markup changes. Apply this order across stacks. API references include [Playwright](https://playwright.dev/docs/locators), [Cypress](https://docs.cypress.io/app/core-concepts/best-practices), [Maestro](https://docs.maestro.dev/reference/selectors/core-selectors) and [Detox](https://wix.github.io/Detox/docs/api/matchers/).

| Priority       | Web (Playwright/Cypress)                 | Mobile (Maestro/Detox)                |
| -------------- | ---------------------------------------- | ------------------------------------- |
| 1. stable hook | `getByTestId()` / `data-testid`          | `id:` selector matching `testID`      |
| 2. role/name   | `getByRole()` by accessible name         | accessibility label match             |
| 3. copy        | `getByText()` — only when asserting copy | text match — only when asserting copy |
| 4. structural  | scoped CSS `locator()` — last resort     | relative selectors (`below`, `index`) |

**Guidelines:**

- MUST use the runner's stable test-id locator as the default for locating elements.
- MUST use kebab-case for test IDs to keep hook names predictable.
- MUST chain or scope locators to a container so a duplicate elsewhere cannot match (e.g. scope a header to its page).
- MUST use role and accessible name for accessible controls that cannot take IDs (e.g. portaled buttons, options or menu items). This preserves their accessible identity.
- MUST NOT use text-matching locators except when the assertion is about the copy itself, such as an empty-state message.
- MUST add a new test id to the component when no stable hook exists rather than reaching for a structural selector.
- MAY scope a structural locator inside a test-id-anchored container as a last resort for third-party-rendered DOM the project cannot instrument. Leave a comment naming why no stable hook was possible.

The app owns the portal, but its menu library exposes only roles and names.

**Example:**

```ts
import { expect, test } from "@playwright/test";

test("Opening item actions shows a Share option", async ({ page }) => {
  await page.goto("/items/example");
  const summary = page.getByTestId("item-page").getByTestId("summary");
  await summary.getByTestId("open-actions").click();

  const menu = page.getByTestId("actions-portal");
  await expect(menu.getByRole("menuitem", { name: "Share" })).toBeVisible();
});
```

Protocol and HTTP suites have no locators. Address an operation by its API identity (tool name, endpoint, method) and assert the response contract instead. See [test-environment.md](./test-environment.md).

## Assertions

Prefer native auto-waiting assertions for retries and clear failures. Check visibility, focus, attributes, classes, text, counts or HTTP status. Assert focus on the locator instead of comparing `document.activeElement`. Internals can change without affecting the client. Exact text can break on harmless edits.

- MUST prefer native auto-waiting assertions over evaluating state and comparing it manually in the test.
- MUST assert the user- or client-observable outcome (rendered UI, HTTP status/body, tool result), not internal log lines or private identifiers.
- SHOULD keep text-fragment assertions loose (a substring or pattern) rather than full-string equality when the exact copy is not the thing under test.
- MUST read state inside an in-context evaluation only when no native assertion covers it (a computed style, a pseudo-element property), and wrap that read in a polling helper (see the next section).

**Example — assert the contract, keep copy loose:**

```ts
// CORRECT — the outcome the caller sees
expect(result.isError).toBe(true);
expect(result.content).toMatchObject([
  { type: "text", text: expect.stringContaining("Refusing to fetch") },
]);

// WRONG — coupling to internals the contract does not expose
expect(serverLogLines).toContain("url-guard rejected");
```

## Waiting: Poll, Never Sleep

A fixed sleep races slow machines and stalls fast ones. Native assertions retry to a deadline. Bound polling with a timeout too, whether waiting for scroll position, computed styles, hydration or an animation or transition to settle.

- MUST NOT use a fixed sleep (`waitForTimeout`, an arbitrary `sleep`) to "let the animation finish" or "wait for hydration".
- MUST use a polling / wait-for-condition helper to re-sample state until the expected value is reached when no native assertion covers it.
- SHOULD express a hydration or readiness gate as an assertion on an observable signal the app exposes (an attribute flipping, an element appearing), not as a delay.
- SHOULD raise the runner's configured timeout, with justification, rather than sprinkle per-test ad-hoc waits, when a legitimate operation is genuinely slow.

**Example — a hydration gate and a polled computed style, both sleep-free:**

The status marker starts at opacity 1. The animation fades it to 0, and `forwards` keeps it there so even a late poll can observe the result. If the fade never runs, opacity stays at 1 and the poll times out.

```css
[data-testid="status-code"]::before {
  content: "•";
  opacity: 1;
  animation: fade-out 300ms forwards;
}

@keyframes fade-out {
  to {
    opacity: 0;
  }
}
```

```ts
// Gate on an observable signal the app flips once ready, not on a delay.
await expect(grid).toHaveAttribute("data-virtualized", "true");

const statusCode = grid.getByTestId("status-code");
await expect
  .poll(() =>
    statusCode.evaluate((el) => getComputedStyle(el, "::before").opacity),
  )
  .toBe("0");
```

## Setup and Cleanup Hooks

Hooks keep test bodies about behavior and prevent state leaking between cases.

**Guidelines:**

- SHOULD use a before-each hook for setup that does not depend on the specific test case, such as navigating to the route under test.
- SHOULD use an after-each hook for cleanup that does not depend on the specific test case.
- SHOULD start each test from a clean state unless the behavior under test is specifically about persisted state.

**Example:**

```ts
import { test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});
```
