# Change Evidence Contracts

Use this evidence to advance a change under direct execution or after a handoff. Multiagent Orchestration, when installed, owns the assignment, access checks and result transport for a delegated contribution.

## Checkpoint Qualification

Qualification identifies the route that can supply evidence for this checkpoint.

**Guidelines:**

- MUST record the current purpose, route, eligibility, material access and authorization for the implementation arrangement and each selected review, including the grounds for an unavailable route.
- MUST recheck after a relevant change while retaining prior outcomes and consumed rounds. A reviewer must be independent of the author and inspect current material.

## Approval Target

Approval identifies the exact plan artifact and revision the human considered, the approval evidence, and any decisions incorporated into it. Approval authorizes implementation against that revision; it does not authorize publication, tool use, scheduling, or any other effect. An effect that needs human authorization needs an operation grant, which may be a standing grant, as [Scoped Operation Grants](./run-state-and-reporting.md#scoped-operation-grants) defines.

**Guidelines:**

- MUST identify the plan locator, canonical revision, approval evidence, and unresolved decisions.
- MUST treat approval as stale immediately when canonical plan content changes.

## Assignment

The change driver retains responsibility until an explicit takeover.

**Guidelines:**

- MUST identify the current driver, scope, acceptance criteria, source, revision and actual uncommitted material. Record permitted writes, protected surfaces, conflict coordination, verification and self-review policy.
- MUST supply the approved plan first at verbatim fidelity, its approval evidence, and its discussion thread at a declared fidelity in an implementation handoff.
- MUST limit a contribution to its assigned result. A transfer identifies the successor and takeover boundary under [resuming-and-handoff.md](./resuming-and-handoff.md).

## Material Fidelity

Each required material declares one fidelity: **verbatim** for exact bytes, **visual** for an image the actor actually sees, or **prose** for a faithful meaning-preserving summary. Access available to a sender is not evidence that a recipient has access.

**Guidelines:**

- MUST identify each required material's locator, revision, states or frames and fidelity. The judging actor needs the actual object and applicable rules. Missing required material gives a non-complete result. Apply the project's actor-local acquisition practices where present and report missing acquisition evidence.

## Execution Result

An execution result uses exactly one state: **complete**, **partial**, **decision-waiting**, **authorization-waiting**, **unavailable**, **failed**, or **outcome-unknown**. A denied or missing capability is `unavailable`; an operation possible only after permission is `authorization-waiting`. `outcome-unknown` means an effect may have happened but cannot yet be established.

**Guidelines:**

- MUST compare the approved revision, actual changed and uncommitted files, commits, checks, residual risks, remaining processes and [created resources](./run-state-and-reporting.md#semantic-run-state) with the observed workspace. Record self-review material, governing policy, coverage, findings and limitations for the integrated revision. When integration changes the diff, the loop driver must personally self-review that integrated revision. Missing or stale self-review gives a non-complete result.

- MUST retain, for a non-complete result, the failed stage and operation, partial effects, skipped checks, unresolved decisions or permissions, and whether continuation is safe. A prohibited purpose is unavailable. Report verification still blocked after a safe alternative as incomplete. Apply [recovery](./writer-ownership-and-recovery.md) before retrying an unknown effect.

## Review Result

An internal review handoff identifies the reviewed source, target revision or content identifier, actual diff and files, policy applied, evidence inspected, and every finding. A clean result requires a complete review of the current required scope and materials under the applicable policy. Historical completion and present coverage are distinct: stale coverage is unusable, not a new result state or a clean current review.

For an investigation, plan, or design artifact review, [reviewing-phase-deliverables.md](./reviewing-phase-deliverables.md) binds this result to the current artifact and places it before phase reliance; the conduct practice owns the review method and budget.

For a posted independent review, [Review Completion Evidence](./independent-review.md#review-completion-evidence) owns completion instead. The loop driver records observable request/result correlation metadata; that record is not a demand for the reviewer to enumerate passed checks or assert policy consumption. Unobserved inspection details are not the same as missing required review material.

When Multiagent Orchestration is installed, apply its internal review-result contract once for a handoff. Use the following fallback only when that practice is absent.

**Guidelines:**

- MUST give every internal handoff finding a stable identifier, severity, precise citation, claim, and suggested correction; preserve posted independent findings in their project's adopted form rather than imposing this handoff shape.
- MUST use the same seven result states as execution when classifying a review result, with missing required review material or explicitly unchecked required scope producing `unavailable` or another non-complete state rather than zero findings; assess posted independent-review completion under the reference above.
- MUST preserve unavailable, incomplete, failed, stale, and unknown review evidence with its actual target, materials, policy, coverage, and limitations; none establishes a clean current review. A later correction or successful check is not fresh reviewer confirmation.

## Recovery

Recovery information records the last known phase, approved plan revision, assignment, result, unresolved work, actual and expected files, reviews, processes, external effects, and any outcome whose success is unknown.

**Guidelines:**

- MUST compare recovery information with actual files, revisions, review state, processes, and external effects before continuing.
- MUST verify an `outcome-unknown` effect before retrying it; never repeat a potentially non-idempotent operation merely because its response was lost.
