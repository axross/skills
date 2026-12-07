// actual shell-hook contracts against disposable projects and the installed
// toolchain; fixture execution does not claim a live Claude or Codex session.

import { spawnSync } from "node:child_process";
import {
  chmod,
  copyFile,
  cp,
  mkdir,
  readFile,
  rm,
  symlink,
  lstat,
} from "node:fs/promises";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { tempDir, writeFileIn, writeSkill } from "../helpers/fixtures.mjs";
import { repoPath } from "../helpers/run.mjs";
import { gate } from "./gates.mjs";

const DIRTY =
  "---\nvalue:   [one,two]\n---\n\n# Heading\n\nThis has ** spaced emphasis **.\n";
const LINT_REPAIRED =
  "---\nvalue:   [one,two]\n---\n\n# Heading\n\nThis has **spaced emphasis**.\n";
const REPAIRED =
  "---\nvalue: [one, two]\n---\n\n# Heading\n\nThis has **spaced emphasis**.\n";

/**
 * create an isolated project with the real command/configuration boundary.
 * @throws {Error} when temporary-project setup fails
 */
async function fixture() {
  const base = await tempDir();
  const root = join(base, "repo");
  await mkdir(root);
  for (const name of [
    "package.json",
    ".prettierrc.json",
    ".prettierignore",
    ".markdownlint-cli2.jsonc",
    "markdownlint-rules.json",
    ".gitignore",
  ]) {
    await copyFile(repoPath(name), join(root, name));
  }
  await symlink(repoPath("node_modules"), join(root, "node_modules"));
  return root;
}

/**
 * invoke the public shell entry point with a Claude-shaped stdin payload.
 * @throws {Error} when the subprocess cannot start
 */
function runHook(name, root, filePath, { input, env = {} } = {}) {
  const result = spawnSync("bash", [repoPath(".claude/hooks", name)], {
    cwd: root,
    env: { ...process.env, CLAUDE_PROJECT_DIR: root, ...env },
    input: input ?? JSON.stringify({ tool_input: { file_path: filePath } }),
    encoding: "utf8",
  });
  if (result.error) throw result.error;
  return result;
}

/**
 * run local fixture-only Git operations, failing with their actual output.
 * @throws {Error} when a fixture Git command fails
 */
function git(root, ...args) {
  const result = spawnSync("git", args, { cwd: root, encoding: "utf8" });
  if (result.status !== 0) {
    throw new Error(`git ${args.join(" ")}: ${result.stderr}`);
  }
  return result.stdout.trim();
}

/**
 * prepare the actual Stop dependencies and a clean local Git baseline.
 * @throws {Error} when fixture setup or a Git command fails
 */
async function stopFixture() {
  const root = await fixture();
  const scripts = "skills/agent-skill-authoring/scripts";
  await mkdir(join(root, scripts), { recursive: true });
  for (const name of ["check-links.mjs", "commonmark.mjs"]) {
    await copyFile(repoPath(scripts, name), join(root, scripts, name));
  }
  await cp(repoPath(scripts, "markdownlint"), join(root, scripts, "markdownlint"), { recursive: true });
  for (const tier of ["skills", ".agents/skills"]) {
    await writeSkill(join(root, tier), "agent-skill-authoring", { body: "# Agent Skill Authoring\n" });
  }
  git(root, "init", "-b", "main");
  git(root, "config", "user.name", "Hook fixture");
  git(root, "config", "user.email", "fixture@example.invalid");
  git(root, "add", ".");
  git(root, "commit", "-m", "fixture baseline");
  return root;
}

