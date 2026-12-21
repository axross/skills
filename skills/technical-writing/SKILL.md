---
name: technical-writing
description: Writing, structuring, editing or reviewing software team docs and maintaining collections. Covers wordiness, passive voice, first operations guides, stale links, missing answers, bookmarks, evidence, exports and Open Knowledge Format (OKF) migration. PRDs own spec structure and requirements. Reporting owns chat. Excludes blogs, talks, newsletters, personal or published writing, marketing, fiction, non-software papers and non-software product guides.
user-invocable: true
---

# Technical Writing

Write for engineers, reviewers and operators. Their question sets the
order. In review apply the same rules and tie findings to passages.

Defer to product requirements for plans, spec structure, requirement
wording and acceptance criteria, skill authoring for added rules on skill
text and references, reporting for chat, progress and completion,
and UI design for interface accessibility. Summarize to avoid drifting
copies. Absent an owner, apply these rules.
Keywords follow [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Write or review a document

Use plain English even in specs so readers catch exceptions. Skip
collection work for prose alone.

See [audience-and-document-types.md](./references/audience-and-document-types.md) for:

- audience, prior knowledge and access, scope gaps, prerequisites, self-containment, document types and mixed forms

See [structure-and-flow.md](./references/structure-and-flow.md) for:

- openings, stakes, order, headings, paragraphs, detail and links

See [sentence-and-word-craft.md](./references/sentence-and-word-craft.md) for:

- actors, tense, sequence, verbs, filler, labels, terms, acronyms and pronouns

See [lists-tables-and-code.md](./references/lists-tables-and-code.md) for:

- procedures, lists, tables, formatting, examples, diagrams and captions

See [voice-tone-and-maintenance.md](./references/voice-tone-and-maintenance.md) for:

- tone, inclusion, localization, CEFR C1, accessibility, publication, duplication and upkeep

## Maintain a collection

Help readers find current behavior, constraints, procedures and exceptions.
Separate plans. In Git projects, commits and pull requests hold change
and check history. Check routes as a heading edit can break bookmarks.
`docs/` means the documentation root.

See [bootstrapping.md](./references/bootstrapping.md) for:

- setup, adoption, migration even of valid bundles, formatting alone and evidence

See [consulting-and-upkeep.md](./references/consulting-and-upkeep.md) for:

- consulting before planning, claim changes, page placement, splits, merges and stale routes

See [documentation-structure.md](./references/documentation-structure.md) for:

- [OKF v0.3](https://github.com/open-knowledge-format/open-knowledge-format/blob/527e81aff55992be21507e97004286789126f88c/SPEC.md) metadata, types, indexes, glossary and diagrams (even offline)

See [conventions-and-operations.md](./references/conventions-and-operations.md) for:

- team choices, guarantees, boundaries, contributor guidance and Procedures

See [cross-references.md](./references/cross-references.md) for:

- callers, supported paths, fragments, identifiers and portable citations

See [validators.md](./references/validators.md) for:

- pre-OKF edits, adoption, migration, bundle changes, warnings, type checks and exports
