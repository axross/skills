import { spawnSync } from "node:child_process";
import { chmod, lstat, mkdir, readFile, readdir, realpath, stat, symlink, writeFile } from "node:fs/promises";
import { join } from "node:path";

import { describe, expect, it, onTestFinished, vi } from "vitest";

import { createContext } from "../../skills/agent-skill-authoring/scripts/markdownlint/context.mjs";
import { runValidation } from "../../skills/agent-skill-authoring/scripts/markdownlint/run.mjs";
import { tempDir, writeFileIn, writeSkill } from "../helpers/fixtures.mjs";
import { repoPath } from "../helpers/run.mjs";

vi.mock(import("node:fs/promises"), async (importOriginal) => {
  const fs = await importOriginal();
  return { ...fs, lstat: vi.fn(fs.lstat), readFile: vi.fn(fs.readFile), readdir: vi.fn(fs.readdir), realpath: vi.fn(fs.realpath), stat: vi.fn(fs.stat) };
});

const standardConfig = { default: false };
const linkRules = ["AS011", "AS012", "AS013"];
const cli = repoPath("skills/agent-skill-authoring/scripts/markdownlint/cli.mjs");

function source(lines, newline = "\n") {
  return ["---", "name: probe-skill", "description: test", "---", ...lines, ""].join(newline);
}

function diagnostics(result) {
  expect(result.failures).toEqual([]);
  expect(result.code).toBe(result.findings.length ? 1 : 0);
  return result.findings.map(({ ruleNames, lineNumber }) => [ruleNames[0], lineNumber]).sort((left, right) => left[1] - right[1]);
}

async function check(dir, options = {}) {
  return runValidation(await createContext({ skills: [dir] }), { rules: linkRules, standardConfig, ...options });
}

