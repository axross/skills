# E2E Test Structure

Translate Playwright filenames and APIs to the project's runner. Layout choices apply across frameworks.

## A Dedicated E2E Directory

Starting a real system slows tests and requires distinct configuration. Separate collection keeps both suites independent.

```
<root>
├── e2e/                     # e2e tests, helpers, and catalog (own runner glob)
├── src/                     # application code, with unit tests colocated
└── ...
```

**Guidelines:**

- MUST keep e2e tests in their own top-level directory (for example `e2e/`), separate from colocated or `src/`-based unit tests.
- MUST give the e2e suite its own runner configuration that collects only the e2e glob, so a unit run never boots the e2e server and vice versa.
- MUST share reusable helpers and fixtures where all suites can reach them (e.g. `e2e/helpers/`) to avoid divergent setups.

## Route-Tree Layout (Default)

Mirror routes so a changed route points straight to its tests. Keep unrelated setup and global checks easy to find at the root.

```
e2e/
├── helpers/                        # shared helpers (API/data/setup)
└── tests/
    ├── metadata.test.ts            # app-global metadata test
    └── routes/                     # route/feature-specific tests
        ├── index/
        │   └── page.test.ts        # tests for the "/" route
        └── items/
            └── id/
                └── page.test.ts    # tests for "/items/:id"
```

**Guidelines:**

- MUST place route/feature-specific e2e tests under a route tree that mirrors the app's routes (for example `e2e/tests/routes/`).
- SHOULD keep setup and app-global tests (metadata, not-found) directly under the tests root when they are not route-specific.
- SHOULD mirror the framework's own route segment names, including dynamic segments, so a route and its guarding tests stay one-to-one.

## Purpose-Based Layout

Single-route and cross-route journeys gain little from a route tree. Group by purpose so cheap failures surface first, shipped bugs stay visible and feature suites can probe one surface in depth.

```
e2e/
└── tests/
    ├── smoke.test.ts          # boots + core loop, the first gate
    ├── happy-path.test.ts     # main journeys end to end
    ├── regressions.test.ts    # named guards for shipped bugs
    └── <feature>.test.ts      # feature-specific suite
```

**Guidelines:**

- SHOULD organize suites by purpose (`smoke`, `happy-path`, `regressions`, `<feature-area>`) instead of by route in single-route or journey-centric apps.
- MUST treat the smoke suite as the first gate: stop before deeper suites if smoke fails.
- SHOULD guard each previously shipped bug with a named regression test instead of folding the check into an unrelated case.

## File Naming

Follow the runner's naming convention for automatic discovery. Make the file list read like a list of journeys rather than a list of screens.

**Guidelines:**

- MUST use kebab-case for file names.
- MUST use the runner's test-file extension (for example `.test.ts`, `.spec.ts`, or `.yaml` for Maestro flows) so discovery works without extra config.
- SHOULD name a file after the journey or surface it covers, not an incidental implementation detail.

## Test Case and Step Structure

One behavior isolates failures. Named phases show where a journey broke, but one wrapper around a single check adds noise.

**Guidelines:**

- MUST define one case per behavior and name it with a short sentence about the observable outcome ("refuses a non-public URL"). Never name it after implementation ("calls the guard").
- MUST wrap each meaningful action/assertion group of a multi-phase scenario (two or more distinct arrange/act/assert phases) in a step, using the runner's step or labeling feature, at human-understandable granularity; steps can nest.
- MAY omit steps in a short atomic test (a single arrange → act → assert).
- MUST NOT pad an atomic test with a one-step wrapper just to satisfy step structure.

The [card-filter journey](./scenario-coverage.md#a-card-filter-journey) has two phases. It establishes which cards the visitor can browse, then changes the filter and checks which card remains.

**Example — an atomic test**

```ts
import { expect, test } from "@playwright/test";

test("Home page has the expected title", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle("Example");
});
```
