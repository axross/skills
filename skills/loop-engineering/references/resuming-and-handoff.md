# Resuming and handoff

## Reconstructing state

An old issue may still say “awaiting approval” after delivery has moved to a pull request. Prefer the current run, then a human-provided handoff, then a recorded approval wait only after confirming there is no open delivery. Otherwise ask what to resume.

Treat a handoff as evidence with a source and takeover point. Confirm one merely discovered on disk before adopting it. Validate its entire [inventory](./run-state-and-reporting.md) against live state before mutation and consume it only once. Surface divergences. Stale results cannot advance the work and missing evidence stays unknown.

Recover [approval](./plan-document.md#plan-revision-identity), [grants](./phase-progression.md#scoped-operation-grants), actual work and pending effects, including reviews, before choosing one unmet phase. A merged or closed change with recorded resources leads to [release](./release.md). For interrupted effects apply [append-only recovery](./writer-ownership-and-recovery.md).

## Approval resumption

“Continue” can answer a pending question only when the question is established. Accept bare human continuation as approval only at a recorded wait for plan approval on that exact revision. Immediately after interruption or reclamation with no intervening human decision it resumes investigation of state. Re-present the plan if identity or provenance remains uncertain.

## Checking a manual handoff

An earlier agent's note may misstate who owns the next action. Check the literal approved plan, human instructions and project policy. Reconcile an explicit human-only assignment with the human before taking over, even if an agent drafted it. For a conditional hold verify the release condition and all remaining prerequisites.

**Example**

> A human reserves merge and grants closure of an umbrella issue after all parts merge. Verify each merge and any narrower hold. Once the condition holds, close the open issue and verify the result. If the approved plan instead assigns closure to the maintainer, reconcile that assignment first.

Correct a mistaken account in the report. Reversing an actual external transition needs its own instruction and authority for the correction. Preserve history and verify the outcome by a separate read.
