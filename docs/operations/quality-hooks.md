---
type: Procedure
title: Quality Hooks
description: Diagnose skipped format-on-edit repair and a formatting failure that blocks Stop.
---

# Quality Hooks

Identify the host and event before diagnosing a file that still needs repair.
In Claude Code, the [local settings example](../../.claude/settings.local-example.json)
registers both PostToolUse and Stop. Bootstrap copies the example into local
settings when enabled. [Codex](../../.codex/hooks.json) registers the shared Stop
check. Amp uses the [formatting commands](./development-setup.md#commands). For startup,
effective settings and host trust, see [Agent Sessions](./agent-sessions.md#the-session-start-hook).

## An edit escaped repair

1. Check which tool wrote the file. Claude's PostToolUse matcher selects
   `Edit`, `Write` and `MultiEdit`. Shell edits bypass it. The
   [repair script](../../.claude/hooks/format.sh) reads an absolute
   `tool_input.file_path`. Missing or unsupported payloads skip repair.
   The current host reference documents `Edit` and `Write`; the matcher
   alone cannot establish that a host emits `MultiEdit`.
   [Claude hook reference](https://code.claude.com/docs/en/hooks#posttooluse)
2. Check both the original path and its resolved target. The trigger accepts
   existing regular `.md` and `.js` files inside the project. Installed skill
   roots, dependencies, Git metadata, mocks and external symlinks are excluded.
   An internal symlink is eligible only if both identities qualify. The script
   skips traversal, unresolved paths and glob- or control-sensitive names,
   including brackets, braces, wildcards, backslashes and extglob syntax.
   Spaces are supported. Resolution requires `realpath -ez`.
3. Check the available tools and Prettier exclusions. The script uses `jq` to
   read the payload, skips when npm or the installed Prettier binary is missing,
   and checks both path identities with Prettier before formatting the resolved
   target. JSON and YAML edits fall outside the edit hook's file selection.
4. A skipped or failed repair exits zero. For Markdown, run
   `npm run format:check` and use the documented
   [formatting command](./development-setup.md#commands) to apply corrections.
   For an eligible JavaScript file, run the installed Prettier from the
   repository root with the path to that file:

   ```sh
   ./node_modules/.bin/prettier --check ./path/to/file.js
   ./node_modules/.bin/prettier --write ./path/to/file.js
   ```

   Inspect the diff after a correction and rerun the applicable check.
   Path checks select a target at the time of repair and provide no lock
   against concurrent writers.

## Stop blocked completion

The [Stop script](../../.claude/hooks/check.sh) selects changes to `.md`, `.json`,
`.yaml` and `.yml` files. It checks Git status, including untracked files, and,
when there are no matching local changes, the diff from the configured upstream
merge base to `HEAD`. A local remote-tracking ref can be stale. The script skips
if npm is unavailable or neither source reports a matching path. JavaScript is
eligible for format-on-edit and falls outside Stop's file selection.

When triggered, Stop runs these checks from the repository root:

```sh
npm run format:check
```

This runs the full configured format check. A failure writes diagnostics to
stderr and returns exit 2. Run the command directly for the full output. The
hook never repairs files. Correct the formatting in the working tree and include
the fix in the commit before relying on a passing check for delivery.
[Claude exit-code contract](https://code.claude.com/docs/en/hooks#exit-code-2)
· [Codex hook reference](https://developers.openai.com/codex/hooks/)

For a structural Markdown or link problem, use the applicable utility in
[Development Setup](./development-setup.md#tools-shipped-with-skills). Those
utilities run separately from Stop. Verify dispatch against the effective host
registration and event, then use [Development Workflow](./development-workflow.md)
for delivery evidence.