describe("registered SessionStart commands", () => {
  const claude = ".claude/settings.json";
  const codex = ".codex/hooks.json";

  it.each([
    [claude, true, 0],
    [claude, true, 17],
    [codex, true, 0],
    [codex, true, 17],
    [claude, false, 17],
  ])(
    "%s with opt-in %s and install exit %i",
    async (settings, optedIn, installExit) => {
      const base = await tempDir();
      const root = join(base, "project with spaces");
      const config = JSON.parse(await readFile(repoPath(settings), "utf8"));
      const script = ".claude/hooks/session-start.sh";
      const commands = config.hooks.SessionStart.flatMap(
        (group) => group.hooks,
      ).filter(
        ({ type, command }) => type === "command" && command.includes(script),
      );
      const isReminder = ({ command }) =>
        command.split(/\s+/).includes("--remind");
      const reminders = commands.filter(isReminder);
      const bootstraps = commands.filter((hook) => !isReminder(hook));
      expect(reminders).toHaveLength(1);
      expect(bootstraps).toHaveLength(1);
      await mkdir(join(root, ".claude/hooks"), { recursive: true });
      await copyFile(repoPath(script), join(root, script));
      git(root, "init");
      await writeFileIn(root, ".env.example", "EXAMPLE=1\n");
      const localEnv = join(root, ".env.local");
      const bin = join(base, "bin");
      const npm = await writeFileIn(
        bin,
        "npm",
        '#!/bin/sh\nprintf "%s\\n" "$*" >> "$INSTALL_LOG"\nexit "$INSTALL_EXIT"\n',
      );
      const mise = await writeFileIn(bin, "mise", "#!/bin/sh\nexit 0\n");
      await chmod(npm, 0o755);
      await chmod(mise, 0o755);
      const installLog = await writeFileIn(base, "install.log", "");
      const env = {
        HOME: base,
        PATH: `${bin}:/usr/bin:/bin`,
        INSTALL_LOG: installLog,
        INSTALL_EXIT: String(installExit),
      };
      if (settings === claude) {
        env.CLAUDE_PROJECT_DIR = root;
        if (optedIn) env.CLAUDE_CODE_REMOTE = "true";
      }
      const run = ({ command }) => {
        const result = spawnSync("sh", ["-c", command], {
          cwd: settings === claude ? base : root,
          env,
          encoding: "utf8",
        });
        if (result.error) throw result.error;
        return result;
      };

      const reminder = run(reminders[0]);
      expect(reminder.status, reminder.stderr).toBe(0);
      if (optedIn) {
        expect(reminder.stdout).toMatch(
          /^Read [^\n]*AGENTS\.md[^\n]*Loop Engineering[^\n]*\n$/,
        );
      } else {
        expect(reminder.stdout).toBe("");
      }
      expect(await readFile(installLog, "utf8")).toBe("");
      await expect(lstat(localEnv)).rejects.toMatchObject({ code: "ENOENT" });

      const bootstrap = run(bootstraps[0]);
      expect(bootstrap.status, bootstrap.stderr).toBe(
        optedIn ? installExit : 0,
      );
      expect(bootstrap.stdout).toBe("");
      expect(await readFile(installLog, "utf8")).toBe(
        optedIn ? "install\n" : "",
      );
      if (optedIn) {
        expect(await readFile(localEnv, "utf8")).toBe("EXAMPLE=1\n");
      } else {
        await expect(lstat(localEnv)).rejects.toMatchObject({ code: "ENOENT" });
      }
    },
  );
});

describe("native repository markdownlint configuration", () => {
  it("keeps the OKF visible-H1 override for docs and example assets alongside the shared baseline", async () => {
    const root = await fixture();
    const paths = [
      "docs/example.md",
      "skills/living-project-documentation/assets/docs-example/example.md",
      ".agents/skills/living-project-documentation/assets/docs-example/example.md",
      ".claude/skills/living-project-documentation/assets/docs-example/example.md",
    ];
    // metadata titles count as H1s in ordinary Markdown. in OKF pages only
    // the second visible H1 violates MD025. a long line witnesses shared MD013.
    const contents = `---\ntitle: Display title\n---\n\n# One\n\n# Two\n\n${"ordinary prose ".repeat(10).trim()}\n`;
    for (const path of [...paths, "ordinary.md"]) await writeFileIn(root, path, contents);
    const result = spawnSync("npm", ["run", "lint"], { cwd: root, encoding: "utf8" });
    expect(result.status, result.stderr).toBe(1);
    for (const path of paths) {
      expect(result.stderr).toContain(`${path}:7 error MD025`);
      expect(result.stderr).not.toContain(`${path}:5 error MD025`);
    }
    expect(result.stderr).toContain("ordinary.md:5 error MD025");
    expect(result.stderr).not.toContain("error MD013");
  });
});

