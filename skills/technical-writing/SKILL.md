---
name: technical-writing
description: Writing, editing or reviewing software docs, PRDs, specs, RFCs, design docs, delivery plans, tracking issues, requirements, acceptance criteria ("refine this issue", "is this requirement testable", "how do I verify this is done") and doc collections. Reporting owns chat reports. Except plans and criteria, excludes blogs, talks, newsletters, other published or personal work, marketing, fiction, non-software papers and non-software product guides. Project conventions govern UI markup, architectural wiring, module placement and test mechanics. Covers manuals, wordiness, passive voice, first runbooks, stale links, missing answers, bookmarks, evidence, exports, OKF migration.
user-invocable: true
---

# Technical Writing

Order by engineers', reviewers' and operators' questions. Review by these rules, citing faulty passages.

Read only what matching rows name, combining several. As a task grows into another row, read it before acting. `x` means `./references/x.md`.

A living description of current behavior is a document; a specification of a change is a plan. Plan rules beat writing rules, except for a design doc's or RFC's opening, order and Summary lead.

Defer extra skill/reference rules to skill authoring, chat, progress and completion to reporting, UI accessibility to design. Summarize to curb drift. If unowned, use these rules. Use [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html) keywords.

## Write or review

Plain English shows exceptions even in specs. Prose skips collections. A plan uses these only to improve sentences or layout, with [exceptions for plans](./references/exceptions.md).

- [reader knowledge/access, scope gaps, prerequisites, self-containment, tutorial/how-to/reference/explanation, split/label mixes](./references/reader.md)
- [openings (runbook success/prerequisites, proposal decision, stakes, inaction cost), order, detail, concept timing](./references/structure.md)
- [headings](./references/headings.md)
- [paragraphs, transitions, drafting, cutting, next question](./references/passages.md)
- [writing links](./references/doc-links.md)
- [accessibility](./references/accessibility.md)
- [duplicates, owner, review date](./references/doc-upkeep.md)
- [last check before publishing](./references/publishing.md)
- [actors, addressing readers, tense, sequence, verbs, filler, colon labels, pronouns](./references/sentences.md)
- [terms, acronyms](./references/terms.md)
- [tone, blame, inclusion, dates, units](./references/tone.md)
- [hard words, CEFR C1 cap, exemptions](./references/vocabulary.md)
- [steps, choices, results, parallel lists/tables, leads](./references/lists.md)
- [code setup/output, commands, literals, UI labels, fence languages](./references/code.md)
- [Mermaid, diagram prose, images, captions, alt text, color](./references/visuals.md)

A non-plan passage or section: `passages`, `sentences`, `terms`, `tone`, `vocabulary`, contents' rows; new sections add `headings`, `structure`.

A whole document: `reader`, `structure`, `headings`, `passages`, `sentences`, `terms`, `tone`, `vocabulary`, `accessibility`, `doc-upkeep`, `publishing`, contents' rows.

## Specify a change

A plan speaks from the beneficiary's viewpoint, naming no incidental implementation detail. For any plan section, read the [wording rules](./references/plan-wording.md) (vague claims, length, detail) first.

- [one acceptance criterion, tracing](./references/criterion.md)
- `criterion` and [criteria list: states, unaffected, size, repeats](./references/criteria-list.md)
- [one functional requirement](./references/requirement.md)
- requirements section (flow, empty/error/edge states, order): `requirement`, [section coverage](./references/coverage.md)
- [Goals and Non-goals](./references/goals.md)
- [Background](./references/background.md)
- [assumptions, open questions, risks, mitigations](./references/assumptions.md)
- [Summary or Todo](./references/summary-todo.md)
- [UI design: hierarchy, states, accessibility, responsiveness, copy, wireframes](./references/ui-design.md)
- [system design, data flow, shared state, alternatives](./references/system-design.md)
- [measurable performance, scale, security, reliability limits](./references/limits.md), system design or not
- [how to verify: steps, bug reproduction, coverage, gates, external evidence](./references/verification.md)
- [path/snippet exceptions, removing implementation detail, beneficiary rationale](./references/examples.md)

Without wording rules: [whether a plan needs a section](./references/section-rules.md); order, nesting or omissions take `section-rules`, [template](./references/template.md).

Whole plan or issue: wording rules, `template`, `section-rules`, its sections' rows. Whole design doc or RFC: whole-document files, wording rules, `section-rules`, `exceptions`, its sections' rows. Part of one: wording rules, its section's row, writing rows for what is written, `exceptions`.

## Maintain collections

Keep current behavior, constraints, procedures and exceptions findable. Plans give intent. Git commits and PRs log changes and checks. Check routes. Edits break links. `docs/` is the docs root.

- [new collection: first index or guide](./references/start.md): with `page-format`, `page-types`, `indexes`
- [adding, changing, splitting, merging, retiring answers, even a first guide](./references/placing.md)
- [migrating, even a valid bundle](./references/migration.md): with [assessing](./references/assess.md), `page-format`, `page-types`, `indexes`, `upkeep`, `placing`, `links`, `route`; if present, `evidence`, `glossary`, `operations`, `collection-diagrams`
- judging without change: `assess`, `page-format`, `page-types`, `placing`, `links`, `route`; if present, `indexes`, `evidence`, `glossary`, `operations`, `collection-diagrams`
- [collection/export links: callers, paths, fragments, IDs, portable citations](./references/links.md)
- [format or metadata only](./references/page-format.md)
- [approval or export evidence](./references/evidence.md)
- [pre-plan: a change may make pages wrong](./references/upkeep.md)
- a moved page, renamed heading, stale link or caller: `links`, [reader's route](./references/route.md)
- [procedures (prerequisites, authority, success, recovery), permissions, project rules, choices, guarantees, boundaries, contributors](./references/operations.md)
- [page type](./references/page-types.md), [index](./references/indexes.md), [glossary](./references/glossary.md)
- diagrams, even offline: `visuals`, [collection diagrams](./references/collection-diagrams.md)

End a collection edit, migration or judging with its format's check after [setup](./references/check-setup.md):

- pre-OKF: [focused checks](./references/check-focused.md)
- OKF root (adoption, migration, edits, diagnosis, warnings, types): [check-docs](./references/check-docs.md), [root check](./references/check-root.md)
- export: `check-docs`, [export check](./references/check-export.md)
