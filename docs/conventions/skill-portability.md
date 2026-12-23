---
type: Convention
title: Skill Portability
description: Constraints on distributable skill content, host configuration, and dependency changes.
---

# Skill Portability

Every skill here is distributable. A consumer should be able to install a
skill on its own and use it without this repository's files, layout, or
project commands. Use `agent-skill-authoring`'s **Scoping and MECE**,
**Cross-Referencing and Discovery**, and **Portable Source Exception** for
the bounds of a portable rule, and `agent-skill-management`'s **Is the
Material a Skill?** and **Choosing a Tier** when placing guidance.

## What a Skill Deliberately Does Not Carry

The active host determines instruction precedence and available tools.
A distributable skill MUST leave that ordering to the host. Project entry
guidance explains how to apply the actual hierarchy. Calling a higher-level
instruction generic framing leaves its priority where the host placed it.

The project's gates apply within that hierarchy and the tool's usage
conditions. Here they include human approval before edits, required
verification, independent reviews, and the evidence required to mark a pull
request Ready. Report any gate a higher-priority instruction or tool
condition makes impossible as unmet. [Development Workflow](../operations/development-workflow.md)
owns these gates and how injected instructions affect them. Such an
instruction can constrain how a task runs. Its presence leaves applicable
gates and stopping limits in force. `goal-driven-development`'s **Who may
act?** and **Which results can you wait for?** cover the portable judgment.

A skill may still state exactly two things about an injected instruction,
without naming a host tool or ranking instruction sources: that it constrains
mechanics and never skips or relaxes one of the skill's gates, and that it does
not extend the skill's own stop conditions. They are allowed because a skill
installed alone may have no project guidance beside it to keep an injected
instruction from being read as waiving its gates or moving its stops.

For independent review of non-code deliverables, use `technical-grilling`'s
**Reviewing Deliverables**. That review can apply to read-only work. Use
`adaptive-communication` for asking and reporting. Host guidance decides
which tools an agent may use for questions, waiting, and delegation.

[Claude Code Execution](../operations/claude-code-execution.md) and
[Amp Execution](../operations/amp-execution.md) describe host-specific
mechanics. This repository's [Claude Code instructions](../../CLAUDE.md)
import the [working agreement](../../AGENTS.md). The shared
[session-start reminder](../../.claude/hooks/session-start.sh) points to
that agreement. [Agent Sessions](../operations/agent-sessions.md#the-session-start-hook)
describes how startup reaches it. [GitHub Delivery](../operations/github-delivery.md)
owns the repository's operation-grant records and evidence.

## The Description Byte Cap and Codex's Truncation

Each skill carries Claude Code's `user-invocable` field. All hosts that
discover skills by description get their selection cue from
`description`. A host-specific `when_to_use` field would hide that cue
from hosts that ignore it.

Keep the decoded UTF-8 description within this library's 1,024-byte cap and
put the trigger first. Codex uses the name and description for discovery and
may shorten the catalog it supplies to the model when its description budget
is limited. A cue buried at the end can disappear. See
`agent-skill-authoring`'s **Frontmatter and Naming**, **Description Writing**,
and **Interpret AS001 and AS010**. AS001 is part of the distributed
Markdownlint checker. [Development Setup](../operations/development-setup.md)
identifies the checks this repository runs.

The link freshness utility needs network access for a live run. Its
`--dry-run` mode inventories the URLs without fetching them when the host
restricts network access. Use `agent-skill-authoring`'s **Auditing and
Validation** for the tool.

## Configuration Surfaces That Fail Globally

A shared configuration edit can change what a host loads or what the
formatter checks. Refresh the owning tool's official documentation before
changing these surfaces:

- `SKILL.md` frontmatter controls discovery for that skill. A malformed
  field can prevent loading or change how one host handles invocation.
- `.claude/settings*.json`, `.codex/hooks.json`, and the hooks under
  `.claude/hooks/` set session behavior or checks for many contributors at
  once.
- `.prettierrc.json` and `.prettierignore` change formatting or formatter
  coverage across the repository, including skill files.

## Adding a Dependency

Treat a dependency change as a supply-chain decision.
[Development Workflow](../operations/development-workflow.md) recommends
human review in addition to post-push review for these changes. Inspect the
resolved graph and any lifecycle hooks, exercise a clean consumer installation
with scripts disabled when qualifying a shipped dependency, and record the
dependency delta and the reviewer's decision in the pull request.

Most bundled validators use Node's standard library. The protected
Markdownlint runner ships as a private package with
`agent-skill-authoring`. Install it outside this repository, as
[Development Setup](../operations/development-setup.md#tools-shipped-with-skills)
describes. The loaded Markdownlint and CLI2 graph includes parsing and
configuration packages. On an upgrade, check whether the runner still works
offline after installation and keeps its warning and exit behavior.

## Fast-Moving Dependencies

| Dependency                        | Refresh the official documentation before changing                               |
| --------------------------------- | -------------------------------------------------------------------------------- |
| Claude Code or Codex              | Skill discovery, metadata and invocation, settings, hooks, or tool configuration |
| Prettier                          | Formatter configuration, exclusions, or command behavior                         |
| Distributed Markdownlint and CLI2 | Consumer setup, runner configuration, supported rules, or suppression syntax     |
