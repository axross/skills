---
type: Architecture
title: Development Loop Responsibilities
description: Which source owns change-loop decisions, how a host executes them and where GitHub stores recoverable state.
---

<a id="loop-migration"></a>

# Development Loop Responsibilities

When a review is pending, Loop determines what result satisfies the gate.
The session's host selects the reviewer, and GitHub holds the request and
response that a maintainer can inspect when resuming the change.

<a id="ownership-and-migration-status"></a>
<a id="source-topic-map"></a>
<a id="entry-and-planning"></a>
<a id="execution-and-materials"></a>
<a id="review-recovery-and-storage"></a>
<a id="combined-entry-integration"></a>

## Find the owner of a change

| Question                                                                                  | Governing source                                                                                                                                                                                                                                                          |
| ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| What makes a plan approved, and what evidence admits a transition?                        | [Loop Engineering](../../skills/loop-engineering/SKILL.md) defines the portable phases and required evidence. [Development Workflow](./development-workflow.md) selects the gates this repository uses.                                                                   |
| How does a contributor prepare a plan or ask for a decision?                              | [PRD Authoring](../../skills/product-requirement-document-authoring/SKILL.md) owns the plan's structure. [Professional Behavior](../../skills/professional-behavior/SKILL.md) covers how to ask the question and attribute the answer to the person who gave it.          |
| Who investigates, implements, or reviews, and what passes between actors?                 | [Multiagent Orchestration](../../skills/multiagent-orchestration/SKILL.md) qualifies the actor, transfers the assignment and checks the result. The host supplies the permitted tool.                                                                                     |
| Which host tool can carry out the assignment with the required materials and permissions? | [Amp Execution](./amp-execution.md) and [Claude Code and Codex Execution](./claude-code-execution.md) map the assignment onto tools the session actually exposes. [Agent Skills](./agent-skills.md) covers installation and how to establish which skill the host loaded. |
| Which reviewer runs, and what must the published review cover?                            | [AGENTS.md](../../AGENTS.md#code-review-rules) selects the route for the host and [Code Review operations](./code-review.md) owns setup and invocation. [Review Instructions](../../REVIEW.md) defines the repository's reporting requirements.                           |

## Choose the installation

- **Loop Engineering alone.** The driver implements the approved plan directly. If project
  policy requires a delegated writer, the driver stops before editing and reports
  the unmet requirement. Loop defines plan review, implementation verification,
  pre-push and post-push review, including independence and recovery when a
  reviewer is unavailable.
- **Multiagent Orchestration alone.** Start from the caller's actual task.
  With no change-loop capability installed, the delegation matrix applies to
  standalone tasks by default. A qualified reader investigates a long log,
  the driver handles an exact lookup, and an eligible writer or reviewer
  takes the corresponding assignment. The caller supplies any required plan,
  approval or delivery workflow. Applicable conduct guidance still governs a
  substantive deliverable.
- **Both skills.** The compatibility baseline is
  [`ce2f59c`](https://github.com/axross/skills/commit/ce2f59cb7a14adaac4a7fc69d142f00e775614a7). At each Loop
  checkpoint, use the selected assignment and result once. Outside the change
  loop, host guidance decides who investigates or reviews. For example, a
  standalone request to review an existing PR follows the host’s review
  guidance and opens no change-loop checkpoint.

| Checkpoint                     | Required behavior with both installed                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Intake and investigation       | Loop identifies the tracked change, current phase, approval and grants. The [delegation matrix](../../skills/multiagent-orchestration/references/subagent-delegation.md#delegation-matrix) gives the driver exact lookups and a qualified reader large inputs with small conclusions. For standalone read-only work the host selects the route.                                                                                                                                                                                                                  |
| Plan review and approval       | [Plan review](../../skills/loop-engineering/references/plan-review.md) applies to substantive investigation, plan and design outputs before reliance. Review the exact current material in a fresh non-author context, initially up to three rounds per deliverable. Reuse valid current review evidence. Ordinary findings return to the driver. Human approval identifies the presented revision.                                                                                                                                                              |
| Implementation and integration | Qualify the writer separately. The driver implements when delegation is unavailable or disallowed, or the brief would exceed the diff. Send a Loop writer the approved plan first, verbatim, approval evidence, and the discussion at declared fidelity. Verify the writer's local commits and self-review and rerun the final check on the integrated diff. [Loop assignment](../../skills/loop-engineering/references/implementation-package.md#assignment) · [Assignment handoff](../../skills/multiagent-orchestration/references/implementation-package.md) |
| Pre-push review                | [Pre-push review](../../skills/loop-engineering/references/pre-push-review.md) applies before the first push after direct or delegated implementation unless project policy explicitly excludes it. Qualify a fresh reviewer separately for each round. Private findings go to the driver, initially for up to three rounds. An unavailable reviewer leaves an unmet gate. A draft may proceed with the gap disclosed only if project policy permits the exception and draft publication is separately authorized.                                               |
| Post-push review               | [Review workflow](../../skills/loop-engineering/references/review-workflow.md) selects the override or fallback and preserves the route on failure. When the route creates a child, [Multiagent Orchestration](../../skills/multiagent-orchestration/references/review-sessions.md) governs the brief, tool restrictions and cleanup. [Post-push review](../../skills/loop-engineering/references/post-push-review.md) verifies the reviewer or provider's own post against the request and material. The initial limit is four rounds.                          |
| Recovery and reporting         | Loop recovers the pending checkpoint, revision, grants, consumed rounds and effects, including an uncertain write. Its [phase reports](../../skills/loop-engineering/references/phase-reporting.md) state the status of plan, pre-push and post-push review. Multiagent distinguishes a partial contribution, separately owned work and transfer to a successor driver. It reports [model and effort certainty](../../skills/multiagent-orchestration/references/role-reporting.md#model-and-effort-certainty) per delegated role.                               |

At a [review limit](../../skills/loop-engineering/references/review-workflow.md#review-limits)
without convergence, the maintainer can request up to two further rounds
or accept the disclosed risks for the next step. Deferring publication leaves
[eligible local work](../../skills/loop-engineering/references/run-state-and-reporting.md#scoped-operation-grants)
in scope, including private review.

The [project entry](../../AGENTS.md) owns this repository's standing request,
GitHub delivery grant and host review overrides. [Claude Code](../../CLAUDE.md)
also requires the host-specific confirmations it describes. Branch governance,
delivery state and the ready gate continue to apply to the whole change.

<a id="github-boundary-integration"></a>

## Follow the state from issue to pull request

The tracking issue owns the approved plan. After draft publication the pull
request carries current execution and review state. [GitHub Delivery](./github-delivery.md#hand-state-over-to-the-pull-request)
owns that handover and the location of review evidence.
[GitHub Operation](../../skills/github-operation/SKILL.md) owns target identity,
body fidelity and read-back for each write.

<a id="stage-rollout-and-recover-existing-work"></a>

## Resume interrupted work

Read the recorded plan revision, branch, pending operation and verified
effects together. If draft creation may have succeeded, look for the pull
request before retrying. [Loop recovery](../../skills/loop-engineering/references/resuming-and-handoff.md#reconstructing-state)
identifies the state to reconstruct. [GitHub recovery](../../skills/github-operation/references/publication-and-recovery.md#recover-partial-or-unknown-outcomes)
explains how to establish the result of an uncertain write.

<a id="safeguards-checked-against-the-baseline"></a>
<a id="verification-scope"></a>
<a id="github-boundary-walkthroughs"></a>
<a id="combined-acceptance-matrix"></a>

For the checks and walkthroughs performed during the migration, see the
[migration at its recorded revision](https://github.com/axross/skills/blob/69a254dd6b368732a6f8a153f5826784b7df6746/docs/operations/loop-migration.md#verification-scope).
