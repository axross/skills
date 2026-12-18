import assert from "node:assert/strict";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { readWorkflow } from "../../scripts/workflow-reader.mjs";

// guards the verify-actions-lock composite: it runs the locked
// `github/gh-actions-lock` verify action unscoped, and the workflow that calls
// it passes only inputs it declares. a pull request can edit this spec, so it
// flags an accidental change only. run it locally with
// `node --test .github/actions/verify-actions-lock/action.spec.mjs`; no CI job
// runs it.
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const NAME = "verify-actions-lock";
const VERIFY_ACTION = "github/gh-actions-lock@verify/v0.5.1";
const CALLERS = ["actions-merge-checks"];

function loadYaml(path) {
  return readWorkflow(join(ROOT, path));
}

// every step of the named workflows that calls this composite.
function calls() {
  return CALLERS.flatMap((workflow) =>
    Object.values(loadYaml(`.github/workflows/${workflow}.yaml`).jobs).flatMap(
      (job) =>
        (job.steps ?? []).filter(
          (step) => step.uses === `$/.github/actions/${NAME}`,
        ),
    ),
  );
}

describe(NAME, () => {
  const action = loadYaml(`.github/actions/${NAME}/action.yml`);

  it("is the locked verify action, unscoped", () => {
    // no `with` means the default `--verify`, which checks every workflow. a
    // path or a flag here would narrow it.
    assert.deepEqual(
      action.runs.steps.map((step) => ({ ...step })),
      [{ name: "Verify Lockfile", uses: VERIFY_ACTION }],
    );
    assert.equal(action.inputs, undefined);
  });

  it("is called by a workflow that passes only declared inputs and every required one", () => {
    const used = calls();

    assert.ok(used.length > 0, `no workflow step calls ${NAME}`);
    for (const call of used) {
      for (const input of Object.keys(call.with ?? {})) {
        assert.ok(
          input in (action.inputs ?? {}),
          `a caller passes the undeclared input ${input}`,
        );
      }
      for (const [input, declaration] of Object.entries(action.inputs ?? {})) {
        if (declaration.required) {
          assert.ok(
            input in (call.with ?? {}),
            `a caller lacks the required input ${input}`,
          );
        }
      }
    }
  });

  it("runs from a read-only job on a hosted runner without persisted credentials", () => {
    const workflow = loadYaml(".github/workflows/actions-merge-checks.yaml");
    const filter = [".github/workflows/**", ".github/actions/**"];

    assert.deepEqual(Object.keys(workflow.on), ["pull_request", "push"]);
    assert.deepEqual(workflow.on.pull_request.paths, filter);
    assert.deepEqual(workflow.on.push.paths, filter);
    assert.deepEqual(workflow.on.push.branches, ["main"]);
    assert.deepEqual({ ...workflow.permissions }, { contents: "read" });
    const [job, ...others] = Object.values(workflow.jobs);
    assert.equal(others.length, 0);
    assert.equal(job["runs-on"], "ubuntu-latest");
    assert.equal(job["timeout-minutes"], "15");
    assert.deepEqual(
      job.steps.map((step) => step.uses),
      ["actions/checkout@v4", `$/.github/actions/${NAME}`],
    );
    assert.deepEqual(
      { ...job.steps[0].with },
      { "persist-credentials": "false" },
    );
  });
});
