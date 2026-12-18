// Actions Relock is a scheduled maintenance workflow: it must keep its shape,
// its scripts must link only to documentation that exists, and nothing in the
// merge gates, the npm scripts, the hooks or the gate registry may run it or
// its shell tests.
//
// The relock scripts print links to the CI Actions procedure in the issue and
// the pull request they write. A heading that is renamed or removed there
// would leave those links pointing nowhere, in text a maintainer reads weeks
// later, so the first group resolves every emitted `path#anchor` against the
// headings of the page it names. The second group holds the trigger and the
// permissions of the workflow. The third checks that merge-checks.yaml, each
// npm script, each file under .claude/hooks and the gate registry name none of
// the workflow, its composites or their shell tests.

import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

import { describe, expect, it } from "vitest";

import {
  parseYaml,
  readWorkflow,
} from "../../.github/scripts/workflow-reader.mjs";
import { repoPath } from "../helpers/run.mjs";
import { GATES } from "./gates.mjs";

const WORKFLOW = ".github/workflows/actions-relock.yaml";
const CI_ACTIONS = "docs/operations/ci-actions.md";
const RELOCK_DIRECTORIES = [
  ".github/actions/relock-actions-lock",
  ".github/actions/propose-actions-relock",
  ".github/actions/report-actions-relock",
];
const LOG_HELPER = ".github/scripts/ci-log.sh";
// Every file that can name a document link: the scripts, the composites and
// the tests that pin the links' text.
const LINK_SOURCES = /\.(sh|yml)$/;

// The anchor GitHub gives a heading: the text with its inline markup removed,
// lower-cased, with everything but letters, digits, `_`, `-` and spaces dropped
// and each space turned into `-`.
function githubSlug(heading) {
  return heading
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[`*]/g, "")
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}_\- ]/gu, "")
    .replace(/ /g, "-");
}

// The anchors of a Markdown page. A repeated heading gets `-1`, `-2` and so on,
// and a line inside a fenced code block is not a heading.
function headingAnchors(markdown) {
  const anchors = new Set();
  const seen = new Map();
  let fence = null;
  for (const line of markdown.split("\n")) {
    const marker = line.match(/^\s*(`{3,}|~{3,})/)?.[1];
    if (fence) {
      if (marker?.startsWith(fence)) fence = null;
      continue;
    }
    if (marker) {
      fence = marker;
      continue;
    }
    const heading = line.match(/^#{1,6}\s+(.+?)\s*#*\s*$/);
    if (!heading) continue;
    const base = githubSlug(heading[1]);
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    anchors.add(count === 0 ? base : `${base}-${count}`);
  }
  return anchors;
}

