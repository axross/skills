---
type: Definition
title: Glossary
description: Terms used across the skill library, its agent runtimes, and the repository's change workflow.
---

# Glossary

## Skills

**Agent skill** — a self-contained capability in the **skill format**, including a `SKILL.md` and its companion references, scripts, or assets.

**Skill format** — the [Agent Skills format](https://agentskills.io/home), which defines the `SKILL.md` frontmatter and the directory around it. Use `agent-skill-authoring`'s **Frontmatter and Naming** for required fields and discoverability.

**Distributable skill** — an **agent skill** designed to be installed in other projects. Its guidance works without access to this repository's files, commands, and layout.

**Repository-local skill** — an **agent skill** that encodes one repository's conventions and is committed and edited under that repository's **skill root**.

**Skill tier** — a skill's storage and maintenance model, either **distributable** or **repository-local**. Use `agent-skill-management`'s **Choosing a Tier** for the decision.

**Source root** — the directory holding editable distributable skill sources. Authors edit only this copy.

**Installed root** — a directory an **agent runtime** reads skill files from, directly or through symlinks.

**Skill root** — a source or installed directory that holds skills.

**Installed copy** — the generated copy of a **distributable skill** under an **installed root**. Refresh it from the source to change what an agent reads.

**Installed-copy drift** — a mismatch between an **installed copy** and its source.

**Skills lockfile** — the record of which distributable skills were installed and the version or content selected for each one.

**Reference file** — a companion document holding detail the skill directs an agent to read when the task needs it.

**Skill corpus** — the skill text under a particular **skill root**, taken together.

## Agent Runtimes

**Agent runtime** — the host that enumerates available skills, decides which to load, and makes their guidance available to the agent.

**Runtime skill catalog** — the inventory a runtime exposes for discovery, including each available skill's name and **skill description**.

**Skill discovery** — selecting applicable skills from the runtime catalog before reading their bodies. Installation makes a skill available. Discovery, loading, and actual use provide separate evidence.

**Skill description** — the frontmatter field that tells the runtime when to load a skill. This library puts its discovery cues at the start of that field and budgets at most 1,024 UTF-8 bytes per description. Use `agent-skill-authoring`'s **Description Writing** for the trigger and budget.

## Skill Authoring

**Portable Source Exception** — the allowance for a **distributable skill** to summarize another skill's rule when the owner may be absent. It names and defers to the owner's topic when available. Use `agent-skill-authoring`'s **Portable Source Exception** for the conditions.

**RFC 2119 obligation** — a rule expressed with an RFC 2119 requirement keyword. A count measures the matching written rules. Use `agent-skill-authoring`'s **Section Anatomy**, **Section and Bullet Hygiene**, and **Progressive Disclosure** when reviewing what the count represents and which text each use loads.

**Obligation burden** — the number of **RFC 2119 obligations** an agent is exposed to. Historical reports used a range from the selected skill entries alone to the entries and every reference. This estimates exposure rather than rule quality, compliance, or runtime token use.

## Verification

**Merge gate** — a required check that must pass before a change can merge. [Verification Gates](./conventions/verification-gates.md) identifies this repository's gate.

**Enforced-gate set** — the required merge checks considered together.

**Reporting tool** — a tool that reports observations such as counts, rankings, or routing outcomes outside the merge gate. Interpret the report in the scope the tool examined.

**Scheduled audit** — a read-only check scheduled against merged material. A scheduled workflow that writes issues or pull requests is a maintenance workflow.

**Failure demonstration** — evidence that a check detects the problem it claims to detect, obtained by exercising a case where that problem is present and observing the result.

## The Change Loop

**Change loop** — the repository process that takes a change from intake and plan review through implementation, verification, and a reviewed pull request. [Development Workflow](./operations/development-workflow.md) owns the phase gates, review limits, and how the maintainer may extend review or accept disclosed risk. `goal-driven-development` covers the underlying judgment in **What does each review establish?** and **When can review end?**.

**Plan-approval gate** — the point before implementation where the human approves the recorded plan revision after review.

**Plan review** — a private review of a substantive pre-approval deliverable, such as an investigation conclusion, plan, or design option, by someone in a fresh non-author context. The initial budget is three rounds per deliverable.

**Post-push review** — review of the opened pull request through the repository's selected route. The reviewer posts the result that provides completion evidence. The initial budget is four rounds. [Code Review](./operations/code-review.md) owns the provider arrangements and [Development Workflow](./operations/development-workflow.md) owns the transition to Ready.

**Plan amendment** — a separately approved plan changing another issue's approved plan. An amendment carries approval of the proposed changes only when it identifies the target's verified starting revision, quotes the replacements verbatim, and names the resulting revision. Otherwise the changed target plan needs separate approval. Use [Development Workflow](./operations/development-workflow.md) for the local procedure and [GitHub Delivery](./operations/github-delivery.md) for the recorded plan and archive boundary.

**Pre-push review** — a private review of the verified initial implementation by a fresh reviewer before the first push. The initial budget is three rounds. Findings go to the driver for disposition.

In historical records, read “advisory pre-flight” as **pre-push review** and
“phase-deliverable review” as **plan review**. Match “independent review” and
“external review” to the stage described in that record.

**Posted review** — a review published on a pull request. This repository's authored reports use **Important** and **Nit**, with different tiers for in-session assessment. See [the review policy](../REVIEW.md) and `code-review`'s **Two-Label Severity** for the mapping and provider arrangements.

**Severity floor** — the lowest tier allowed for a defined class of finding. `code-review`'s **Severity Definitions** and **Required Severity Floors** cover internal assessment. [The review policy](../REVIEW.md) supplies repository requirements.

**Do-not-report list** — the project policy's explicit exclusions from a **posted review**, such as formatting the merge gate already checks.

**Address round** — a pass of evaluating and addressing findings, followed by fresh review when required. [Development Workflow](./operations/development-workflow.md) owns the project-specific limits and dispositions.

**Agent-comment marker** — the fixed HTML comment on agent-authored GitHub comments. It distinguishes agent output from human input when they share an account. [GitHub Delivery](./operations/github-delivery.md) describes its use here.

## Repository Documents

**Working agreement** — the root [agent instructions](../AGENTS.md). It tells contributors which procedures and skills apply to their work.

## Historical Evaluation

The [archived glossary](https://github.com/axross/skills/blob/42795d63d857ea17367a5b28495066107f1db9eb/docs/glossary.md#skill-evaluation)
defines the probes, conditions, comparisons, and other terms in past
evaluation evidence. A past outcome and a current structural check answer
different questions.
