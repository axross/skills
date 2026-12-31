---
type: Architecture
title: Development Loop Responsibilities
description: Which source owns change-loop decisions, how a host executes them and where GitHub stores recoverable state.
---

<a id="loop-migration"></a>

# Development Loop Responsibilities

Several sources share the work of a change. For example, when a review is
pending, [Development Workflow](./development-workflow.md) says what result
satisfies the gate. The session's host selects the reviewer. GitHub holds the
request and the response that a maintainer can inspect when resuming the change.

<a id="ownership-and-migration-status"></a>
<a id="source-topic-map"></a>
<a id="entry-and-planning"></a>
<a id="execution-and-materials"></a>
<a id="review-recovery-and-storage"></a>
<a id="combined-entry-integration"></a>

## Find the owner of a change

Each question has one governing source:

- **What makes a plan approved, and what evidence admits a transition?**
  `goal-driven-development` defines the portable judgment and evidence.
  [Development Workflow](./development-workflow.md#rules-for-every-change)
  selects this repository's gates, and its values replace the skill's defaults.
- **How does a contributor prepare a plan or ask for a decision?**
  `technical-writing` owns the plan's structure, and
  [The canonical plan](./development-workflow.md#the-canonical-plan) fixes its
  format here. `technical-grilling` covers how to design the question.
  `adaptive-communication` covers how to ask it and attribute the answer to the
  person who gave it.
- **Who investigates, implements or reviews, and what passes between actors?**
  `multiagent-orchestration` qualifies the actor, transfers the assignment and
  checks the result. The host supplies the permitted tool.
- **Which host tool can carry out the assignment with the required materials and
  permissions?** [Claude Code and Codex Execution](./claude-code-execution.md)
  maps the assignment to tools the session exposes.
  [Agent Skills](./agent-skills.md) covers installation and how to establish
  which skill the host loaded.
- **Which reviewer runs, and what must the published review cover?**
  [AGENTS.md](../../AGENTS.md#code-review-rules) selects the route for the host.
  [Code Review operations](./code-review.md) owns setup and invocation, and
  [Review Instructions](../../REVIEW.md) defines the reporting requirements.
- **How is a commit message or a pull request title written?**
  [Commit messages and pull request titles](./development-workflow.md#commit-messages-and-pull-request-titles)
  owns the format and the check.

## Choose the installation

This repository uses both skills below. Each choice of installation works as
follows:

- **`goal-driven-development` alone.** The driver implements the approved plan
  directly. If project policy requires a delegated writer, the driver stops
  before editing and reports the unmet requirement. The skill still covers plan
  review, verification, pre-push review and post-push review, including
  independence and recovery when a reviewer is unavailable.
- **`multiagent-orchestration` alone.** Start from the caller's actual task. The
  delegation matrix applies to standalone tasks:
  - A qualified reader investigates a long log.
  - The driver handles an exact lookup.
  - An eligible writer or reviewer takes the matching assignment.

  The caller supplies any required plan, approval or delivery workflow.
  `technical-grilling` still governs the review of a substantive deliverable.

- **Both skills.** Install both from the same revision of this library, so that
  they fit together. At each checkpoint of a change, use the selected assignment
  and its result once. Outside a change, host guidance decides who investigates
  or reviews. For example, a standalone request to review an existing pull
  request follows the host's review guidance and opens no checkpoint.

With both installed, each checkpoint works as follows:

- **Intake and investigation.** `goal-driven-development` identifies the tracked
  change, its phase, approval and grants. The matrix gives the driver exact
  lookups, and gives a qualified reader large inputs with small conclusions. For
  standalone read-only work the host selects the route.
- **Plan review and approval.** Review every substantive investigation, plan and
  design output before anyone relies on it. Human approval identifies the
  presented revision. [Review gates and limits](./development-workflow.md#review-gates-and-limits)
  holds the round count.
- **Implementation and integration.** Qualify the writer separately. Send it:
  - the approved plan, first and verbatim
  - the approval evidence
  - the discussion at a declared fidelity
  - the
    [rules that bind an implementer](./development-workflow.md#rules-that-bind-an-implementer)

  Verify its local commits and self-review, and rerun the final check on the
  integrated diff. Follow [Delegation](./development-workflow.md#delegation)
  for implementation and fixes. For #1254 and future direct delivery, the
  main agent receives local work from the implementer, then pushes and opens
  the PR under the applicable gates.

- **Pre-push review.** Qualify a fresh reviewer for each round. Private findings
  go to the driver. [Pre-push review](./development-workflow.md#pre-push-review)
  holds the gate, the last-round exception and the draft exception.
- **Post-push review.** [Post-push review](./development-workflow.md#post-push-review)
  and [Review completion evidence](./development-workflow.md#review-completion-evidence)
  hold the gate and the proof that the reviewer posted its own result.
  For direct reviews, use
  [Direct review completion and recovery](./development-workflow.md#direct-review-completion-and-recovery)
  for positive coverage evidence and the project budget. When the route
  creates a child, `multiagent-orchestration` governs the brief, the tool
  restrictions and the cleanup.
- **Recovery and reporting.** `goal-driven-development` recovers the pending
  checkpoint, revision, grants, consumed rounds and effects, an uncertain write
  included. Its reports state the status of all three reviews.
  `multiagent-orchestration` distinguishes:
  - a partial contribution
  - separately owned work
  - a transfer to a successor

  That skill also reports how certain the model and effort of each delegated role
  are.

At a review limit without convergence, a human decides.
[Decision at a limit](./development-workflow.md#decision-at-a-limit) says who and
what the choices are. Deferring publication leaves eligible local work in scope,
private review included.

The [project entry](../../AGENTS.md) owns this repository's standing request to
delegate, the GitHub delivery grant and the review route for each host.
[Claude Code](../../CLAUDE.md) also requires the confirmations it describes. The
branch rules, the delivery state and the
[ready gate](./development-workflow.md#ready-gate) apply to the whole change.

<a id="github-boundary-integration"></a>

## Follow the state from issue to pull request

The tracking issue owns the approved plan. After draft publication the pull
request carries current execution and review state. [GitHub Delivery](./github-delivery.md#hand-state-over-to-the-pull-request)
owns that handover and the location of review evidence. `github-operation` owns
target identity, body fidelity and read-back for each write.

<a id="stage-rollout-and-recover-existing-work"></a>

## Resume interrupted work

Read the recorded plan revision, branch, pending operation and verified effects
together. If draft creation may have succeeded, look for the pull request before
retrying. `goal-driven-development` ("How can work resume?") identifies the
state to reconstruct, and
[Recovery at a pending gate](./development-workflow.md#recovery-at-a-pending-gate)
adds the local rules. `github-operation` ("Recover Partial or Unknown Outcomes")
explains how to establish the result of an uncertain write.

<a id="safeguards-checked-against-the-baseline"></a>
<a id="verification-scope"></a>
<a id="github-boundary-walkthroughs"></a>
<a id="combined-acceptance-matrix"></a>

For the checks and walkthroughs performed during the migration, see the
[migration at its recorded revision](https://github.com/axross/skills/blob/69a254dd6b368732a6f8a153f5826784b7df6746/docs/operations/loop-migration.md#verification-scope).
