# Uninstall or retire a distributable skill

## Uninstall for one consumer

Identify the consumer project, host and installation scope (project or global). Locate the separately maintained source and the installed entry. Resolve any symlinks, including links in parent directories, and identify every host that reads the backing directory. The source can itself sit under a path the CLI recognizes as an installation root.

In this project-scoped example, `.claude/skills/example-skill` is a host-specific symlink to `.agents/skills/example-skill`, which Codex also reads. After checking that the final entry is a symlink and resolves to that shared directory, detach just the Claude link from the consumer project root:

```sh
unlink .claude/skills/example-skill
```

The shared directory and its lock entry still serve Codex. If two hosts read the very same entry directly, removing a filesystem entry cannot disable the skill for just one of them. Use a host-specific discovery setting if one is available.

An unscoped removal in [skills v1.7.6](https://github.com/vercel-labs/skills/tree/v1.7.6) targets all supported agent roots, including `skills/` in some layouts. Even with `--agent`, the CLI can delete a shared directory if it misses a reader. It can also retain the directory and lock entry if another detected agent's install path happens to coincide with the backing directory or the source.

For a project where Codex is the sole reader of `.agents/skills/example-skill`, the intended removal covers that directory and its entry in `skills-lock.json`. Once you have verified the source is separate and no other host depends on this copy, run from the consumer project root. Substitute the [consumer project's recorded CLI version](./refresh-and-drift.md#the-lockfile) if it differs from the example.

```sh
npx --yes skills@1.7.6 remove example-skill --agent codex
```

Inspect the directory and lock entry even when the CLI reports success. If either remains, resolve the apparent reader's path and ownership. Preserve anything another consumer uses. If you confirm no remaining consumer needs the installed directory, remove only that directory and retry the scoped uninstall. If all installations represented by the entry are gone and the entry remains, use the project's lockfile reconciliation procedure and verify that only the stale entry changed.

**Guidelines:**

- MUST identify the requested consumer and affected paths before removal. Choose an operation confined to that scope.
- MUST verify the selected entry is gone, the separately maintained source is intact, and other consumers can still read their copies through their own paths. Check the lock entry against the installations it still represents.

## Retire at the source

Retirement withdraws a distributable from its owner's catalog and future installs. Identify the owned source (for example, `skills/example-skill/`), managed installed copies, host links, corresponding lock entries and any written catalog or routing entries. Independently installed copies in other projects belong to their consumers.

For an owner with the shared layout above, first unlink the verified host link. Once Codex is the last reader, run the scoped uninstall above from the owner's project root and inspect the managed directory and lock entry. Remove the identified source directory and update its catalog and routes. If the CLI counted that source as an installation, retry the scoped uninstall after source removal. Apply the last-consumer cleanup above to any remaining managed copy or stale lock entry.

**Guidelines:**

- MUST establish that the requested change retires the owned distributable before deleting its source.
- MUST verify the retired source, managed copies, links, lock entries and applicable catalog references are gone. Check that unrelated skills and their entries remain intact.
