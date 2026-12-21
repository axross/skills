---
name: code-maintainability
description: Writing, refactoring or reviewing code for maintainability, including scripts embedded in builds or workflows. Use when a name misleads, a helper may belong elsewhere, a pipeline hides failure or cleanup leaks files. Project development, structure, routing, component and domain conventions govern local rules. Security owns trust decisions. Workflow policy owns job conditions. Covers cohesion, complexity, comments, DRY, SOLID, KISS, YAGNI and wrapper exit status.
user-invocable: false
---

# Code Maintainability

Write, refactor and review alike. Flag violations in changed code. Name and defer to owning skills. Summarize to avoid drift. Skip rules needing absent conventions. Derive steps as models improve.

## Names

[Identifiers, defaults, files, siblings, routes and tiers](./references/naming-and-organization.md). Names aid search.

## Boundaries

[Vague objects, two verbs, descriptive clauses, cohesion, cross-tier imports, server/client splits and domain pipelines](./references/abstraction-boundaries.md). Coupling spreads edits.

## Clarity

[Flow, nesting, budgets, repeated inline types, banned escapes, literals, suppressions, dead code, comments and changed declarations even without docs or throws tags](./references/complexity-and-readability.md). Ease reading.

## Scope

[Repetition, abstractions, unused options, single-type generics, clever code, server UI duties (unrelated fetches), diff scope and size](./references/scope-discipline.md). Excess hides bugs.

## Caller outcomes

Success can mask failure. Trace caller command, interpreter, options, context and target kinds per runner and platform policy. Trace changed inputs to child arguments, then success, failure and cleanup codes to caller. Keep required codes, streams, files and state.

Trace error settings. Check that errors meant for `catch` terminate. Handle launch errors separately (no child code). Capture needed codes at once before logs or cleanup. Return or exit as invoked with caller failure precedence. Run and check stages separately for masked required codes if streaming permits. SHOULD fail a relevant stage with final success, check parent status, then verify successful output delivery.

Track resources from acquisition to release on success, error and supported interruption. Check signal cleanup and resumption, exit or propagation. SHOULD inspect leftovers after success, post-acquisition error and relied-on interruptions.

Use documented checks and linter versions. Follow project verification, else test defect and preservation cases. Use supported launcher from parent. Before acceptance verify child arguments (same for fixed inputs) and parent results including codes after logs and cleanup on success and failure. Verify launch errors. List untested paths. SHOULD consult security at trust boundaries and maintainability on names or shared structure. Absent either, apply policy and record open decisions with evidence.
