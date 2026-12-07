---
name: github-actions-workflow-authoring
description: Authoring or reviewing a GitHub Actions workflow when an event stops triggering CI, a job unexpectedly skips, or a step receives the wrong input or token scope. Trace execution from event filters through job conditions and dependencies to step inputs, outputs and observable effects. Shell script authoring owns interpreter behavior inside a step. Application security and code maintainability cover shared concerns. The project selects runner trust policy, linter versions and verification commands.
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
- MUST establish the effective token permissions for each affected operation from the event, project settings, and workflow and job declarations. Match each operation to its required access under the project's runner trust policy.
- SHOULD use the project's configured linter version and documented checks. Choose evidence that distinguishes the changed paths, such as a run's event and ref, job conclusions, step log, and resulting artifact. A reviewer compares that evidence with the predicted effects and identifies cases covered only by inspection.

## Job dependencies and status conditions

See [job-dependencies.md](./references/job-dependencies.md) for:

- changing a `needs` edge or deciding whether jobs should run after a failed, skipped, or cancelled prerequisite
- reviewing a status-dependent job against a worked graph and comparing the predicted job results with run evidence

## Inspect a step that calls a script

A workflow expression is evaluated before the runner invokes the shell. A workflow can supply the expected input while the invoked command still receives two arguments for a single path. [Workflow commands and shells](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#jobsjob_idstepsrun)

**Guidelines:**

- MUST identify the effective shell, working directory, script path, arguments, and expected exit status for a changed script invocation. For quoting, failure propagation, or cleanup inside inline or called scripts, use the project's shell script authoring guidance when available.
- MUST, when that guidance is absent, trace one representative value through the invocation to the receiving program and one failing command through the shell to the step conclusion, accounting for `continue-on-error`. Use the project's actual interpreter for an argument or exit-status check when the trace leaves either uncertain.
- SHOULD route changes that cross a trust boundary to application security guidance and changes that obscure control flow or duplicate job logic to code maintainability guidance when available. Otherwise inspect the affected data source and privileges, or compare the repeated job conditions and their consumers, respectively.