describe("format.sh", () => {
  it("repairs both independent defect classes without changing dirty siblings", async () => {
    const root = await fixture();
    const target = await writeFileIn(root, "edited file.md", DIRTY);
    const neighbor = await writeFileIn(root, "neighbor.md", DIRTY);
    const json = await writeFileIn(root, "neighbor.json", '{"dirty":true}\n');
    const result = runHook("format.sh", root, target, {
      env: { CLAUDE_PROJECT_DIR: `${root}/` },
    });

    expect(result.status, result.stderr).toBe(0);
    expect(await readFile(target, "utf8")).toBe(REPAIRED);
    expect(await readFile(neighbor, "utf8")).toBe(DIRTY);
    expect(await readFile(json, "utf8")).toBe('{"dirty":true}\n');
  });

  it("retains the existing JavaScript trigger without visiting Markdown siblings", async () => {
    const root = await fixture();
    const target = await writeFileIn(
      root,
      "edited.js",
      "export const value=1\n",
    );
    const neighbor = await writeFileIn(root, "neighbor.md", DIRTY);

    expect(runHook("format.sh", root, target).status).toBe(0);
    expect(await readFile(target, "utf8")).toBe("export const value = 1;\n");
    expect(await readFile(neighbor, "utf8")).toBe(DIRTY);
  });

  it("does not add configured positive lint globs to repair", async () => {
    const root = await fixture();
    const config = await readFile(
      join(root, ".markdownlint-cli2.jsonc"),
      "utf8",
    );
    await writeFileIn(
      root,
      ".markdownlint-cli2.jsonc",
      config.replace('"ignores":', '"globs": ["neighbor.md"], "ignores":'),
    );
    const target = await writeFileIn(root, "edited.md", DIRTY);
    const neighbor = await writeFileIn(root, "neighbor.md", DIRTY);

    expect(runHook("format.sh", root, target).status).toBe(0);
    expect(await readFile(target, "utf8")).toBe(REPAIRED);
    expect(await readFile(neighbor, "utf8")).toBe(DIRTY);
  });

  it.each(["*", "?", "{", "[", "!", "#", ":", "\\", "(a|b)"])(
    "skips a glob/control-sensitive %s filename and its dirty matching sibling",
    async (character) => {
      const root = await fixture();
      const target = await writeFileIn(root, `edited${character}.md`, DIRTY);
      const neighbor = await writeFileIn(root, "editedX.md", DIRTY);

      expect(runHook("format.sh", root, target).status).toBe(0);
      expect(await readFile(target, "utf8")).toBe(DIRTY);
      expect(await readFile(neighbor, "utf8")).toBe(DIRTY);
    },
  );

  it.each(["", null, 17, ["edited.md"], { path: "edited.md" }])(
    "skips an unusable file_path %j without repairing another file",
    async (path) => {
      const root = await fixture();
      const neighbor = await writeFileIn(root, "neighbor.md", DIRTY);

      expect(runHook("format.sh", root, path).status).toBe(0);
      expect(await readFile(neighbor, "utf8")).toBe(DIRTY);
    },
  );

  it.each(["{", "{}", '{"tool_input":{}}'])(
    "skips malformed or missing payload %s without writes",
    async (input) => {
      const root = await fixture();
      const neighbor = await writeFileIn(root, "neighbor.md", DIRTY);

      expect(runHook("format.sh", root, undefined, { input }).status).toBe(0);
      expect(await readFile(neighbor, "utf8")).toBe(DIRTY);
    },
  );

  it("skips a missing target rather than falling back to repository traversal", async () => {
    const root = await fixture();
    const neighbor = await writeFileIn(root, "neighbor.md", DIRTY);

    expect(runHook("format.sh", root, join(root, "missing.md")).status).toBe(0);
    expect(await readFile(neighbor, "utf8")).toBe(DIRTY);
  });

  it("skips a directory rather than falling back to repository traversal", async () => {
    const root = await fixture();
    const neighbor = await writeFileIn(root, "neighbor.md", DIRTY);
    const target = join(root, "directory.md");
    await mkdir(target);

    expect(runHook("format.sh", root, target).status).toBe(0);
    expect(await readFile(neighbor, "utf8")).toBe(DIRTY);
  });

  it("skips an unsupported input rather than falling back to repository traversal", async () => {
    const root = await fixture();
    const neighbor = await writeFileIn(root, "neighbor.md", DIRTY);
    const target = await writeFileIn(
      root,
      "unsupported.json",
      '{"dirty":true}\n',
    );

    expect(runHook("format.sh", root, target).status).toBe(0);
    expect(await readFile(neighbor, "utf8")).toBe(DIRTY);
    expect(await readFile(target, "utf8")).toBe('{"dirty":true}\n');
  });

  it.each([
    ".agents/skills/x/doc.md",
    ".claude/skills/x/doc.md",
    "nested/node_modules/doc.md",
    ".git/doc.md",
    "tools/evaluation/mocks/example/doc.md",
  ])("does not repair protected material at %s", async (path) => {
    const root = await fixture();
    const target = await writeFileIn(root, path, DIRTY);

    expect(runHook("format.sh", root, target).status).toBe(0);
    expect(await readFile(target, "utf8")).toBe(DIRTY);
  });

  it.each([
    [".agents/skills/x/doc.md", DIRTY],
    [".claude/skills/x/doc.md", DIRTY],
    ["tools/evaluation/mocks/doc.md", DIRTY],
    ["tools/evaluation/measurements/doc.md", LINT_REPAIRED],
  ])(
    "preserves original-path exclusions through a %s alias into source",
    async (aliasPath, expected) => {
      const root = await fixture();
      const target = await writeFileIn(root, "source/doc.md", DIRTY);
      await mkdir(join(root, aliasPath, ".."), { recursive: true });
      const alias = join(root, aliasPath);
      await symlink(target, alias);

      expect(runHook("format.sh", root, alias).status).toBe(0);
      expect(await readFile(target, "utf8")).toBe(expected);
      expect((await lstat(alias)).isSymbolicLink()).toBe(true);
    },
  );

  it.each([
    [".agents/skills/x/doc.md", DIRTY],
    [".claude/skills/x/doc.md", DIRTY],
    ["tools/evaluation/mocks/doc.md", DIRTY],
    ["tools/evaluation/measurements/doc.md", LINT_REPAIRED],
  ])(
    "preserves canonical-path exclusions through a source alias to %s",
    async (targetPath, expected) => {
      const root = await fixture();
      const target = await writeFileIn(root, targetPath, DIRTY);
      const alias = join(root, "alias.md");
      await symlink(target, alias);

      expect(runHook("format.sh", root, alias).status).toBe(0);
      expect(await readFile(target, "utf8")).toBe(expected);
    },
  );

  it.each([
    ["tools/evaluation/measurements/doc.md", LINT_REPAIRED],
    ["tools/evaluation/README.md", REPAIRED],
  ])("preserves tool-specific eligibility for %s", async (path, expected) => {
    const root = await fixture();
    const target = await writeFileIn(root, path, DIRTY);

    expect(runHook("format.sh", root, target).status).toBe(0);
    expect(await readFile(target, "utf8")).toBe(expected);
  });

  it("repairs only an owned canonical target of an internal source symlink", async () => {
    const root = await fixture();
    const target = await writeFileIn(root, "source/doc.md", DIRTY);
    const neighbor = await writeFileIn(root, "neighbor.md", DIRTY);
    const alias = join(root, "alias.md");
    await symlink(target, alias);

    expect(runHook("format.sh", root, alias).status).toBe(0);
    expect(await readFile(target, "utf8")).toBe(REPAIRED);
    expect(await readFile(neighbor, "utf8")).toBe(DIRTY);
    expect((await lstat(alias)).isSymbolicLink()).toBe(true);
  });

  it("rejects external symlinks and outside-to-inside aliases", async () => {
    const root = await fixture();
    const outside = await writeFileIn(join(root, ".."), "outside.md", DIRTY);
    const target = await writeFileIn(root, "source.md", DIRTY);
    await symlink(outside, join(root, "external.md"));
    const outsideAlias = join(root, "..", "outside-alias.md");
    await symlink(target, outsideAlias);

    expect(runHook("format.sh", root, join(root, "external.md")).status).toBe(
      0,
    );
    expect(runHook("format.sh", root, outsideAlias).status).toBe(0);
    expect(await readFile(outside, "utf8")).toBe(DIRTY);
    expect(await readFile(target, "utf8")).toBe(DIRTY);
  });

  it("rejects lexical traversal and a project-prefix sibling", async () => {
    const root = await fixture();
    await mkdir(join(root, "subdir"));
    const target = await writeFileIn(root, "doc.md", DIRTY);
    const outside = await writeFileIn(`${root}-peer`, "doc.md", DIRTY);

    expect(runHook("format.sh", root, `${root}/subdir/../doc.md`).status).toBe(
      0,
    );
    expect(runHook("format.sh", root, outside).status).toBe(0);
    expect(await readFile(target, "utf8")).toBe(DIRTY);
    expect(await readFile(outside, "utf8")).toBe(DIRTY);
  });

  it("never trims a control-sensitive canonical name into a sibling target", async () => {
    const root = await fixture();
    const target = await writeFileIn(root, "doc.md\n", DIRTY);
    const neighbor = await writeFileIn(root, "doc.md", DIRTY);
    const alias = join(root, "alias.md");
    await symlink(target, alias);

    expect(runHook("format.sh", root, alias).status).toBe(0);
    expect(runHook("format.sh", root, `${neighbor}\n`).status).toBe(0);
    expect(await readFile(target, "utf8")).toBe(DIRTY);
    expect(await readFile(neighbor, "utf8")).toBe(DIRTY);
  });

  it("skips repair when canonical resolution is unavailable", async () => {
    const root = await fixture();
    const target = await writeFileIn(root, "doc.md", DIRTY);
    const bin = join(root, "bin");
    const resolver = await writeFileIn(
      root,
      "bin/realpath",
      "#!/bin/sh\nexit 1\n",
    );
    await chmod(resolver, 0o755);

    expect(
      runHook("format.sh", root, target, {
        env: { PATH: `${bin}:${process.env.PATH}` },
      }).status,
    ).toBe(0);
    expect(await readFile(target, "utf8")).toBe(DIRTY);
  });
});

