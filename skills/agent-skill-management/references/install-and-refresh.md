# Install and refresh a distributable skill

The [skills CLI](https://github.com/vercel-labs/skills) takes one name per flag. Listing needs no install checks.

**Examples:**

- Install or refresh every managed skill:

  ```bash
  npx skills add ./skills --agent claude-code --skill '*' --yes --copy
  ```

- Refresh a single skill by name:

  ```bash
  npx skills add ./skills --agent claude-code --skill <name> --yes --copy
  ```

- Refresh several named skills — one `--skill` flag each:

  ```bash
  npx skills add ./skills --agent claude-code --skill <name> --skill <other-name> --yes --copy
  ```

- List installed skills: `npx skills list`

**Guidelines:**

- MUST install via `npx` after [version selection and drift checks](./refresh-and-drift.md).
- MUST refresh all managed skills with `--skill '*'` after broad changes. For targeted changes repeat `--skill <name>` per skill.
- MUST pass `--copy` where symlinks fail to avoid a broken or empty root.
- SHOULD run `npx skills add` at repository root so `./skills` resolves and `skills-lock.json` lands there.
- SHOULD check the summary for every expected skill as `copied` before commit to catch incomplete installs.
