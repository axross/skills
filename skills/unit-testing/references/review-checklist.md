# Review Checklist

Use this checklist during implementation self-review or code review for unit tests. It complements a project's quality-assurance or verification-evidence guidelines — which own verification evidence and residual-risk reporting — when the project defines them.

## Mandatory Verification

A test change is incomplete without proof that the code still passes the local checks relevant to the changed surface.

**Guidelines:**

- MUST verify every new or changed spec imports the test framework's APIs explicitly when the runner requires or supports it.
- MUST verify new or changed specs use the project's chosen test-case function consistently.
- MUST verify the project's unit-test command passes or report the exact blocker.
- MUST run the project's format and lint commands after adding or changing unit tests, plus the type-check command when the project has one.
- MUST report skipped commands with a concrete reason and residual risk.
- MUST verify the changed contract at a boundary capable of observing it and run all checks the project requires. For a UI change, a component check can cover the application behavior. Use [Declarative UI](./declarative-ui.md) when deciding what additional platform evidence the claim requires.

## Coverage Gate

Line coverage reports which instrumented executable lines ran. Branch coverage distinguishes outcomes of instrumented decisions. Both outcomes can run without either being checked. A report that counts only imported modules can even show full coverage while omitting an entire production file. Inspect the file list, instrumentation scope, and exclusions before interpreting the percentage.

Inozemtseva and Holmes studied suites for large Java programs and found low to moderate correlations between coverage and mutation-based effectiveness when controlling for suite size. Use a report to locate unexercised decisions, then inspect the assertions and the faults they detect. The study supplies no universal target. [“Coverage Is Not Strongly Correlated with Test Suite Effectiveness”](https://www.cs.ubc.ca/~rtholmes/papers/icse_2014_inozemtseva.pdf)

**Guidelines:**

- MUST run the project's coverage command when required and report the metric, result, and measured scope. Distinguish included files with zero executed lines, in-scope files missing from the report, and deliberate exclusions from the denominator. Identify a runtime with no report as unmeasured.
- MUST respect the project's thresholds, collection rules, and exclusion policy. Coverage by another test level does not by itself justify an exclusion or establish a unit coverage percentage.
- SHOULD investigate an uncovered branch against the contract. Exercise it through the appropriate boundary, remove provably dead code where appropriate, or document the missing observation, why it is unavailable, and the residual risk. A documented gap leaves any failing project gate outstanding.

## Naming And Structure Review

The test list should be useful documentation. If the test-runner output cannot tell what behavior failed, the structure needs work.

**Guidelines:**

- MUST verify new or changed specs group scenarios with `describe(...)` by the exported contract under test.
- MUST verify test-case names describe observable behavior rather than implementation method names.
- MUST verify condition-specific scenarios state the condition in the test-case name or enclosing `describe(...)` block.
- MUST verify function, method, and callable handler names in `describe(...)` and test-case titles include trailing `()`.
- MUST verify schemas, codecs, object contracts, and type names do not receive trailing `()` in titles.
- SHOULD flag repeated outer subjects in child test-case names as noise.
- SHOULD flag broad tests that should be split by condition or by act.

## Behavior And Maintainability Review

Good unit tests resist irrelevant refactors and fail for meaningful regressions.

**Guidelines:**

- MUST verify each scenario has one primary act and no unnecessary control flow.
- MUST verify tests exercise public exports, documented side effects, or stable contracts rather than private implementation details.
- SHOULD check that each fake represents a real boundary and is not hiding the behavior under test.
- SHOULD check that setup helpers clarify meaningful differences instead of hiding conditions behind generic options or modes.
- SHOULD use the [test case audit](./auditing-test-cases.md) when a proposed consolidation or deletion could lose a regression detector.
- MUST verify snapshots, if any, are small, deterministic, intentional, and reviewed as behavior.
- SHOULD flag incidental assertions that only pin current object shape without explaining why the caller cares.
