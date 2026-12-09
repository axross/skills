---
name: github-actions-workflow-authoring
description: Authoring or reviewing a GitHub Actions workflow when an event stops triggering CI, a job unexpectedly skips, or a step receives the wrong input or token scope. Shell script authoring owns interpreter behavior inside a step. Application security and code maintainability cover shared concerns. The project selects runner trust policy, linter versions and verification commands. Trace execution from event filters through job conditions and dependencies to step inputs, outputs and observable effects.
user-invocable: false
---

# GitHub Actions Workflow Authoring

Trace a proposed workflow change from the triggering event to the check, artifact, or other result its consumer expects. For an edit, compare the old and new paths. For a new workflow, use the requested outcomes as the baseline.

The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "MAY", and "OPTIONAL" in this document are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Trace the event to the consumer

A path filter can prevent the entire workflow from starting. A job condition can skip a job in a run that did start. A required check affected by an event filter can remain pending, while a conditionally skipped job reports success to branch protection. Identify which result the consumer sees. [Workflow syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax) and [job conditions](https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-jobs-with-conditions)

**Guidelines:**

- MUST identify the event, activity type, ref, and changed paths that make a difference to the trigger. For a changed filter, trace both a matching event and one it excludes.
- MUST follow the admitted event through job dependencies, job and step conditions, and the action or command that produces the result. Identify which downstream checks, outputs, artifacts, or side effects each path produces or skips.
- MUST trace values used by a changed step from their source through expression evaluation into action inputs, environment variables, or command arguments. Check the receiving interface and what happens if an upstream producer skips or fails.
- MUST identify which credential each affected operation uses. For `GITHUB_TOKEN`, trace permissions through the project settings, event, and workflow and job declarations. For a separately supplied credential, check its issuer-defined grants and target resources, or record which grants are unknown. Compare that access with what the operation requires under the project's runner trust policy.
- SHOULD use the project's configured linter version and documented checks. Follow its software development verification guidance when available. Otherwise choose evidence that distinguishes the changed paths, such as a run's event and ref, job conclusions, step log, and resulting artifact. A reviewer compares that evidence with the predicted effects and identifies cases covered only by inspection.

When a change crosses a trust boundary, consult application security guidance if available and inspect the affected data source and privileges. For duplicated job logic, consult code maintainability guidance if available and compare the repeated conditions and their consumers.

## Job dependencies and status conditions

See [job-dependencies.md](./references/job-dependencies.md) for:

- changing a `needs` edge or deciding whether jobs should run after a failed, skipped, or cancelled prerequisite
- reviewing a status-dependent job against a worked graph and comparing the predicted job results with run evidence

## Inspect a step that calls a script

See [script-invocation.md](./references/script-invocation.md) for:

- checking the shell, arguments and exit status of an inline or called script
- tracing a step on its own when no shell-specific guidance is installed
