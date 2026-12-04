import { spawnSync } from "node:child_process";
import { cp, mkdir, readFile, readlink, rm, symlink, writeFile } from "node:fs/promises";
import { join, relative } from "node:path";

import { describe, expect, it } from "vitest";

import { tempDir, writeFileIn, writeSkill } from "../helpers/fixtures.mjs";
import { lockedRuntimePackages } from "../helpers/markdownlint-consumer.mjs";
import { repoPath } from "../helpers/run.mjs";

const skill = "skills/example-skill";
const source = `${skill}/SKILL.md`;
const dotSkill = ".agents/skills/installed-skill";
const reference = "references/deep/topic.md";
const sourceReference = `${skill}/${reference}`;
const installedReference = `${dotSkill}/${reference}`;
const sourceFiles = [source, sourceReference];
const dotFiles = [`${dotSkill}/SKILL.md`, installedReference];
const compact = "The RFC 2119 keywords in this document are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).";
const heading = {
  install: "Install the bundled package",
  copy: "Copy the sample configuration",
  single: "Check one skill",
  multiple: "Check multiple collections",
  corpus: "Measure a collection",
  audit: "Audit missing Guidelines labels",
  focus: "Focus on a document",
  native: "Run native CLI2 for standard Markdown",
  existing: "Integrate with existing configuration",
};

async function consumer(existingFiles = {}) {
  const root = await tempDir();
  const vendor = join(root, "vendor/agent-skill-authoring");
  await cp(repoPath("skills/agent-skill-authoring"), vendor, { recursive: true });
  const guide = await readFile(join(vendor, "references/markdownlint-setup.md"), "utf8");
  const sections = new Map(guide.split(/^## /m).slice(1).map((section) => [
    section.slice(0, section.indexOf("\n")),
    [...section.matchAll(/^```bash\n([\s\S]*?)^```$/gm)].map((match) => match[1]),
  ]));
  const offline = { ...process.env, npm_config_offline: "true", npm_config_audit: "false", npm_config_fund: "false" };
  function run(command, options = {}) {
    const result = spawnSync("sh", ["-c", command], {
      cwd: root, encoding: "utf8", env: { ...offline, NODE_OPTIONS: `--permission --allow-fs-read=* --allow-fs-write="${root}"` },
      ...options,
    });
    if (result.error) throw result.error;
    return result;
  }
  function example(section, index = 0, options) {
    const block = sections.get(section)?.[index];
    expect(block, `Missing shell example in ${section}`).toBeTypeOf("string");
    return run(block, options);
  }
  for (const [path, bytes] of Object.entries(existingFiles)) await writeFileIn(root, path, bytes);
  const manifest = { name: "consumer", private: true, scripts: { lint: "node project-lint.mjs" }, projectSetting: { keep: true } };
  const distributed = JSON.parse(await readFile(join(vendor, "scripts/markdownlint/package.json"), "utf8"));
  await writeFileIn(root, "package.json", JSON.stringify(manifest));
  await writeFileIn(root, "package-lock.json", JSON.stringify({
    lockfileVersion: 3, packages: { "": manifest, ...await lockedRuntimePackages(distributed.dependencies) },
  }));
  const install = () => example(heading.install, 0, { env: offline });
  const setup = install();
  expect(setup.status, setup.stderr).toBe(0);
  const installed = JSON.parse(await readFile(join(root, "package.json"), "utf8"));
  expect(installed).toMatchObject({ ...manifest, devDependencies: { "agent-skill-markdownlint": "file:agent-skill-markdownlint-0.0.0.tgz" } });
  return { root, vendor, example, run, install };
}

async function consumerWithCollections() {
  const { root, example } = await consumer();
  expectExit(example(heading.copy));
  const trailing = "\nContent with a trailing space. \n";
  await writeSkill(join(root, "skills"), "example-skill", { body: "# Example Skill\n" + trailing });
  const installed = await writeSkill(join(root, "store"), "installed-skill", { body: "# Installed Skill\n" + trailing });
  await mkdir(join(root, ".agents/skills"), { recursive: true });
  await symlink(installed, join(root, dotSkill), "dir");
  for (const path of [sourceReference, installedReference, "unrelated.md", `${skill}/other.md`]) {
    await writeFileIn(root, path, "# Topic\n" + trailing);
  }
  return { root, example };
}

