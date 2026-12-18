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

1. Install dependencies: `npm install`
2. Run the checks: `npm run check` — see [Commands](#commands) for what each
   one covers

There is no dev server — authoring a skill means editing Markdown under
[`skills/`](../../skills) (or a skill root for a repository-local skill) and
reinstalling if it is distributable; see
[`docs/operations/agent-skills.md`](./agent-skills.md) for
that procedure and
[`docs/operations/agent-sessions.md`](./agent-sessions.md)
for Amp orb provisioning and Claude Code/Codex session startup. The terms this repository
uses, and the constraints it works under with the reasoning beside them, live
in [`docs/`](../index.md), which is checked by the same suite.

| Area              | Tool                                                                                                                                           |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Language          | Markdown (with occasional JavaScript for scripting)                                                                                            |
| Runtimes          | Claude Code, Codex, and Amp                                                                                                                    |
| Node              | 26, pinned in `package.json`'s `engines.node`, which CI reads via `node-version-file`                                                          |
| Package manager   | npm                                                                                                                                            |
| Formatting        | Prettier                                                                                                                                       |
| Linting           | markdownlint-cli2                                                                                                                              |
| Tests             | Vitest                                                                                                                                         |
| Link integrity    | `skills/agent-skill-authoring/scripts/check-links.mjs`                                                                                         |
| Skill structure   | `skills/agent-skill-authoring/scripts/markdownlint/cli.mjs`                                                                                    |
| Installed copies  | `skills/agent-skill-management/scripts/check-installed-copies.mjs`                                                                             |
| Obligation burden | `scripts/report-obligation-burden.mjs` (reports; never gates)                                                                                  |
| Skill evaluation  | `tools/evaluation/{probe,evaluate,derive,compare}.mjs` (reports; never gates); `tools/evaluation/artifacts.mjs` (dispatch packaging/admission) |
| Rule duplication  | `scripts/report-skill-duplication.mjs` (reports; never gates)                                                                                  |
| Link freshness    | `skills/agent-skill-authoring/scripts/link-freshness/check.mjs` (scheduled)                                                                    |
| Workflow lockfile | `gh actions-lock` (a `gh` extension; locks and verifies, never gates)                                                                          |
| Project docs      | `skills/living-project-documentation/scripts/check-docs.mjs` (whole-root validation), plus focused navigation checks                           |

## Commands

Verification is a format check, a Markdown lint, and a Vitest suite.
`npm run check` runs all three, and each gates a merge as its own parallel job in
[`merge-checks.yaml`](../../.github/workflows/merge-checks.yaml). The suite is the
wide one — the `npm test` row says what it carries.

This table, with the table of non-gate commands that follows it, is the
authoritative list of the repository's commands, for human contributors and
agents alike.

In this checkout, `npm install` supplies the bundled CLI2 runner. The
`skill-markdownlint` gate in `npm test` checks the source and installed
collections with [the repository's standard rules](../../markdownlint-rules.json),
mandatory rules AS001–AS013 and advisories AS101–AS106. Native `npm run lint`
extends the same standard rules and applies its own globs, overrides and
ignores. Standard-rule inline exceptions apply in the protected run. Its
mandatory skill pass checks every required document even when a native ignore,
configuration change or inline directive would omit it or disable an AS rule. A project adopting the distributed skill follows the
[consumer installation and configuration guide](../../skills/agent-skill-authoring/references/markdownlint-setup.md).

`npm test -- tests/validators/skill-markdownlint` runs the body, link, execution
and path-identity regressions, including the copied/tarball distribution in a clean offline
consumer using the locked runtime dependency graph. Repository dependency
acquisition must have populated the npm tarball cache; cached registry metadata
is not required.

| Command                                                                    | What it does                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | When to run it                                                                                                                    |
| -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `npm install`                                                              | Installs or updates the toolchain from `package.json`, reconciling `package-lock.json` when needed and reusing existing `node_modules`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | During local dependency development and warm agent setup/restoration.                                                             |
| `npm ci`                                                                   | Installs the toolchain from `package-lock.json` without rewriting the manifest or lockfile; rejects disagreement with `package.json` and replaces existing `node_modules`.                                                                                                                                                                                                                                                                                                                                                                                                                                      | In cold CI jobs, or for a clean local reproduction of the committed dependency graph.                                             |
| `npm run format`                                                           | Rewrites Markdown, JSON, and YAML files in place with Prettier.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | After every set of edits, before committing.                                                                                      |
| `npm run format:check`                                                     | Reports formatting drift without rewriting anything; exits non-zero on drift.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | In CI, or to check formatting without touching the working tree.                                                                  |
| `npm run lint`                                                             | Runs native markdownlint-cli2 over the configured repository Markdown scope.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | After formatting, and fix every reported error before finishing.                                                                  |
| `npm run lint:fix`                                                         | Repairs markdownlint's mechanically-fixable violations in place. Carries no glob of its own — pass a path or glob, e.g. `npm run lint:fix -- "skills/**/*.md"`.                                                                                                                                                                                                                                                                                                                                                                                                                                                 | On a file with a mechanical violation `npm run lint` reports; a residual violation it cannot repair still needs an authoring fix. |
| `npm test`                                                                 | Runs the Vitest suite: the bundled validators against fixtures, this repository's own gate wiring, and — over this repository — the relative-link check, the protected skill Markdown check over both declared collections, the installed-copy drift check, the evaluation instrument's own suite under `tests/evaluation/` (`probe.mjs`, `evaluate.mjs`, `derive.mjs`, `compare.mjs`, and `artifacts.mjs` run for real against stored fixtures, never a live model), the three `docs/` checks, and the marked-count check that holds a number in prose to the file it describes. Skill warnings allow success. | After changing any script, any `SKILL.md`, a reference file, or `docs/`.                                                          |
| `npm run check`                                                            | The aggregate gate: format check, lint, then the test suite.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | Before opening or updating a pull request.                                                                                        |
| `node tools/evaluation/artifacts.mjs`                                      | Packages `record.json` bundles and admits them before landing. Use the [artifact procedure](../evaluation/artifacts.md) for context, selectors, partial results and recovery.                                                                                                                                                                                                                                                                                                                                                                                                                                   | In dispatch producers/consumers or credential-free offline artifact checks.                                                       |
| `node tools/evaluation/compare.mjs <declaration.json> <observations.json>` | Emits an explicit treatment-comparison JSON report without changing inputs or calling models. The [comparison input contract](../evaluation/comparison.md#input-contract) describes the inputs. [Treatment Comparison](../specs/treatment-comparison.md) defines what the report establishes.                                                                                                                                                                                                                                                                                                                   | For offline old/new comparison reporting, not live qualification.                                                                 |

The following commands are not gates and are not part of `npm run check`:

| Command                                                                      | What it does                                                                                                                                                                                                                                                                                                                                    | When to run it                                                                                                           |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `node --test .github/scripts/tests/test-claude-review.mjs`                   | Runs the [offline workflow tests](./review-automation.md#check-the-review-workflow) for Claude CI.                                                                                                                                                                                                                                              | After editing `.github/workflows/claude-review.yaml`, `.github/scripts/workflow-reader.mjs` or `.github/scripts/tests/`. |
| `gh extension install github/gh-actions-lock --pin v0.5.1`                   | Installs the extension that generates and verifies the [workflow lockfile](./ci-actions.md#install-the-extension). Cloud sessions do not have it.                                                                                                                                                                                               | Once per machine, before locking or verifying.                                                                           |
| `gh actions-lock --no-narrow`                                                | Generates `.github/workflows/actions.lock` for every workflow and composite action, keeping each version tag as written. The plain command rewrites tags to exact patch tags. Never edit the lockfile by hand.                                                                                                                                  | After every edit to a workflow or `.github/actions/`, once the edits are done.                                           |
| `gh actions-lock --relock --no-onboard --no-narrow`                          | Re-resolves every reference and advances the locked commit of each tag that moved upstream, adding no entry for a workflow or action the lockfile does not track yet (`--no-onboard`), as the weekly job does. It writes nothing while a locked commit has left its tag's history.                                                              | When advancing locked commits without changing a reference; read the diff.                                               |
| `gh actions-lock --accept-moved --no-narrow`                                 | Reviewed recovery: re-pins every entry whose tag moved or whose locked commit left its tag's history, including ones `--verify` passed; see [CI Actions](./ci-actions.md#add-bump-or-re-lock-a-reference).                                                                                                                                      | When verification reports "Pinned commit not in upstream history"; read the whole diff.                                  |
| `gh actions-lock --verify`                                                   | Checks the lockfile against every workflow without writing anything; the same check as [Actions Merge Checks](../conventions/verification-gates.md#the-actions-merge-checks). It passes a stale commit behind a major tag that moved forward and fails one the tag no longer reaches; it also fails an older commit locked behind an exact tag. | Before opening a pull request that changes a workflow or `.github/actions/`.                                             |
| `node --test .github/actions/verify-actions-lock/action.spec.mjs`            | Runs the contract test of the verify composite action. No CI job runs it.                                                                                                                                                                                                                                                                       | After editing `.github/actions/` or `actions-merge-checks.yaml`.                                                         |
| `node --test .github/actions/relock-actions-lock/action.spec.mjs`            | Runs the contract test of the relock composite action. No CI job runs it.                                                                                                                                                                                                                                                                       | After editing `.github/actions/relock-actions-lock/` or `actions-relock.yaml`.                                           |
| `node --test .github/actions/propose-actions-relock/action.spec.mjs`         | Runs the contract test of the relock proposal composite action. No CI job runs it.                                                                                                                                                                                                                                                              | After editing `.github/actions/propose-actions-relock/` or `actions-relock.yaml`.                                        |
| `node --test .github/actions/report-actions-relock/action.spec.mjs`          | Runs the contract test of the relock report composite action. No CI job runs it.                                                                                                                                                                                                                                                                | After editing `.github/actions/report-actions-relock/` or `actions-relock.yaml`.                                         |
| `bash .github/scripts/test-ci-log.sh`                                        | Runs the shell test of the log helper `.github/scripts/ci-log.sh`, which the relock scripts source. No CI job runs it.                                                                                                                                                                                                                          | After editing `.github/scripts/ci-log.sh`.                                                                               |
| `bash .github/actions/relock-actions-lock/test-actions-relock-lib.sh`        | Runs the shell test of the relock helper functions. No CI job runs it.                                                                                                                                                                                                                                                                          | After editing `.github/actions/relock-actions-lock/actions-relock-lib.sh`.                                               |
| `bash .github/actions/relock-actions-lock/test-collect-actions-relock.sh`    | Runs the shell test of the script that collects and compares the relocked lockfile. No CI job runs it.                                                                                                                                                                                                                                          | After editing `.github/actions/relock-actions-lock/collect-actions-relock.sh`.                                           |
| `bash .github/actions/propose-actions-relock/test-propose-actions-relock.sh` | Runs the shell test of the script that proposes the relock pull request. No CI job runs it.                                                                                                                                                                                                                                                     | After editing `.github/actions/propose-actions-relock/propose-actions-relock.sh`.                                        |
| `bash .github/actions/report-actions-relock/test-report-actions-relock.sh`   | Runs the shell test of the script that reports moved references in an issue. No CI job runs it.                                                                                                                                                                                                                                                 | After editing `.github/actions/report-actions-relock/report-actions-relock.sh`.                                          |

If a required command cannot be run, say so — naming the command, the reason,
and the residual risk — rather than presenting the change as fully verified.

Run the production skill check from the repository root:

```bash
node skills/agent-skill-authoring/scripts/markdownlint/cli.mjs \
  --config markdownlint-rules.json \
  --collection skills --collection .agents/skills --corpus
```

Check the `W1-full` scope, selected rules, a `Corpus:` record for each root and
the `Checked:` paths. Both roots report their own files even when their contents
match. The gate checks actual membership for both roots. The independent
installed-copy gate compares whole skill directories through the
`.claude/skills` symlinks. Those links point to the installed files already
counted under `.agents/skills`.

Exit 0 includes warnings. Exit 1 means a completed run found mandatory or
standard errors. Exit 2 means validation or corpus measurement was incomplete.
For example, a missing or invalid description yields both an AS001 finding and
a measurement failure, without a completion summary. The normal AS006 check
covers demonstrations preceding Guidelines blocks. The optional
`--audit-missing-guidelines` check additionally detects certain unlabelled lists.
For a file- or rule-focused author check, expect the scope `partial`.
[Rule and scope details](../../skills/agent-skill-authoring/references/markdownlint-execution.md)

Other tools also run from the source tier. See
[Directory Structure](../conventions/directory-structure.md) for their owners.

```bash
# Offline Markdown link targets across the checkout, including non-skill files.
node skills/agent-skill-authoring/scripts/check-links.mjs
# Compare source and installed contents through the host symlinks.
node skills/agent-skill-management/scripts/check-installed-copies.mjs skills .claude/skills

# These focused checks run over the repository's own docs/ in the test suite.
node skills/living-project-documentation/scripts/check-index.mjs docs
node skills/living-project-documentation/scripts/check-references.mjs --source-root . docs
node skills/living-project-documentation/scripts/check-glossary.mjs docs

# One more ships in a skill and this repository runs it too, from a schedule
# rather than a gate — see docs/conventions/verification-gates.md:
node skills/agent-skill-authoring/scripts/link-freshness/check.mjs --dry-run

# Three others ship inside a skill purely for the projects that install it — this
# repository exercises them only against fixtures:
node skills/conventional-commits/scripts/check-commit-message.mjs --help
node skills/wireframe-design/scripts/check-wireframe.mjs --help
node skills/github-operation/scripts/decode-sanitized-read.mjs --help
```

See [`docs/conventions/verification-gates.md`](../conventions/verification-gates.md)
for what makes a check a gate, a report, or a scheduled audit, and the traps
each can fall into.

## Validate the documentation root

Follow the skill's [validator setup](../../skills/living-project-documentation/references/validators.md#prepare-the-installed-skill)
to prepare the pinned upstream script and Python environment. From the
repository root, run:

```bash
node skills/living-project-documentation/scripts/check-docs.mjs --validator "$validator" --source-root . docs
```

For the integration tests with that same pinned validator, run
`OKF_VALIDATOR="$validator" npm test` in the prepared environment.

## Export a standalone documentation bundle

This repository supports reading `docs/` in the checkout and as a standalone
manual produced by its exporter.

From the repository root, export a committed revision to a new directory:

```bash
node scripts/export-docs.mjs ../engineering-docs HEAD
node skills/living-project-documentation/scripts/check-docs.mjs --validator "$validator" ../engineering-docs
```

The exporter reads the selected Git commit. Commit any changes you want to
include, and push that commit before sharing the bundle so its GitHub links
resolve for recipients with repository access. In the checkout, use relative
links to files maintained on the same branch. In the export, links between
documentation pages still work offline. A link to a repository file outside
`docs/` opens that file at the exported commit. See the
[exporter](../../scripts/export-docs.mjs).

For links leaving `docs/`, use a Markdown link or reference definition.
The exporter rewrites those destinations and checks Markdown section fragments
in the selected commit. Keep embedded images under `docs/` so readers can view
them offline. An outward path in raw HTML or OKF metadata fails the
standalone check. Use an explicit published source URL in metadata that cites
a particular revision.
