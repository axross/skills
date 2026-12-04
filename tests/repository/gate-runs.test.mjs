// Each gate runs once over the checkout. The teeth fixtures exercise failures.
import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { repoPath, runScript } from "../helpers/run.mjs";
import { gate, GATES } from "./gates.mjs";

const skillGate = gate("skill-markdownlint");

function references(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    const entry = statSync(path);
    if (entry.isDirectory()) return references(path);
    return entry.isFile() && name.endsWith(".md") ? [path] : [];
  });
}

describe("repository gates", () => {
  it.each(GATES.filter((record) => record !== skillGate))("$name passes over this repository", ({ script, args, passes }) => {
    const result = runScript(script, args);

    expect(result).toPassCleanly();
    expect(result.stdout).toMatch(passes);
  });

  it("checks every parent and recursive reference independently in both skill tiers", () => {
    const { script, args, passes } = skillGate;
    // A dual-corpus run prints every document and finding. Bound the process
    // while allowing the full report and contention with parallel suite files.
    const result = runScript(script, args, { timeout: 120_000, maxBuffer: 16 * 1024 * 1024 });
    expect(result).toPassCleanly();
    expect(result.stdout).toMatch(passes);

    const roots = [repoPath("skills"), repoPath(".agents/skills")];
    const checked = [...result.stdout.matchAll(/^Checked: (.+)$/gm)].map(([, path]) => path);
    const reports = [...result.stdout.matchAll(/^Corpus: (.+)$/gm)].map(([, report]) => JSON.parse(report));
    expect(reports.map(({ root }) => root)).toEqual(roots);

    const expected = [];
    for (const { root, parents, parentCount } of reports) {
      const dirs = readdirSync(root).map((name) => join(root, name)).filter((path) => statSync(path).isDirectory());
      const expectedParents = dirs.map((dir) => join(dir, "SKILL.md")).sort();
      expect(parentCount).toBeGreaterThan(0);
      expect(parentCount).toBe(expectedParents.length);
      expect([...parents].sort()).toEqual(expectedParents);
      expected.push(...expectedParents);
      for (const dir of dirs) {
        const refs = join(dir, "references");
        if (existsSync(refs)) expected.push(...references(refs));
      }
    }
    expect(checked.sort()).toEqual(expected.sort());
    const rules = [
      "AS001", "AS002", "AS003", "AS004", "AS005", "AS006", "AS007",
      "AS008", "AS009", "AS010", "AS011", "AS012", "AS013",
      "AS101", "AS102", "AS103", "AS104", "AS105", "AS106",
    ].join(", ");
    expect(result.stdout).toContain(`W1-full: ${checked.length} document(s); roots ${JSON.stringify(roots)}; rules ${rules}; exit 0\nmissing-Guidelines audit: off\n`);
  }, 125_000);
});
