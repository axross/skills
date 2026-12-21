---
name: code-maintainability
description: Writing, refactoring or reviewing code for maintainability, including scripts embedded in builds or workflows. Use when a name misleads, a helper may belong elsewhere, a pipeline hides failure or cleanup leaks files. Project development, structure, routing, component and domain conventions govern local rules. Security owns trust decisions. Workflow policy owns job conditions. Covers cohesion, complexity, comments, DRY, SOLID, KISS, YAGNI and wrapper exit status.
user-invocable: false
---

# Code Maintainability

Write, refactor and review alike. Flag offending changed code in review. Name and defer to owning skills. Summarize to avoid drift. Skip rules needing absent conventions. Derive steps as recipes age with better models.

## Names

See [naming-and-organization.md](./references/naming-and-organization.md) for:

- identifiers, defaults, files, siblings, routes and tiers. Names aid search.

## Boundaries

See [abstraction-boundaries.md](./references/abstraction-boundaries.md) for:

- vague objects, multi-job names, cohesion, cross-tier imports, server/client splits and domain pipelines. Coupling spreads edits.

## Clarity

See [complexity-and-readability.md](./references/complexity-and-readability.md) for:

- flow, budgets, types, literals, suppressions, dead code, comments and owed docs. Clarity saves time.

## Scope

See [scope-discipline.md](./references/scope-discipline.md) for:

- repetition, abstractions, unused options, generics, clever code, server UI duties, diff scope and size. Excess hides bugs.

## Caller outcomes

Success can mask failure. Trace actual command, interpreter, options, context and target kinds per runner and platform policy. Trace changed inputs to child arguments. Preserve required statuses, streams, files and state.

Trace error settings. Check that errors meant for `catch` terminate. Failed launch has no child exit code. Capture needed codes immediately, before logs or cleanup. Return or exit as invoked with the caller's failure precedence. Check stages separately for hidden codes if streaming permits. SHOULD force early failure with final success to check parent status, then check successful output delivery.

Track resources from acquisition to release on success, error and supported interruption. Check signal cleanup and resumption, exit or propagation. SHOULD inspect leftovers after success, post-acquisition error and relied-on interruptions.

Use documented checks and linter versions. Follow project verification guidance, else test defect and preservation cases. Run from the parent via supported launcher. Before acceptance check arguments if launched and caller results including codes after logs and cleanup on success, failure and launch error. Compare to expectations. List untested paths. SHOULD consult security at trust boundaries and maintainability on names or shared structure. Absent either, apply policy and record open decisions with evidence.
