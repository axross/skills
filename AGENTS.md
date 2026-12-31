# AGENTS.md

## Project overview

**skills** is a distributable agent-skills library, written in Markdown with
JavaScript tooling. [README.md](./README.md) owns its catalog and links
[Development Setup](./docs/operations/development-setup.md) for its commands;
[docs/index.md](./docs/index.md) indexes project conventions and operations.
Claude Code and Codex use the same capability sources, not separate
host-specific skill libraries.

This repository's agent-comment marker is `<!-- ai-agent -->`. Its default
branch is `main`, which agents never push to
([Development Workflow](./docs/operations/development-workflow.md#before-a-plan-or-edit));
merging is left to the maintainer, `@axross`.

The governing copy of a named library skill is the one in this checkout's
`skills/<name>/` directory, not a personal copy or a stale installed one.

## Response Approach

Identify the intended checkout and read its scoped project entry. For every
top-level run, load `technical-grilling` and `adaptive-communication` first,
including for standalone read-only questions. Then load `software-development`
for project work, including delegated implementation.

A delegated locator lookup or ordinary review uses the assigned role's evidence,
limitations and escalation rules. For a standalone review criterion, the brief
may name its complete reference directly. Load the applicable bodies and
references of those first two skills when a child hands back a requested draft
or another substantive deliverable others will rely on, speaks to the human,
drives a change, or lacks sufficient role guidance. Reassess when the assignment
expands. For a decision the child cannot ask, use `adaptive-communication`
("Returning a Question You Cannot Ask") to return the decision and partial
results to the caller.

For a code or documentation change, even when the request names another
skill, an issue, or a continuation, identify the tracking target and load
`goal-driven-development` before drafting a change plan, assigning change work
or editing. It covers the first progress update, recovery of the pending phase,
plan approval, added scope and operation grants. Rules:

- The actor that owns a change MUST read
  [Rules for every change](./docs/operations/development-workflow.md#rules-for-every-change)
  before planning, assigning work, editing or resuming. Their values replace
  the defaults of `goal-driven-development`.
- An implementer takes its repository rules from its brief and the
  [commit section](./docs/operations/development-workflow.md#commit-messages-and-pull-request-titles).
- Every actor MUST read that section before writing a commit message or pull
  request title.

This file is the maintainer's standing request that every change run delegate
as `multiagent-orchestration` ("Delegation Matrix") sets out. Apply the matrix
at the change's checkpoints. The matrix grants no authorization. For a
standalone investigation or review, follow the active host's
[execution guidance](#host-and-delivery-routing). Rules:

- MUST read [README.md](./README.md) and the Development Setup guide it links
  before project commands. `software-development` owns the procedure when a
  command is undocumented.
- MUST read [docs/index.md](./docs/index.md) when a task depends on project
  terminology, concepts, or past decisions; follow only the relevant routes.

## Host and delivery routing

Select guidance from the actual session, not a directory's host name:

- **Claude Code and Codex:** consult
  [Claude Code Execution](./docs/operations/claude-code-execution.md) before
  choosing a question, waiting, working-tree, delegation, or investigation
  instrument, [Agent Sessions](./docs/operations/agent-sessions.md) for startup
  and host configuration, [Quality Hooks](./docs/operations/quality-hooks.md)
  for edit repair and blocking Stop checks,
  [Configured Actors](./docs/operations/development-workflow.md#configured-actors), and
  [Agent Skills](./docs/operations/agent-skills.md) with
  [Skill Portability](./docs/conventions/skill-portability.md) for the
  symlinked skill root and the metadata each host reads. For Claude Code,
  [CLAUDE.md](./CLAUDE.md) is the entry file for how the host meets the
  project's gates. Qualify capabilities in the actual host; do not substitute
  one host's APIs for another's.
- **GitHub:** load `github-operation` for reads and writes. Consult
  [GitHub Delivery](./docs/operations/github-delivery.md) before plan/state
  storage or publication, including its marker usage before reading or posting
  agent comments.

## Standing grant for GitHub delivery

When the maintainer, `@axross`, asks an agent to work on a change in
`axross/skills`, the following grant covers that change's tracking issue, one
topic branch and its pull request to `main`. [PR #825](https://github.com/axross/skills/pull/825)
for [issue #824](https://github.com/axross/skills/issues/824) introduced the
original grant for issue and draft delivery, CI, the Codex review route and PR
subscription. The maintainer’s merge of [PR #828](https://github.com/axross/skills/pull/828)
for [issue #823](https://github.com/axross/skills/issues/823) added the other
review routes and the scheduled fallback.

The maintainer’s merge into `main` of the PR closing
[#1091](https://github.com/axross/skills/issues/1091) introduced the Claude
GitHub App credential and the
[Claude CI exceptions](./docs/operations/agent-skills.md#index-of-active-entries).

The maintainer’s merge of [PR #1193](https://github.com/axross/skills/pull/1193)
adopted the text renamed for the v2 rebuild.

For **this revision**, which removes the Amp route, find the PR closing
[#1210](https://github.com/axross/skills/issues/1210). The maintainer’s merge of
that PR into `main` adopts the text.

At intake, before relying on an effect, and on resume, read this section from
the live default branch independently of the task checkout. Verify the
adopting PR merged into that branch, a distinguishable human act by the
maintainer adopted the text, and the grant text it landed matches the current
record. Apply `goal-driven-development` ("Authority for an effect").
If the PR is open, the text differs, or a shared login leaves adoption
ambiguous, identify the missing evidence and use only a separately verified
conversational grant for the affected operations. Delivery of this revision
itself relies on its conversational authorization.

- Create the tracking issue if needed, store its plan and review evidence, and
  update its title, body and delivery state. Assign the authenticated operator
  to the issue or PR the agent creates, preserving existing assignees.
- Once the plan is approved, commit on the topic branch. When the applicable
  gates permit publication, push normally, open and update its linked draft PR,
  publish required evidence, and run and inspect the existing CI checks for it.
  Push in-scope fixes, rerun affected checks, reply to findings with their
  dispositions and resolve eligible threads after a verified terminal reply.
  Dismissing a finding remains a human decision.
- Request only the [review route selected for the session](#code-review-rules)
  on that PR, within the remaining rounds of this repository's
  [four-round post-push cap](./docs/operations/development-workflow.md#post-push-round-cap).
  In Codex, post the dedicated marked `@codex review` comment for the hosted
  integration to consume its allocated review usage and publish its activity,
  review, findings or no-findings comment. In Claude Code, post the dedicated
  marked trigger from Code Review Rules to run the existing Actions review job with
  its configured Claude OAuth quota. The reviewer may use the Claude GitHub
  App token obtained via OpenID Connect to read review material and post only
  review comments and inline findings on that PR. The App may have broader
  permissions, including contents write.
- The authorized CI and review triggers may consume ordinary Actions minutes
  and usage billed to the existing provider account or counted against its
  quota. The existing job or reviewer may
  read this PR's diff and metadata and use the credentials already bound to that
  job for its configured purpose. Direct secret access is excluded.
- For pending machine results, subscribe to this PR's activity when available.
  **Only when no subscription route exists for the result**, this grant
  explicitly permits scheduling a bounded check-in for this PR. Unsubscribe
  or cancel the check-in at the applicable [waiting bound](./docs/operations/development-workflow.md#waiting)
  stop, including Ready, the round cap, the waiting bound or the end of the run.
  End the watch if the maintainer withdraws it. A declined watch creates
  no check-in. Honor any additional host opt-in,
  including [Claude Code's watching confirmation](./docs/operations/agent-skills.md#deviation--watching-conditioned-on-the-humans-confirmation).

The grant applies to new and resumed runs until the maintainer revokes or
narrows it. Each run advances only to ready or a documented
`goal-driven-development` stop. A narrower instruction for this change prevails.
Respect the active host's explicit-request and tool-use conditions. The grant
excludes merge, default-branch or force pushes, releases, deployments, manual
workflow dispatch, new credential bindings, changes to secrets, permissions,
settings or billing, other scheduling and unrelated targets.
This repository's [ready gate](./docs/operations/development-workflow.md#ready-gate)
remains the warrant for marking a PR ready.

## Code Review Rules

For every review, MUST read [REVIEW.md](./REVIEW.md) for the required project
checks and posted-report contract, and load `code-review` for methodology.
Where their posted-report instructions differ, REVIEW.md governs. Consult
[Code Review operations](./docs/operations/code-review.md) for the selected
provider's invocation and policy-delivery qualification; routing alone does
not establish provider consumption or compliant output.

For #1254 or any direct review, stop before either hosted trigger or CI review. Check
[the migration PR requirements](./docs/operations/code-review.md#check-the-migration-pr)
or [direct dispatch](./docs/operations/code-review.md#dispatch-a-direct-review)
before selecting a reviewer.

This repository's post-push review route is an override of the fallback in
`multiagent-orchestration` ("Fallback Child Assignment"), stated per host:

- **Claude Code:** In Claude Code sessions, use `@claude review` for post-push
  review on same-repository PRs targeting `main` by an owner, member,
  collaborator or Dependabot. For other PRs the route is unavailable.
- **Codex:** In Codex sessions, use `@codex review` for post-push review.

Each provider's setup, invocation and failure handling are in
[Code Review operations](./docs/operations/code-review.md).

## Direct PR review preparation

Direct review is inactive for ordinary delivery. Neither this proposal nor
the reviewer definitions grant authority. For #1254, stop before paid
operations or automation, including scheduled check-ins, even under the
standing grant.

For this migration and future direct delivery, the main agent delegates code,
tests and fixes to an implementer who returns local work. Only the main agent
pushes, opens the PR and starts a fresh independent reviewer on the same host.
The reviewer posts its own review. The main agent verifies it on GitHub.
Plan and pre-push reviews return privately and cannot satisfy post-push review.

Follow
[Code Review](./docs/operations/code-review.md#prepare-direct-pr-review)
for prerequisites, dispatch and rollout. Use
[Claude Code Execution](./docs/operations/claude-code-execution.md#isolate-a-direct-review)
for isolation and cleanup. Apply
[REVIEW.md](./REVIEW.md#proposed-direct-review-report) for checks and reporting,
[Development Workflow](./docs/operations/development-workflow.md#direct-review-completion-and-recovery)
for completion and recovery, and
[GitHub Delivery](./docs/operations/github-delivery.md#direct-review-records)
for authority, attribution and evidence.

## Skill maintenance

For skill changes, loading diagnostics or skill-acquisition safeguards, load
`agent-skill-management` and follow [Agent Skills](./docs/operations/agent-skills.md).
For a change under `skills/`, follow [CONTRIBUTING.md](./CONTRIBUTING.md),
including its checks before a pull request. For content and metadata changes,
also load `agent-skill-authoring`. Source, installed copies, symlinks, and
active loading have distinct evidence; their layout belongs to
[Directory Structure](./docs/conventions/directory-structure.md).
