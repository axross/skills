import { readFile, readdir } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { repoPath } from "../helpers/run.mjs";

const { load: parseYaml } = createRequire(
  import.meta.resolve("markdownlint-cli2"),
)("js-yaml");

// The accepted remote references, as exact `owner/repo@ref` pairs. The CI
// Actions procedure holds the same table with an assessment of each action
// that is not an `actions/*` one; the "mirrors" test below fails when
// that page omits an inventory entry. The lockfile
// `.github/workflows/actions.lock` fixes each reference to a commit, so a
// reference here is a version tag (the major tag where the publisher provides
// one) and never a commit SHA.
// `where` limits a reference to the workflow files or the composite actions
// that may use it; no `where` means any of them.
const INVENTORY = [
  { ref: "actions/checkout@v4" },
  { ref: "actions/setup-node@v4" },
  { ref: "actions/upload-artifact@v4" },
  { ref: "actions/download-artifact@v4" },
  { ref: "actions/github-script@v7" },
  {
    ref: "anthropics/claude-code-action@v1",
    where: { workflows: ["claude-review.yaml"] },
  },
  {
    ref: "github/gh-actions-lock@verify/v0.5.1",
    where: { composites: true },
  },
];

// A local composite action is called as `$/.github/actions/<name>`, which the
// lockfile resolves like any other reference.
const LOCAL_COMPOSITE = /^\$\/\.github\/actions\/[a-z0-9][a-z0-9-]*$/;

function permitted(entry, location) {
  if (!entry.where) return true;
  if (location.kind === "composite") return entry.where.composites === true;
  return entry.where.workflows?.includes(location.file) === true;
}

function checkReference(uses, location) {
  if (typeof uses !== "string")
    throw new Error(`${location.file}: uses must be a string`);
  if (LOCAL_COMPOSITE.test(uses)) return;
  const entry = INVENTORY.find((candidate) => candidate.ref === uses);
  if (!entry)
    throw new Error(`${location.file}: ${uses} is not an accepted reference`);
  if (!permitted(entry, location))
    throw new Error(`${location.file}: ${uses} is not accepted in this file`);
}

// Returns the `uses` values it checked. A workflow is scanned through its
// jobs' steps, a composite through `runs.steps`, so an `env:` entry that is
// merely named `uses` is not a reference. A job-level `uses` calls a reusable
// workflow, which the lockfile does not cover, so it is always rejected.
function checkActionReferences(yaml, location) {
  const document = parseYaml(yaml);
  const used = [];
  const visit = (step) => {
    if (step === null || typeof step !== "object") return;
    if (!Object.hasOwn(step, "uses")) return;
    checkReference(step.uses, location);
    used.push(step.uses);
  };
  if (location.kind === "composite") {
    for (const step of document.runs?.steps ?? []) visit(step);
    return used;
  }
  for (const [name, job] of Object.entries(document.jobs ?? {})) {
    if (Object.hasOwn(job, "uses"))
      throw new Error(
        `${location.file}: job ${name} calls a reusable workflow, which the lockfile does not cover`,
      );
    for (const step of job.steps ?? []) visit(step);
  }
  return used;
}

const workflow = (steps, file = "other.yaml") => ({
  yaml: `jobs:\n  gate:\n    steps:\n      ${steps}\n`,
  location: { kind: "workflow", file },
});
const composite = (steps, file = "action.yml") => ({
  yaml: `runs:\n  using: composite\n  steps:\n    ${steps}\n`,
  location: { kind: "composite", file },
});
const check = ({ yaml, location }) => checkActionReferences(yaml, location);

async function filesUnder(directory, pattern) {
  const entries = await readdir(repoPath(directory), {
    recursive: true,
    withFileTypes: true,
  });
  return entries
    .filter((entry) => entry.isFile() && pattern.test(entry.name))
    .map((entry) => path.join(entry.parentPath, entry.name))
    .sort();
}

