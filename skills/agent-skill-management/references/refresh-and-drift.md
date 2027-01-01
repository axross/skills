# Diagnose a skill refresh

## The Lockfile

Like `package-lock.json`, `skills-lock.json` makes installs reproducible and drift detectable. Each distributable entry records `source`, `sourceType` and a `computedHash` of installed content. Repository-local skills have no entry.

Since `skills@1.5.22`, `local` sources use `/`-separated paths relative to the lockfile directory for portability across checkouts and platforms. The CLI falls back to absolute paths only if no relative path exists, as across filesystem roots. Even a single-skill refresh normalizes **every** `local` source. Older versions write absolute paths, so either spelling can appear depending on the last installer.

Verified against the [`v1.5.22` release notes](https://github.com/vercel-labs/skills/releases/tag/v1.5.22), published 2026-08-05.

Refreshing your own edited local source leaves pins alone. A source pin and the CLI version have different purposes. Changing CLI version can rewrite unrelated entries.

**Guidelines:**

- MUST commit `skills-lock.json` and regenerate it by running the install command, never by hand-editing.
- MUST treat a `computedHash` change with no corresponding source edit as install drift to investigate, not to blindly commit.
- MAY pin a non-local installed skill source to a revision.
- MUST NOT update a pin on a non-local skill source automatically; a pin refresh is a deliberate, scoped change that re-checks recorded deviations.
- SHOULD treat a CLI "update available" result as information only.
- SHOULD use the CLI version recorded for the lockfile and document it for contributors. Without one use bare `npx skills` by default.
- SHOULD retry once with an explicit version (`npx --yes skills@latest …`) if no version is recorded and the bare command aborts with `could not determine executable to run`.
- SHOULD treat a diff confined to equivalent spellings of `local` `source` paths, with unchanged hashes, as path normalization. Resolve each path from the lockfile directory to confirm it still identifies the same source. Check which CLI version last ran the install if the spellings alternate.

## Installed-Copy Drift Check

The offline Node.js script compares distributable files byte for byte using only built-ins. The checker ignores the lockfile because it misses later edits.

**Example:**

```bash
# Substitute the skill root the host reads (.claude/skills, .agents/skills, …).
node skills/agent-skill-management/scripts/check-installed-copies.mjs skills .claude/skills
```

Expect `OK`, `LOCAL` or `DRIFT` and a summary. Drift includes missing, extra or changed files, missing installs and undeclared sourceless installs. Exit 0 means all copies match, 1 means drift and 2 means invalid invocation or a non-directory root.

**Guidelines:**

- MUST run this check before an install can overwrite unexpected edits and after every distributable change.
- MUST investigate exit 1 as a missed reinstall or hand edit. Preserve unexpected edits until resolved.
- MUST NOT fix drift by editing the installed tree.
- MUST supply actual source and install roots on every call, gates included. Guessing risks an empty pass.
- MUST declare all repository-local skills. Repeat `--local <name>` per skill or use the set in the project's script copy. Inferring local status hides deleted sources.
- SHOULD wire the offline, deterministic check into the project's merge gate.
