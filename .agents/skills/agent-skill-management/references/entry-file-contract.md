# Agent entry-file contract

An always-loaded project entry file can preserve an outdated rule after its skill changes. A project entry audit or rewrite separates local values and people from reusable rules.

## What an entry file carries

The six items below separate project routing (1) from canonical lines with placeholders (2–6). The marker is the fixed string identifying agent comments. The delegation matrix divides work between driver and delegates.

**Example:**

> 2a. Load `<conduct capability>` first in every top-level run, including read-only questions; load `<development capability>` for project work.
>
> 2b. MUST read `[README](<link>)` and the setup guide it links before project commands; read `[<doc index>](<link>)` when a task depends on project terminology, concepts or past decisions.
>
> 3\. This repository's agent-comment marker is `<marker>`.
>
> 4\. Its default branch is `<default branch>`, which agents never push to (`<delivery-defaults topic>` in `<change-loop capability>`);
>
> 5\. merging is left to `<merging human>`.
>
> 6\. This file is the maintainer's standing request that every change run delegate as `<delegation topic>` in `<actor-orchestration capability>` sets out; the matrix grants no authorization.

Conduct covers uncertainty, questions and reporting. Development covers project work.

**Guidelines:**

- MUST route by task (1) and use the canonical lines for bootstrap (2), marker (3), default branch and deferred push rule (4), merging human (5) and standing delegation request for changes (6), subject to the exceptions below.
- MUST use project values and keep 3–5 together as one passage. MUST retain every element when adding detail.
- MAY add project detail to a canonical line.
- MAY omit the conduct or development clause if its capability is absent.
- MUST state the default-branch rule plainly without a change loop. MUST omit the standing request without actor orchestration.
- MUST NOT otherwise restate loaded skill rules. Route by skill and topic per `agent-skill-authoring` on cross-referencing.
- MUST NOT link to a skill or its files. Paths can change.

## What every session pays for

Every session loads the applicable entry files at launch. Claude Code [expands `@` imports then](https://code.claude.com/docs/en/memory), so imports save nothing. A reader who finds half a subject may miss the rest.

**Guidelines:**

- MUST consult `agent-skill-authoring` ("Progressive Disclosure") on tree-shaking for whole-file judgments. Without it apply these rules and report open cases.
- MUST keep loaded skill rules with their owners. Route recorded exceptions as [Changes to installed rules](./installed-rule-changes.md#distinguish-addition-exception-and-proposal) specifies.
- MUST keep in the entry file the items above, text every session needs and safeguards whose omission could cause harm before readers reach the proposed destination. This applies to new and existing text.
- MUST also keep new or existing text on a subject about as short in full as its replacement cue unless a document the file already routes to covers that subject.
- MUST place other added task-specific text (rules, commands or background) in docs, an existing repository-local skill owning the subject or scoped instructions. Leave a cue saying when to read it unless every project host loads it before action.
- MUST move the rest of any existing section on that subject with it and report the move. Leave required text and anything some readers would miss at the destination in the entry file.
- MUST apply the same placement rules to other existing task-specific text when asked to trim, with a cue saying when to read it. Otherwise report and leave it since restructuring needs separate agreement.
- MUST NOT delete text to save a read.