describe("CI action references", () => {
  it("uses only accepted references, in workflows and composite actions", async () => {
    const workflows = await filesUnder(".github/workflows", /\.ya?ml$/);
    const composites = await filesUnder(".github/actions", /^action\.ya?ml$/);
    expect(workflows.length).toBeGreaterThan(0);
    expect(composites.length).toBeGreaterThan(0);
    const used = new Set();
    for (const file of workflows) {
      const yaml = await readFile(file, "utf8");
      for (const uses of checkActionReferences(yaml, {
        kind: "workflow",
        file: path.basename(file),
      }))
        used.add(uses);
    }
    for (const file of composites) {
      const yaml = await readFile(file, "utf8");
      for (const uses of checkActionReferences(yaml, {
        kind: "composite",
        file: path.relative(repoPath("."), file),
      }))
        used.add(uses);
    }
    for (const entry of INVENTORY) {
      expect(used.has(entry.ref), `${entry.ref} is unused`).toBe(true);
    }
    for (const uses of used) {
      if (!LOCAL_COMPOSITE.test(uses)) continue;
      const action = repoPath(".github/actions", uses.split("/").at(-1));
      expect(
        (await readdir(action)).some((name) => /^action\.ya?ml$/.test(name)),
        `${uses} has no action file`,
      ).toBe(true);
    }
  });

  it("mirrors the inventory in the CI Actions procedure", async () => {
    const doc = await readFile(repoPath("docs/operations/ci-actions.md"), "utf8");
    for (const entry of INVENTORY) {
      expect(doc, entry.ref).toContain(`\`${entry.ref}\``);
    }
  });

  it.each([
    "actions/checkout@v4",
    "actions/setup-node@v4",
    "actions/upload-artifact@v4",
    "actions/download-artifact@v4",
    "actions/github-script@v7",
  ])("accepts %s in a workflow and in a composite", (value) => {
    expect(check(workflow(`- uses: ${value}`))).toEqual([value]);
    expect(check(composite(`- uses: ${value}`))).toEqual([value]);
  });

  it("limits the Claude review action to the review workflow", () => {
    const value = "anthropics/claude-code-action@v1";
    expect(() =>
      check(workflow(`- uses: ${value}`, "claude-review.yaml")),
    ).not.toThrow();
    expect(() => check(workflow(`- uses: ${value}`, "other.yaml"))).toThrow();
    expect(() => check(composite(`- uses: ${value}`))).toThrow();
  });

  it("limits the verify action to composite actions", () => {
    const value = "github/gh-actions-lock@verify/v0.5.1";
    expect(() => check(composite(`- uses: ${value}`))).not.toThrow();
    expect(() =>
      check(workflow(`- uses: ${value}`, "claude-review.yaml")),
    ).toThrow();
  });

  it("accepts a local composite action called through the lockfile", () => {
    const value = "$/.github/actions/verify-actions-lock";
    expect(check(workflow(`- uses: ${value}`))).toEqual([value]);
    expect(check(composite(`- uses: ${value}`))).toEqual([value]);
  });

  it.each([
    "- { uses: actions/checkout@v4 }",
    '- "uses": actions/checkout@v4',
    "- 'uses': actions/checkout@v4",
    '- "\\u0075ses": actions/checkout@v4',
  ])("accepts an accepted reference in an alternate YAML form: %s", (step) => {
    expect(check(workflow(step))).toEqual(["actions/checkout@v4"]);
    expect(check(composite(step))).toEqual(["actions/checkout@v4"]);
  });

  it.each([
    "- { uses: third-party/action@v4 }",
    '- "uses": third-party/action@v4',
    "- 'uses': third-party/action@v4",
    '- "\\u0075ses": third-party/action@v4',
  ])("rejects an unlisted reference in an alternate YAML form: %s", (step) => {
    expect(() => check(workflow(step))).toThrow();
    expect(() => check(composite(step))).toThrow();
  });

  it("ignores an environment entry that is merely named uses", () => {
    const yaml =
      "env:\n  uses: third-party/action@v4\njobs:\n  gate:\n    env:\n      uses: third-party/action@v4\n    steps:\n      - uses: actions/checkout@v4\n        env:\n          uses: third-party/action@v4\n";
    expect(
      checkActionReferences(yaml, { kind: "workflow", file: "other.yaml" }),
    ).toEqual(["actions/checkout@v4"]);
  });

  it("rejects a reference that is not an inventory entry even when an env entry is named uses", () => {
    const yaml =
      "env:\n  uses: actions/checkout@v4\njobs:\n  gate:\n    steps:\n      - { uses: actions/checkout@v5 }\n";
    expect(() =>
      checkActionReferences(yaml, { kind: "workflow", file: "other.yaml" }),
    ).toThrow();
  });

  describe("rejects", () => {
    const sha = "11d5960a326750d5838078e36cf38b85af677262";

    it.each([
      `actions/checkout@${sha}`,
      `actions/checkout@${sha} # v4.4.0`,
      `anthropics/claude-code-action@${sha} # v1.0.298`,
      "actions/checkout@11d5960",
    ])("a commit SHA, labeled or not, in a workflow and a composite: %s", (value) => {
      expect(() => check(workflow(`- uses: ${value}`, "claude-review.yaml"))).toThrow();
      expect(() => check(composite(`- uses: ${value}`))).toThrow();
    });

    it.each([
      "actions/checkout@v4.4.0",
      "actions/checkout@v4.4",
      "actions/setup-node@v4.0.0",
      "actions/github-script@v7.1.0",
      "anthropics/claude-code-action@v1.0.298",
      "github/gh-actions-lock@verify/v0.5.1.2",
    ])("an exact patch or minor tag in a workflow and a composite: %s", (value) => {
      expect(() => check(workflow(`- uses: ${value}`, "claude-review.yaml"))).toThrow();
      expect(() => check(composite(`- uses: ${value}`))).toThrow();
    });

    it.each([
      "./local-action",
      "./.github/actions/verify-actions-lock",
      "$/.github/actions/../workflows",
      "$/.github/actions/Verify_Lock",
      "$/other/verify-actions-lock",
    ])("a relative path or a local reference outside the composite directory: %s", (value) => {
      expect(() => check(workflow(`- uses: ${value}`))).toThrow();
      expect(() => check(composite(`- uses: ${value}`))).toThrow();
    });

    it.each([
      "third-party/action@v4",
      "actions/unlisted-action@v4",
      "actions-fork/checkout@v4",
      "someone/claude-code-action@v1",
      "actions/checkout@v5",
      "actions/checkout@v3",
      "actions/checkout@main",
      "actions/checkout@v4-unexpected",
      "actions/checkout@v4/branch",
      "actions/checkout",
      "actions/github-script@v4",
      "anthropics/claude-code-action@main",
      "docker://alpine:3.20",
    ])("any other reference in a workflow and a composite: %s", (value) => {
      expect(() => check(workflow(`- uses: ${value}`, "claude-review.yaml"))).toThrow();
      expect(() => check(composite(`- uses: ${value}`))).toThrow();
    });

    it("a step whose uses is not a string", () => {
      expect(() => check(workflow("- uses: [actions/checkout@v4]"))).toThrow();
      expect(() => check(composite("- uses: [actions/checkout@v4]"))).toThrow();
    });

    it.each([
      "axross/skills/.github/workflows/merge-checks.yaml@v4",
      `axross/skills/.github/workflows/merge-checks.yaml@${sha} # v4.4.0`,
      "./.github/workflows/merge-checks.yaml",
      "actions/checkout@v4",
    ])("a job-level reusable workflow call: %s", (value) => {
      expect(() =>
        checkActionReferences(
          `jobs:\n  reused:\n    uses: ${value}\n`,
          { kind: "workflow", file: "other.yaml" },
        ),
      ).toThrow(/reusable workflow/);
    });
  });
});
