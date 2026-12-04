#!/bin/bash

# stop hook: before the task completes, run the checks that need an authoring
# decision rather than a mechanical repair — the lint rules `--fix` cannot
# resolve, and the relative-link check, whenever content changed in this
# session. `PostToolUse`'s format.sh already repairs markdownlint's
# mechanically-fixable violations for a file edited through `Edit`, `Write`,
# or `MultiEdit`, so those usually never reach this gate; a file changed
# another way (a Bash heredoc, `sed -i`, or a Codex session, where
# format-on-edit isn't wired) still lands here uncorrected. This hook never
# repairs anything itself, by design rather than oversight: a fix applied here
# can land in the working tree after the agent has already committed and
# pushed, so the pushed commit would keep the violation while the hook reports
# success. See docs/operations/quality-hooks.md for the full
# blocking/non-blocking classification. Failures here block completion and are
# reported back on stderr so the agent addresses them before finishing.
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

# Include untracked documents inside new skill directories and validator-only
# changes. Git applies the same pathspecs to pending and committed work.
paths=('*.md' '*.js' markdownlint-rules.json .markdownlint-cli2.jsonc skills/agent-skill-authoring/scripts/markdownlint)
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
  # The protected report ends with hundreds of checked paths. Keep errors
  # visible even when another command succeeds or emits a long report.
  grep -vE '^(Checked: |Corpus: )| warning AS[0-9]{3} ' "$OUTPUT" | tail -n 100 >&2
}

run_check npm run lint
run_check node ./skills/agent-skill-authoring/scripts/check-links.mjs
run_check node skills/agent-skill-authoring/scripts/markdownlint/cli.mjs \
  --config markdownlint-rules.json --collection skills --collection .agents/skills --corpus

exit "$STATUS"
