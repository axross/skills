---
name: technical-writing
description: Writing, tightening or reviewing software docs and pages, PRDs, specs, RFCs, design docs, plans, tracking issues, requirements, acceptance criteria ("refine this issue", "is this requirement testable", "how do I verify this is done") and doc collections. Reporting owns chat reports, GitHub skills creating issues. Except plans and criteria, excludes blogs, talks, newsletters, other published or personal work, marketing, fiction, non-software papers and non-software product guides. Project conventions govern UI markup, architectural wiring, module placement and test mechanics. Covers passive voice, first runbooks, stale links, missing answers, evidence, exports, OKF.
user-invocable: true
---

# Technical Writing

Order by engineers', reviewers' and operators' questions. Review by these rules, citing faulty passages.

Choose the part, then the rows matching the request. Open only their files. Never grep `./references`. Combine rows only if asked for both. When a task grows, read its new row before acting. `x` means `./references/x.md`.

- **Specify a change**: a plan, issue, requirement, criterion, or any part of a design doc or RFC
- **Maintain collections**: `docs/` pages, index, links, migration steps
- **Write or review**: any other document, even a living specification of current behavior

Defer extra skill/reference rules to skill authoring, chat, progress and completion to reporting, UI accessibility to design. Summarize to curb drift. If unowned, use these rules. Use [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html) keywords.

## Write or review

Plain English shows exceptions even in specs. Prose skips collections. Asked for one aspect ("shorten this sentence"), open its file alone:

- [reader knowledge, access, scope, prerequisites, self-containment, tutorial/how-to/reference/explanation mixes](./references/reader.md)
- [openings (runbook success, proposal decision, stakes, inaction cost), order, detail, concept timing](./references/structure.md)
- [headings](./references/headings.md)
- [paragraphs, transitions, drafting, cutting, next question](./references/passages.md)
- [writing links](./references/doc-links.md)
- [accessibility](./references/accessibility.md)
- [duplicate text, owner, review date](./references/doc-upkeep.md)
- [before publishing](./references/publishing.md)
- [wordy, unclear sentences: actors, tense, sequence, verbs, filler, colon labels, pronouns](./references/sentences.md)
- [terms and acronyms in a text](./references/terms.md)
- [tone, blame, inclusion, dates, units](./references/tone.md)
- [hard words, CEFR C1 cap, exemptions](./references/vocabulary.md)
- [steps, choices, results, lists, tables, leads](./references/lists.md)
- [code setup/output, commands, literals, UI labels, fence languages](./references/code.md)
- [Mermaid, diagram prose, images, captions, alt text, color](./references/visuals.md)

Text changed in `docs/` also takes a collection row and its check. Writing or fully reviewing a passage: `passages`, `sentences`, `terms`, `tone`, `vocabulary`, contents' rows; a new section adds `headings`, `structure`. A whole document: all those, `reader`, `accessibility`, `doc-upkeep`, `publishing`.

## Specify a change

A plan speaks from the beneficiary's viewpoint, naming no incidental implementation detail. These files suffice for plans, tables and steps included. Plan rules beat writing rules, except for a design doc's or RFC's opening, order and Summary lead.

One file answers these:

- [how long or detailed a plan should be, vague claims](./references/plan-wording.md)
- [whether a plan needs a section](./references/sections.md); order, nesting or omissions add [template](./references/template.md)

Rows below also open `plan-wording`:

- [one acceptance criterion, tracing](./references/criterion.md); a list adds [states, unaffected, size, repeats](./references/criteria-list.md)
- [one functional requirement](./references/requirement.md); the section adds [flow, empty/error/edge states, order](./references/coverage.md)
- [Goals and Non-goals](./references/goals.md)
- [Background](./references/background.md)
- [assumptions, open questions, risks, mitigations](./references/assumptions.md)
- [Summary or Todo](./references/summary-todo.md)
- [UI design: hierarchy, states, accessibility, responsive, copy, choices, mockups](./references/ui-design.md)
- [system design, data flow, shared state, alternatives](./references/system-design.md)
- [non-functional requirement: performance, scale, security, reliability](./references/limits.md)
- [how to verify: steps, bug reproduction, coverage, gates, external evidence](./references/verification.md)
- [path/snippet exceptions, removing implementation detail, beneficiary rationale](./references/examples.md)
- whole plan or issue: `template`, `sections`, its sections' rows
- only the style of an existing plan, or part of a design doc or RFC, even one sentence: `plan-wording`, its section's row if any, [exceptions](./references/exceptions.md), writing files for what is asked
- whole design doc or RFC: whole-document files, `sections`, `exceptions`, its sections' rows

## Maintain collections

Keep current behavior, constraints, procedures and exceptions findable. Plans give intent. Git commits and PRs log changes and checks. Check routes. Edits break links. `docs/` is the docs root.

- [new collection: first index or guide](./references/start.md): with `page-format`, `page-types`, `indexes`
- [adding, changing, splitting, merging, retiring answers, first guides](./references/placing.md)
- judging the whole collection: [assess](./references/assess.md), `page-format`, `page-types`, `placing`, `links`, `route`; if present, `indexes`, `evidence`, `glossary`, `operations`, `diagrams`
- [migrating, even a valid bundle or only its steps](./references/migration.md): judging's files, `indexes`, `upkeep`
- [links: callers, paths, fragments, IDs, citations, exports](./references/links.md); a moved page, renamed heading or stale link adds [route](./references/route.md)
- [format or metadata only](./references/page-format.md)
- [approval or export evidence](./references/evidence.md)
- [pre-plan: a change may make pages wrong](./references/upkeep.md)
- [procedures, permissions, project rules, choices, guarantees, boundaries, contributors](./references/operations.md)
- [page type](./references/page-types.md), [index](./references/indexes.md), [glossary](./references/glossary.md)
- [where a collection's diagram goes, offline](./references/diagrams.md), with `visuals`

Any page edit, new collection, migration or judging also opens [setup](./references/check-setup.md) and its format's check, even if you can't run it:

- plain pages: [check-focused](./references/check-focused.md)
- OKF root, adoption or new OKF metadata: [check-docs](./references/check-docs.md), [check-root](./references/check-root.md)
- export: `check-docs`, [check-export](./references/check-export.md)
