---
type: Procedure
title: Development Setup
description: Install the repository toolchain and choose the commands that verify a local change.
---

# Development Setup

How to set this repository up for local work and the commands that verify a
change. [Development Workflow](./development-workflow.md) owns how a change
moves from intent to a merged pull request; this document owns the toolchain
and the command reference that workflow's checks run.

## Local setup

1. Install Node 26, the major declared in [`package.json`](../../package.json) and read by CI. `package.json` is the only committed Node version source, so do not add a second toolchain pin.
2. Run `npm install` to prepare the checkout. Use `npm ci` for a clean install from the committed lockfile.
3. Run `npm run format:check`. Setup is complete when Prettier reports that the matched files use its style.

Skills are Markdown sources under `skills/`. Use [Agent Skills](./agent-skills.md) to refresh installed copies after editing a distributable skill. Use [Agent Sessions](./agent-sessions.md) for Claude Code or Codex startup, and the [documentation index](../index.md) for project terminology and conventions.

## Commands

[Merge Checks](../../.github/workflows/merge-checks.yaml) installs dependencies
with `npm ci` and runs the Prettier format check, the repository's only
required automated merge gate. [Actions Merge Checks](../../.github/workflows/actions-merge-checks.yaml)
checks the workflow lockfile as an advisory check. [Actions Relock](../../.github/workflows/actions-relock.yaml)
is weekly maintenance. [Verification Gates](../conventions/verification-gates.md)
describes when each workflow runs.

| Command                | What it does                                                                                                 |
| ---------------------- | ------------------------------------------------------------------------------------------------------------ |
| `npm install`          | Prepares a development checkout. It may reconcile `package-lock.json` with the manifest.                     |
| `npm ci`               | Replaces `node_modules` using the committed lockfile. It fails if the manifest and lockfile disagree.        |
| `npm run format`       | Applies Prettier to the matched Markdown, JSON and YAML files. Inspect the resulting diff before committing. |
| `npm run format:check` | Checks those files without writing changes and exits nonzero when formatting differs.                        |

Both format commands use the globs in [`package.json`](../../package.json) and the project's Prettier exclusions. If a required check cannot run, record the command, cause and coverage gap before handoff.

### Workflow lockfile and shell tests

Follow [CI Actions](./ci-actions.md#add-bump-or-re-lock-a-reference) when
changing a workflow or composite action. Generate the workflow lockfile with
the extension and review its diff.

| Command                                                    | When to run it                                                                                                                |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| `gh extension install github/gh-actions-lock --pin v0.5.1` | Once before using the lockfile commands on a machine without the pinned extension.                                            |
| `gh actions-lock --no-narrow`                              | After finishing workflow or composite action edits.                                                                           |
| `gh actions-lock --relock --no-onboard --no-narrow`        | To re-resolve existing entries without adding new ones. Read the lockfile diff.                                               |
| `gh actions-lock --accept-moved --no-narrow`               | When verification still reports a pin outside the tag's history after the recovery checks in CI Actions. Read the full diff.  |
| `gh actions-lock --verify`                                 | Before opening a PR that changes a workflow or composite action. This is the local equivalent of the advisory lockfile check. |

After editing the composites or their shared log helper, run the relevant
shell tests from the repository root. CI does not run these tests.

```bash
bash .github/actions/relock-actions-lock/test-actions-relock-lib.sh
bash .github/actions/relock-actions-lock/test-collect-actions-relock.sh
bash .github/actions/propose-actions-relock/test-propose-actions-relock.sh
bash .github/actions/report-actions-relock/test-report-actions-relock.sh
bash .github/scripts/test-ci-log.sh
```

### Website

`site/` is a separate project with its own dependencies and commands.
[Website](./website.md) covers them. Merge Checks does not build it.

## Tools shipped with skills

Use these utilities when the task calls for them. They are distributed with their owning skills and run separately from Merge Checks.

| Task                                                 | Command and guidance                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Validate a skill or collection                       | Load `agent-skill-authoring` and follow **Protected Markdownlint Execution**. Do not install its bundled package in this repository. Copy `skills/agent-skill-authoring/scripts/markdownlint/` outside the checkout and run `npm install --ignore-scripts` in the copy. From the repository root, run `node <copy>/cli.mjs --config <copy>/examples/markdownlint.json` with a declared `--skill` or `--collection`. [Checks before a pull request](../../CONTRIBUTING.md#checks-before-a-pull-request) says when to run it and what to report. Check the reported scope and paths under **Markdownlint Rule Coverage**, and read AS101–AS106 under **Interpreting Authoring Advisories**. Mandatory findings give exit 1, and incomplete execution gives exit 2. A focused check reports partial scope. |
| Check relative Markdown links or audit external URLs | Under `agent-skill-authoring` **Auditing and Validation**, run `node skills/agent-skill-authoring/scripts/check-links.mjs` from the repository root for offline relative-link checks. Run `node skills/agent-skill-authoring/scripts/link-freshness/check.mjs --dry-run` to inspect the URL audit inputs without sending requests.                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| Compare installed copies with source                 | Under `agent-skill-management` **Lockfile Changes and Installed-Copy Drift**, run `node skills/agent-skill-management/scripts/check-installed-copies.mjs skills .claude/skills` from the repository root. The comparison follows the Claude Code skill symlinks to the generated copies and reports unresolved paths or differing files. Use [Agent Skills](./agent-skills.md) for installation and refresh.                                                                                                                                                                                                                                                                                                                                                                                            |
| Check a filled wireframe artifact                    | From the repository root, run `node skills/interface-design/scripts/check-wireframe.mjs path/to/wireframe.html`. **Validating the Output** in `interface-design` explains the PASS/FAIL output and which problems still require rendered inspection.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Read a sanitized GitHub body                         | Use `node skills/github-operation/scripts/decode-sanitized-read.mjs path/to/sanitized.txt`, or pass `-` for standard input. Follow `github-operation` **Protect the Whole Body**. The decoder makes escaped text readable. Obtain the stored body from a faithful source before any write-back.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

## Validate the documentation root

`technical-writing` ships its validators under `skills/technical-writing/scripts/`. **Focused checks** covers `check-index.mjs` for navigation, `check-references.mjs` for links and fragments, and `check-glossary.mjs` for legacy spec and glossary pairing. For OKF whole-root validation, follow **Prepare the installed skill** and **Run and interpret the check**. Prepare the Node utilities and pinned OKF validator as described there, then use the prepared `scripts_dir` and `validator` from a shell in the repository root.

```bash
node "$scripts_dir/check-docs.mjs" --validator "$validator" --source-root . docs
```

Open affected links from the reader's starting page as well. A valid fragment can still point to a section that answers a different question.

## Validate a standalone documentation bundle

This checkout uses relative links to current non-skill repository files so readers open the corresponding revision. Historical links point to the cited revision. When validating a separately delivered manual, follow `technical-writing` **Portable targets** and **Check the export independently**. From the prepared shell, pass the delivered documentation root as `export_dir` and omit `--source-root`.

```bash
node "$scripts_dir/check-docs.mjs" --validator "$validator" "$export_dir"
```

Verify outward citations from the delivered manual, including the referenced revision and heading. A local checkout pass cannot establish that the separate copy contains its assets and resolves its links.
