# Inspect a Step That Calls a Script

A workflow expression is evaluated before the runner invokes the shell. A workflow can supply the expected input while the invoked command still receives two arguments for a single path. [Workflow commands and shells](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#jobsjob_idstepsrun)

**Guidelines:**

- MUST identify the effective shell, working directory, script path, arguments, and expected exit status for a changed script invocation. For quoting, failure propagation, or cleanup inside inline or called scripts, use the project's shell script authoring guidance when available.
- MUST, when that guidance is absent, trace one representative value through the invocation to the receiving program and one failing command through the shell to the step conclusion, accounting for `continue-on-error`. Use the project's actual interpreter for an argument or exit-status check when the trace leaves either uncertain.

## Trace a summary step

A summary script accepts the build conclusion followed by one report path. The checkout includes the script, and the job has selected Bash. The path can contain a space. The job should fail if the script cannot write its report.

```yaml
- name: Write summary
  shell: bash
  env:
    BUILD_RESULT: ${{ needs.build.result }}
    REPORT_PATH: reports/build summary.txt
  run: ./scripts/summary "$BUILD_RESULT" "$REPORT_PATH"
```

GitHub supplies the two environment values before Bash starts. With a skipped build, the script receives `skipped` and `reports/build summary.txt` as two arguments. Removing the quotes around the path would give the script an extra argument. Changing the job's working directory could make the script path invalid before it receives either argument.

**Guidelines:**

- SHOULD compare the script's observed arguments with the expected count and values when a change affects how the step passes inputs.
- SHOULD check the script's exit status and the resulting step and job conclusions separately when the workflow tolerates an error or executes additional commands.
