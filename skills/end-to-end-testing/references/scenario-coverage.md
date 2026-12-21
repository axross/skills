# E2E Scenario Coverage

Start with the affected user or client. Choose an action whose failure matters and name the observable result. Opening the list misses a broken filter. Check that the matching card stays and the other disappears.

Without a catalog, find or write the asserting test and [run its file](./commands.md#running-e2e-tests). Scenario coverage is optional but recommended for tracking gaps. If adopting it, use the catalog, tags and gate together. Start with the [example catalog](../assets/scenarios.example.md) and choose by affected area and priority.

## A Card-Filter Journey

In `e2e/tests/routes/cards/page.test.ts`, the visitor browses and filters Atlas (map) and Ember (spell) fixtures for `cards.browse`.

```ts
import { expect, test } from "@playwright/test";

test(
  "Filtering to maps shows only the map card",
  {
    tag: ["@scenario:cards.browse", "@area:cards", "@priority:must", "@smoke"],
  },
  async ({ page }) => {
    const cards = page.getByTestId("cards");
    const atlas = cards.getByTestId("atlas-card");
    const ember = cards.getByTestId("ember-card");

    await test.step("Browse the card list", async () => {
      await page.goto("/cards");
      await expect(atlas).toBeVisible();
      await expect(ember).toBeVisible();
    });

    await test.step("Filter to maps", async () => {
      await cards.getByTestId("type-filter").selectOption("map");
      await expect(ember).toBeHidden();
      await expect(atlas).toBeVisible();
    });
  },
);
```

Use the scenario tag to [run the asserting test](./commands.md#running-e2e-tests).

## Why Measure Journey Coverage?

Line coverage costs instrumentation and run time even for lines executed without assertions. Journey coverage reuses results to reveal missing passes. Missing rows inflate it, so review the catalog alongside the code and gate critical journeys first.

## Mechanism

A stable ID connects intent to results across runners.

- **Catalog** — human-authored denominator (e.g. `e2e/scenarios.md`). Give each journey one row with a stable dotted ID like `cards.browse`, title, area and priority (`must`, `should`, `may`).
- **Tags** — declare each asserted journey with `@scenario:<id>` (several allowed). Optional `@area:<area>` and `@priority:<priority>` facets support filtering and grouping. Mark the fast pre-gate subset with `@smoke`.
- **Gate** — read both `tags` and `title`, normalize to `@scenario:<id>` and join passing results by tag. Report `covered/total` overall and per priority, list uncovered journeys and enforce the phased gate below.

Adapt syntax to the runner ([Playwright](https://playwright.dev/docs/test-annotations), [Vitest](https://vitest.dev/api/test), [Jest](https://jestjs.io/docs/api), [Maestro](https://docs.maestro.dev/maestro-flows/workspace-management/test-discovery-and-tags)).

| Runner        | Where the tag lives                                         |
| ------------- | ----------------------------------------------------------- |
| Playwright    | the `tag` option: `test("…", { tag: ["@scenario:id"] }, …)` |
| Vitest / Jest | appended to the test title: `it("… @scenario:id", …)`       |
| Maestro       | the flow config `tags:` list: `- scenario:id`               |

**Guidelines:**

- MUST use a human-reviewable catalog file outside code so reviewers can spot omissions.
- MUST add each new user-facing journey's row and asserting test in the same change so the denominator stays current.
- MUST tag the asserting test. Never tag a pass-through test for that journey because traversal alone inflates coverage.
- MUST update every referencing tag in the same change as an ID rename to preserve joins.
- MUST match area and priority facets to every tagged row for reliable filtering and reports. Flag any mismatch in the gate.
- SHOULD use facets only if they match every asserted journey. Across areas or priorities prefer scenario tags alone or split the test.
- SHOULD keep genuinely-untested journeys in the catalog with an honest priority so the report shows real gaps; tests for those gaps can follow. When retiring a journey, remove its row and tags together to prevent stale joins.
- MUST count a scenario as covered only when a **passing** test carries its tag; a failing or skipped test contributes no coverage.

## Phased Gate

Protect critical journeys first so teams can adopt the gate before closing every gap.

**Guidelines:**

- MUST hard-gate `must`-priority scenarios at 100% first: a `must` row with no passing asserting test blocks.
- MUST fail the run on structural tag errors — an unknown scenario id, or a facet tag that disagrees with the catalog — in every phase; a silently mis-joined tag corrupts the metric.
- SHOULD keep `should` / `may` coverage report-only until the `must` gate is stable, then tighten deliberately.
- SHOULD keep the default e2e run threshold-free (report plus structural errors only) so it stays fast, and enforce the `must` gate in a dedicated coverage command or CI job.
- MUST NOT treat a green coverage gate as e2e verification on its own — the gate checks tag bookkeeping; only the test run proves the journeys pass.

## Where the Gate Lives

Choose by runner. An external script can read a machine-readable report without running the app.

**Guidelines:**

- SHOULD split the gate into a runner-agnostic core that parses the catalog and a normalized `{ title, tags, status }` results array, plus a thin per-runner adapter that maps the runner's own report into that array — so switching runners replaces the adapter and leaves the join and gate logic untouched.
- MAY instead implement the gate as an in-suite meta-test when that is simpler for the runner. It can check declared tags against the catalog from source files. Counting a row as covered still requires the asserting test's passing result.
- SHOULD keep the gate fast and free of the system under test (pure file/report bookkeeping) so it can run anywhere, including where the app cannot be launched.