function expectExit(result, status = 0) {
  expect(result.status, result.stderr + result.stdout).toBe(status);
}

function expectChecked(result, root, scope, expected) {
  expect(result.stdout).toContain(`${scope}: ${expected.length} document(s);`);
  const files = [...result.stdout.matchAll(/^Checked: (.+)$/gm)].map(([, path]) => relative(root, path)).sort();
  expect(files).toEqual([...expected].sort());
}

function expectFailure(result, diagnostic) {
  expectExit(result, 2);
  expect(result.stderr).toMatch(diagnostic);
  expect(result.stdout).not.toMatch(/W1-full:|partial:|Checked:/);
}

describe("distributed Markdownlint setup", () => {
  it("stops setup on a failed pack even when a previous local archive is available", async () => {
    const { root, vendor, install } = await consumer();
    const archive = join(root, "agent-skill-markdownlint-0.0.0.tgz");
    const previous = await readFile(archive);
    await rm(join(vendor, "scripts/markdownlint/package.json"));
    await rm(join(root, "node_modules"), { recursive: true });
    const failedPack = install();
    expect(failedPack.status, failedPack.stderr).toBeGreaterThan(0);
    expect(failedPack.stderr).toMatch(/ENOENT/);
    expect(await readFile(archive)).toEqual(previous);
    await expect(readFile(join(root, "node_modules/agent-skill-markdownlint/package.json")))
      .rejects.toMatchObject({ code: "ENOENT" });
  });

  it("runs the shipped configuration and documented protected, advisory, corpus and audit commands", async () => {
    const { root, vendor, example } = await consumer();
    expectExit(example(heading.copy));
    for (const filename of ["markdownlint.json", "markdownlint-cli2.jsonc"]) {
      const bytes = await readFile(join(vendor, "scripts/markdownlint/examples", filename));
      expect(await readFile(join(root, `node_modules/agent-skill-markdownlint/examples/${filename}`))).toEqual(bytes);
      expect(await readFile(join(root, `.${filename}`))).toEqual(bytes);
    }
    expect(JSON.parse(await readFile(join(root, ".markdownlint.json"), "utf8"))).toEqual({
      default: true,
      MD013: false,
      MD024: { siblings_only: true },
      MD025: { front_matter_title: "" },
      MD028: false,
      MD041: { front_matter_title: "" },
    });
    const body = `# Example Skill

${compact}

## First topic

### Usage

> First quotation.

> Second quotation.

## Second topic

### Usage

This demonstration uses a single source line that contains ample ordinary prose beyond the standard eighty character limit.

**Guidelines:**

- SHALL retain the examples.
`;
    const raw = `---\nname: example-skill\ndescription: Checks local files\ntitle: An unrelated YAML title\n---\n\n${body}`;
    await writeSkill(join(root, "skills"), "example-skill", { raw });
    const clean = example(heading.single);
    expectExit(clean);
    expectChecked(clean, root, "W1-full", [source]);
    expect(clean.stdout).not.toMatch(/ warning | error /);
    expectExit(example(heading.native));

    await writeFile(join(root, source), raw.replace("Checks local files", "This skill checks local files"));
    const advice = example(heading.corpus);
    expectExit(advice);
    expect(advice.stdout).toContain(`${join(root, source)}:3 warning AS101`);
    expect(JSON.parse(advice.stdout.match(/^Corpus: (.+)$/m)[1])).toEqual({
      root: join(root, "skills"), parents: [join(root, source)], parentCount: 1, totalDescriptionBytes: 29, meanDescriptionBytes: 29,
    });
    expectChecked(advice, root, "W1-full", [source]);

    await writeFile(join(root, source), raw.replace("**Guidelines:**\n\n", ""));
    const regular = example(heading.single);
    expectExit(regular);
    expect(regular.stdout).toContain("missing-Guidelines audit: off");
    const audit = example(heading.audit);
    expectExit(audit, 1);
    expect(audit.stdout).toMatch(/SKILL\.md:\d+ error AS006 /);
    expect(audit.stdout).toContain("missing-Guidelines audit: enabled");
  });

  it("runs the published JavaScript corpus example and reports collection and configuration failures", async () => {
    const { root, vendor, example, run } = await consumer();
    expectExit(example(heading.copy));
    const guide = await readFile(join(vendor, "references/markdownlint-advisories.md"), "utf8");
    const snippets = [...guide.matchAll(/^```javascript\n([\s\S]*?)^```$/gm)];
    expect(snippets).toHaveLength(1);
    await writeFileIn(root, "measure-skills.mjs", snippets[0][1]);
    const measure = () => run("node measure-skills.mjs");
    const collection = join(root, "skills");
    await mkdir(collection);
    const empty = measure();
    expectFailure(empty, /Empty skill collection/);
    expect(empty.stdout).toBe("");

    await writeSkill(collection, "example-skill", { body: "# Example Skill\n", frontmatter: { description: "Checks examples" } });
    const complete = measure();
    expectExit(complete);
    expect(complete.stdout.trim()).toBe(`${collection} 1 15`);

    await rm(join(root, ".markdownlint.json"));
    const missingConfig = measure();
    expectFailure(missingConfig, /ENOENT.*\.markdownlint\.json/);
    expect(missingConfig.stdout).toBe("");

    await writeFile(join(root, ".markdownlint.json"), "[]");
    const invalidConfig = measure();
    expectFailure(invalidConfig, /Standard configuration must be a JSON rule object/);
    expect(invalidConfig.stdout).toBe("");
  });

  it.each([
    { selection: "the source collection only", index: 0, expected: sourceFiles },
    { selection: "the dot-directory collection only", index: 1, expected: dotFiles },
    { selection: "both source and dot-directory collections", index: 2, expected: [...sourceFiles, ...dotFiles] },
  ])("native CLI2 checks parents and nested references in $selection", async ({ index, expected }) => {
    const { example } = await consumerWithCollections();
    const native = example(heading.native, index);
    expectExit(native, 1);
    const paths = [...native.stderr.matchAll(/^(.+?):\d+:\d+ .* MD009\//gm)].map(([, path]) => path);
    expect(paths.sort(), native.stderr).toEqual([...expected].sort());
  });

  it("reports full protected coverage for both collections, including nested references in the symlinked skill", async () => {
    const { root, example } = await consumerWithCollections();
    const combined = example(heading.multiple);
    expectExit(combined, 1);
    expectChecked(combined, root, "W1-full", [...sourceFiles, ...dotFiles]);
    for (const path of [sourceReference, installedReference]) expect(combined.stdout).toContain(`${join(root, path)}:1 error AS013`);
  });

  it("reports partial protected coverage for the focused parent and excludes reference findings", async () => {
    const { root, example } = await consumerWithCollections();
    const focused = example(heading.focus);
    expectExit(focused, 1);
    expectChecked(focused, root, "partial", [source]);
    expect(focused.stdout).not.toMatch(/error AS013/);
  });

  it("keeps existing configs, scripts and documents while finding ignored and inline-disabled violations", async () => {
    const bundled = JSON.parse(await readFile(repoPath("skills/agent-skill-authoring/scripts/markdownlint/examples/markdownlint.json"), "utf8"));
    const rules = JSON.stringify({ ...bundled, MD025: false, AS010: false });
    const native = JSON.stringify({ fix: true, ignores: ["**/references/**"], config: { default: false, MD009: true }, globs: ["README.md"] });
    const readme = "# Project\n\nLeave this trailing space intact. \n";
    const { root, example } = await consumer({ ".markdownlint-cli2.jsonc": native, "README.md": readme });
    expect(example(heading.copy).status).not.toBe(0);
    await expect(readFile(join(root, ".markdownlint.json"))).rejects.toMatchObject({ code: "ENOENT" });
    await rm(join(root, ".markdownlint-cli2.jsonc"));
    await symlink("missing-rules.json", join(root, ".markdownlint.json"));
    expect(example(heading.copy).status).not.toBe(0);
    expect(await readlink(join(root, ".markdownlint.json"))).toBe("missing-rules.json");
    await expect(readFile(join(root, "missing-rules.json"))).rejects.toMatchObject({ code: "ENOENT" });
    await expect(readFile(join(root, ".markdownlint-cli2.jsonc"))).rejects.toMatchObject({ code: "ENOENT" });
    await rm(join(root, ".markdownlint.json"));
    await writeFileIn(root, ".markdownlint.json", rules);
    expect(example(heading.copy).status).not.toBe(0);
    await expect(readFile(join(root, ".markdownlint-cli2.jsonc"))).rejects.toMatchObject({ code: "ENOENT" });
    await writeFileIn(root, ".markdownlint-cli2.jsonc", native);
    const child = JSON.stringify({ fix: true, ignores: ["**"], config: { AS010: false } });
    await writeFileIn(root, `${skill}/.markdownlint-cli2.jsonc`, child);
    const parent = "---\nname: example-skill\ndescription: Checks examples\ntitle: From YAML\n---\n\n# Example Skill\n\n# Second title\n\n**Bold heading**\n\n## Topic\n\n## Topic\n\n<!-- markdownlint-disable-next-line MD009 -->\nTrailing space. \n";
    const nested = "---\ntitle: From YAML\n---\n\nReference without an opening H1.\n\n<!-- markdownlint-disable AS010 -->\n\n```text\nunclosed\n";
    await writeFileIn(root, source, parent);
    await writeFileIn(root, `${skill}/${reference}`, nested);
    const configAndData = {
      ".markdownlint.json": rules,
      ".markdownlint-cli2.jsonc": native,
      [`${skill}/.markdownlint-cli2.jsonc`]: child,
      [source]: parent,
      [`${skill}/${reference}`]: nested,
      "README.md": readme,
      "package.json": await readFile(join(root, "package.json"), "utf8"),
    };
    const result = example(heading.existing);
    expectExit(result, 1);
    expectChecked(result, root, "W1-full", [source, `${skill}/${reference}`]);
    for (const [line, rule] of [[9, "MD025"], [11, "MD036"], [15, "MD024"]]) {
      expect(result.stdout).toContain(`${join(root, source)}:${line} error ${rule}/`);
    }
    expect(result.stdout).toContain(`${join(root, skill, reference)}:5 error MD041/`);
    expect(result.stdout).toContain(`${join(root, skill, reference)}:9 error AS010`);
    expect(result.stdout).not.toContain("error MD009/");
    const custom = example(heading.single);
    expectExit(custom, 1);
    expect(custom.stdout).toContain(`${join(root, skill, reference)}:9 error AS010`);
    expect(custom.stdout).not.toContain("error MD025/");
    for (const [path, original] of Object.entries(configAndData)) expect(await readFile(join(root, path), "utf8")).toBe(original);
  });

  it("reports unsuccessful exits for missing, empty or unreadable inputs and invalid configuration", async () => {
    const { root, example, run } = await consumer();
    expectExit(example(heading.copy));
    expectFailure(run("./node_modules/.bin/agent-skill-markdownlint"), /No documents selected/);
    await mkdir(join(root, "skills"));
    expectFailure(example(heading.corpus), /Empty skill collection/);
    await mkdir(join(root, skill));
    expectFailure(example(heading.corpus), /ENOENT.*SKILL\.md/);
    const privateSource = await writeFileIn(await tempDir(), "SKILL.md", "---\nname: example-skill\ndescription: Checks examples\n---\n\n# Example Skill\n");
    const restricted = { ...process.env, NODE_OPTIONS: `--permission --allow-fs-read="${root}"` };
    await cp(privateSource, join(root, source));
    expectExit(example(heading.single, 0, { env: restricted }));
    await rm(join(root, source));
    await symlink(privateSource, join(root, source));
    expectFailure(example(heading.single, 0, { env: restricted }), /access.*restricted.*--allow-fs-read/i);
    await writeFileIn(root, "base-rules.json", JSON.stringify({ MD009: true }));
    await writeFile(join(root, ".markdownlint.json"), JSON.stringify({ default: false, extends: "./base-rules.json" }));
    expectFailure(example(heading.single), /extends.*(?:inherited|directly|inline|flatten)/i);
    await writeFile(join(root, ".markdownlint.json"), "bad json");
    expectFailure(example(heading.single), /Validation infrastructure failure:.*JSON/);
    await rm(join(root, "node_modules/yaml"), { recursive: true });
    expectFailure(example(heading.single), /Cannot find package 'yaml'/);
  });
});
