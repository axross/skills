# Uninstall or retire a distributable skill

## Uninstall for one consumer

The CLI can count source as an installation. In this project-scoped example, `.claude/skills/example-skill` links to `.agents/skills/example-skill`, which Codex also reads. After verifying the final symlink and target, the Claude-only removal from the consumer root is:

```sh
unlink .claude/skills/example-skill
```

Codex keeps the shared directory and lock entry. Deleting a path that two hosts read directly disables both.

Unscoped removal in [skills v1.7.6](https://github.com/vercel-labs/skills/tree/v1.7.6) targets all supported roots, including `skills/` in some layouts. Even `--agent` can delete a shared directory if the CLI misses a reader. Another detected agent's path matching the backing directory or source can leave the directory and lock entry behind.

If Codex alone reads `.agents/skills/example-skill` and the lock entry covers only that install, the scoped command targets both. The example assumes a verified separate source and the [consumer's recorded CLI version](./refresh-and-drift.md#the-lockfile).

```sh
npx --yes skills@1.7.6 remove example-skill --agent codex
```

**Guidelines:**

- MUST identify the consumer project, host and scope (project or global) before removal. Locate the separate source and installed entry. Resolve parent and final symlinks. Identify every reader of the backing directory and every install the lock entry covers.
- MUST confine removal to that consumer. For a separate host link, detach only that link after verifying its target. For direct sharing, preserve the path and use host-specific discovery if available.
- MUST retain the lock entry for other installs. If only the target reads the directory and the lock entry also covers an independent copy, remove only the verified target directory.
- MUST verify both Codex-only conditions and the separate source before first running the example command from the consumer project root. Substitute the recorded CLI version if different.
- MUST inspect directory and lock entry even on success. If either remains, resolve the apparent reader's path and ownership. Preserve anything another consumer uses. Remove only the installed directory once no consumer needs it.
- MUST retry the scoped uninstall if the entry remains after all represented installs are gone. If still stale, use the project's lockfile reconciliation procedure and verify only that entry changed. Without a procedure report the stale entry as incomplete cleanup and preserve the source.
- MUST verify the removed link or directory is gone. For discovery changes verify disabled discovery for the target and shared path readability.
- MUST verify the separate source is intact and other consumers can read their copies through their own paths. Check the lock entry against remaining installs.

## Retire at the source

Retirement ends future installs from the owner's catalog. In the shared example, the owner unlinks Claude first. Codex is then the last reader and its install the last one recorded. Independent installs elsewhere belong to their consumers.

**Guidelines:**

- MUST confirm the request retires the owned skill before deleting source. Identify source (e.g. `skills/example-skill/`), managed copies, host links, lock entries, catalog and routes.
- MUST remove managed installs under the consumer rules above. In the example unlink the verified link, then run the scoped uninstall from the owner's project root and inspect directory and lock entry.
- MUST remove the identified source and update catalog and routes. If the CLI counted source as an install, retry scoped uninstall after deleting source. Apply last-consumer cleanup to residual copies or stale entries.
- MUST verify retired source, managed copies, links, lock entries and catalog references are gone. Check unrelated skills and entries remain intact.
