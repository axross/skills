---
name: technical-writing
description: Writing, editing or reviewing software team docs and maintaining collections including published manuals. PRDs own spec structure and requirements. Reporting owns chat. Excludes blogs, talks, newsletters, other published or personal work, marketing, fiction, non-software papers and non-software product guides. Covers structure, wordiness, passive voice, first runbooks, stale links, missing answers, bookmarks, evidence, exports and OKF migration.
user-invocable: true
---

# Technical Writing

Order by engineers', reviewers' and operators' questions.
Review by these rules, citing faulty passages.

Defer to PRDs for plans, spec structure, requirement wording and acceptance
criteria, skill authoring for skill and reference specifics, reporting
for chat, progress and completion, UI design for UI accessibility.
Summarize to prevent drift. If no owner, use these rules.
Keywords use [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Write or review

Plain English clarifies exceptions even in specs. Prose skips collections.

See [audience.md](./references/audience.md) for:

- reader knowledge/access, scope gaps, prerequisites, self-containment, tutorial, how-to, reference or explanation, split or label mixes

See [flow.md](./references/flow.md) for:

- openings (runbook success and prerequisites, proposal decision, stakes and inaction cost), order, headings, paragraphs, detail and links

See [prose.md](./references/prose.md) for:

- actors, addressing readers, tense, sequence, verbs, filler, colon labels, terms, acronyms and pronouns

See [formats.md](./references/formats.md) for:

- numbered steps, choices, results, parallel lists/tables, commands, literals, UI labels, code setup/output, Mermaid and captions

See [voice.md](./references/voice.md) for:

- tone, blame, inclusion, dates, units, CEFR C1 cap on general English, exemptions, accessibility, code fence languages, publication, duplicates and upkeep

## Maintain collections

Keep current behavior, constraints, procedures and exceptions findable.
Plans state intent. Git commits and PRs log changes and checks. Check routes
as edits break bookmarks. `docs/` is the docs root.

See [setup.md](./references/setup.md) for:

- [first index and guide](./references/setup.md#start-with-a-reader), migrating even valid bundles, format-only work and evidence

See [upkeep.md](./references/upkeep.md) for:

- [placing first guides](./references/upkeep.md#choose-the-home-for-an-edit), pre-plan reading, claims, splits, merges and [stale caller checks](./references/upkeep.md#verify-a-readers-route)

See [bundle.md](./references/bundle.md) for:

- [diagrams even offline](./references/bundle.md#diagrams), [OKF v0.3](https://github.com/open-knowledge-format/open-knowledge-format/blob/527e81aff55992be21507e97004286789126f88c/SPEC.md) metadata, types, indexes and glossary

See [ops.md](./references/ops.md) for:

- [Procedure prerequisites, authority, success and recovery](./references/ops.md#permission-and-execution), choices, guarantees, boundaries and contributors

See [links.md](./references/links.md) for:

- callers, supported paths, fragments, IDs and portable citations

See [validators.md](./references/validators.md) for:

- focused checks pre-OKF, whole root for adoption, migration and edits, warnings, types and exports
