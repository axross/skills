---
name: end-to-end-testing
description: Choosing a user journey to test, or writing, reviewing, refactoring, or running an E2E scenario against a real build. Applies to flaky or failing whole-system tests, scenario coverage, selectors, waiting, and snapshots. Use unit-testing practices for isolated checks with mocked dependencies, runner-specific guidance for config and reporters, and verification practices for exploratory runs. Covers browser, mobile, and protocol suites using Playwright, Cypress, WebdriverIO, Maestro, Detox, or Vitest.
user-invocable: false
---

# End-to-End Testing

Test a user or client journey against a running build. Assert the observable outcome because a successful action can yield a wrong result.

Drive web apps in browsers, mobile apps on devices or simulators and real servers via protocol clients. Control unrelated state to isolate failures that fakes could hide.

Adapt the Playwright, Maestro and Vitest examples to the project runner. Derive the steps from the outcome because fixed walkthroughs age as models improve.

Use available project unit-testing guidance for isolated mocked checks and runner guidance for projects, pools, reporters or browser mode. Both stay separate even without guidance. Report exploratory evidence per project verification practices or, if absent, state what you observed and its limits.

Interpret MUST, MUST NOT, SHOULD and MAY per [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Scenario Coverage

See [scenario-coverage.md](./references/scenario-coverage.md) for:

- Selecting journeys and outcomes with or without a catalog
- Adopting the [example catalog](./assets/scenarios.example.md), adding or retiring journeys and matching rows to passing tests that assert the outcome
- Priority gates, coverage gaps and runner report adapters

## Running End-to-End Tests

See [commands.md](./references/commands.md) for:

- Iterating by tag or file and deciding when to rebuild
- Full runs after output, endpoint or coverage changes and reporting skipped runs
- Snapshots and local or deployed targets

## Test Suite Structure

See [structure.md](./references/structure.md) for:

- File layout by route or journey, smoke gates, separate unit collection and shared helpers
- Case names and steps for atomic or multi-phase tests

## Test Authoring Conventions

See [conventions.md](./references/conventions.md) for:

- Locators and UI or protocol assertions, including missing hooks or checks
- Waits, flakiness, setup and cleanup hooks, persisted state

## Test Environment and Fixtures

See [test-environment.md](./references/test-environment.md) for:

- Real clients, server startup, readiness and teardown
- Deterministic data, shared authentication, API helpers and journeys needing external networks
