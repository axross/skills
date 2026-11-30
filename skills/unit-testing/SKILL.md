---
name: unit-testing
description: Writing, auditing, refactoring, reviewing, or running unit tests from the caller's point of view. Use for redundant cases or assertions, coverage gaps, declarative UI test boundaries, and guarantees a type checker can enforce. Runner capabilities such as Jest or Vitest own configuration and mocking APIs, end-to-end testing owns browser or device journeys, and quality assurance owns verification-evidence adequacy. Covers fixtures, boundary fakes, spec naming, schemas, async assertions, and focused snapshots.
user-invocable: false
---

# Unit Testing

This skill equips you to author, refactor, review, and run unit tests: fast, isolated checks that exercise one small exported contract from a caller's point of view, independently of framework wiring, the data layer, or the browser. Reach for it to write a new spec, tighten an existing one, decide what to assert, or judge someone else's unit-test change.

The conventions are framework-agnostic — they hold whether the project runs Jest, Vitest, Node's built-in test runner, or a similar runner. Examples are written in TypeScript with `describe`/`it`/`expect`, the vocabulary most runners share; read `it`/`test`, the assertion entrypoint, and the mocking calls as stand-ins for whatever the project's runner provides.

Where a project ships a capability for its specific runner, that capability owns the **mechanism** — the config file, pools and isolation, coverage providers, reporters, and the runner's own mocking and fake-timer API — and this skill owns what to assert, how a spec is shaped, and whether the behavior belongs in a unit test at all. Reach for the runner's capability when the question is which option or which call; reach for this one when the question is what the test should verify.

Choose the references that answer the current question. A suite audit starts with the cases being considered for removal. A question about one assertion, a type guarantee, or a declarative view can go directly to its own reference.

The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "MAY", and "OPTIONAL" in this document are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Testing Scope

See [testing-scope.md](./references/testing-scope.md) for:

- deciding whether a behavior belongs in unit, component, integration, or e2e coverage, with a decision diagram
- keeping pure helper tests small while routing browser, data-layer, and framework behavior to broader tests
- recognizing when a unit test would be lower confidence than an integration or e2e check
- preserving relevant intermediate states and completion ordering in frame-dependent test doubles, without native-evidence claims
- public geometry/configuration checks when a renderer is unavailable, without replacement production UI or pixel-evidence claims

## Auditing Test Cases

See [auditing-test-cases.md](./references/auditing-test-cases.md) for:

- deciding which cases or assertions to keep, consolidate, trim, move, or delete
- comparing equivalent inputs, threshold values, known regressions, and the failures a retained test can diagnose
- checking which tests still detect a fault after a group of removals, including when to try a targeted mutation

## Declarative UI

See [declarative-ui.md](./references/declarative-ui.md) for:

- choosing among a view, transition, component, and platform check for a declarative UI contract
- exercising a control's real event mapping, following its state transition, and distinguishing an effect request from execution

## Spec Structure and Naming

See [spec-structure-and-naming.md](./references/spec-structure-and-naming.md) for:

- adding, renaming, regrouping, or reviewing `describe(...)` and test-case blocks
- naming subjects by kind: callables with `()`, UI components in angle brackets, non-callable contracts with no suffix
- writing scenario names that read as clear verification sentences
- grouping repeated conditions or situations without duplicating function names

## Behavior and Implementation Details

See [behavior-and-implementation-details.md](./references/behavior-and-implementation-details.md) for:

- avoiding tests that overfit private helpers, dependency internals, callback mechanics, or call shapes
- keeping assertions focused on exported behavior from a caller's point of view
- deciding when an implementation detail is actually part of the public contract
- exact values promised by external specifications or project public contracts versus copied private literals

## Fixtures, Fakes, and AHA

See [fixtures-fakes-and-aha.md](./references/fixtures-fakes-and-aha.md) for:

- creating fixtures, setup helpers, boundary fakes, mocks, spies, or shared constants
- choosing duplication over premature abstraction when test cases need local clarity
- keeping reusable test helpers obvious, narrow, and behavior-oriented

## Assertions, Snapshots, and Side Effects

See [assertions-snapshots-and-side-effects.md](./references/assertions-snapshots-and-side-effects.md) for:

- choosing assertions for values, async errors, side effects, and mock calls
- choosing an assertion that distinguishes a branch, including a negative case where it adds evidence
- deciding when snapshots are appropriate and how to keep them focused
- verifying observable outcomes without relying on incidental implementation details

## Schemas and Types

See [schemas-and-types.md](./references/schemas-and-types.md) for:

- testing schemas, codecs, decoded response shapes, and collection/list response decoding
- handling type-only modules and compile-time contracts
- deciding whether a representation and the configured checker rule out a specific error, and which runtime checks still matter

## Review Checklist

See [review-checklist.md](./references/review-checklist.md) for:

- implementation self-review or code review for unit tests
- checking structure, naming, fixtures, mocks, assertions, and scope
- interpreting line and branch coverage, missing files, exclusions, and project-specific coverage gates
- reporting residual risk when unit tests cannot cover the behavior with enough confidence

## Project Defaults

These defaults are intentionally short. Follow the linked references for examples, edge cases, and review criteria. Where a rule says "the project's convention", follow the existing local pattern; if none exists, establish one and keep it consistent.

**Guidelines:**

- MUST colocate unit tests following the project's colocated unit-test file naming convention (such as `*.test.ts` or `*.spec.ts` beside the source) unless an existing local pattern requires a different location.
- MUST import the test framework's APIs explicitly when the runner requires or supports it, rather than relying on implicit global-scope symbols.
- MUST use the project's chosen test-case function (`it` or `test`) consistently and not mix it with an alternative spelling within the same project.
- MUST run unit tests through the project's unit-test command (such as `npm run test:unit`) unless investigating a targeted failure.
- MUST run the project's format and lint commands after adding or changing unit tests, plus the type-check command when the project has one.
