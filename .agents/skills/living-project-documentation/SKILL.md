---
name: living-project-documentation
description: Maintaining a project's engineering docs and migrating existing collections to the Open Knowledge Format (OKF). Use for requests to adopt OKF, set up a new bundle, repair stale runbooks, or update specs, glossary entries and settled decisions. Product requirement document authoring owns change plans, and technical writing owns sentence-level editing. Covers subject layout, missing answers, evidence, published paths and offline exports.
user-invocable: true
---

# Living Project Documentation

Use this capability to find the document that settles a reader's engineering
question and keep its answer true as the project changes. A plan records
intent. Living documentation describes the behavior, constraints and
procedures that actually hold. A reader should be able to find the current
answer and the exception that changes it. In a Git project, commits and pull
requests carry the history of changes and checks.
The [OKF v0.3 specification](https://github.com/open-knowledge-format/open-knowledge-format/blob/527e81aff55992be21507e97004286789126f88c/SPEC.md)
defines the bundle format. Here, `docs/` means the project's documentation root.

The requirement keywords used in this skill and its references follow
[RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Adopting or migrating documentation

See [bootstrapping.md](./references/bootstrapping.md) for:

- the migration workflow for a populated collection, including one that already passes OKF checks
- the first reader question in an empty bundle, or a request limited to formatting

The migration guide links the worked example and supporting references at
the decisions they illustrate.

## Consulting and maintaining docs

See [consulting-and-upkeep.md](./references/consulting-and-upkeep.md) for:

- finding which documented decisions a proposed change affects
- choosing between a section edit, split, merger or new page and checking the reader's route after the edit

## Organizing a bundle

See [documentation-structure.md](./references/documentation-structure.md) for:

- choosing or reviewing a concept's type and OKF metadata
- deciding what a subject index or glossary should lead readers to

See [conventions-and-operations.md](./references/conventions-and-operations.md) for:

- distinguishing a team choice from a product guarantee or architectural boundary
- placing shared authority, verification and recovery steps across procedures

See [cross-references.md](./references/cross-references.md) for:

- deciding which published paths, fragments and record identities need to survive a move
- choosing a source citation for readers in the checkout or a separately distributed manual

See [validators.md](./references/validators.md) for:

- checking the whole documentation root against the project's declared distribution
- interpreting evidence warnings and type findings, diagnosing a single check or verifying an exported citation
