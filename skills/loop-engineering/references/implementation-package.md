# Change Evidence Contracts

Use this evidence to advance a change under direct execution or after a handoff. Multiagent Orchestration, when installed, owns the assignment, access checks and result transport for a delegated contribution.

## Checkpoint Qualification

Qualification identifies the route that can supply evidence for this checkpoint.

**Guidelines:**

- MUST record the current purpose, route, eligibility, material access and authorization for the implementation arrangement and each selected review, including the grounds for an unavailable route.
- MUST recheck after a relevant change while retaining prior outcomes and consumed rounds. Verify reviewer independence from every author and reviser, and access to the current material and applicable policy. Preserve any valid current result or pending request.

## Approval Target

Approval identifies the exact plan artifact and revision the human considered, the approval evidence, and any decisions incorporated into it. Approval authorizes implementation against that revision; it does not authorize publication, tool use, or any other effect. An effect that needs human authorization needs an operation grant, which may be a standing grant, as [Scoped Operation Grants](./run-state-and-reporting.md#scoped-operation-grants) defines.

**Guidelines:**

- MUST identify the plan locator, canonical revision, approval evidence, and unresolved decisions.
- MUST treat approval as stale immediately when canonical plan content changes.

## Assignment

The change driver retains responsibility until an explicit takeover.

**Example:**

> Issue 18 asks for the activity report to show newest entries first.
> Before asking a writer to change the sort order locally, check the tracked
> plan, its current revision, human approval and pending phase. Without
> approval, a reader can locate the sort logic and its tests. The driver
> follows [intake](./phase-progression.md#intake-and-defaults) to prepare or
> recover the tracked plan and present its reviewed revision for approval.
> If someone already changed the sort order, [inspect and preserve the diff](./writer-ownership-and-recovery.md#append-only-recovery)
> before returning to that gate. When approval matches and execution is due,
> send the writer the approved plan and its approval evidence to change and
> test the activity report’s ordering.

**Guidelines:**

- MUST identify the current driver, scope, acceptance criteria, source, revision and actual uncommitted material. For a writing assignment, record permitted writes, protected surfaces, conflict coordination, verification and self-review policy.
- MUST supply the approved plan first at verbatim fidelity, its approval evidence, and its discussion thread at a declared fidelity in an implementation handoff.
- MUST limit a contribution to its assigned result. A transfer identifies the successor and takeover boundary under [resuming-and-handoff.md](./resuming-and-handoff.md).

## Material Fidelity

Each required material declares one fidelity: **verbatim** for exact bytes, **visual** for an image the actor actually sees, or **prose** for a faithful meaning-preserving summary. Access available to a sender is not evidence that a recipient has access.

**Guidelines:**

- MUST identify each required material's locator, revision, states or frames and fidelity. Require the judging actor to inspect the actual object and applicable rules at that fidelity before accepting its result. Missing required material makes the assignment unavailable. Use the project's actor-local acquisition practices where present and disclose unassessed acquisition when absent.

## Execution Result

An execution result uses exactly one state: **complete**, **partial**, **decision-waiting**, **authorization-waiting**, **unavailable**, **failed**, or **outcome-unknown**. A denied or missing capability is `unavailable`; an operation possible only after permission is `authorization-waiting`. `outcome-unknown` means an effect may have happened but cannot yet be established.

**Guidelines:**

- MUST compare the approved revision, actual changed and uncommitted files, commits, checks, residual risks, remaining processes and [created resources](./run-state-and-reporting.md#semantic-run-state) with the observed workspace. Record self-review material, governing policy, coverage, findings and limitations for that revision. When integrating a writer's contribution, the driver reruns the final check on the integrated diff. When integration changes the diff, the driver self-reviews it again. Missing or stale self-review gives a non-complete result.
- MUST retain, for a non-complete result, the failed stage and operation, partial effects, skipped checks, unresolved decisions or permissions, and whether continuation is safe. A prohibited purpose is unavailable. Report verification still blocked after a safe alternative as incomplete. Apply [recovery](./writer-ownership-and-recovery.md) before retrying an unknown effect.

## Review Result

For an internal review, use the installed Multiagent Orchestration review-result contract once. Without it, apply the internal handoff requirements below. In either case the loop owns the completion decision at its checkpoint.

An internal review handoff identifies the reviewed source, target revision or content identifier, actual diff and files, policy applied, evidence inspected, and every finding. A clean result requires a complete review of the current required scope and materials under the applicable policy. Historical completion and present coverage are distinct: stale coverage is unusable, not a new result state or a clean current review.

For a plan review of an investigation, plan, or design deliverable, [plan-review.md](./plan-review.md) binds this result to the current deliverable and places it before phase reliance; the conduct practice owns the review method and budget.

For a posted post-push review, [Review Completion Evidence](./post-push-review.md#review-completion-evidence) owns completion instead. The loop driver records observable request/result correlation metadata; that record is not a demand for the reviewer to enumerate passed checks or assert policy consumption. Unobserved inspection details are not the same as missing required review material.

**Guidelines:**

- MUST give every internal handoff finding a stable identifier, severity, precise citation, claim, and suggested correction; preserve posted post-push findings in their project's adopted form rather than imposing this handoff shape.
- MUST use the same seven result states as execution when classifying a review result, with missing required review material or explicitly unchecked required scope producing `unavailable` or another non-complete state rather than zero findings; assess posted post-push review completion under the reference above.
- MUST preserve unavailable, incomplete, failed, stale, and unknown review evidence with its actual target, materials, policy, coverage, and limitations; none establishes a clean current review. A later correction or successful check is not fresh reviewer confirmation.

## Recovery

Recovery information records the last known phase, approved plan revision, assignment, result, unresolved work, actual and expected files, reviews, processes, external effects, and any outcome whose success is unknown.

**Guidelines:**

- MUST compare recovery information with actual files, revisions, review state, processes, and external effects before continuing.
- MUST verify an `outcome-unknown` effect before retrying it; never repeat a potentially non-idempotent operation merely because its response was lost.