// The `{ document, anchor }` pairs that one file emits: each literal
// `docs/...md#anchor`, and each `<name>_anchor=<anchor>` assignment, which the
// file pairs with its `ci_actions_document=<path>` assignment.
function emittedLinks(text, file = "<text>") {
  const links = [];
  for (const match of text.matchAll(/(docs\/[\w./-]+\.md)#([\w-]+)/g)) {
    links.push({ document: match[1], anchor: match[2], file });
  }
  const assigned = text.match(/^\s*ci_actions_document=(\S+)$/m)?.[1];
  for (const line of text.split("\n")) {
    if (!line.includes("_anchor=")) continue;
    const match = line.match(
      /^\s*\w*_anchor=(?:"([\w-]+)"|'([\w-]+)'|([\w-]+))\s*$/,
    );
    if (!match) {
      throw new Error(`${file}: cannot read the anchor assignment: ${line}`);
    }
    links.push({
      document: assigned,
      anchor: match[1] ?? match[2] ?? match[3],
      file,
    });
  }
  return links;
}

// The links that do not resolve, as readable messages.
function unresolvedLinks(links, pages) {
  const problems = [];
  for (const { document, anchor, file } of links) {
    if (!document) {
      problems.push(`${file}: the anchor ${anchor} names no document`);
    } else if (!pages.has(document)) {
      problems.push(`${file}: ${document} is not a known page`);
    } else if (!pages.get(document).has(anchor)) {
      problems.push(`${file}: ${document} has no heading for #${anchor}`);
    }
  }
  return problems;
}

async function relockSources() {
  const files = [repoPath(LOG_HELPER)];
  for (const directory of RELOCK_DIRECTORIES) {
    const entries = await readdir(repoPath(directory), {
      withFileTypes: true,
    });
    for (const entry of entries) {
      if (entry.isFile() && LINK_SOURCES.test(entry.name))
        files.push(path.join(entry.parentPath, entry.name));
    }
  }
  return files.sort();
}

describe("the document links of the relock scripts", () => {
  it("resolve to headings in the pages they name", async () => {
    const pages = new Map([
      [
        CI_ACTIONS,
        headingAnchors(await readFile(repoPath(CI_ACTIONS), "utf8")),
      ],
    ]);
    const links = [];
    for (const file of await relockSources()) {
      links.push(
        ...emittedLinks(
          await readFile(file, "utf8"),
          path.relative(repoPath("."), file),
        ),
      );
    }

    expect(unresolvedLinks(links, pages)).toEqual([]);
    // The check must have read the links, not an empty list.
    const anchors = new Set(links.map((link) => link.anchor));
    for (const anchor of [
      "read-a-lockfile-diff",
      "advances-that-need-a-closer-reading",
      "the-optional-relock-token",
    ]) {
      expect(anchors, anchor).toContain(anchor);
    }
  });

  it("fail the check when a heading is missing", () => {
    const pages = new Map([
      ["docs/page.md", headingAnchors("# Page\n\n## Read a Diff\n")],
    ]);

    expect(
      unresolvedLinks(
        [
          { document: "docs/page.md", anchor: "read-a-diff", file: "a.sh" },
          { document: "docs/page.md", anchor: "renamed", file: "a.sh" },
          { document: "docs/other.md", anchor: "read-a-diff", file: "b.sh" },
          { document: undefined, anchor: "read-a-diff", file: "c.sh" },
        ],
        pages,
      ),
    ).toEqual([
      "a.sh: docs/page.md has no heading for #renamed",
      "b.sh: docs/other.md is not a known page",
      "c.sh: the anchor read-a-diff names no document",
    ]);
  });

  it("are found as literals and as anchor assignments", () => {
    const text = [
      "ci_actions_document=docs/operations/ci-actions.md",
      "reading_anchor=read-a-lockfile-diff",
      'grep -qF "docs/operations/ci-actions.md#the-optional-relock-token" x',
    ].join("\n");

    expect(emittedLinks(text, "x.sh")).toEqual([
      {
        document: "docs/operations/ci-actions.md",
        anchor: "the-optional-relock-token",
        file: "x.sh",
      },
      {
        document: "docs/operations/ci-actions.md",
        anchor: "read-a-lockfile-diff",
        file: "x.sh",
      },
    ]);
  });
});

describe("anchor assignments", () => {
  it("are read with leading space and quotes", () => {
    const text = [
      "ci_actions_document=docs/operations/ci-actions.md",
      "  reading_anchor=read-a-lockfile-diff",
      '\tother_anchor="the-optional-relock-token"',
      "third_anchor='advances-that-need-a-closer-reading'",
    ].join("\n");

    expect(emittedLinks(text, "x.sh").map((link) => link.anchor)).toEqual([
      "read-a-lockfile-diff",
      "the-optional-relock-token",
      "advances-that-need-a-closer-reading",
    ]);
  });

  it.each([
    'reading_anchor="read-a-lockfile-diff',
    "reading_anchor=$other",
    "reading_anchor=read a-diff",
    "reading_anchor=a#b",
  ])("fail on a line that does not parse: %s", (line) => {
    expect(() => emittedLinks(line, "x.sh")).toThrow(/anchor assignment/);
  });
});

describe("heading anchors", () => {
  it("follow GitHub's slug rules", () => {
    const markdown = [
      "# Title",
      "## The `--no-narrow` flag, again?",
      "## [Linked](https://example.com) heading",
      "## Repeated",
      "## Repeated",
      "```text",
      "## Not a heading",
      "```",
    ].join("\n");

    expect([...headingAnchors(markdown)]).toEqual([
      "title",
      "the---no-narrow-flag-again",
      "linked-heading",
      "repeated",
      "repeated-1",
    ]);
  });
});

// The event names of a workflow's `on`, whichever of the three forms it uses: a
// scalar (`on: push`), a sequence (`on: [push]`) or a mapping.
function triggerNames(on) {
  if (typeof on === "string") return [on];
  if (Array.isArray(on)) return [...on];
  return Object.keys(on ?? {});
}

describe("trigger names", () => {
  it.each([
    ["on: push\n", ["push"]],
    ["on: [push, workflow_dispatch]\n", ["push", "workflow_dispatch"]],
    ["on:\n  - push\n  - schedule\n", ["push", "schedule"]],
    [
      "on:\n  push:\n    branches: [main]\n  schedule: []\n",
      ["push", "schedule"],
    ],
  ])("are read from %j", (yaml, expected) => {
    expect(triggerNames(parseYaml(yaml).on)).toEqual(expected);
  });
});

describe("Actions Relock", () => {
  it("runs on a schedule and on a manual dispatch only", () => {
    const workflow = readWorkflow(repoPath(WORKFLOW));

    expect(triggerNames(workflow.on).sort()).toEqual([
      "schedule",
      "workflow_dispatch",
    ]);
    expect(workflow.on.schedule.map((entry) => ({ ...entry }))).toEqual([
      { cron: "0 17 * * 5" },
    ]);
  });

  it.each(["pull_request", "pull_request_target", "push"])(
    "has no %s trigger, in any form",
    async (trigger) => {
      const text = await readFile(repoPath(WORKFLOW), "utf8");

      expect(triggerNames(readWorkflow(repoPath(WORKFLOW)).on)).not.toContain(
        trigger,
      );
      expect(text).not.toMatch(new RegExp(`^\\s*${trigger}\\s*:`, "m"));
    },
  );

  it("scopes each job's token and reads the secret only in the propose job", () => {
    const workflow = readWorkflow(repoPath(WORKFLOW));
    const jobs = workflow.jobs;

    expect({ ...workflow.permissions }).toEqual({ contents: "read" });
    expect(Object.keys(jobs)).toEqual(["relock", "propose", "report"]);
    expect({ ...jobs.relock.permissions }).toEqual({ contents: "read" });
    expect({ ...jobs.propose.permissions }).toEqual({ contents: "read" });
    expect({ ...jobs.report.permissions }).toEqual({
      contents: "read",
      issues: "write",
    });
    // Nothing outside the propose job reads a secret: not the relock job, which
    // runs a third-party action, not the report job, and not the workflow's
    // top-level keys (its `env`, `defaults` or `concurrency`).
    const { jobs: _jobs, ...topLevel } = workflow;
    // Match the bare context name, so `secrets['X']`, `toJSON(secrets)` and
    // `secrets: inherit` count as reads too.
    expect(JSON.stringify(topLevel)).not.toMatch(/\bsecrets\b/);
    expect(JSON.stringify(jobs.relock)).not.toMatch(/\bsecrets\b/);
    expect(JSON.stringify(jobs.report)).not.toMatch(/\bsecrets\b/);
    expect(JSON.stringify(jobs.propose).match(/\bsecrets\b/g)).toHaveLength(1);
    expect(JSON.stringify(jobs.propose)).toContain(
      "secrets.ACTIONS_RELOCK_GITHUB_TOKEN",
    );
  });

  it("times out every job, serializes runs and checks out without credentials", () => {
    const workflow = readWorkflow(repoPath(WORKFLOW));

    expect({ ...workflow.concurrency }).toEqual({
      group: "${{ github.workflow }}",
      "cancel-in-progress": "false",
    });
    for (const [name, job] of Object.entries(workflow.jobs)) {
      expect(job["timeout-minutes"], name).toBe("15");
      expect(job["runs-on"], name).toBe("ubuntu-latest");
      const checkout = job.steps.find(
        (step) => step.uses === "actions/checkout@v4",
      );
      expect({ ...checkout.with }, name).toEqual({
        "persist-credentials": "false",
      });
    }
  });
});

describe("what runs Actions Relock", () => {
  // The workflow, its composites and their shell tests, by the strings any
  // wiring of them would contain.
  const NAMES = [
    "actions-relock",
    "relock-actions-lock",
    "propose-actions-relock",
    "report-actions-relock",
    "test-ci-log",
    "ci-log.sh",
  ];
  // An npm script must not reach into the composites or the shell tests at all.
  const SCRIPT_PREFIXES = [".github/actions/", ".github/scripts/test-"];

  async function filesUnder(directory) {
    const entries = await readdir(directory, { withFileTypes: true });
    const files = [];
    for (const entry of entries) {
      const file = path.join(directory, entry.name);
      if (entry.isDirectory()) files.push(...(await filesUnder(file)));
      else files.push(file);
    }
    return files.sort();
  }

  // The first of `needles` that `text` contains, or nothing.
  function wiring(text, needles) {
    return needles.find((needle) => text.includes(needle));
  }

  it("is no npm script", async () => {
    const { scripts } = JSON.parse(
      await readFile(repoPath("package.json"), "utf8"),
    );

    for (const [name, command] of Object.entries(scripts)) {
      expect(
        wiring(command, [...NAMES, ...SCRIPT_PREFIXES]),
        `npm script "${name}" runs a relock script or test, which no gate may run`,
      ).toBeUndefined();
    }
  });

  it("is no step of the merge gates", async () => {
    const yaml = await readFile(
      repoPath(".github/workflows/merge-checks.yaml"),
      "utf8",
    );

    expect(wiring(yaml, NAMES)).toBeUndefined();
  });

  it("is run by no hook", async () => {
    const files = await filesUnder(repoPath(".claude/hooks"));

    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
      expect(
        wiring(await readFile(file, "utf8"), [...NAMES, ...SCRIPT_PREFIXES]),
        `${path.relative(repoPath("."), file)} runs a relock script or test, which would stall a session on a maintenance workflow`,
      ).toBeUndefined();
    }
  });

  it("is no entry of the gate registry", () => {
    expect(GATES.length).toBeGreaterThan(0);
    for (const gate of GATES) {
      expect(
        wiring([gate.script, ...gate.args].join(" "), NAMES),
        `the gate "${gate.name}" runs a relock script, which would run it inside \`npm test\``,
      ).toBeUndefined();
    }
  });
});
