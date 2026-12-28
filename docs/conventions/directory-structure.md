---
type: Architecture
title: Directory Structure
description: Where skill sources, installed copies, validators, and agent configuration live.
---

# Directory Structure

Edit distributable skills in their source directories. Agent hosts discover
the installed copies through their configured roots. Project documentation
and workflow helpers live outside both tiers.

## The Tree

```text
<root>
├── skills/<name>/SKILL.md       # editable distributable skill
│   ├── references/              # detail loaded when needed
│   └── scripts/                 # tools that ship with the skill, when present
├── .agents/skills/<name>/       # generated copy
├── .claude/skills/<name>        # symlink into .agents/skills/<name>/
├── .claude/agents/              # Claude Code agent definitions
├── .codex/agents/               # Codex agent definitions
├── site/                        # the website, a separate project
├── docs/                        # conventions and procedures
└── .github/workflows/           # repository workflows
```

`site/` introduces the skills and reads `skills/` only to check its pages.
[Website](../operations/website.md) describes it.

## The Two Skill Tiers

Every skill in this library is currently **distributable**. Edit its
`skills/<name>/SKILL.md` and any companion files in the same source
directory. Installation generates the files that agents read.

A **repository-local** skill encodes conventions that only apply to this
checkout. Commit it directly under the relevant skill root and edit it
there. The install CLI and `skills-lock.json` track distributable installs.
The repository-local tier is currently empty. When choosing a tier, use
`agent-skill-management`'s **Is the Material a Skill?** and **Choosing a
Tier**. Follow [Agent Skills](../operations/agent-skills.md) for installation,
refresh, and retirement.

## Where the Workflow Scripts Live

Repository workflows live under `.github/workflows/`. Their helper scripts
belong under `.github/scripts/`, outside the distributable skill roots.
[Verification Gates](./verification-gates.md) states which checks gate a
merge. [Claude CI Reviewer Controls](../operations/review-automation.md)
describes the review workflow and its safeguards.

## Where the Local Composite Actions Live

A local composite action keeps its definition and any private helpers and
shell tests together under `.github/actions/<name>/`.
[CI Actions](../operations/ci-actions.md) describes the repository's action
references and how maintainers verify changes to them.

## Both Installed Roots, and the Symlink Between Them

`.agents/skills/` holds the generated files for Codex.
`.claude/skills/<name>` points to the same copy so Claude Code reads the
same installed text. Keep each symlink through routine refreshes. Both roots
and `skills-lock.json` are tracked. Reinstalling from source replaces edits
made in either installed root.

The installed-copy check can compare the source through the symlink root to
show both drift and a broken symlink. See `agent-skill-management`'s
**Installed-Copy Drift Check** for the command and any repository-local
exemptions. [Development Setup](../operations/development-setup.md) lists the
repository gate and the optional checks available to authors.

## Where a Validator Lives

Put a validator in the skill whose users need it. For a source change,
run the source copy so the script under test matches the edit. In a
consuming repository, use the installed skill's tools and declared
dependencies.

For example, `skills/agent-skill-authoring/scripts/markdownlint/` contains
the protected Markdownlint runner, its rule profiles, and sample
configuration. `agent-skill-authoring` covers **Protected Markdownlint
Execution**, **Markdownlint Rule Coverage**, **Interpret AS001 and AS010**,
and **Interpreting Authoring Advisories**. Its consumer setup instructions
describe how to install the runner's dependencies. Its **Auditing and
Validation** topic also covers the offline link checker and the link
freshness checker. [Development Setup](../operations/development-setup.md#tools-shipped-with-skills)
distinguishes these tools from the repository format gate.

A validator earns its place when detection requires evidence beyond the
file being edited, such as comparing files, counting declarations, or
checking whether a target is reachable. Cite vendor documentation for
supported options so an option list in a script does not become a separate
source to maintain.

<a id="claudeagents-is-the-only-home-for-an-agent-definition"></a>

## Project agent definitions

The checkout holds separate definitions for each host. The skill installer
handles only skills. It leaves the roles in place and omits them from
`skills-lock.json`.

| Role         | Claude Code                                                              | Codex                                                                      |
| ------------ | ------------------------------------------------------------------------ | -------------------------------------------------------------------------- |
| Investigator | [`.claude/agents/investigator.md`](../../.claude/agents/investigator.md) | [`.codex/agents/investigator.toml`](../../.codex/agents/investigator.toml) |
| Implementer  | [`.claude/agents/implementer.md`](../../.claude/agents/implementer.md)   | [`.codex/agents/implementer.toml`](../../.codex/agents/implementer.toml)   |
| Reviewer     | [`.claude/agents/reviewer.md`](../../.claude/agents/reviewer.md)         | [`.codex/agents/reviewer.toml`](../../.codex/agents/reviewer.toml)         |

[Configured actors](../operations/development-workflow.md#configured-actors)
explains when each role qualifies and which permissions the parent controls.
