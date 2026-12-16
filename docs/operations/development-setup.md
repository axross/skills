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
2. Check formatting: `npm run format:check` — see [Commands](#commands) for
   what it covers

There is no dev server — authoring a skill means editing Markdown under
[`skills/`](../../skills) (or a skill root for a repository-local skill) and
reinstalling if it is distributable; see
[`docs/operations/agent-skills.md`](./agent-skills.md) for
that procedure and
[`docs/operations/agent-sessions.md`](./agent-sessions.md)
for Amp orb provisioning and Claude Code/Codex session startup. The terms this repository
uses, and the constraints it works under with the reasoning beside them, live
in [`docs/`](../index.md).

| Area            | Tool                                                                                  |
| --------------- | ------------------------------------------------------------------------------------- |
| Language        | Markdown (with occasional JavaScript for scripting)                                   |
| Runtimes        | Claude Code, Codex, and Amp                                                           |
| Node            | 26, pinned in `package.json`'s `engines.node`, which CI reads via `node-version-file` |
| Package manager | npm                                                                                   |
| Formatting      | Prettier                                                                              |

## Commands

Verification is the Prettier format check. `npm run format:check` gates a merge
as the only job in
[`merge-checks.yaml`](../../.github/workflows/merge-checks.yaml).

This table is the authoritative list of the repository's commands, for human
contributors and agents alike.

| Command                | What it does                                                                                                                                                               | When to run it                                                                        |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| `npm install`          | Installs or updates the toolchain from `package.json`, reconciling `package-lock.json` when needed and reusing existing `node_modules`.                                    | During local dependency development and warm agent setup/restoration.                 |
| `npm ci`               | Installs the toolchain from `package-lock.json` without rewriting the manifest or lockfile; rejects disagreement with `package.json` and replaces existing `node_modules`. | In cold CI jobs, or for a clean local reproduction of the committed dependency graph. |
| `npm run format`       | Rewrites Markdown, JSON, and YAML files in place with Prettier.                                                                                                            | After every set of edits, before committing.                                          |
| `npm run format:check` | Reports formatting drift without rewriting anything; exits non-zero on drift.                                                                                              | In CI, or to check formatting without touching the working tree.                      |

If a required command cannot be run, say so — naming the command, the reason,
and the residual risk — rather than presenting the change as fully verified.
