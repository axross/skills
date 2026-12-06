import { mkdir, rename, symlink, writeFile } from "node:fs/promises";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { createContext } from "../../skills/agent-skill-authoring/scripts/markdownlint/context.mjs";
import { measureCorpus } from "../../skills/agent-skill-authoring/scripts/markdownlint/corpus.mjs";
import { tempDir, writeSkill } from "../helpers/fixtures.mjs";

function member(root, name, description) {
  return writeSkill(root, name, { frontmatter: { description } });
}

describe("AS102 explicit collection measurement", () => {
  it("counts decoded descriptions and only the parent documents captured at discovery", async () => {
    const root = await tempDir();
    const small = await writeSkill(root, "small", {
      frontmatter: { description: '"' + "\\u0061".repeat(400) + '"' },
      references: { "detail.md": "# Detail\n" },
    });
    const large = await member(root, "large", "日".repeat(300));
    const context = await createContext({ collections: [root] });
    await rename(root, join(await tempDir(), "old"));
    await member(root, "other", "Changed after capture");
    const parents = [join(large, "SKILL.md"), join(small, "SKILL.md")];
    const result = measureCorpus(context);
    expect(result.collections).toEqual([{ root, parents, parentCount: 2, totalDescriptionBytes: 1300, meanDescriptionBytes: 650 }]);
    expect(result.failures).toEqual([]);
    expect(result.findings).toMatchObject([{ path: root, ruleNames: ["AS102"], severity: "warning", errorDetail: expect.stringContaining("650") }]);
  });

  it.each([[1279, false], [1280, false], [1281, true]])("uses the unrounded mean for %i bytes across two parents", async (total, warning) => {
    const root = await tempDir();
    await member(root, "a", "a".repeat(640));
    await member(root, "b", "b".repeat(total - 640));
    const report = measureCorpus(await createContext({ collections: [root] }));
    expect(report.collections[0]).toMatchObject({ parentCount: 2, totalDescriptionBytes: total, meanDescriptionBytes: total / 2 });
    expect(report.failures).toEqual([]);
    expect(report.findings).toHaveLength(warning ? 1 : 0);
  });

  it("keeps overlapping lexical collections independent and counts repeated declarations once", async () => {
    const top = await tempDir();
    const source = join(top, "source");
    const installed = join(top, "installed");
    await mkdir(installed);
    const common = await member(source, "common", "x".repeat(900));
    await member(source, "small", "x".repeat(100));
    await symlink(common, join(installed, "common"), "dir");
    const report = measureCorpus(await createContext({ collections: [source, installed, source] }));
    expect(report.collections).toEqual([
      { root: source, parents: [join(source, "common/SKILL.md"), join(source, "small/SKILL.md")], parentCount: 2, totalDescriptionBytes: 1000, meanDescriptionBytes: 500 },
      { root: installed, parents: [join(installed, "common/SKILL.md")], parentCount: 1, totalDescriptionBytes: 900, meanDescriptionBytes: 900 },
    ]);
    expect(report.failures).toEqual([]);
    expect(report.findings.map(({ path }) => path)).toEqual([installed]);
  });

  it.each([null, "42", "a".repeat(1025), '"bad\\d"'])("identifies the parent with an unavailable description (%#)", async (value) => {
    const root = await tempDir();
    await member(root, "ok", "x".repeat(800));
    const invalid = await member(root, "invalid", value);
    const result = measureCorpus(await createContext({ collections: [root] }));
    expect(result).toEqual({ collections: [], findings: [], failures: [expect.stringContaining(join(invalid, "SKILL.md"))] });
  });

  it("does not shrink the denominator when a captured parent is absent from the run", async () => {
    const root = await tempDir();
    const first = await member(root, "one", "x".repeat(800));
    await member(root, "two", "x".repeat(600));
    const context = await createContext({ collections: [root] });
    const missing = join(first, "SKILL.md");
    context.documents.delete(missing);
    expect(measureCorpus(context)).toEqual({ collections: [], findings: [], failures: [expect.stringContaining(missing)] });
  });

  it("identifies an undecodable parent during discovery", async () => {
    const root = await tempDir();
    const skill = await member(root, "probe", "description");
    const path = join(skill, "SKILL.md");
    await writeFile(path, Buffer.from([0xff]));
    await expect(createContext({ collections: [root] })).rejects.toThrow(`Invalid UTF-8 in ${path}`);
  });

  it("requires explicit complete collections, including when focused inputs also belong to the collection", async () => {
    const root = await tempDir();
    const skill = await member(root, "probe", "description");
    for (const input of [{ skills: [skill] }, { skills: [skill], collections: [root] }, { collections: [root], files: [join(skill, "SKILL.md")] }]) {
      const result = measureCorpus(await createContext(input));
      expect(result).toEqual({ collections: [], findings: [], failures: [expect.stringMatching(/requires explicit collection roots/)] });
    }
  });
});
