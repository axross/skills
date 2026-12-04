import { spawnSync } from "node:child_process";
import { chmod, cp, mkdir, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

import { describe, expect, it } from "vitest";

import { createContext } from "../../skills/agent-skill-authoring/scripts/markdownlint/context.mjs";
import { createConfiguration, createRules } from "../../skills/agent-skill-authoring/scripts/markdownlint/rules.mjs";
import { runValidation } from "../../skills/agent-skill-authoring/scripts/markdownlint/run.mjs";
import { tempDir, writeFileIn, writeSkill } from "../helpers/fixtures.mjs";
import { lockedRuntimePackages } from "../helpers/markdownlint-consumer.mjs";
import { repoPath, runScript } from "../helpers/run.mjs";

const CLI = "skills/agent-skill-authoring/scripts/markdownlint/cli.mjs";
const NO_STANDARD = { default: false };
const W1_ONLY = { standardConfig: NO_STANDARD, rules: ["AS001", "AS010"] };
const MANDATORY_RULES = Array.from({ length: 13 }, (_, index) => `AS${String(index + 1).padStart(3, "0")}`);
const ADVISORIES = ["AS101", "AS102", "AS103", "AS104", "AS105", "AS106"];
const ALL_RULES = [...MANDATORY_RULES, ...ADVISORIES];
const COMPACT = "The RFC 2119 keywords in this document are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).";
const W2_BODY = `# Probe Skill\n\n${COMPACT}\n\n## Rules\n\nA demonstration of the rule.\n\n**Guidelines:**\n\n- SHALL preserve output.\n`;
const FOUNDATION_AND_LINKS = ["AS001", "AS010", "AS011", "AS012", "AS013"];

/** keep deliberately minimal W1 fixtures focused through the public partial-selection contract. */
async function check(options) {
  const dir = await writeSkill(await tempDir(), "probe-skill", options);
  const context = await createContext({ skills: [dir] });
  return runValidation(context, W1_ONLY);
}

/** a fixture process exposes genuine warnings/throws through the public extension API, not test hooks. */
function extensionProcess(dir, body) {
  const contextURL = pathToFileURL(repoPath("skills/agent-skill-authoring/scripts/markdownlint/context.mjs")).href;
  const runURL = pathToFileURL(repoPath("skills/agent-skill-authoring/scripts/markdownlint/run.mjs")).href;
  return spawnSync(process.execPath, ["--input-type=module", "-e", `
    import {createContext} from ${JSON.stringify(contextURL)};
    import {runValidation} from ${JSON.stringify(runURL)};
    const context=await createContext({skills:[process.argv[1]]});
    ${body}
    console.log(JSON.stringify(result));process.exitCode=result.code;
  `, dir], { encoding: "utf8" });
}

describe("AS001", () => {
  it.each([
    ["a".repeat(1024), 0],
    ["a".repeat(1025), 1],
    [JSON.stringify("日".repeat(341) + "a"), 0],
    [JSON.stringify("日".repeat(341) + "ab"), 1],
    ['"' + "\\u0061".repeat(1024) + '"', 0],
    ['"' + "\\u0061".repeat(1025) + '"', 1],
    [JSON.stringify("a".repeat(1003) + "<!-- raw comment -->"), 0],
    [JSON.stringify("a".repeat(1006) + "<!-- raw comment -->"), 1],
  ])("measures decoded UTF-8 bytes independently of quoting and comment preprocessing (%#)", async (description, code) => {
    const result = await check({ frontmatter: { description } });
    expect(result.code).toBe(code);
    expect(result.failures).toEqual([]);
    if (code) expect(result.findings).toContainEqual(expect.objectContaining({ ruleNames: ["AS001"], lineNumber: 3, errorDetail: expect.stringContaining("1,024 decoded UTF-8 bytes") }));
  });

  it.each([
    ["42", /nonempty string/], ["null", /nonempty string/], ['""', /nonempty string/],
    ["{ nested: value }", /nonempty string/], ["[value]", /nonempty string/],
    ["text # silently truncated", /inline comment/], ["text: structure", /Invalid YAML/],
    ['"bad\\d"', /Invalid YAML/], ['"never closed', /Invalid YAML/],
    ["'unpaired ' quote'", /Invalid YAML/],
    ["|\n  block text", /block and multiline/], [">\n  folded text", /block and multiline/],
    ['"first\n  second"', /block and multiline/], ["first\n  second", /block and multiline/],
    ["&anchor value", /anchors/], ["*unknown", /aliases/], ["!!str value", /explicit tags/],
  ])("distinguishes required scalar representations (%#)", async (description, detail) => {
    const result = await check({ frontmatter: { description } });
    expect(result.code).toBe(1);
    expect(result.failures).toEqual([]);
    expect(result.findings.some((finding) => detail.test(finding.errorDetail))).toBe(true);
  });

  it.each([
    ["# Missing YAML\n", /Missing or unclosed/],
    ["---\nname: probe-skill\ndescription: text\n---not-a-delimiter\n", /Missing or unclosed/],
    ["---\n- item\n---\n", /must be a mapping/],
    ["---\nname: probe-skill\ndescription: one\ndescription: two\n---\n", /DUPLICATE_KEY/],
    ["---\ndescription: text\n---\n", /Missing required name/],
    ["---\nname: probe-skill\n---\n", /Missing required description/],
    ["---\nname: Wrong_Name\ndescription: text\n---\n", /kebab-case/],
    ["---\nname: other-name\ndescription: text\n---\n", /does not match/],
  ])("validates the actual leading YAML block (%#)", async (raw, detail) => {
    const result = await check({ raw });
    expect(result.code).toBe(1);
    expect(result.failures).toEqual([]);
    expect(result.findings.some((finding) => detail.test(finding.errorDetail))).toBe(true);
  });

  it.each([64, 65])("checks the name character boundary (%i)", async (length) => {
    const dir = await writeSkill(await tempDir(), "a".repeat(length));
    const result = await runValidation(await createContext({ skills: [dir] }), W1_ONLY);
    expect(result.code).toBe(length === 64 ? 0 : 1);
    if (length === 65) expect(result.findings[0].errorDetail).toMatch(/64 characters/);
  });

  it("accepts legal escapes, quoting and supported optional metadata without expanding alias graphs", async () => {
    const result = await check({ raw: `---
name: "probe-skill"
description: "An escaped \\n and \\u65e5 plus quoted # and: text" # a comment outside a quoted scalar
license: MIT
compatibility: Local files
allowed-tools: Read Write
metadata:
  tag: custom
user-invocable: false
when_to_use: An optional extension
model: optional-host-model
notes: &cycle [*cycle]
---
# Probe
` });
    expect(result).toMatchObject({ code: 0, findings: [], failures: [] });
  });

  it.each([
    ["colon at end", "trailing:", 1],
    ["tight colon", "version 10:2025", 0],
    ["tight hash", "issue#197", 0],
    ["leading hyphen", "-prefixed text", 0],
    ["list opener", "- prefixed text", 1],
    ["backslash", "\\path", 0],
    ["tilde", "~approximately", 0],
    ["embedded flow indicators", "brackets [here] and {there}", 0],
    ["literal single-quoted backslash", "'\\d'", 0],
    ["doubled apostrophe", "'it''s quoted'", 0],
    ["short hex escape", "\"\\x1\"", 1],
    ["unescaped interior quote", "\"a \"value\" here\"", 1],
    ["unclosed single quote", "'unfinished", 1],
    ["invalid regex escapes", "\"\\d\\s\\w\"", 1],
    ["defined YAML escapes", "\"legal \\0\\a\\b\\t\\n\\v\\f\\r\\e\\ \\\"\\/\\\\\\N\\_\\L\\P \\x41\\u0041\\U00000041\"", 0],
  ])("checks YAML scalar punctuation and escapes: %s", async (_name, description, code) => {
    const result = await check({ frontmatter: { description } });
    expect(result).toMatchObject({ code, failures: [] });
    if (code === 0) expect(result.findings).toEqual([]);
    else expect(result.findings).toContainEqual(expect.objectContaining({ ruleNames: ["AS001"] }));
  });

  it.each(["\n", "\r\n"])("reports scalar and opener lines in the original source (%j)", async (newline) => {
    const result = await check({ raw: ["---", "name: probe-skill", "description: 42", "---", "", "# Probe", "", "~~~", "text"].join(newline) });
    expect(result.code).toBe(1);
    expect(result.findings).toEqual(expect.arrayContaining([
      expect.objectContaining({ ruleNames: ["AS001"], lineNumber: 3 }),
      expect.objectContaining({ ruleNames: ["AS010"], lineNumber: 8 }),
    ]));
  });

  it.each(["\n", "\r\n"])("accepts one initial BOM without changing raw bytes or offsets (%j)", async (newline) => {
    const root = await tempDir();
    const raw = "\uFEFF" + ["---", "name: probe-skill", "description: text", "---", "# Probe Skill", ""].join(newline);
    const dir = await writeSkill(root, "probe-skill", { raw });
    const context = await createContext({ skills: [dir] });
    const document = context.documents.get(join(dir, "SKILL.md"));
    expect(document.raw).toBe(raw);
    expect(document.bytes.equals(Buffer.from(raw))).toBe(true);
    expect(document.bodyOffset).toBe(4);
    expect(await runValidation(context, { standardConfig: NO_STANDARD })).toMatchObject({ code: 0, findings: [], failures: [] });
    const config = await writeFileIn(root, "standard.json", JSON.stringify(NO_STANDARD));
    const result = runScript(CLI, ["--skill", dir, "--config", config]);
    expect(result).toMatchObject({ code: 0, stderr: "" });
    expect(result.stdout).toMatch(/W1-full: 1 document/);
  });

  it.each(["\n", "\r\n"])("retains scalar and fence violations after an initial BOM (%j)", async (newline) => {
    const result = await check({ raw: "\uFEFF" + ["---", "name: probe-skill", "description: 42", "---", "", "# Probe", "", "~~~", "text"].join(newline) });
    expect(result).toMatchObject({ code: 1, failures: [] });
    expect(result.findings).toEqual([
      expect.objectContaining({ ruleNames: ["AS001"], lineNumber: 3, errorDetail: expect.stringContaining("nonempty string") }),
      expect.objectContaining({ ruleNames: ["AS010"], lineNumber: 8 }),
    ]);
  });

  it.each([1021, 1022])("does not trim a BOM inside a required scalar (%i)", async (length) => {
    const result = await check({ raw: `\uFEFF---\nname: probe-skill\ndescription: ${JSON.stringify("\uFEFF" + "a".repeat(length))}\n---\n# Probe\n` });
    expect(result).toMatchObject({ code: length === 1021 ? 0 : 1, failures: [] });
    if (length === 1022) expect(result.findings).toEqual([expect.objectContaining({ ruleNames: ["AS001"], lineNumber: 3, errorDetail: expect.stringContaining("1,024 decoded UTF-8 bytes") })]);
  });

  it.each(["\n\uFEFF", " \uFEFF", "\uFEFF\uFEFF"])("rejects a misplaced or repeated leading BOM (%j)", async (prefix) => {
    const result = await check({ raw: `${prefix}---\nname: probe-skill\ndescription: text\n---\n# Probe\n` });
    expect(result).toMatchObject({ code: 1, failures: [] });
    expect(result.findings).toContainEqual(expect.objectContaining({ ruleNames: ["AS001"], lineNumber: 1, errorDetail: expect.stringContaining("Missing or unclosed") }));
  });
});

describe("AS010", () => {
  it.each([
    ["```\ntext", false], ["```\ntext\n````", true], ["```\ntext\n~~\n", false],
    ["````\n```\n", false], ["~~~\ntext\n~~~~", true], ["```\n```", true], ["```", false],
    ["> ```\n>", false], ["> ```\n> ```", true],
    ["> > ~~~\n> >", false], ["> > ~~~\n> > ~~~~", true],
    ["- ```\n  ", false], ["- ```\n  ```", true], ["- ```\n      ```", false],
    ["- outer\n  - ~~~\n    text\n    ~~~", true],
    ["> ```\n> text\noutside", false], ["> ```\r\n>\r\n", false],
    ["    ```\n    ordinary indented code\n", true],
    ["``` invalid ` info\nordinary text\n", true],
    ["<!--\n```\ncomment\n-->\n", true],
    ["````markdown\n---\nname: Example_Name\n---\n```\n````\n", true],
  ])("distinguishes explicit closure from EOF/container auto-closing (%#)", async (body, closed) => {
    const result = await check({ body });
    expect(result.code).toBe(closed ? 0 : 1);
    expect(result.failures).toEqual([]);
    expect(result.findings.filter((finding) => finding.ruleNames[0] === "AS010")).toHaveLength(closed ? 0 : 1);
  });

  it("checks nested references without interpreting fenced frontmatter examples as document metadata", async () => {
    const dir = await writeSkill(await tempDir(), "probe-skill", { body: "[nested](./references/nested/detail.md)\n" });
    const path = await writeFileIn(dir, "references/nested/detail.md", "# Detail\n\n> ~~~\n>");
    const result = await runValidation(await createContext({ skills: [dir] }), { standardConfig: NO_STANDARD, rules: FOUNDATION_AND_LINKS });
    expect(result.code).toBe(1);
    expect(result.documents).toContain(path);
    expect(result.findings).toEqual(expect.arrayContaining([
      expect.objectContaining({ path, ruleNames: ["AS010"], lineNumber: 3 }),
      expect.objectContaining({ path, ruleNames: ["AS013"] }),
    ]));
    expect(result.findings).toHaveLength(2);
  });
});

describe("explicit context and protected execution", () => {
  it("retains raw CRLF bytes and uses captured content even after the disk file changes", async () => {
    const root = await tempDir();
    const raw = "---\r\nname: probe-skill\r\ndescription: 日本語 <!-- raw -->\r\n---\r\n# Probe Skill\r\n";
    const dir = await writeSkill(root, "probe-skill", { raw });
    const path = join(dir, "SKILL.md");
    const context = await createContext({ skills: [dir] });
    expect(context.documents.get(path).raw).toBe(raw);
    expect(context.documents.get(path).bytes.equals(Buffer.from(raw))).toBe(true);
    await rm(path);
    const result = await runValidation(context, { standardConfig: NO_STANDARD });
    expect(result).toMatchObject({ code: 0, findings: [], failures: [] });
  });

  it("discovers symlinked collection directories and every nested reference", async () => {
    const root = await tempDir();
    const dir = await writeSkill(root, "probe-skill", { body: W2_BODY + "\nFurther reading: [nested](./references/nested/detail.md)\n" });
    await writeFileIn(dir, "references/nested/detail.md", "# Detail\n");
    const collection = join(root, "collection");
    await mkdir(collection);
    await symlink(dir, join(collection, "probe-skill"));
    const context = await createContext({ collections: [collection] });
    expect(context.documents.size).toBe(2);
    const result = await runValidation(context, { standardConfig: NO_STANDARD });
    expect(result).toMatchObject({ code: 1, scope: "W1-full", failures: [] });
    expect(result.findings.map(({ path, ruleNames, severity }) => [path, ruleNames[0], severity]).sort()).toEqual([
      [join(collection, "probe-skill/SKILL.md"), "AS101", "warning"],
      [join(collection, "probe-skill/references/nested/detail.md"), "AS013", "error"],
      [join(collection, "probe-skill/references/nested/detail.md"), "AS102", "warning"],
    ]);
  });

  it.each(["SKILL.md", "references/detail.md"])("keeps declared applicability when focused %s uses a symlink target path", async (file) => {
    const root = await tempDir();
    const dir = await writeSkill(root, "probe-skill", { frontmatter: { name: "other-name" }, body: "[detail](./references/detail.md)\n\n> ```\n>" });
    await writeFileIn(dir, "references/detail.md", "# Detail\n\n> ```\n>");
    const collection = join(root, "collection");
    await mkdir(collection);
    const alias = join(collection, "probe-skill");
    await symlink(dir, alias);
    const context = await createContext({ collections: [collection], files: [join(dir, file)] });
    const result = await runValidation(context, { standardConfig: NO_STANDARD });
    expect(result).toMatchObject({ code: 1, scope: "partial", failures: [] });
    expect(result.documents).toEqual([join(alias, file)]);
    expect(result.findings.map((finding) => finding.ruleNames[0]).sort()).toEqual(file === "SKILL.md" ? ["AS001", "AS010", "AS101"] : ["AS010", "AS102"]);
    const config = await writeFileIn(root, "standard.json", JSON.stringify(NO_STANDARD));
    const processResult = runScript(CLI, ["--collection", collection, "--file", join(dir, file), "--config", config]);
    expect(processResult.code).toBe(1);
    expect(processResult.stdout).toMatch(/AS010/);
    expect(processResult.stdout).toMatch(/partial:/);
    const unrelated = await runValidation(await createContext({ files: [join(dir, file)] }), { standardConfig: NO_STANDARD });
    expect(unrelated).toMatchObject({ code: 0, findings: [], failures: [] });
  });

  it.each(["exact-skill", "physical-skill", "exact-reference"])("preserves applicability when a skill and reference share bytes (%s)", async (selection) => {
    const root = await tempDir();
    const actual = await writeSkill(root, "a-skill", { frontmatter: { description: "42" } });
    const collection = join(root, "collection");
    await mkdir(collection);
    const declared = join(collection, "a-skill");
    await symlink(actual, declared);
    const later = await writeSkill(collection, "z-skill", { body: "[borrowed](./references/borrowed.md)\n" });
    await mkdir(join(later, "references"));
    const borrowed = join(later, "references/borrowed.md");
    await symlink(join(actual, "SKILL.md"), borrowed);
    const file = selection === "exact-reference" ? borrowed : join(selection === "exact-skill" ? declared : actual, "SKILL.md");
    const context = await createContext({ collections: [collection], files: [file] });
    const result = await runValidation(context, W1_ONLY);
    expect(result).toMatchObject({ code: selection === "exact-reference" ? 0 : 1, scope: "partial", failures: [] });
    expect(result.documents).toEqual([selection === "exact-reference" ? borrowed : join(declared, "SKILL.md")]);
    expect(result.findings.map((finding) => finding.ruleNames[0])).toEqual(selection === "exact-reference" ? [] : ["AS001"]);
  });

  it("refuses a collection with a missing mandatory parent instead of validating its passing subset", async () => {
    const root = await tempDir();
    await writeSkill(root, "probe-skill");
    await mkdir(join(root, "missing-skill"));
    const result = runScript(CLI, ["--collection", root]);
    expect(result.code).toBe(2);
    expect(result.stderr).toMatch(/SKILL\.md/);
    expect(result.stdout).not.toMatch(/W1-full|Checked:/);
  });

  it("rejects empty selection, unknown options and unavailable rule selection", async () => {
    expect(runScript(CLI).code).toBe(2);
    expect(runScript(CLI, ["--ignore", "*"]).code).toBe(2);
    const root = await tempDir();
    expect(runScript(CLI, ["--collection", root]).code).toBe(2);
    const dir = await writeSkill(root, "probe-skill");
    const config = await writeFileIn(root, "standard.json", JSON.stringify(NO_STANDARD));
    const result = runScript(CLI, ["--skill", dir, "--config", config, "--rule", "MISSING"]);
    expect(result.code).toBe(2);
    expect(result.stderr).toMatch(/unavailable custom rule/);
  });

  it.each([null, false, 0, "", true, 1, "AS001", {}, []].map(rules => ({ rules })))("rejects malformed supplied rule selections before execution (%j)", async ({ rules }) => {
    const dir = await writeSkill(await tempDir(), "probe-skill");
    const context = await createContext({ skills: [dir] });
    const result = await runValidation(context, { standardConfig: NO_STANDARD, rules });
    expect(result).toMatchObject({ code: 2, scope: "partial", rules: [], findings: [] });
    expect(result.failures).toEqual([expect.stringMatching(/nonempty array/)]);
  });

  it("rejects invalid UTF-8, missing context and effective unreadability", async () => {
    const root = await tempDir();
    const dir = await writeSkill(root, "probe-skill");
    const path = join(dir, "SKILL.md");
    await writeFile(path, Buffer.from([0xff, 0xfe]));
    expect(runScript(CLI, ["--skill", dir]).code).toBe(2);
    await writeFile(path, "# Probe\n");
    await chmod(root, 0o755);
    await chmod(dir, 0o755);
    const identity = process.getuid?.() === 0 ? { uid: 65534, gid: 65534 } : {};
    const readable = spawnSync(process.execPath, [repoPath(CLI), "--skill", dir], { ...identity, encoding: "utf8" });
    expect(readable.status, readable.stderr).toBe(1);
    expect(readable.stdout).toMatch(/AS001/);
    await chmod(path, 0);
    const unreadable = spawnSync(process.execPath, [repoPath(CLI), "--skill", dir], { ...identity, encoding: "utf8" });
    expect(unreadable.status, unreadable.stderr).toBe(2);
    expect(unreadable.stderr).toMatch(/EACCES/);
    await chmod(path, 0o600);
    expect((await runValidation(null)).code).toBe(2);
    expect((await runValidation({ documents: {} })).code).toBe(2);
    const rules = createRules(null);
    expect(() => rules[0].function({ name: path }, () => {})).toThrow(/Missing source context/);
  });

  it("blocks reference directory cycles rather than recursing forever", async () => {
    const dir = await writeSkill(await tempDir(), "probe-skill");
    await mkdir(join(dir, "references"));
    await symlink(join(dir, "references"), join(dir, "references", "cycle"));
    await expect(createContext({ skills: [dir] })).rejects.toThrow(/cycle/);
  });

  it.each(["nested", "top-level", "prefix-sibling"])("rejects external reference directory targets before reading their contents (%s)", async (location) => {
    const root = await tempDir();
    const dir = await writeSkill(root, "probe-skill");
    const external = join(root, location === "prefix-sibling" ? "probe-skill-external" : "external");
    await writeFileIn(external, "unrelated.md", Buffer.from([0xff]));
    const link = location === "top-level" ? join(dir, "references") : join(dir, "references/linked");
    if (location !== "top-level") await mkdir(join(dir, "references"));
    await symlink(external, link);
    await expect(createContext({ skills: [dir] })).rejects.toThrow(/Reference directory escapes skill root/);
    const result = runScript(CLI, ["--skill", dir]);
    expect(result.code).toBe(2);
    expect(result.stderr).toMatch(/Reference directory escapes skill root/);
    expect(result.stdout).not.toMatch(/W1-full|Checked:/);
  });

  it("follows internal reference directory links relative to a canonical aliased skill root", async () => {
    const root = await tempDir();
    const actual = await writeSkill(root, "probe-skill", { body: W2_BODY + "\nFurther reading: [nested](./references/internal/nested/detail.md)\n" });
    await writeFileIn(actual, "assets/nested/detail.md", "# Detail\n\n> ```\n>");
    await mkdir(join(actual, "references"));
    await symlink(join(actual, "assets"), join(actual, "references/internal"));
    const aliasRoot = join(root, "aliases");
    await mkdir(aliasRoot);
    const declared = join(aliasRoot, "probe-skill");
    await symlink(actual, declared);
    const context = await createContext({ skills: [declared] });
    const reference = join(declared, "references/internal/nested/detail.md");
    expect([...context.documents.keys()]).toEqual([join(declared, "SKILL.md"), reference]);
    expect(context.documents.get(reference).kind).toBe("reference");
    const result = await runValidation(context, { standardConfig: NO_STANDARD });
    expect(result).toMatchObject({ code: 1, failures: [] });
    expect(result.findings.map((finding) => finding.ruleNames[0]).sort()).toEqual(["AS010", "AS013", "AS101", "AS102"]);
    const config = await writeFileIn(root, "standard.json", JSON.stringify(NO_STANDARD));
    const processResult = runScript(CLI, ["--skill", declared, "--config", config]);
    expect(processResult.code).toBe(1);
    expect(processResult.stdout).toMatch(/AS010/);
    expect(processResult.stdout).toMatch(/W1-full: 2 document/);
  });

  it("ignores hostile inherited/local CLI2 configurations and inline mandatory suppression", async () => {
    const root = await tempDir();
    const dir = await writeSkill(root, "probe-skill", { raw: "---\nname: other-name\ndescription: text\n---\n<!-- markdownlint-disable AS001 AS010 -->\n~~~\n" });
    await writeFileIn(root, ".markdownlint-cli2.jsonc", JSON.stringify({ config: { default: false, AS001: false, AS010: false }, ignores: ["**"], fix: true }));
    await writeFileIn(dir, ".markdownlint.json", JSON.stringify({ default: false, AS001: false, AS010: false }));
    await writeFileIn(dir, ".markdownlint-cli2.mjs", 'throw new Error("must not import local config")');
    const config = await writeFileIn(root, "standard.json", JSON.stringify({ default: false, AS001: false, AS010: false }));
    const before = await readFile(join(dir, "SKILL.md"), "utf8");
    const result = runScript(CLI, ["--skill", dir, "--config", config], { cwd: root });
    expect(result.code).toBe(1);
    expect(result.stdout).toMatch(/AS001/);
    expect(result.stdout).toMatch(/AS010/);
    expect(result.stdout).toMatch(/W1-full: 1 document/);
    expect(result.stderr).toBe("");
    expect(await readFile(join(dir, "SKILL.md"), "utf8")).toBe(before);
  });

  it("protects an ignored nested reference, while explicit focused documents cannot claim full scope", async () => {
    const root = await tempDir();
    const dir = await writeSkill(root, "probe-skill", { body: W2_BODY });
    const reference = await writeFileIn(dir, "references/nested/detail.md", "~~~\n");
    await writeFileIn(root, ".markdownlint-cli2.jsonc", JSON.stringify({ ignores: ["**/references/**"] }));
    const config = await writeFileIn(root, "standard.json", JSON.stringify(NO_STANDARD));
    const full = runScript(CLI, ["--skill", dir, "--config", config], { cwd: root });
    expect(full.code).toBe(1);
    expect(full.stdout).toMatch(/AS010/);
    expect(full.stdout).toContain(reference);
    const partial = runScript(CLI, ["--skill", dir, "--file", join(dir, "SKILL.md"), "--config", config], { cwd: root });
    expect(partial.code).toBe(0);
    expect(partial.stdout).toMatch(/partial: 1 document/);
    expect(partial.stdout).not.toMatch(/W1-full/);
  });

  it("runs actual standard checks and preserves their inline exceptions on unrelated Markdown", async () => {
    const root = await tempDir();
    const path = await writeFileIn(root, "ordinary.md", "# Ordinary  \n");
    const config = await writeFileIn(root, "standard.json", JSON.stringify({ default: false, MD009: { br_spaces: 0 } }));
    const failed = runScript(CLI, ["--file", path, "--config", config]);
    expect(failed.code).toBe(1);
    expect(failed.stdout).toMatch(/MD009/);
    expect(failed.stdout).not.toMatch(/error AS001|error AS010/);
    await writeFile(path, "<!-- markdownlint-disable-next-line MD009 -->\n# Ordinary  \n");
    const passed = runScript(CLI, ["--file", path, "--config", config]);
    expect(passed.code).toBe(0);
    expect(passed.stdout).toMatch(/partial: 1 document/);
  });

  it("returns a single document identity for standard and custom diagnostics", async () => {
    const root = await tempDir();
    const dir = await writeSkill(root, "probe-skill", { frontmatter: { description: "42" }, body: "# Probe \n\n~~~\n" });
    const path = join(dir, "SKILL.md");
    const standardConfig = { default: false, MD009: true };
    const result = await runValidation(await createContext({ skills: [dir] }), { standardConfig });
    expect(result).toMatchObject({ code: 1, documents: [path], failures: [] });
    expect(result.findings.map((finding) => finding.ruleNames[0]).sort()).toEqual(["AS001", "AS002", "AS010", "MD009"]);
    expect(result.findings.map((finding) => finding.path)).toEqual([path, path, path, path]);
    const config = await writeFileIn(root, "standard.json", JSON.stringify(standardConfig));
    const processResult = runScript(CLI, ["--skill", dir, "--config", config], { cwd: root });
    expect(processResult.code).toBe(1);
    for (const id of ["MD009", "AS001", "AS002", "AS010"]) {
      expect(processResult.stdout.split("\n").find((line) => line.includes(`error ${id}`))?.startsWith(`${path}:`)).toBe(true);
    }
  });

  it("preserves a POSIX literal-backslash filename through actual CLI2 and CLI findings", async () => {
    const root = await tempDir();
    const dir = await writeSkill(root, "probe-skill", { body: W2_BODY + "\nFurther reading: [file](./references/back%5Cslash.md)\n" });
    const path = await writeFileIn(dir, "references/back\\slash.md", "# Detail \n\n~~~\n");
    const standardConfig = { default: false, MD009: true };
    const result = await runValidation(await createContext({ skills: [dir] }), { standardConfig });
    expect(result).toMatchObject({ code: 1, failures: [] });
    expect(result.findings.map((finding) => [finding.path, finding.ruleNames[0]]).sort()).toEqual([
      [path, "MD009"], [path, "AS010"], [path, "AS102"], [path, "AS105"], [join(dir, "SKILL.md"), "AS101"],
    ].sort());
    const config = await writeFileIn(root, "standard.json", JSON.stringify(standardConfig));
    const processResult = runScript(CLI, ["--skill", dir, "--config", config], { cwd: root });
    expect(processResult.code).toBe(1);
    for (const id of ["MD009", "AS010"]) expect(processResult.stdout.split("\n").find((line) => line.includes(`error ${id}`))?.startsWith(`${path}:`)).toBe(true);
  });

  it("labels a rule-only selection partial and enforces mandatory severity despite ruleConfig", async () => {
    const dir = await writeSkill(await tempDir(), "probe-skill", { frontmatter: { name: "other-name" } });
    const context = await createContext({ skills: [dir] });
    const partial = await runValidation(context, { standardConfig: NO_STANDARD, rules: ["AS010"] });
    expect(partial).toMatchObject({ code: 0, scope: "partial", rules: ["AS010"] });
    const full = await runValidation(context, { standardConfig: NO_STANDARD, ruleConfig: { AS001: false } });
    expect(full.code).toBe(1);
    expect(createConfiguration(context).config).toEqual({ default: false, ...Object.fromEntries(MANDATORY_RULES.map(id => [id, true])), ...Object.fromEntries(ADVISORIES.map(id => [id, { severity: "warning" }])) });
  });

  it("checks captured source instead of normalized rule lines and refuses lost token context", async () => {
    const dir = await writeSkill(await tempDir(), "probe-skill", { frontmatter: { description: JSON.stringify("a".repeat(1025)) } });
    const context = await createContext({ skills: [dir] });
    const path = join(dir, "SKILL.md");
    const findings = [];
    createRules(context)[0].function({ name: path, lines: ["normalized content without YAML"] }, (finding) => findings.push(finding));
    expect(findings).toEqual([expect.objectContaining({ lineNumber: 3, detail: expect.stringContaining("1,024 decoded UTF-8 bytes") })]);
    context.documents.get(path).tokens = null;
    const failed = await runValidation(context, { standardConfig: NO_STANDARD });
    expect(failed.code).toBe(2);
    expect(failed.failures.join("\n")).toMatch(/AS010 runtime failure/);
  });

  it("preserves standard warning-only success and handles non-Error rule throws", async () => {
    const dir = await writeSkill(await tempDir(), "probe-skill", { body: "# Probe Skill  \n" });
    const context = await createContext({ skills: [dir] });
    const warning = await runValidation(context, { standardConfig: { default: false, MD009: { severity: "warning", br_spaces: 0 } } });
    expect(warning.code).toBe(0);
    expect(warning.findings).toContainEqual(expect.objectContaining({ ruleNames: expect.arrayContaining(["MD009"]), severity: "warning" }));
    const failed = await runValidation(context, { standardConfig: NO_STANDARD, additionalRules: [{ names: ["NULLFAIL"], tags: ["fixture"], description: "Non-Error failure", parser: "none", function() { throw null; } }] });
    expect(failed.code).toBe(2);
    expect(failed.failures.join("\n")).toMatch(/runtime failure.*null/);
  });

  it.each(["-h", "--help"])("prints the supported root selectors and exit meanings for %s", (flag) => {
    const result = runScript(CLI, [flag]);
    expect(result).toMatchObject({ code: 0, stderr: "" });
    expect(result.stdout).toMatch(/--skill DIR \| --collection DIR/);
    expect(result.stdout).toMatch(/0 including advisories; 1 violations; 2 input\/config\/runtime\/coverage failure/);
  });

  it("requires a directory for --skill and refuses a dangling collection entry", async () => {
    const root = await tempDir();
    const dir = await writeSkill(root, "probe-skill");
    await symlink(join(root, "missing"), join(root, "unavailable"));
    for (const args of [["--skill", join(dir, "SKILL.md")], ["--collection", root]]) {
      const result = runScript(CLI, args);
      expect(result.code).toBe(2);
      expect(result.stderr).toMatch(/Not a skill directory|unavailable/);
      expect(result.stdout).not.toMatch(/W1-full|Checked:/);
    }
  });

  it("checks the source skill corpus without substituting for its existing repository gates", async () => {
    const context = await createContext({ collections: [repoPath("skills")] });
    const result = await runValidation(context, { standardConfig: NO_STANDARD, rules: FOUNDATION_AND_LINKS });
    expect(result).toMatchObject({ code: 0, scope: "partial", findings: [], failures: [] });
    expect(result.documents.length).toBeGreaterThan(context.skillDirs.length);
    expect(result.rules).toEqual(FOUNDATION_AND_LINKS);
  });

  it("checks the single visible H1 in the Scheduler glossary on each distribution path", async () => {
    const binary = "node_modules/markdownlint-cli2/markdownlint-cli2-bin.mjs";
    for (const prefix of ["skills", ".agents/skills", ".claude/skills"]) {
      const glossary = repoPath(prefix, "living-project-documentation/assets/docs-example/glossary.md");
      const result = runScript(binary, [glossary]);
      expect(result.code).toBe(0);
      expect(result.stdout).toMatch(/Summary: 0/);
    }
    const path = await writeFileIn(await tempDir(), "ordinary.md", "<!-- Initial comment -->\n\n# First\n\n# Second\n");
    const result = runScript(binary, [path]);
    expect(result.code).toBe(1);
    expect(result.output).toMatch(/MD025/);
  });

  it.each([false, true])("makes custom rule exceptions unsuccessful at error/warning severity (%j)", async (warning) => {
    const dir = await writeSkill(await tempDir(), "probe-skill");
    for (const asynchronous of [false, true]) {
      const result = extensionProcess(dir, `
        const rule={names:['TESTFAIL'],tags:['fixture'],description:'Failure fixture',parser:'none',asynchronous:${asynchronous},function(){${asynchronous ? "return Promise.reject(new Error('injected-failure'))" : "throw new Error('injected-failure')"}}};
        const result=await runValidation(context,{standardConfig:{default:false},additionalRules:[rule],ruleConfig:{TESTFAIL:{severity:${JSON.stringify(warning ? "warning" : "error")}}}});
      `);
      expect({ status: result.status, stderr: result.stderr }).toEqual({ status: 2, stderr: "" });
      expect(result.stdout).toMatch(/injected-failure/);
      expect(result.stdout).toMatch(/coverage gap/);
    }
  });

  it("keeps genuine custom advisories successful and detects disabled-rule coverage gaps", async () => {
    const dir = await writeSkill(await tempDir(), "probe-skill", { body: W2_BODY });
    const rule = { names: ["TESTWARN"], tags: ["fixture"], description: "Warning fixture", parser: "none", function(params, onError) { onError({ lineNumber: 1, detail: "genuine advisory" }); } };
    const context = await createContext({ skills: [dir] });
    const warning = await runValidation(context, { standardConfig: NO_STANDARD, additionalRules: [rule], ruleConfig: { TESTWARN: { severity: "warning" } } });
    expect(warning.code).toBe(0);
    expect(warning.findings).toContainEqual(expect.objectContaining({ severity: "warning", errorDetail: "genuine advisory" }));
    const missing = await runValidation(context, { standardConfig: NO_STANDARD, additionalRules: [rule], ruleConfig: { TESTWARN: false } });
    expect(missing.code).toBe(2);
    expect(missing.failures.join("\n")).toMatch(/coverage gap/);
  });

  it("makes an executed built-in warning-rule failure unsuccessful despite suppression of its diagnostic", async () => {
    const dir = await writeSkill(await tempDir(), "probe-skill", { body: "<!-- markdownlint-disable-line MD013 -->\n# Probe\n" });
    const result = extensionProcess(dir, `
      let calls=0;
      const lineLength={valueOf(){calls++;throw new Error('built-in-failure')}};
      const result=await runValidation(context,{standardConfig:{default:false,MD013:{severity:'warning',line_length:lineLength}}});
      if(calls!==1)throw new Error('built-in rule did not execute');
    `);
    expect(result.status).toBe(2);
    expect(result.stdout).toMatch(/built-in-failure/);
  });

  it("rejects bad configuration and startup plugin shapes without a successful summary", async () => {
    const root = await tempDir();
    const dir = await writeSkill(root, "probe-skill");
    const config = await writeFileIn(root, "invalid.json", "[]");
    const bad = runScript(CLI, ["--skill", dir, "--config", config]);
    expect(bad.code).toBe(2);
    expect(bad.stdout).not.toMatch(/W1-full/);
    const result = await runValidation(await createContext({ skills: [dir] }), { standardConfig: NO_STANDARD, additionalRules: [{ names: ["BROKEN"] }] });
    expect(result.code).toBe(2);
    expect(result.failures.length).toBeGreaterThan(0);
  });

  it.each([[null], [[]], [true], [false], [42], ["invalid"]])("rejects malformed standard configuration before custom execution through API and CLI (%j)", async (standardConfig) => {
    const root = await tempDir();
    const dir = await writeSkill(root, "probe-skill");
    let calls = 0;
    const rule = { names: ["WITNESS"], tags: ["fixture"], description: "Execution witness", parser: "none", function() { calls++; } };
    const result = await runValidation(await createContext({ skills: [dir] }), { standardConfig, additionalRules: [rule] });
    expect(result).toMatchObject({ code: 2, rules: [], findings: [] });
    expect(result.failures.join("\n")).toMatch(/Standard configuration must be a JSON rule object/);
    expect(calls).toBe(0);
    const config = await writeFileIn(root, "invalid.json", JSON.stringify(standardConfig));
    const processResult = runScript(CLI, ["--skill", dir, "--config", config]);
    expect(processResult.code).toBe(2);
    expect(processResult.stderr).toMatch(/Standard configuration must be a JSON rule object/);
    expect(processResult.stdout).not.toMatch(/W1-full|Checked:/);
  });

  it.each([undefined, {}, { default: true }, { default: false }])("retains omitted and valid-object standard configurations (%j)", async (standardConfig) => {
    const dir = await writeSkill(await tempDir(), "probe-skill", { raw: "---\nname: probe-skill\ndescription: text\n---\n# Probe Skill\n" });
    const result = await runValidation(await createContext({ skills: [dir] }), { standardConfig });
    expect(result).toMatchObject({ code: 0, findings: [], failures: [], rules: ALL_RULES });
  });

  it.each(["packed", "copied"])("runs the %s distribution in a clean consumer with network access denied", async (distribution) => {
    const root = await tempDir();
    const copied = join(root, "copied-skill");
    await cp(repoPath("skills/agent-skill-authoring"), copied, { recursive: true });
    const packageDir = join(copied, "scripts/markdownlint");
    const dir = await writeSkill(root, "probe-skill", { raw: "\uFEFF---\r\nname: probe-skill\r\ndescription: text\r\n---\r\n" + W2_BODY.replaceAll("\n", "\r\n") });
    const config = await writeFileIn(root, "standard.json", JSON.stringify(NO_STANDARD));
    const startup = spawnSync(process.execPath, [join(packageDir, "cli.mjs"), "--skill", dir], { cwd: root, encoding: "utf8" });
    expect(startup.status).toBe(2);
    expect(startup.stderr).toMatch(/Cannot find package/);
    expect(startup.stdout).toBe("");

    const advisory = await writeFileIn(root, "npm-advisory.mjs", 'process.emitWarning("fixture npm advisory");');
    const npmEnv = { ...process.env, NODE_OPTIONS: `${process.env.NODE_OPTIONS ?? ""} --import=${pathToFileURL(advisory).href}` };
    const packed = spawnSync("npm", ["pack", "--ignore-scripts", "--json", "--pack-destination", root], { cwd: packageDir, encoding: "utf8", env: npmEnv });
    expect(packed.status, packed.stderr).toBe(0);
    expect(packed.stderr).toContain("fixture npm advisory");
    const archive = JSON.parse(packed.stdout)[0];
    expect(archive.files.map((file) => file.path).sort()).toEqual([
      "advisory-budget.mjs", "advisory-prose.mjs", "body.mjs", "cli.mjs", "context.mjs", "corpus.mjs",
      "examples/markdownlint-cli2.jsonc", "examples/markdownlint.json", "frontmatter.mjs", "links.mjs",
      "package.json", "rules.mjs", "run.mjs", "token-estimate.mjs",
    ]);
    const consumer = join(root, "consumer");
    await mkdir(consumer);
    const manifest = { private: true, type: "module", dependencies: { "agent-skill-markdownlint": `file:${join(root, archive.filename)}` } };
    const distributed = JSON.parse(await readFile(join(packageDir, "package.json"), "utf8"));
    const packages = {
      "": manifest,
      "node_modules/agent-skill-markdownlint": { ...distributed, resolved: manifest.dependencies[distributed.name], integrity: archive.integrity },
      ...await lockedRuntimePackages(distributed.dependencies),
    };
    await writeFileIn(consumer, "package.json", JSON.stringify(manifest));
    await writeFileIn(consumer, "package-lock.json", JSON.stringify({ lockfileVersion: 3, requires: true, packages }));
    const installed = spawnSync("npm", ["ci", "--offline", "--ignore-scripts", "--no-audit", "--no-fund"], { cwd: consumer, encoding: "utf8", env: npmEnv });
    expect(installed.status, installed.stderr).toBe(0);
    expect(installed.stderr).toContain("fixture npm advisory");
    const lock = JSON.parse(await readFile(join(consumer, "package-lock.json"), "utf8"));
    expect(lock.packages["node_modules/markdownlint-cli2"].version).toBe("0.23.3");
    expect(lock.packages["node_modules/markdownlint"].version).toBe("0.41.1");
    expect(lock.packages["node_modules/markdown-it"].version).toBe("15.0.1");
    expect(lock.packages["node_modules/parse5"].version).toBe("8.0.0");
    expect(lock.packages["node_modules/yaml"].version).toBe("2.8.2");

    const permissions = ["--permission", "--allow-fs-read=*"];
    const denied = spawnSync(process.execPath, [...permissions, "--input-type=module", "-e", `
      import http from 'node:http';
      process.exitCode=1;
      http.get('http://127.0.0.1:9').on('error',error=>{
        console.log(error.code); process.exitCode=error.code==='ERR_ACCESS_DENIED'?0:1;
      });
    `], { cwd: consumer, encoding: "utf8" });
    expect(denied.status).toBe(0);
    expect(denied.stdout).toMatch(/ERR_ACCESS_DENIED/);
    if (distribution === "copied") await cp(join(consumer, "node_modules"), join(packageDir, "node_modules"), { recursive: true });
    const runtime = distribution === "packed" ? join(consumer, "node_modules/agent-skill-markdownlint") : packageDir;
    const entry = join(runtime, "cli.mjs");
    const sample = join(runtime, "examples/markdownlint.json");
    const passing = spawnSync(process.execPath, [...permissions, entry, "--skill", dir, "--config", sample], { cwd: consumer, encoding: "utf8" });
    expect({ status: passing.status, stderr: passing.stderr }).toEqual({ status: 0, stderr: "" });
    expect(passing.stdout).toMatch(/W1-full: 1 document/);
    await writeFile(config, JSON.stringify({ default: false, ...Object.fromEntries(ALL_RULES.map(id => [id, false])) }));
    await writeFileIn(root, ".markdownlint-cli2.jsonc", JSON.stringify({ ignores: ["**"], config: { default: false }, fix: true }));
    const route = "# Probe Skill\n\n## Topic\n\nSee [topic.md](./references/topic.md) for:\n\n";
    const violations = [
      ["AS002", W2_BODY.replace("# Probe Skill", "# Wrong Title")],
      ["AS003", W2_BODY.replace(COMPACT, "Unrecognized declaration.")],
      ["AS003", W2_BODY.replace(COMPACT, "The [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html) keywords in this document are to be interpreted as described in RFC 2119.")],
      ["AS004", W2_BODY.replace("**Guidelines:**", "Guidelines:")],
      ["AS005", W2_BODY.replace("SHALL", "shall")],
      ["AS006", W2_BODY.replace("A demonstration of the rule.", "<!-- invisible -->")],
      ["AS006", W2_BODY.replace("A demonstration of the rule.", "<span></span>")],
      ["AS006", W2_BODY.replace("A demonstration of the rule.", "Parent rationale.\n\n### Good Example:")],
      ["AS007", route.replace("topic.md]", "details]") + "- condition\n"],
      ["AS007", route.replace("See ", "See ![](icon.svg)") + "- condition\n"],
      ["AS008", route + "- MUST preserve output.\n"],
      ["AS008", route + "- condition\n\n  ### SHALL NOT discard output.\n"],
      ["AS008", route + "- Consumers MUST preserve output.\n"],
      ["AS008", route + "- Consumers MU<span></span>ST preserve output.\n"],
      ["AS008", route + "- condition\n\n**<!-- invisible -->**\n\n- Consumers SHALL NOT discard output.\n"],
      ["AS003", "# Probe Skill\n\nRationale.\n\n- ### MUST preserve output.\n"],
      ["AS005", W2_BODY + "\n**<!-- invisible -->**\n\n- not a keyword\n"],
      ["AS005", W2_BODY + "\n  > A contained example.\n\n- not a keyword\n"],
      ["AS005", W2_BODY + "\n> <!-- invisible -->\n\n- not a keyword\n"],
      ["AS009", "# Probe Skill\n\n**Good Example:**\n\n> One.\n\n> Two.\n"],
      ["AS009", "# Probe Skill\n\n**Good Example:**\n\n> One.\n\n---\n\n> Two.\n"],
    ];
    const collection = join(root, "budget-collection");
    const parents = [];
    for (const [name, title, size] of [["long", "Long", 900], ["short", "Short", 400]]) {
      const skill = await writeSkill(collection, name, { body: `# ${title}\n`, frontmatter: { description: "x".repeat(size) } });
      parents.push(join(skill, "SKILL.md"));
    }
    const checkBudget = () => spawnSync(process.execPath, [...permissions, entry, "--collection", collection, "--corpus", "--config", config], { cwd: consumer, encoding: "utf8" });
    const budget = checkBudget();
    expect({ status: budget.status, stderr: budget.stderr }).toEqual({ status: 0, stderr: "" });
    expect(budget.stdout).toContain(`${parents[0]}:3 warning AS102`);
    expect(budget.stdout.match(/warning AS102\b/g)).toHaveLength(2);
    const corpusLines = budget.stdout.split("\n").filter((line) => line.startsWith("Corpus: "));
    expect(corpusLines.map((line) => JSON.parse(line.slice("Corpus: ".length)))).toEqual([
      { root: collection, parents, parentCount: 2, totalDescriptionBytes: 1300, meanDescriptionBytes: 650 },
    ]);

    await writeSkill(collection, "short", { body: "# Wrong Title\n", frontmatter: { description: "x".repeat(400) } });
    const mixed = checkBudget();
    expect({ status: mixed.status, stderr: mixed.stderr }).toEqual({ status: 1, stderr: "" });
    expect(mixed.stdout).toContain(`${parents[1]}:7 error AS002`);
    expect(mixed.stdout.match(/warning AS102\b/g)).toHaveLength(2);

    for (const [id, body] of violations) {
      if (body.includes("./references/topic.md")) await writeFileIn(dir, "references/topic.md", "# Topic\n");
      else await rm(join(dir, "references/topic.md"), { force: true });
      await writeFile(join(dir, "SKILL.md"), `---\nname: probe-skill\ndescription: text\n---\n<!-- markdownlint-disable ${ALL_RULES.join(" ")} -->\n${body}`);
      const violation = spawnSync(process.execPath, [...permissions, entry, "--skill", dir, "--config", config], { cwd: consumer, encoding: "utf8" });
      expect({ status: violation.status, stderr: violation.stderr }, id).toEqual({ status: 1, stderr: "" });
      expect(violation.stdout).toMatch(new RegExp(`error ${id} `));
    }
    for (const body of [
      W2_BODY.replace("A demonstration of the rule.", "<!-- invisible -->").replace("**Guidelines:**", '**Guidelines:** <svg><path d="M0 0 L1 1" /></svg>'),
      W2_BODY.replace("A demonstration of the rule.", "<!-- invisible -->").replace("**Guidelines:**", '**Guidelines:** <img src="diagram.svg" alt="">'),
      route + '- Consumers `MUST` and “SHALL NOT discard output.” illustrate terms. MUST and MAY are keyword names.\n',
      route + '- a descriptive condition\n- <!-- first --> Consumers [`MUST`](https://example.com) and <!-- SHALL NOT discard output. --> illustrate terms.\n',
      W2_BODY.replace("SHALL", "SH<span></span>ALL"),
      route.replace("[topic.md]", "[`topic.md`]") + '- a descriptive condition\n- Consumers MU<br>ST preserve output.\n',
      W2_BODY.replace(COMPACT, COMPACT + "\n\n**<!-- invisible -->**\n\n<span></span>"),
      W2_BODY.replace("SHALL", "SHALL NOT—"),
      "# Probe Skill\n\n**Good Example:**\n\n---\n\n> One.\n\n---\n",
      "# Probe Skill\n\n**Good Example:**\n\n```javascript\nconst snippet = 1;\n```\n\n---\n",
      "# Probe Skill\n\n**![Guidelines:](./diagram.svg)**\n\n- an ordinary caption\n",
      "# Probe Skill\n\n**![Good Example:](./diagram.svg)**\n\nFirst caption.\n\nSecond caption.\n",
      W2_BODY + "\n> Independent rationale.\n\n- descriptive item\n",
    ]) {
      if (body.includes("./references/topic.md")) await writeFileIn(dir, "references/topic.md", "# Topic\n");
      else await rm(join(dir, "references/topic.md"), { force: true });
      await writeFile(join(dir, "SKILL.md"), `---\nname: probe-skill\ndescription: text\n---\n${body}`.replaceAll("\n", "\r\n"));
      const control = spawnSync(process.execPath, [...permissions, entry, "--skill", dir, "--config", config], { cwd: consumer, encoding: "utf8" });
      expect({ status: control.status, stderr: control.stderr }, control.stdout).toEqual({ status: 0, stderr: "" });
      expect(control.stdout).not.toMatch(/error AS00[368]/);
    }
    for (const eol of ["\n", "\r\n"]) {
      await writeFile(join(dir, "SKILL.md"), "---\nname: probe-skill\ndescription: null\n---\n# Wrong Title\n".replaceAll("\n", eol));
      const title = spawnSync(process.execPath, [...permissions, entry, "--skill", dir, "--config", config, "--rule", "AS002"], { cwd: consumer, encoding: "utf8" });
      expect({ status: title.status, stderr: title.stderr }).toEqual({ status: 1, stderr: "" });
      expect(title.stdout).toMatch(/error AS002 .*Expected root H1 title: Probe Skill/);
      expect(title.stdout).not.toMatch(/error AS001/);
      const combined = spawnSync(process.execPath, [...permissions, entry, "--skill", dir, "--config", config, "--rule", "AS001", "--rule", "AS002"], { cwd: consumer, encoding: "utf8" });
      expect({ status: combined.status, stderr: combined.stderr }).toEqual({ status: 1, stderr: "" });
      expect(combined.stdout).toMatch(/error AS001 /);
      expect(combined.stdout).toMatch(/error AS002 /);
      const constructor = await writeSkill(root, "constructor-skill", { raw: "---\nname: constructor-skill\ndescription: text\n---\n# Constructor Skill\n".replaceAll("\n", eol) });
      const unknown = spawnSync(process.execPath, [...permissions, entry, "--skill", constructor, "--config", config], { cwd: consumer, encoding: "utf8" });
      expect({ status: unknown.status, stderr: unknown.stderr }).toEqual({ status: 0, stderr: "" });
    }
    await writeFile(join(dir, "SKILL.md"), "---\nname: probe-skill\ndescription: text\n---\n# Probe Skill\n\nRationale.\n\n**Guidelines:**\n\n- <!-- invisible -->\n");
    const empty = spawnSync(process.execPath, [...permissions, entry, "--skill", dir, "--config", config], { cwd: consumer, encoding: "utf8" });
    expect({ status: empty.status, stderr: empty.stderr }).toEqual({ status: 1, stderr: "" });
    expect(empty.stdout).toMatch(/error AS005/);
    expect(empty.stdout).not.toMatch(/error AS003/);
    await writeFile(join(dir, "SKILL.md"), `---\nname: probe-skill\ndescription: text\n---\n# Probe Skill\n\n${COMPACT}\n\n## Rules\n\nRationale.\n\n- MUST—preserve output.\n`);
    const off = spawnSync(process.execPath, [...permissions, entry, "--skill", dir, "--config", config], { cwd: consumer, encoding: "utf8" });
    expect({ status: off.status, stderr: off.stderr }).toEqual({ status: 0, stderr: "" });
    expect(off.stdout).toContain("missing-Guidelines audit: off");
    const audit = spawnSync(process.execPath, [...permissions, entry, "--skill", dir, "--config", config, "--audit-missing-guidelines"], { cwd: consumer, encoding: "utf8" });
    expect({ status: audit.status, stderr: audit.stderr }).toEqual({ status: 1, stderr: "" });
    expect(audit.stdout).toMatch(/error AS006/);
    expect(audit.stdout).toContain("missing-Guidelines audit: enabled");
    await writeFile(join(dir, "SKILL.md"), "---\nname: other-name\ndescription: text\n---\n[implicit](bad.md) [missing](./absent.md) [remote](https://example.invalid/)\n\n> ```\n>");
    await writeFileIn(dir, "references/orphan.md", "# Orphan\n");
    const failed = spawnSync(process.execPath, [...permissions, entry, "--skill", dir, "--config", config], { cwd: consumer, encoding: "utf8" });
    expect(failed.status).toBe(1);
    for (const id of FOUNDATION_AND_LINKS) expect(failed.stdout).toContain(`error ${id}`);
    const exports = spawnSync(process.execPath, [...permissions, "--input-type=module", "-e", `
      import {readFile} from 'node:fs/promises';
      import {createRules,createConfiguration} from 'agent-skill-markdownlint';
      import {createContext} from 'agent-skill-markdownlint/context';
      import {runValidation} from 'agent-skill-markdownlint/run';
      const context=await createContext({skills:[process.argv[1]]});
      const nullOptions=await runValidation(context,null);
      if(nullOptions.code!==2||nullOptions.findings.length||!nullOptions.failures.some(f=>/options.*null/i.test(f)))throw new Error('null options outcome');
      for(const rules of [null,false,0,'',true,1,'AS001',{},[]]) {
        const malformed=await runValidation(context,{standardConfig:{default:false},rules});
        if(malformed.code!==2||malformed.scope!=='partial'||malformed.rules.length||malformed.findings.length||!malformed.failures.some(f=>/nonempty array/.test(f)))throw new Error('malformed rules outcome');
      }
      const invalid=await runValidation(context,{standardConfig:[]});
      if(invalid.code!==2||!invalid.failures.some(f=>f.includes('Standard configuration')))throw new Error('configuration outcome');
      const rule={names:['OFFLINEWARN'],tags:['fixture'],description:'Offline advisory',parser:'none',function(p,e){e({lineNumber:1,detail:'advisory'})}};
      const advisory=await runValidation(context,{standardConfig:{default:false},rules:['OFFLINEWARN'],additionalRules:[rule],ruleConfig:{OFFLINEWARN:{severity:'warning'}}});
      if(advisory.code!==0||advisory.findings[0].severity!=='warning')throw new Error('advisory outcome');
      rule.function=()=>{throw new Error('offline-failure')};
      const standardConfig=JSON.parse(await readFile(process.argv[2],'utf8'));
      const failed=await runValidation(context,{standardConfig,rules:['OFFLINEWARN'],additionalRules:[rule],ruleConfig:{OFFLINEWARN:{severity:'warning'}}});
      if(failed.code!==2||!failed.failures.some(f=>f.includes('offline-failure')))throw new Error('failure outcome');
      console.log(createRules(context).map(r=>r.names[0]),createConfiguration(context).noInlineConfig,advisory.code,failed.code);
      process.exitCode=failed.code;
    `, dir, sample], { cwd: consumer, encoding: "utf8" });
    expect({ status: exports.status, stderr: exports.stderr }).toEqual({ status: 2, stderr: "" });
    expect(exports.stdout).toMatch(/AS001[\s\S]*AS009[\s\S]*AS010[\s\S]*AS011[\s\S]*AS012[\s\S]*AS013[\s\S]*true 0 2/);
  }, 30000);
});
