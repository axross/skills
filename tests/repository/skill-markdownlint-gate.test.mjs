// Exercise the same executable, configuration and relative arguments as CI.
import { copyFile, readFile, rm } from "node:fs/promises";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { tempDir, writeFileIn, writeSkill } from "../helpers/fixtures.mjs";
import { repoPath, runScript } from "../helpers/run.mjs";
import { gate } from "./gates.mjs";

const { script, args } = gate("skill-markdownlint");
const config = "markdownlint-rules.json";
const tiers = ["skills", ".agents/skills"];
const healthy = { body: "# Probe\n", frontmatter: { description: "Checking an example whenever a test runs." } };

async function fixture(options = healthy, name = "probe") {
  const root = await tempDir();
  await copyFile(repoPath(config), join(root, config));
  for (const tier of tiers) await writeSkill(join(root, tier), name, options);
  return root;
}

const check = (cwd) => runScript(script, args, { cwd });

describe("protected skill-markdownlint gate", () => {
  it("reports identical warning-only copies at both paths and honors a standard inline exception", async () => {
    const root = await fixture({
      body: "# Probe\n\n<!-- markdownlint-disable-next-line MD037 -->\nThis ** spaced emphasis ** is an example.\n",
      frontmatter: { description: "The ability to preserve a record." },
    });
    const result = check(root);
    expect(result).toPassCleanly();
    for (const tier of tiers) {
      const path = join(root, tier, "probe/SKILL.md");
      expect(result.stdout).toContain(`${path}:3 warning AS101`);
      expect(result.stdout).toContain(`Checked: ${path}\n`);
    }
    expect(result.stdout).not.toContain("error MD037");
    expect(result.stdout).toContain("W1-full: 2 document(s)");
  });

  it("reports a standard violation confined to the installed copy", async () => {
    const root = await fixture();
    await writeSkill(join(root, tiers[1]), "probe", {
      ...healthy, body: "# Probe\n\nThis ** spaced emphasis ** requires repair.\n",
    });
    const result = check(root);
    expect(result).toReportFailure(/\.agents[/\\]skills[/\\]probe[/\\]SKILL\.md:9 error MD037\//);
    expect(result.stdout).not.toContain(`${join(root, "skills/probe/SKILL.md")}:9 error`);
    expect(result.stdout).toContain("W1-full: 2 document(s)");
  });

  it("reports an escaping installed image and accepts both tiers after the image points inside its skill", async () => {
    const body = "# Probe\n\n![Diagram](./diagram.svg)\n";
    const root = await fixture({ ...healthy, body });
    const installed = join(root, tiers[1]);
    await writeSkill(installed, "probe", { ...healthy, body: body.replace("./diagram", "../diagram") });
    const result = check(root);
    expect(result).toReportFailure(/error AS011 Lexical destination escapes skill root: \.\.\/diagram\.svg/);
    const installedPath = join(installed, "probe/SKILL.md");
    expect(result.stdout.split("\n").filter(line => line.includes(" error "))).toEqual([
      `${installedPath}:9 error AS011 Lexical destination escapes skill root: ../diagram.svg`,
    ]);
    for (const tier of tiers) expect(result.stdout).toContain(`Checked: ${join(root, tier, "probe/SKILL.md")}\n`);
    await writeSkill(installed, "probe", { ...healthy, body });
    expect(check(root)).toPassCleanly();
  });

  it.each([["LF", "\n"], ["CRLF", "\r\n"]])("distinguishes inline and standalone YAML comments with %s", async (_label, eol) => {
    const raw = [
      "---", "name: probe", "  # Name for discovery", "description: Checking C# examples.",
      "", "  # Description for discovery", "---", "", "# Probe", "",
    ].join(eol);
    const root = await fixture({ raw });
    const complete = check(root);
    expect(complete).toPassCleanly();
    const records = complete.stdout.split("\n").filter(line => line.startsWith("Corpus: "))
      .map(line => JSON.parse(line.slice("Corpus: ".length)));
    expect(records.map(record => [record.root, record.totalDescriptionBytes]).sort()).toEqual(
      tiers.map(tier => [join(root, tier), Buffer.byteLength("Checking C# examples.")]).sort(),
    );

    await writeSkill(join(root, tiers[0]), "probe", { raw: raw.replace("name: probe", "name: probe # inline") });
    await writeSkill(join(root, tiers[1]), "probe", {
      raw: raw.replace("C# examples.", "C# examples. #").replace("# Probe", "# Wrong"),
    });
    const incomplete = check(root);
    const source = join(root, tiers[0], "probe/SKILL.md");
    const installed = join(root, tiers[1], "probe/SKILL.md");
    expect(incomplete).toExitWith(2);
    expect(incomplete.stdout).toContain(`${source}:2 error AS001 name: inline comment`);
    expect(incomplete.stdout).toContain(`${installed}:4 error AS001 description: inline comment`);
    expect(incomplete.stdout).toContain(`${installed}:9 error AS002 Expected root H1 title: Probe`);
    expect(incomplete.stderr).toContain(`Corpus description unavailable for ${installed}`);
    expect(incomplete.stderr).not.toContain(`Corpus description unavailable for ${source}`);
    expect(incomplete.stdout).not.toMatch(/^(W1-full:|Checked:)/m);
  });

  it("keeps the missing-description diagnostic for both roots and fails incomplete measurement", async () => {
    const root = await fixture({ body: "# Broken Skill\n", frontmatter: { description: null } }, "broken-skill");
    const result = check(root);
    expect(result).toExitWith(2);
    for (const tier of tiers) {
      const path = join(root, tier, "broken-skill/SKILL.md");
      expect(result.stdout).toContain(`${path}:2 error AS001 Missing required description`);
      expect(result.stderr).toContain(`Corpus description unavailable for ${path}`);
    }
    expect(result.stdout).not.toMatch(/^(W1-full:|Checked:|Corpus:)/m);
  });

  it("still rejects a Guidelines block attached to reference routing in both tiers", async () => {
    const body = [
      "# Folded Rule", "", "Prose for the fixture.", "", "## Topic", "",
      "Prose introducing the reference.", "", "See [topic.md](./references/topic.md) for:", "",
      "- what the reference covers", "", "**Guidelines:**", "",
      "- MUST read [topic.md](./references/topic.md) before doing the narrow thing.", "",
    ].join("\n");
    const root = await fixture({ body, references: { "topic.md": "# Topic\n" } }, "folded-rule");
    const result = check(root);
    expect(result).toReportFailure(/error AS008 Reference routing/);
    for (const tier of tiers) {
      expect(result.stdout).toContain(`${join(root, tier, "folded-rule/SKILL.md")}:19 error AS008`);
    }
  });

  it("protects an ignored installed reference from inline and local rule suppression", async () => {
    const root = await fixture();
    const skill = join(root, tiers[1], "probe");
    const path = await writeFileIn(skill, "references/detail.md", "<!-- markdownlint-disable AS010 -->\n~~~text\nunfinished\n");
    await writeFileIn(root, ".markdownlint-cli2.jsonc", JSON.stringify({ ignores: ["**/references/**"], config: { AS010: false } }));
    await writeFileIn(skill, ".markdownlint.json", JSON.stringify({ AS010: false }));
    const standard = JSON.parse(await readFile(join(root, config), "utf8"));
    await writeFileIn(root, config, JSON.stringify({ ...standard, AS010: false }));

    const result = check(root);
    expect(result).toReportFailure(/error AS010/);
    expect(result.stdout).toContain(`${path}:2 error AS010`);
    expect(result.stdout).toContain(`Checked: ${path}\n`);
    const focused = runScript(script, ["--collection", tiers[1], "--config", config, "--file", join(skill, "SKILL.md")], { cwd: root });
    expect(focused).toPassCleanly();
    expect(focused.stdout).toContain("partial: 1 document(s)");
    expect(focused.stdout).not.toMatch(/^(W1-full:|Corpus:)/m);
  });

  it.each([
    ["missing configuration", config, /markdownlint-rules\.json/],
    ["missing collection", tiers[1], /\.agents[/\\]skills/],
    ["empty collection", "skills/probe", /Empty skill collection/],
    ["missing parent", "skills/probe/SKILL.md", /probe[/\\]SKILL\.md/],
  ])("fails preflight with %s", async (_label, path, diagnostic) => {
    const root = await fixture();
    await rm(join(root, path), { recursive: true });
    const result = check(root);
    expect(result).toExitWith(2);
    expect(result.stderr).toMatch(diagnostic);
    expect(result.stdout).not.toMatch(/^(W1-full:|Checked:)/m);
  });
});
