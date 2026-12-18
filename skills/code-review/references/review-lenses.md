# What to Flag: Review Lenses

Once scope is set, each lens below asks one question of the change. Correctness, code-inspectable acceptance criteria and refactoring opportunities apply to every diff, because any change can be wrong, can miss its criteria or can be simpler, whichever area it touches. The other lenses apply when the diff touches their area; a lens is not a checklist to recite.

Where a lens names a capability that owns the domain rules, follow it when the diff touches that area. When the capability is not installed, assess the area by the lens's question, which a capable reviewer can answer unaided. The question never lapses with the owner's absence.

A finding class that is a property which could hold anywhere in the changed surface, such as duplication, dead code or a convention applied inconsistently, has no address to search. Compare the whole changed surface exhaustively for it, and treat a targeted search as evidence only about the hypotheses it tested, never as evidence that the class is covered.

## Correctness

Does the changed code do what its callers need, on the inputs they can actually send? Correctness is the lens no change skips, because the other lenses assume the code does what it claims. Read the changed logic against the inputs it will receive, not the ones the author had in mind, and check that a changed function's contract (parameters, return shape, thrown errors, side effects) still holds for every caller checked under [Reading Surrounding Context](./scoping.md#reading-surrounding-context). Assess acceptance criteria under the boundary below.

## Acceptance Criteria

A criterion's evidence can live outside the diff, and another inspection round cannot establish a real-device result or a machine-specific measurement from code. So distinguish an evidenced violation from a criterion verified elsewhere.

- Report an acceptance-criteria violation that code changes can demonstrate, using the applicable evidence and severity rules.
- Do not raise a finding solely because a criterion needs a real device, machine-specific measurements or other verification outside code inspection, whether or not the criterion carries an out-of-tree designation or an evidence link. Generic project-rule conformance and verification checks must not reintroduce that absence-only finding. Changed code that contradicts the criterion is still a finding.
- Do not re-run or judge that external evidence as part of this check.

The boundary concerns acceptance-criteria findings only. It does not waive contributor verification, publication of required evidence or a self-review's reporting of skipped required checks, and a known unmet requirement stays unmet even when the review does not mention it.

## Refactoring Opportunities

Is there a smaller, clearer structure the change could have? Examine changed code for concrete simplifications: a responsibility that can be simpler, meaningful duplication the change introduces, unnecessary complexity. Report an opportunity only with evidence and under the existing severity rules; this examination adds no severity floor. Do not widen it into unrelated pre-existing cleanup or speculative abstraction for future callers, which would turn the review into a cleanup campaign.

## Maintainability and Design

What will this cost the next person to touch it? Flag structure that will cost future readers, but do not block a merge over taste the project has not codified.

For every change that adds content, look for what a reader could lose without losing a rule or behavior, and record what to cut and why in the internal findings, or an explicit "nothing" under Verification Evidence. Look for rules a neighbor already owns, copied upstream documentation, restated general knowledge, routes with no selection condition and obligations out of proportion to the change. A review that only checks the added text for correctness never notices that the text should not exist. For posted output, apply the selected arrangement's [reporting shape](./posted-review-policy.md#reporting-shape) and [summary scope](./posted-review-policy.md#summary-scope).

For the rest of the lens, follow the code maintainability practices (naming that misdescribes, dead code, magic values, speculative abstraction and genuine duplication, complexity and length thresholds, logic at the wrong tier, drive-by refactors) when the diff touches those. Follow the development baseline's comment practices for comments. Two of their rules are opinionated and worth holding in view during review, each with its reason:

- A comment that only restates the code it sits beside is deleted, not reworded. A restated fact stays a restated fact however it is phrased.
- A reference to the project's own issue tracker belongs only in a `TODO(#123):` comment, or the project's documented TODO convention, because only that form anchors the reference to a follow-up someone can act on. An SPDX identifier, a linter-suppression reason and a citation of an upstream bug or specification are not violations.

Without those capabilities, judge naming, structure and comments by what a maintainer unfamiliar with the code would need, and flag only what the project's own conventions or a clear maintenance cost support.

### Design-System Tier Placement

A project's declared tier for domain-neutral UI changes how the speculative-generality and wrong-tier findings apply. Counting callers alone keeps a generic component inside its first feature, where that feature's vocabulary leaks into the component's import path and props.

- A tier counts as declared only when the host project states where it lives, what it admits and who owns it. A lint rule alone, a bare `ui/` or `common/` directory or a statement missing any of the three does not declare one, and the ordinary findings stand.
- Within a declared tier, a single-consumer UI component the tier admits is not speculative generality or wrong placement. A domain-neutral UI component the change adds or moves into a feature when the tier admits it is a finding; leave pre-existing placement alone.
- An unused variant, prop or slot is speculative generality there as anywhere.

When the diff adds or moves a UI component, follow the code maintainability practices on a declared design-system tier and the React component development practices on placing UI components in it, which own the full rules; without them, the summary here is the rule.

## Security and Privacy

What crosses a trust boundary, and what could a hostile caller do with it? Security findings carry fixed severity floors (see [severity.md](./severity.md#required-severity-floors)) because their worst case is severe even when the diff is small.

When the diff touches secrets, request input, rendered content, outbound requests, access control, dependencies or analytics and error-reporting payloads, follow the application security practices. Without that capability, answer the question directly, starting from the floors table.

## Testing and Verification

If this change were wrong, would anything fail, and what was actually run? Review tests as behavior, and treat missing verification as a gap the report names, never silently accepts: unverified is not verified-passing.

When the diff adds or changes tests, follow the unit-testing practices for what a test should assert, snapshots and async behavior, and the end-to-end testing practices for journey tests, locators and flake. When the question is whether the change was verified, such as manual checks of a changed surface or dev-server output, follow the verification-evidence practices (quality assurance). Without them, ask whether a regression in the changed behavior would turn a test red, and record which checks ran and which were skipped. Flag a removed snapshot that no removed or restructured test accounts for, because deleting the snapshot silently drops the behavior it pinned; no testing practice states this, so it stays here.

## Performance and Reliability

What does the change cost at runtime, and how does it behave when something fails? No single capability owns the performance half, so this lens keeps its question: look for work that grows with data or with call count, and for failures that are swallowed, misplaced or invisible. Flag the risk, and say so when you cannot measure it.

Mark any unmeasured performance claim "needs verification" and name the measurement that would confirm it ([When the Reviewer Cannot Verify](./evidence-and-reporting.md#when-the-reviewer-cannot-verify)). A review of code cannot measure runtime cost, and a confident claim without a measurement sends the author after a cost that may not exist.

When the diff touches logging, metrics, error handling or error reporting, follow the software instrumentation practices. Without that capability, ask whether a failure in the changed path would be caught, reported once and diagnosable afterwards.