describe("check.sh", () => {
  it("keeps successful checks non-writing and silent", async () => {
    const root = await stopFixture();
    const content = "# Heading\n\nText.\n";
    const target = await writeFileIn(root, "doc.md", content);

    const result = runHook("check.sh", root);

    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toBe("");
    expect(result.stderr).toBe("");
    expect(await readFile(target, "utf8")).toBe(content);
  });

  it.each([
    ["lint failure", "# Heading\n\n** spaced emphasis **\n", "MD037"],
    ["link failure", "# Heading\n\n[Missing](./missing.md)\n", "BROKEN LINKS"],
  ])(
    "keeps %s non-writing and preserves the Stop exit contract",
    async (_name, content, diagnostic) => {
      const root = await stopFixture();
      const target = await writeFileIn(root, "doc.md", content);

      const result = runHook("check.sh", root);

      expect(result.status, result.stderr).toBe(2);
      expect(result.stdout).toBe("");
      expect(result.stderr).toContain(diagnostic);
      expect(result.stderr).toContain("Pre-completion checks failed");
      expect(await readFile(target, "utf8")).toBe(content);
    },
  );

  it("blocks an installed-only skill violation and shows its diagnostic before the checked-path listing", async () => {
    const root = await stopFixture();
    const dir = await writeSkill(join(root, ".agents/skills"), "agent-skill-authoring", { body: "# Wrong Title\n" });
    // more Checked lines than Stop's 100-line tail would bury the finding.
    await Promise.all(Array.from({ length: 100 }, (_, i) =>
      writeSkill(join(root, "skills"), `example-${i}`, { body: `# Example ${i}\n` }),
    ));
    const result = runHook("check.sh", root);
    expect(result.status, result.stderr).toBe(2);
    expect(result.stderr).toContain(`${join(dir, "SKILL.md")}:7 error AS002`);
    expect(result.stderr).not.toContain("Checked: ");
  });

  it("blocks a missing rule module even when the only change is to the validator", async () => {
    const root = await stopFixture();
    const { script, args } = gate("skill-markdownlint");
    await rm(join(root, "skills/agent-skill-authoring/scripts/markdownlint/rules.mjs"));
    const cli = spawnSync(process.execPath, [script, ...args], { cwd: root, encoding: "utf8" });
    expect(cli.status, cli.stderr).toBe(2);
    expect(cli.stderr).toMatch(/Validation infrastructure failure: .*rules\.mjs/);
    expect(cli.stdout).not.toMatch(/^(W1-full:|Checked:)/m);

    const result = runHook("check.sh", root);
    expect(result.status, result.stderr).toBe(2);
    expect(result.stderr).toMatch(/Validation infrastructure failure: .*rules\.mjs/);
  });

  it("exits silently with no pending content", async () => {
    const root = await stopFixture();
    const result = runHook("check.sh", root);

    expect(result.status).toBe(0);
    expect(result.stdout).toBe("");
    expect(result.stderr).toBe("");
  });

  it("does not emit a reminder on a clean pushed-ahead topic branch", async () => {
    const root = await stopFixture();
    const base = git(root, "rev-parse", "HEAD");
    git(root, "remote", "add", "origin", "https://example.invalid/fixture.git");
    git(root, "update-ref", "refs/remotes/origin/main", base);
    git(root, "switch", "-c", "topic");
    await writeFileIn(root, "doc.md", "# Heading\n\nText.\n");
    git(root, "add", "doc.md");
    git(root, "commit", "-m", "fixture content");
    git(
      root,
      "update-ref",
      "refs/remotes/origin/topic",
      git(root, "rev-parse", "HEAD"),
    );
    git(root, "branch", "--set-upstream-to=origin/topic");

    expect(git(root, "status", "--porcelain")).toBe("");
    expect(git(root, "rev-list", "origin/main..HEAD", "--count")).toBe("1");
    const result = runHook("check.sh", root);

    expect(result.status).toBe(0);
    expect(result.stdout).toBe("");
    expect(result.stderr).toBe("");
  });
});
