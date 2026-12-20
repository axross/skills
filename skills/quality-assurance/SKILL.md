---
name: quality-assurance
description: Assessing evidence before merge, checking startup of shipped artifacts or tracing CI conditions and dependencies during authoring or review, even when checks pass. Development owns execution, code review owns finding scope and delivery owns progression. Covers manual UI, lint, format, command results, regression sensitivity and risk.
user-invocable: false
---

# Quality Assurance

Compare results to independent expectations. Skips can pass.

For artifacts and CI follow project verification guidance. If absent, test the specific risk. Respect runner trust. Use project commands and linter versions (preferred in CI). Mark inspection-only cases.

Consult available guidance.

- Security for CI trust crossings or artifact credential, base provenance or privilege changes
- Maintainability for duplicate CI job logic, duplicate build stages or names hiding artifact origins

Check each operation's sources, privileges and credential grants against needs. Name unknowns. Compare repeated guards and consumers.

## Review

Cite contributor rules for findings. Consult project severity definitions, floors and verdicts.

See [proof.md](./references/proof.md) for:

- Claims, gaps, finding scope, skips, instruction loads, reports and rechecks

See [manual.md](./references/manual.md) for:

- Output edits, states, platforms and runtime logs

See [gate.md](./references/gate.md) for:

- Lint, format, casts, suppressions, gate, hook or CI edits

## Delivery

Early targets can ship. State context, target, platform, expected output and behavior to preserve. Name producing stages and paths. Trace inputs via exclusions, inheritance and copies to shipped files and settings. Report target, invocation and evidence.

See [startup.md](./references/startup.md) for:

- Runtime, access, startup and overrides

## Execution

Filters can leave checks pending, skips green. Compare edits to old paths, new work to requirements. Trace event, activity, ref and paths through changed filters both ways, dependencies and job and step conditions to commands and effects or skips. Trace changed steps' inputs via evaluation to receivers despite skips or failures.

See [jobs.md](./references/jobs.md) for:

- Dependencies and status guards

See [result.md](./references/result.md) for:

- Script inputs and exits
