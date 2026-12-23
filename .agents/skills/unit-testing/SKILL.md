---
name: unit-testing
description: Writing, auditing, refactoring, reviewing, or running unit tests for caller-visible behavior. Use when a side effect needs an assertion, a fixture or boundary fake must expose it, or full coverage misses a regression. Runner-specific guidance owns configuration and mocking APIs, end-to-end testing owns browser or device journeys, and quality assurance owns verification-evidence adequacy. Covers redundant cases, coverage gaps, named subtests, parameterized cases, declarative UI, schemas, type-checker guarantees, async errors, and focused snapshots.
user-invocable: false
---

# Unit Testing

Test a small contract as a caller would, apart from framework wiring, the data layer and the browser. A good test catches a broken promise and survives a harmless rewrite.

Follow language and runner conventions for discovery, grouping, assertions and completion. Examples use JavaScript blocks, Go subtests and Python methods. Use project runner guidance where available for configuration, pools, isolation, coverage providers, reporters, mocking and fake-timer APIs.

Start audits with caller contracts and existing tests. For a single decision, go straight to its reference. As models improve, walkthroughs of steps they can infer become obsolete. Derive steps from the fault in question, preserving required order.

Interpret MUST, MUST NOT, REQUIRED, SHALL, SHALL NOT, SHOULD, SHOULD NOT, RECOMMENDED, MAY and OPTIONAL as in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Testing Scope

Choose the smallest boundary that can expose the fault. A fake can record a write request even if storage would lose the data.

See [testing-scope.md](./references/testing-scope.md) for:

- unit, component, integration or e2e choice (diagram)
- keeping pure helper tests small while routing browser, data-layer and framework behavior to broader tests
- when integration or e2e gives more confidence
- preserving intermediate states and frame or completion order in frame-dependent doubles without claiming native behavior
- checking public geometry or configuration without a renderer, replacement UI or pixel claims

## Auditing Test Cases

Trace each plausible fault to a surviving assertion. Deleting two duplicates together can lose the only check.

See [auditing-test-cases.md](./references/auditing-test-cases.md) for:

- keeping, consolidating, trimming, moving or deleting cases or assertions
- finding missed faults even on executed lines
- comparing equivalent inputs, thresholds, past regressions and diagnostic value
- testing combined removals and when to try a targeted mutation

## Declarative UI

Check event wiring. A button can send the wrong action.

See [declarative-ui.md](./references/declarative-ui.md) for:

- choosing view, transition, component or platform checks
- tracing a control's actual event mapping through state changes and separating effect requests from execution

## Spec Structure and Naming

Name the expected behavior so a failure identifies the case.

See [spec-structure-and-naming.md](./references/spec-structure-and-naming.md) for:

- naming subject, condition and outcome per runner
- identifying failing rows in named subtests or parameterized cases
- JavaScript `describe` and case titles in suites that use them

## Behavior and Implementation Details

Check the public contract. Private details can change while the result stays correct.

See [behavior-and-implementation-details.md](./references/behavior-and-implementation-details.md) for:

- deciding whether callers rely on downstream requests, arguments or order
- spotting coupling to private helpers, dependency internals or callback mechanics
- grouping events for one lifecycle fault
- distinguishing exact external spec or project promises from private literals

## Fixtures, Fakes, and AHA

Keep the decisive input visible. A factory can repair a malformed case.

See [fixtures-fakes-and-aha.md](./references/fixtures-fakes-and-aha.md) for:

- realistic valid inputs or malformed inputs for rejection or recovery
- fresh boundary fakes that capture assertion evidence
- sharing fixtures, helpers or constants versus local setup
- choosing and restoring mocks or spies

## Assertions, Snapshots, and Side Effects

Wait for the relevant work and assertions. A test can pass before the wrong charge goes out.

See [assertions-snapshots-and-side-effects.md](./references/assertions-snapshots-and-side-effects.md) for:

- checking promised effects and payloads or no write after rejection
- asserting return values and async errors
- deriving independent expectations
- distinguishing branches and deciding when negative checks add evidence
- deciding when to use snapshots and how to focus them

## Schemas and Types

Check actual guarantees. A type can allow a wrong date.

See [schemas-and-types.md](./references/schemas-and-types.md) for:

- schemas, codecs, decoded response shapes and collection/list responses
- type-only modules and compile-time contracts
- errors excluded by representation and configured checker, and remaining runtime checks

## Review Checklist

Check what ran and what it proved. Full coverage can omit a file.

See [review-checklist.md](./references/review-checklist.md) for:

- implementation self-review or code review
- structure, naming, fixtures, mocks, assertions and scope
- line and branch coverage, omissions, exclusions and project gates
- reporting residual risk when unit tests give too little confidence

## Project Defaults

A passing command can miss a misnamed file. Checks catch different errors. Follow local patterns for project conventions. Where absent, establish one and apply it consistently. See the references for examples, edge cases and review criteria.

**Guidelines:**

- MUST use the file locations, names, and declarations the project's unit-test command discovers, such as Go `*_test.go` files, Python `test_*.py` modules, or colocated `*.test.ts` files.
- MUST run unit tests through the project's unit-test command unless investigating a targeted failure.
- MUST run the project's format and lint commands after adding or changing unit tests, plus the type-check command when the project has one.