describe("AS011 and AS012 parsed destinations", () => {
  it.each(["\n", "\r\n"])("distinguishes real inline/used reference links from literal examples (%j)", async (newline) => {
    const dir = await writeSkill(await tempDir(), "probe-skill", { raw: source([
      '# [external](https://example.invalid/ "fake [text](../outside.md)")',
      "",
      '<a href="../outside.md">example</a>',
      "",
      "`[code](./absent.md)`",
      "",
      "<!-- [comment](./absent.md) -->",
      "",
      "[actual](../outside.md)",
      "",
      "[used][definition]",
      "",
      "[paired](./not(here).md#missing)",
      "",
      "[definition]: ./gone.md",
      "[unused]: ./absent.md",
      "",
      "<!--",
      "[comment continues through EOF](../other.md)",
    ], newline) });
    expect(diagnostics(await check(dir))).toEqual([["AS011", 13], ["AS012", 15], ["AS012", 17]]);
  });

  it.each(["\n", "\r\n"])("checks parsed image sources at the use site without following alt text (%j)", async (newline) => {
    const root = await tempDir();
    const dir = await writeSkill(root, "probe-skill", { raw: source([
      "# Diagrams", "",
      "![outside](../diagram.svg)",
      "![first line",
      "second line][outside]",
      "[![linked image](./alias/image.png)](../destination.md)",
      "![local missing payload](./images/missing.svg)",
      "![alt [link](../invented.md) and ![nested](../invented.svg)](./inside.svg)",
      "![outside definition][outside]", "",
      "[outside]: ./alias/missing.svg", "",
      "`![literal](../outside.svg)`", "",
      "!\\[escaped](../outside.svg)", "",
      "\\![actual hyperlink](../real.svg)", "",
      "[unused]: ../unused.svg", "",
      '<img src="../html.svg" alt="literal">', "",
      "![fragment](./notes.md#absent)", "",
      "![valid fragment](./notes.md#diagram)", "",
      "![missing target](./missing.md)",
    ], newline) });
    await symlink(root, join(dir, "alias"));
    await writeFileIn(dir, "notes.md", "# Diagram\n");
    const hits = diagnostics(await check(dir));
    expect(hits).toEqual([
      ["AS011", 7], ["AS011", 8], ["AS011", 10], ["AS011", 10], ["AS011", 13],
      ["AS011", 21], ["AS012", 27], ["AS012", 31],
    ]);
  });

  it.each(["\n", "\r\n"])("checks direct fragment-only images at the image and leaves definitions to MD051 (%j)", async (newline) => {
    const dir = await writeSkill(await tempDir(), "probe-skill", { raw: source([
      "# Topic", "",
      "![inline](#missing)", "",
      "![inline](#topic)", "",
      "![defined][bad]", "",
      "[bad]: #unavailable", "",
      "![defined native exception][top]", "",
      "[top]: #top",
    ], newline) });
    expect(diagnostics(await check(dir))).toEqual([["AS012", 7], ["AS012", 13]]);
  });

  it.each(["\n", "\r\n"])("keeps file links after Setext list headings and email autolinks (%j)", async (newline) => {
    const root = await tempDir();
    const dir = await writeSkill(root, "probe-skill", { raw: source([
      "- parent", "  - before ``", "    ===", "    [real](./missing.md) ``",
      "",
      "<foo``@example.com>", "[real](./missing.md) ``",
    ], newline) });
    expect(diagnostics(await check(dir))).toEqual([["AS012", 8], ["AS012", 11]]);
    await writeFileIn(dir, "missing.md", "# Present\n");
    expect(diagnostics(await check(dir))).toEqual([]);
  });

  it.each(["\n", "\r\n"])("splits before strict single decoding for inline and reference links (%j)", async (newline) => {
    const dir = await writeSkill(await tempDir(), "probe-skill", { raw: source([
      "[encoded separators](./a%23b%3Fc.md?ignored=%FF#%74opic)",
      "",
      "[literal percent](./%25FF.md#topic)",
      "",
      "[illegal path](./%FF.md)",
      "",
      "[illegal fragment](./%25FF.md#%E3%81)",
      "",
      "[bad path][p]",
      "",
      "[bad fragment][f]",
      "",
      "[p]: ./%E3%81.md",
      "[f]: ./a%23b%3Fc.md#%FF",
    ], newline) });
    await writeFileIn(dir, "a#b?c.md", "# Topic\n");
    await writeFileIn(dir, "%FF.md", "# Topic\n");
    expect(diagnostics(await check(dir))).toEqual([["AS011", 9], ["AS012", 11], ["AS011", 13], ["AS012", 15]]);
  });

  it("checks containment before reading targets and skips payload content and target-only outbound links", async () => {
    const root = await tempDir();
    const dir = await writeSkill(root, "probe-skill", { raw: source([
      "[internal](./internal/topic.md#topic)",
      "",
      "[missing ordinary payload](./missing/sub/image.png#ignored)",
      "",
      "[outside file](./outside.md#nope)",
      "",
      "[outside dir](./door/missing.svg)",
      "",
      "[lexical escape](../probe-skill-extra/back/topic.md)",
      "",
      "[implicit](assets/topic.md#absent)",
      "",
      "[absolute](/no-such-file.md)",
      "",
      "[external](//example.invalid/resource.md#absent)",
      "",
      "[payload](./existing.bin#ignored)",
    ]) });
    const external = join(root, "probe-skill-extra");
    const outside = await writeFileIn(external, "outside.md", "\uFFFD\n");
    const onward = await writeFileIn(dir, "assets/onward.md", Buffer.from([0xff]));
    const target = await writeFileIn(dir, "assets/topic.md", "# Topic\n\n[onward](./onward.md)\n");
    const payload = await writeFileIn(dir, "existing.bin", Buffer.from([0xff]));
    await symlink(join(dir, "assets"), join(dir, "internal"));
    await symlink(outside, join(dir, "outside.md"));
    await symlink(external, join(dir, "door"));
    await symlink(join(dir, "assets"), join(external, "back"));
    vi.mocked(readFile).mockClear();
    const context = await createContext({ skills: [dir] });
    const result = await runValidation(context, { rules: linkRules, standardConfig });
    expect(result.documents).toEqual([join(dir, "SKILL.md")]);
    expect(diagnostics(result)).toEqual([["AS011", 9], ["AS011", 11], ["AS011", 13], ["AS011", 15], ["AS011", 17]]);
    const paths = vi.mocked(readFile).mock.calls.map(([path]) => path);
    expect(paths.filter((path) => [target, join(dir, "internal/topic.md")].includes(path))).toHaveLength(1);
    for (const path of [outside, join(dir, "outside.md"), onward, payload]) expect(paths).not.toContain(path);
  });

  it("rejects unresolvable symlink boundaries even for a payload whose existence would normally be optional", async () => {
    const root = await tempDir();
    const dir = await writeSkill(root, "probe-skill", { raw: source([
      "[dangling file](./dangling.md#missing)",
      "",
      "[dangling directory](./dangling-dir/missing.bin)",
      "",
      "[ordinary absent payload](./missing/ordinary.bin)",
      "",
      "[dangling contained file](./contained.md#absent)",
      "",
      "[dangling contained directory](./contained-dir/payload.bin)",
    ]) });
    await symlink(join(root, "gone.md"), join(dir, "dangling.md"));
    await symlink(join(root, "gone-dir"), join(dir, "dangling-dir"));
    await symlink("uncreated.md", join(dir, "contained.md"));
    await symlink("uncreated-folder", join(dir, "contained-dir"));
    expect(diagnostics(await check(dir))).toEqual([["AS011", 5], ["AS011", 7], ["AS012", 11]]);
  });

  it("reports an unavailable symlink when the kernel cannot traverse its missing component before ..", async () => {
    const dir = await writeSkill(await tempDir(), "probe-skill", { raw: source(["[broken](./broken.md#topic)"]) });
    const present = await writeFileIn(dir, "present.md", "# Topic\n");
    const broken = join(dir, "broken.md");
    await symlink("missing/../present.md", broken);
    await expect(realpath(broken)).rejects.toMatchObject({ code: "ENOENT" });
    vi.mocked(readFile).mockClear();
    const result = await check(dir);
    expect(diagnostics(result)).toEqual([["AS012", 5]]);
    expect(result.findings[0].errorDetail).toMatch(/unavailable|does not exist/i);
    const reads = vi.mocked(readFile).mock.calls.map(([path]) => path);
    expect(reads).not.toContain(present);
    expect(reads).not.toContain(broken);
  });

  it("accepts a readable exact filename in a search-only directory and rejects a wrong-case sibling", async () => {
    const root = await tempDir();
    const dir = await writeSkill(root, "probe-skill", { raw: source([
      "[exact](./assets/Guide.md#topic)",
      "[case mismatch](./assets/guide.md#topic)",
    ]) });
    const folder = join(dir, "assets");
    const target = await writeFileIn(folder, "Guide.md", "# Topic\n");
    const config = await writeFileIn(root, "standard.json", JSON.stringify(standardConfig));
    await chmod(root, 0o755);
    await chmod(dir, 0o755);
    await chmod(join(dir, "SKILL.md"), 0o644);
    await chmod(config, 0o644);
    await chmod(target, 0o644);
    await chmod(folder, 0o111);
    const options = { encoding: "utf8", ...(process.getuid?.() === 0 ? { uid: 65534, gid: 65534 } : {}) };
    try {
      const probe = spawnSync(process.execPath, ["--input-type=module", "-e", `
        import { readFile, readdir } from "node:fs/promises";
        const [target, folder] = process.argv.slice(1);
        console.log(await readFile(target, "utf8"));
        try { await readdir(folder); } catch (error) { console.log(error.code); }
      `, target, folder], options);
      expect(probe.status, probe.stderr).toBe(0);
      expect(probe.stdout.trim()).toBe("# Topic\n\nEACCES");
      const result = spawnSync(process.execPath, [cli, "--skill", dir, "--config", config, "--rule", "AS012"], options);
      expect(result.status, result.stderr).toBe(1);
      const findings = result.stdout.split("\n").filter((line) => line.includes("error "));
      expect(findings).toHaveLength(1);
      expect(findings[0]).toContain(join(dir, "SKILL.md") + ":6");
      expect(findings[0]).toContain("error AS012");
    } finally {
      await chmod(folder, 0o755);
    }
  });

  it("respects directory syntax after a Markdown filename without affecting links to the file", async () => {
    const dir = await writeSkill(await tempDir(), "probe-skill", { raw: source([
      "[directory](./guide.md/#topic)",
      "[current directory](./guide.md/.)",
      "[encoded slash](./guide.md%2F#topic)",
      "[file](./guide.md#topic)",
    ]) });
    await writeFileIn(dir, "guide.md", "# Topic\n");
    const result = await check(dir);
    expect(diagnostics(result)).toEqual([["AS012", 5], ["AS012", 6], ["AS012", 7]]);
    expect(result.findings.every((finding) => finding.path === join(dir, "SKILL.md"))).toBe(true);
  });

  it("distinguishes missing data, directories and invalid UTF-8 from valid local targets", async () => {
    const dir = await writeSkill(await tempDir(), "probe-skill", { raw: source([
      "[missing](./missing.md#nope)",
      "",
      "[directory](./folder.md#nope)",
      "",
      "[invalid](./invalid.md#nope)",
      "",
      "[wrong case](./Valid.md#nope)",
      "",
      "[valid](./valid.md#topic)",
    ]) });
    await mkdir(join(dir, "folder.md"));
    await writeFileIn(dir, "invalid.md", Buffer.from([0xff]));
    await writeFileIn(dir, "valid.md", "# Topic\n");
    expect(diagnostics(await check(dir))).toEqual([["AS012", 5], ["AS012", 7], ["AS012", 9], ["AS012", 11]]);
  });

  it("requires exact path components even when the filesystem accepts other casing", async () => {
    const dir = await writeSkill(await tempDir(), "probe-skill", { raw: source([
      "[exact](./Display/Guide.md#topic)",
      "[wrong directory](./display/Guide.md#topic)",
      "[wrong file](./Display/guide.md#topic)",
      "[exact alias](./Alias/Guide.md#topic)",
      "[wrong alias](./alias/Guide.md#topic)",
    ]) });
    const folder = join(dir, "Display");
    const target = await writeFileIn(folder, "Guide.md", "# Topic\n");
    await symlink(folder, join(dir, "Alias"));
    const actual = await vi.importActual("node:fs/promises");
    const spelling = new Map([
      [join(dir, "display"), folder],
      [join(dir, "display/Guide.md"), target],
      [join(dir, "Display/guide.md"), target],
      [join(dir, "alias"), join(dir, "Alias")],
      [join(dir, "alias/Guide.md"), join(dir, "Alias/Guide.md")],
    ]);
    // simulate case-insensitive lookup while directory enumeration keeps stored spelling.
    for (const [name, operation] of Object.entries({ lstat, readFile, readdir, realpath, stat })) {
      vi.mocked(operation).mockImplementation((path, ...args) => actual[name](spelling.get(path) ?? path, ...args));
      onTestFinished(() => vi.mocked(operation).mockReset());
    }
    for (const name of ["display/Guide.md", "Display/guide.md", "alias/Guide.md"]) {
      expect(await realpath(join(dir, name))).toBe(target);
    }
    expect(diagnostics(await check(dir))).toEqual([["AS012", 6], ["AS012", 7], ["AS012", 9]]);
  });

  it("treats parsed absolute drive paths as files and preserves external URLs", async () => {
    const dir = await writeSkill(await tempDir(), "probe-skill", { raw: source([
      "[forward slash](C:/outside/file.md)",
      String.raw`[backslash](C:\outside\file.md)`,
      "[https](https://example.invalid/file.md)",
      "[protocol relative](//example.invalid/file.md)",
    ]) });
    expect(diagnostics(await check(dir))).toEqual([["AS011", 5], ["AS011", 6]]);
  });

  it("uses the captured skill body for a target-only alias of its SKILL.md", async () => {
    const raw = [
      "---", "name: probe-skill", "", "description: test", "---", "# Topic", "",
      "[body](./SKILL.md#topic)", "[aliased body](./alias.md#topic)",
      "[frontmatter](./SKILL.md#description-test)", "[aliased frontmatter](./alias.md#description-test)", "",
    ].join("\n");
    const dir = await writeSkill(await tempDir(), "probe-skill", { raw });
    await symlink("SKILL.md", join(dir, "alias.md"));
    const result = await check(dir);
    expect(result.documents).toEqual([join(dir, "SKILL.md")]);
    expect(diagnostics(result)).toEqual([["AS012", 10], ["AS012", 11]]);
  });

  it("distinguishes native bare-fragment comparison and definition behavior from qualified heading lookup", async () => {
    const dir = await writeSkill(await tempDir(), "probe-skill", { raw: source([
      "# Topic",
      "",
      '<a name="bookmark"></a>',
      "",
      "## Heading {#custom}",
      "",
      "[bare](#bookmark) [custom](#custom) [top](#top) [line](#L5-L7) [explicit](./SKILL.md#%74opic) [query](?query#topic)",
      "",
      "[encoded bare](#%74opic)",
      "",
      "[qualified HTML](./SKILL.md#bookmark)",
      "",
      "[qualified custom](?query#custom)",
      "",
      "[qualified line](./SKILL.md#L5)",
      "",
      "[unused]: #absent",
    ]) });
    const result = await check(dir, { standardConfig: { default: false, MD051: true } });
    expect(diagnostics(result)).toEqual([["AS012", 13], ["AS012", 15], ["AS012", 17], ["AS012", 19], ["AS012", 21]]);
  });

  it("derives qualified anchors from real headings, rendered text and distinct Unicode code points", async () => {
    const good = ["日本-api--v2", "link-to-code", "setext", "repeat", "repeat-1", "repeat-2", "café", "a_b"];
    const bad = ["pseudo", "fenced", "comment", "html-id", "alt-label", "cafe%CC%81", "Repeat", "%2572epeat"];
    const refs = [...good, ...bad].flatMap((anchor) => ["[anchor](./topic.md#" + anchor + ")", ""]);
    const dir = await writeSkill(await tempDir(), "probe-skill", { raw: source(refs) });
    await writeFileIn(dir, "topic.md", [
      "> ## 日本 `API!`  v2",
      "",
      "### [Link](./unused.md) *to* `code`",
      "",
      "Setext",
      "======",
      "",
      "# Repeat",
      "# Repeat-1",
      "# Repeat",
      "# Café",
      '# <span id="html-id">A_B</span>![alt-label](example.png)',
      "",
      "paragraph # pseudo",
      "",
      "~~~",
      "# fenced",
      "~~~",
      "",
      "<!-- # comment -->",
    ].join("\n"));
    expect(diagnostics(await check(dir))).toEqual(bad.map((_, i) => ["AS012", 5 + 2 * (good.length + i)]));
  });

  it("keeps MD051 configurable on ordinary documents and mandatory under AS012 on selected skill documents", async () => {
    const root = await tempDir();
    const links = ["<!-- markdownlint-disable AS011 AS012 MD051 -->", "[bad](#lost)", "", "[implicit](implicit.md)"];
    const dir = await writeSkill(root, "probe-skill", { raw: source(links) });
    const parent = join(dir, "SKILL.md");
    const ordinary = await writeFileIn(root, "ordinary.md", "# Ordinary\n\n[bad](#lost)\n");
    const context = await createContext({ skills: [dir], files: [ordinary, parent] });
    const result = await runValidation(context, {
      rules: linkRules, standardConfig: { default: false, "link-fragments": { severity: "warning" } },
      ruleConfig: { AS011: false, AS012: { severity: "warning" } },
    });
    expect(result).toMatchObject({ code: 1, scope: "partial", failures: [] });
    expect(result.findings.map((f) => [f.path, f.ruleNames[0], f.severity]).sort()).toEqual([
      [ordinary, "MD051", "warning"], [parent, "AS011", "error"], [parent, "AS012", "error"],
    ].sort());
    expect(diagnostics(await runValidation(context, {
      rules: linkRules, standardConfig: { default: false, MD051: { ignored_pattern: ".*", ignore_case: true } },
    }))).toEqual([["AS012", 6], ["AS011", 8]]);
  });
});

