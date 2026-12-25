# Validators

Run the project gates and follow affected routes in the checkout and each
separately distributed manual. For an edit to a pre-OKF collection, use the
[focused checks](./check-focused.md) that apply to its layout. On OKF adoption,
during migration or after editing a bundle, [check the whole documentation
root](./check-root.md) in each declared distribution.

## Set up the Node checks

From the project root in a POSIX shell, set `skill_dir` to the installed
skill directory. For example:

```bash
skill_dir="$PWD/.agents/skills/technical-writing"
scripts_dir="$skill_dir/scripts"
```

For focused checks on an untyped pre-OKF manual, use this directory directly.
For OKF content or a whole-root check, copy the scripts and their pinned npm
manifests into a temporary directory outside both the skill source and the
installed copy. Install the parsers beside the scripts that load them.
Run these commands from the project root and keep using the same shell.

```bash
validator_tmp=$(mktemp -d /tmp/technical-writing.XXXXXXXX) &&
  cp -R "$skill_dir/scripts" "$validator_tmp/" &&
  scripts_dir=$(cd "$validator_tmp/scripts" && pwd -P) &&
  npm ci --prefix "$scripts_dir" --ignore-scripts
```

`pwd -P` resolves symlinks before npm reads the lockfile. On macOS, passing
`/tmp` through `--prefix` can make npm report a missing `scripts` package.

Keep the temporary directory through the last checkout or export check.
Afterward, remove it with `rm -rf "$validator_tmp"`.
