# Job Dependencies and Status Conditions

A job with `needs` waits for its prerequisites. Without a status-check function, GitHub applies an implicit `success()` to its condition. For example, testing only `needs.build.result == 'skipped'` leaves the implicit success check in place and misses the skipped case. A status function makes the intended exception explicit. [Workflow syntax for needs](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#jobsjob_idneeds) and [status-check functions](https://docs.github.com/en/actions/reference/workflows-and-actions/expressions#status-check-functions)

## Review a new dependency

Suppose a pull request starts a workflow in which `build` skips documentation-only changes. All three jobs below directly need `build` after the edit. Packaging requires a successful build. Diagnostics need a failed build. The summary previously ran independently. The author adds `needs: build` so the summary can report the build result, and it must still run for every non-cancelled run, including documentation changes.

| Build result | Package (default condition) | Diagnose (failure only) | Summary with only the new edge | Required summary |
| ------------ | --------------------------- | ----------------------- | ------------------------------ | ---------------- |
| Success      | Runs                        | Skips                   | Runs                           | Runs             |
| Failure      | Skips                       | Runs                    | Skips                          | Runs             |
| Skipped      | Skips                       | Skips                   | Skips                          | Runs             |

The reviewer rejects the dependency-only edit. Keep the default condition on `package`. Give `diagnose` the condition `failure() && needs.build.result == 'failure'`. On `summary`, use this job fragment:

```yaml
needs: build
if: ${{ !cancelled() }}
```

The reviewer accepts this correction on graph inspection for the three cases above. The condition also excludes a workflow already cancelled when the job is evaluated.

The summary can read `needs.build.result` because `build` is now a direct dependency. If the summary calls a script, pass that result to it and trace the input and exit status using the [script invocation procedure](./script-invocation.md). On the skipped path the script must be able to write its summary without a build artifact. [Needs context](https://docs.github.com/en/actions/reference/workflows-and-actions/contexts#needs-context)

**Guidelines:**

- MUST derive the expected downstream effects before selecting conditions. Evaluate each direct prerequisite result that changes eligibility, including skip and cancellation where applicable.
- MUST inspect implicit status checks as well as the written condition. When a predicate singles out one job, use that job's result from a direct `needs` edge.
- SHOULD verify the predicted graph against representative run evidence when available. For this example, inspect the build result, the three dependent jobs' conclusions, and the actual summary content for each case. Record the cases traced on paper separately from those observed in runs.
