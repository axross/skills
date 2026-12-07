import { spawnSync } from "node:child_process";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { tempDir, writeFileIn, writeSkill } from "../helpers/fixtures.mjs";
import { REPO_ROOT, runScript } from "../helpers/run.mjs";

const CLI = "skills/agent-skill-authoring/scripts/markdownlint/cli.mjs";

describe("advisory CLI coverage and failures", () => {
  it("emits all six bundled advisories with source lines while keeping a warning-only run successful", async () => {
    const root = await tempDir();
    const config = await writeFileIn(root, "config.json", JSON.stringify({ default: false }));
    const body = [
      "# Probe", "",
      "The RFC 2119 keywords in this document are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).", "",
      "## Inputs", "",
      "Input details are in the [field guide](./references/Field_guide.md).", "",
      "**Guidelines:**", "", "- MUST usually keep records.", "",
    ].join("\n");
    const skill = await writeSkill(root, "probe", {
      frontmatter: { description: "The ability to preserve a record." },
      body,
      references: { "Field_guide.md": "# Field Guide\n\nVerified against Vendor docs.\n\n~~~text\nThis is a short sentence.\n~~~\n" },
    });
    const result = runScript(CLI, ["--skill", skill, "--config", config]);
    expect(result.code, result.output).toBe(0);
    for (const id of ["AS101", "AS102", "AS103", "AS104", "AS105", "AS106"]) {
      expect(result.stdout).toMatch(new RegExp(`\\.md:\\d+ warning ${id}\\b`));
    }
  });

  it("rejects focused selections and individual roots when a collection mean is requested", async () => {
    const root = await tempDir();
    const collection = join(root, "collection");
    const skill = await writeSkill(collection, "probe", { body: "# Probe\n", frontmatter: { description: "text" } });
    const parent = join(skill, "SKILL.md");
    for (const args of [
      ["--skill", skill],
      ["--collection", collection, "--skill", skill],
      ["--collection", collection, "--file", parent],
      ["--collection", collection, "--rule", "AS102"],
    ]) {
      const result = runScript(CLI, ["--corpus", ...args]);
      expect(result.code, result.output).toBe(2);
      expect(result.stderr).toMatch(/corpus/i);
      expect(result.stdout).not.toMatch(/^Corpus: |W1-full:|Checked:/m);
    }
  });

  it("identifies the invalid member without publishing a mean over the survivors", async () => {
    const root = await tempDir();
    const collection = join(root, "collection");
    const config = await writeFileIn(root, "config.json", JSON.stringify({ default: false }));
    await writeSkill(collection, "good", { body: "# Good\n", frontmatter: { description: "x".repeat(800) } });
    const invalid = await writeSkill(collection, "invalid", { body: "# Invalid\n", frontmatter: { description: "null" } });
    const args = ["--collection", collection, "--config", config];
    const ordinary = runScript(CLI, args);
    expect(ordinary.code, ordinary.output).toBe(1);
    expect(ordinary.stdout).toContain(`${join(invalid, "SKILL.md")}:3 error AS001`);
    const requested = runScript(CLI, [...args, "--corpus"]);
    expect(requested.code, requested.output).toBe(2);
    expect(requested.stderr).toContain(join(invalid, "SKILL.md"));
    expect(requested.stdout).not.toMatch(/^Corpus: |Checked:/m);
  });

  it("treats a bundled advisory that crashes as a failed validation and names its missing coverage", async () => {
    const root = await tempDir();
    const skill = await writeSkill(root, "probe", { body: "# Probe\n", frontmatter: { description: "text" } });
    const parent = join(skill, "SKILL.md");
    const result = spawnSync(process.execPath, ["--input-type=module", "-e", `
      import { createContext } from "agent-skill-markdownlint/context";
      import { runValidation } from "agent-skill-markdownlint/run";
      const [skill, parent] = process.argv.slice(1);
      const context = await createContext({ skills: [skill] });
      Object.defineProperty(context.documents.get(parent), "bytes", {
        get() { throw new Error("fixture snapshot read failed"); }
      });
      const result = await runValidation(context, { rules: ["AS102"], standardConfig: { default: false } });
      console.log(JSON.stringify(result));
      process.exitCode = result.code;
    `, skill, parent], { cwd: REPO_ROOT, encoding: "utf8" });
    expect({ status: result.status, stderr: result.stderr }).toEqual({ status: 2, stderr: "" });
    const { failures } = JSON.parse(result.stdout);
    expect(failures).toContain(`AS102 runtime failure in ${parent}: fixture snapshot read failed`);
    expect(failures).toContain(`Custom-rule coverage gap: ${parent} AS102`);
  });
});
