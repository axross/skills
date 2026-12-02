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

This file is the maintainer's standing request that every change run delegate as
Loop Engineering's
[delegation matrix](./skills/loop-engineering/references/subagent-delegation.md#delegation-matrix)
sets out; the matrix grants no authorization.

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
topic branch and its pull request to `main`. The adoption evidence is the
maintainer's merge of the pull request closing
[#824](https://github.com/axross/skills/issues/824). At intake, before relying
on the grant for an effect, and on resume, read this record on the current
default branch and verify that a distinguishable human act adopted its current
text under [Scoped Operation Grants](./skills/loop-engineering/references/run-state-and-reporting.md#scoped-operation-grants).
An unmerged proposal or an indistinguishable shared account supplies no grant.
Delivery of the adopting change itself relies on its conversational authorization.

- Create the tracking issue if needed, store its plan and review evidence, and
  update its title, body and delivery state. Assign the authenticated operator
  to the issue or PR the agent creates, preserving existing assignees.
- Once the plan is approved and the applicable gates permit publication, push
  commits normally to the topic branch, open and update its linked draft PR,
  publish required evidence, and run and inspect the existing CI checks for it.
  Push in-scope fixes, rerun affected checks, reply to findings with their
  dispositions and resolve eligible threads after a verified terminal reply.
  Dismissing a finding remains a human decision.
- In Codex sessions, post the dedicated marked `@codex review` comment on
  that PR. This authorizes the configured hosted reviewer to read the PR material,
  consume its ordinary allocated review usage and publish its activity, review,
  findings or no-findings comment there. Request only the rounds remaining in
  Loop's four-round post-push limit, including fresh review after fixes. Other
  reviewer routes need their own authority.

The grant applies to new and resumed runs until the maintainer revokes or
narrows it. Each run advances only to ready or a documented Loop stop. A
narrower instruction for this change prevails. Respect the active host's
explicit-request and tool-use conditions. The grant excludes merge,
default-branch or force pushes, releases, deployments, settings, secrets,
scheduling, spending changes and unrelated targets.

Where Loop's Waiting Bound calls for an available PR activity subscription,
the grant covers subscribing to this PR and unsubscribing at the prescribed
stop. Obtain any separate opt-in required by the active host, including
[Claude Code's watching confirmation](./docs/operations/agent-skills.md#deviation--watching-conditioned-on-the-humans-confirmation).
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
