# AGENTS.md

## Project overview

**skills** is a distributable agent-skills library, written in Markdown with
JavaScript tooling. [README.md](./README.md) owns its catalog and links
[Development Setup](./docs/operations/development-setup.md) for its commands;
[docs/index.md](./docs/index.md) indexes project conventions and operations.
Claude Code, Codex, and Amp use the same capability sources, not separate
host-specific skill libraries.

This repository's agent-comment marker is `<!-- ai-agent -->`. Its default
branch is `main`, which agents never push to
([Delivery Defaults](./skills/loop-engineering/references/phase-progression.md#delivery-defaults));
merging is left to the maintainer, `@axross`.

## Response Approach

Identify the intended checkout and read its scoped project entry. For every
top-level run, load [Professional Behavior](./skills/professional-behavior/SKILL.md)
first, including for standalone read-only questions. Load
[Software Development](./skills/software-development/SKILL.md) for project work,
including delegated implementation.

A delegated locator lookup or ordinary review uses the assigned role's evidence,
limitations and escalation rules. For a standalone review criterion, the brief
may name its complete reference directly. Load the applicable Professional
Behavior body and references when a child hands back a requested draft or another
substantive deliverable others will rely on, speaks to the human, drives a
change, or lacks sufficient role guidance.
Reassess when the assignment expands. For a decision the child cannot ask,
use [Asking the Human](./skills/professional-behavior/references/asking-the-human.md)
to return the decision and partial results to the caller.

For a code or documentation change, even when the request names another
skill, an issue, or a continuation, identify the tracking target and load
[Loop Engineering](./skills/loop-engineering/SKILL.md) before drafting a
change plan, assigning change work or editing. Its
[intake](./skills/loop-engineering/references/phase-progression.md#intake-and-defaults)
owns the first progress update, recovery of the pending phase, plan approval,
added scope and operation grants;
[Development Workflow](./docs/operations/development-workflow.md) records this
repository's gates, and [GitHub Delivery](./docs/operations/github-delivery.md)
owns where plan and delivery state are stored.

Load [Multiagent Orchestration](./skills/multiagent-orchestration/SKILL.md)
when selecting or coordinating actors, including for read-only assignments.
This file is the maintainer's standing request that every change run delegate
as its [delegation matrix](./skills/multiagent-orchestration/references/subagent-delegation.md#delegation-matrix)
sets out. The matrix grants no authorization. For a Loop-managed change, qualify each
assignment at its selected checkpoint. For a standalone review, qualify the
assignment as a standalone task under Multiagent Orchestration’s
[Checkpoint Qualification](./skills/multiagent-orchestration/references/subagent-delegation.md#checkpoint-qualification).
Use the selected review route once per requested assessment.

- MUST read [README.md](./README.md) and the
  [Development Setup](./docs/operations/development-setup.md) guide it links
  before project commands. Software Development owns the procedure when a
  command is undocumented.
- MUST read [docs/index.md](./docs/index.md) when a task depends on project
  terminology, concepts, or past decisions; follow only the relevant routes.

## Host and delivery routing

Select guidance from the actual session, not a directory's host name:

- **Amp:** consult [Amp Execution](./docs/operations/amp-execution.md) before
  choosing execution, delegation, waiting, or recovery tools. Current tool
  contracts determine availability and permitted purposes.
- **Claude Code and Codex:** consult
  [Claude Code Execution](./docs/operations/claude-code-execution.md) before
  choosing a question, waiting, working-tree, delegation, or investigation
  instrument, [Agent Sessions](./docs/operations/agent-sessions.md) for startup
  and host configuration, [Quality Hooks](./docs/operations/quality-hooks.md)
  for edit repair and blocking Stop checks, [Development Workflow](./docs/operations/development-workflow.md)
  for configured actors, and
  [Agent Skills](./docs/operations/agent-skills.md) with
  [Skill Portability](./docs/conventions/skill-portability.md) for the
  symlinked skill root and the metadata each host reads. For Claude Code,
  [CLAUDE.md](./CLAUDE.md) is the entry file for how the host meets the
  project's gates. Qualify capabilities in the actual host; do not substitute
  Amp APIs for another host's operations.
- **GitHub:** load [GitHub Operation](./skills/github-operation/SKILL.md) for
  reads and writes. Consult [GitHub Delivery](./docs/operations/github-delivery.md)
  before plan/state storage or publication, including its marker usage
  before reading or posting agent comments.

## Standing grant for GitHub delivery

When the maintainer, `@axross`, asks an agent to work on a change in
`axross/skills`, the following grant covers that change's tracking issue, one
topic branch and its pull request to `main`. [PR #825](https://github.com/axross/skills/pull/825)
for [issue #824](https://github.com/axross/skills/issues/824) introduced the
original grant for issue and draft delivery, CI, the Codex review route and PR
subscription. The maintainer’s merge of [PR #828](https://github.com/axross/skills/pull/828)
for [issue #823](https://github.com/axross/skills/issues/823) added the other
review routes and the scheduled fallback.

For **this revision**, find the rollout PR linked as `Part of #773` from
[issue #773](https://github.com/axross/skills/issues/773). Its diff supplies
the built-in job token to the Claude review workflow and names that credential
in this grant. The maintainer’s merge of that PR into `main` adopts the
credential change for the Claude Code route.

At intake, before relying on an effect, and on resume, read this section from
the live default branch independently of the task checkout. Verify the
adopting PR merged into that branch, a distinguishable human act by the
maintainer adopted the text, and the grant text it landed matches the current
record. Apply [Scoped Operation Grants](./skills/loop-engineering/references/run-state-and-reporting.md#scoped-operation-grants).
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
  on that PR, within the remaining rounds of Loop's four-round post-push cap.
  In Codex, post the dedicated marked `@codex review` comment for the hosted
  integration to consume its allocated review usage and publish its activity,
  review, findings or no-findings comment. In Claude Code, post the dedicated
  marked trigger from Code Review Rules to run the existing Actions review job with
  its configured Claude OAuth quota. The reviewer uses the repository’s Actions
  job token (`GITHUB_TOKEN`) to read contents and post inline findings and its
  summary with `pull-requests: write`. In Amp, start a fresh qualified review
  child thread for each round, using the configured Amp usage and its permitted
  GitHub identity to publish an attributed, non-gating review.
- The authorized CI and review triggers may consume ordinary Actions minutes
  and usage billed to the existing provider account or counted against its
  quota. The existing job or reviewer may
  read this PR's diff and metadata and use the credentials already bound to that
  job for its configured purpose. Direct secret access is excluded.
- For pending machine results, subscribe to this PR's activity when available.
  **Only when no subscription route exists for the result**, this grant
  explicitly permits scheduling a bounded check-in for this PR. Unsubscribe
  or cancel the check-in at the applicable [Waiting Bound](./skills/loop-engineering/references/post-push-review.md#waiting-bound)
  stop, including Ready, the round cap, the waiting bound or the end of the run.
  End the watch if the maintainer withdraws it. A declined watch creates
  no check-in. Honor any additional host opt-in,
  including [Claude Code's watching confirmation](./docs/operations/agent-skills.md#deviation--watching-conditioned-on-the-humans-confirmation).

The grant applies to new and resumed runs until the maintainer revokes or
narrows it. Each run advances only to ready or a documented Loop stop. A
narrower instruction for this change prevails. Respect the active host's
explicit-request and tool-use conditions. The grant excludes merge,
default-branch or force pushes, releases, deployments, manual workflow
dispatch, new credential bindings, changes to secrets, permissions, settings
or billing, other scheduling and unrelated targets.
Loop's
[ready gate](./skills/loop-engineering/references/post-push-review.md#ready-gate)
remains the warrant for marking a PR ready.

## Code Review Rules

For every review, MUST read [REVIEW.md](./REVIEW.md) for the required project
checks and posted-report contract, and load
[Code Review](./skills/code-review/SKILL.md) for methodology. Where their
posted-report instructions differ, REVIEW.md governs. Consult
[Code Review operations](./docs/operations/code-review.md) for the selected
provider's invocation and policy-delivery qualification; routing alone does
not establish provider consumption or compliant output.

This repository's post-push review route is an override of the
[fallback](./skills/loop-engineering/references/review-workflow.md#post-push-review-route),
stated per host:

- **Claude Code:** In Claude Code sessions, use `@claude review` for post-push
  review.
- **Codex:** In Codex sessions, use `@codex review` for post-push review.
- **Amp:** In Amp sessions, start a fresh review child thread for post-push
  review.

Each provider's setup, invocation and failure handling are in
[Code Review operations](./docs/operations/code-review.md).

## Skill maintenance

For skill changes, loading diagnostics or skill-acquisition safeguards, load
[Agent Skill Management](./skills/agent-skill-management/SKILL.md) and follow
[Agent Skills](./docs/operations/agent-skills.md). For content and metadata
changes, also load [Agent Skill Authoring](./skills/agent-skill-authoring/SKILL.md).
Source, installed copies, symlinks, and active loading have distinct evidence;
their layout belongs to [Directory Structure](./docs/conventions/directory-structure.md).
