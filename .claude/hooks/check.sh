#!/bin/bash

# stop hook: before the task completes, run the Prettier format check whenever
# a formatted file changed in this session. `PostToolUse`'s format.sh already
# formats a Markdown file edited through `Edit`, `Write`, or `MultiEdit`. JSON
# and YAML edits, and files changed another way (a Bash heredoc, `sed -i`, or a
# Codex session, where format-on-edit isn't wired), still land here
# unformatted. This hook never repairs anything itself, by design rather than
# oversight: a fix applied here can land in the working tree after the agent
# has already committed and pushed, so the pushed commit would keep the
# violation while the hook reports success. Failures here block completion and
# are reported back on stderr so the agent addresses them before finishing.
set -uo pipefail

PROJECT_DIR="${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)}"
cd "$PROJECT_DIR" || exit 2

# make the project's toolchain available if a version manager is installed
# (e.g. mise, asdf, nvm, volta). adapt or remove to match the project.
export PATH="$HOME/.local/bin:$PATH"
if command -v mise >/dev/null 2>&1; then
  eval "$(mise activate bash)"
fi

# nothing to verify without the package manager.
command -v npm >/dev/null 2>&1 || exit 0

# the file types `npm run format:check` covers, including untracked files.
# Git applies the same pathspecs to pending and committed work.
paths=('*.md' '*.json' '*.yaml' '*.yml')
code_changed() {
  if [ -n "$(git status --porcelain --untracked-files=all -- "${paths[@]}" 2>/dev/null)" ]; then
    return 0
  fi
  local upstream
  upstream="$(git rev-parse --abbrev-ref --symbolic-full-name '@{upstream}' 2>/dev/null)" || return 1
  [ -n "$(git diff --name-only "$upstream...HEAD" -- "${paths[@]}" 2>/dev/null)" ]
}

code_changed || exit 0

OUTPUT="$(mktemp)" || exit 2
trap 'rm -f "$OUTPUT"' EXIT
STATUS=0
run_check() {
  if "$@" >"$OUTPUT" 2>&1; then return; fi
  if [ "$STATUS" -eq 0 ]; then
    echo "Pre-completion checks failed. Fix the errors below before completing the task:" >&2
  fi
  STATUS=2
  echo "$*" >&2
  tail -n 100 "$OUTPUT" >&2
}

run_check npm run format:check

exit "$STATUS"