describe("AS013 reference inventory", () => {
  it("requires a parent hyperlink even when an image uses a reference as its source", async () => {
    const dir = await writeSkill(await tempDir(), "probe-skill", {
      raw: source([
        "![embedded](./references/embedded.md)",
        "[![diagram](./assets/diagram.svg)](./references/linked.md)",
      ]),
      references: { "embedded.md": "# Embedded\n", "linked.md": "# Linked\n" },
    });
    const result = await check(dir);
    expect(diagnostics(result)).toEqual([["AS013", 1]]);
    expect(result.findings[0].path).toBe(join(dir, "references/embedded.md"));
  });

  it("builds a stable inventory across aliases, nested files, invalid spells and focused selections", async () => {
    const dir = await writeSkill(await tempDir(), "probe-skill", { raw: source([
      "[bad leading dot](references/weak.md#absent)",
      "",
      "[nested](./references/nested/deep.md)",
      "",
      "[fragment](./references/fragment.md?foo#missing)",
      "",
      '[title](https://example.invalid/ "fake [link](./references/orphan.md)")',
      "",
      "`[fake](./references/orphan.md)`",
      "",
      "<!-- [fake](./references/orphan.md) -->",
      "",
      "[unused]: ./references/orphan.md",
      "",
      "[real][alias]",
      "",
      "[alias]: ./references/alias.md",
    ]) });
    const parent = join(dir, "SKILL.md");
    const expected = [];
    for (const [name, flat, reachable] of [
      ["weak.md", true, true], ["nested/deep.md", false, true], ["fragment.md", true, true],
      ["orphan.md", true, false], ["nested/unlinked.md", false, false], ["alias.md", true, true],
    ]) {
      const path = join(dir, "references", name);
      if (name === "alias.md") await symlink(join(dir, "references/orphan.md"), path);
      else await writeFileIn(dir, "references/" + name, "# Topic\n");
      expected.push({ path, parentPath: parent, flat, reachable });
    }
    const context = await createContext({ skills: [dir] });
    for (const item of expected) expect(context.inventory.get(item.path)).toMatchObject(item);
    const result = await runValidation(context, { rules: linkRules, standardConfig, ruleConfig: { AS013: false } });
    expect(result).toMatchObject({ code: 1, failures: [] });
    expect(result.findings.map((f) => [f.path, f.ruleNames[0]]).sort()).toEqual([
      [parent, "AS011"], [parent, "AS012"],
      [join(dir, "references/nested/deep.md"), "AS013"], [join(dir, "references/orphan.md"), "AS013"],
      [join(dir, "references/nested/unlinked.md"), "AS013"], [join(dir, "references/nested/unlinked.md"), "AS013"],
    ].sort());
    const file = join(dir, "references/orphan.md");
    const focus = await createContext({ skills: [dir], files: [file] });
    expect([...focus.inventory]).toEqual([...context.inventory]);
    await writeFile(parent, source(["[now linked](./references/orphan.md)"]));
    const partial = await runValidation(focus, { standardConfig });
    expect(partial).toMatchObject({ code: 1, scope: "partial", documents: [file] });
    expect(diagnostics(partial)).toEqual([["AS013", 1], ["AS102", 1]]);
  });

  it("fails closed when the captured inventory cannot witness a selected reference", async () => {
    const dir = await writeSkill(await tempDir(), "probe-skill", {
      body: "[linked](./references/detail.md)\n",
      references: { "detail.md": "# Detail\n" },
    });
    const path = join(dir, "references/detail.md");
    const context = await createContext({ skills: [dir], files: [path] });
    context.inventory.delete(path);
    const result = await runValidation(context, { rules: linkRules, standardConfig });
    expect(result.code).toBe(2);
    expect(result.failures.join("\n")).toMatch(/AS013/);
  });

  it("uses captured target bytes after replacement without promoting the target to a lint input", async () => {
    const dir = await writeSkill(await tempDir(), "probe-skill", { body: "[checked](./asset.md#old)\n" });
    const target = await writeFileIn(dir, "asset.md", "# Old\n\n[ignored](./absent.md)\n");
    const context = await createContext({ skills: [dir] });
    await writeFile(target, "# New\n");
    expect(await runValidation(context, { rules: linkRules, standardConfig })).toMatchObject({ code: 0, documents: [join(dir, "SKILL.md")], findings: [], failures: [] });
    expect(diagnostics(await check(dir))).toEqual([["AS012", 7]]);
  });

  it("keeps incoming links to external reference aliases invalid while allowing focused bare fragments in the alias", async () => {
    const root = await tempDir();
    const dir = await writeSkill(root, "probe-skill", { body: "[route](./references/borrowed.md#external)\n" });
    const borrowed = await writeFileIn(root, "external.md", "# External\n\n[self](#external)\n");
    await mkdir(join(dir, "references"));
    await symlink(borrowed, join(dir, "references/borrowed.md"));
    const alias = join(root, "install", "probe-skill");
    await mkdir(join(root, "install"));
    await symlink(dir, alias);
    expect(diagnostics(await check(alias))).toEqual([["AS011", 7]]);
    const focused = await createContext({ skills: [alias], files: [borrowed] });
    expect(await runValidation(focused, { standardConfig })).toMatchObject({
      code: 0, scope: "partial", documents: [join(alias, "references/borrowed.md")], failures: [],
      findings: [{ ruleNames: ["AS102"], severity: "warning" }],
    });
  });

  it("returns a rule violation for an unreadable target but an infrastructure failure for an unreadable inventory input", async () => {
    const root = await tempDir();
    const dir = await writeSkill(root, "probe-skill", { body: "[direct](./direct.md#bad)\n" });
    const path = await writeFileIn(dir, "direct.md", "# Topic\n");
    const config = await writeFileIn(root, "config.json", JSON.stringify(standardConfig));
    await chmod(root, 0o755);
    await chmod(dir, 0o755);
    await chmod(config, 0o644);
    await chmod(join(dir, "SKILL.md"), 0o644);
    const identity = process.getuid?.() === 0 ? { uid: 65534, gid: 65534 } : {};
    const run = () => spawnSync(process.execPath, [cli, "--skill", dir, "--config", config, "--rule", "AS012"], { encoding: "utf8", ...identity });
    await chmod(path, 0);
    const direct = run();
    expect(direct.status, direct.stderr).toBe(1);
    expect(direct.stdout.match(/error AS012/g)).toHaveLength(1);
    await mkdir(join(dir, "references"));
    await chmod(join(dir, "references"), 0o755);
    await symlink(path, join(dir, "references/declared.md"));
    const declared = run();
    expect(declared.status, declared.stderr).toBe(2);
    expect(declared.stderr).toMatch(/EACCES/);
  });
});
