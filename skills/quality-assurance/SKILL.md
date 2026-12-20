---
name: quality-assurance
description: Assessing evidence before merge or tracing why a built artifact fails to start or green CI skips required work. Development owns running checks, code review owns finding scope and delivery owns progression. Covers manual UI checks, lint, format, command results, regression sensitivity and residual risk.
user-invocable: false
---

# Quality Assurance

Compare consumer results with independent expectations. Passes can miss work.
Follow verification guidance if present or distinguish likely failures. Respect runner trust. Use project commands and linter versions (preferred for workflows). Mark inspection-only cases.

Consult available security guidance for trust, credentials, base or privilege changes. Check sources and credential grants per operation against needs. Name unknowns. For duplicates or unclear origins consult available maintainability guidance. Name producers. Compare repeated guards and consumers.

## Review

Cite contributor rules for findings. Consult project severity definitions, floors and verdicts.

See [proof.md](./references/proof.md) for:

- Claims, gaps, finding scope, skips, instruction loads, reports and rechecks

See [manual.md](./references/manual.md) for:

- Output edits, states, platforms and runtime logs

See [gate.md](./references/gate.md) for:

- Format, lint, casts, suppressions and gate config, hook or CI edits

## Delivery

Builds can ship earlier targets. State context, target, platform, expected output and behavior to preserve. Trace inputs through exclusions, producing stages and paths, inheritance and copies to shipped files and settings. Report target, invocation and evidence.

See [startup.md](./references/startup.md) for:

- Runtime changes, access, startup and overrides

## Execution

Filters can leave checks pending while skips look green. Compare edits to old paths and new work to requirements. Trace events, activities, refs and paths through changed filters both ways, dependencies and job and step conditions to commands and effects or omissions. Trace changed steps' inputs via evaluation to receivers even after skips or failures.

See [jobs.md](./references/jobs.md) for:

- Dependencies and status guards

See [result.md](./references/result.md) for:

- Script inputs and exits
