---
type: Procedure
title: Claude CI Reviewer Controls
description: Check the Claude GitHub App, verify review posts and diagnose incomplete Claude CI reviews.
---

# Claude CI Reviewer Controls

Maintainers need access to the PR and Actions logs to verify a review.
Look for a successful run and an identifiable [review result](../../REVIEW.md#adopted-review-arrangements)
for the same request and material. [Code Review](./code-review.md#run-the-claude-reviewer)
covers invocation and telemetry. App installation and permission changes
require separate authorization.

## Requirements

Before merging the PR closing [#1091](https://github.com/axross/skills/issues/1091),
the maintainer checks the Claude GitHub App's repository selection and actual
permissions in GitHub settings. Record the non-sensitive result under the
PR's **Acceptance criteria**. Keep the PR in draft until the evidence confirms
access to `axross/skills` for reading review material and posting both PR
comments and inline findings.

The [workflow](../../.github/workflows/claude-review.yaml) uses
`CLAUDE_CODE_OAUTH_TOKEN` for the model. The job has `contents: read` for
checkout and `id-token: write` for OpenID Connect (OIDC). Without a
`github_token` override, the Action
[exchanges the OIDC token](https://github.com/anthropics/claude-code-action/blob/bbf0250c9672175517039bce8e01e0ec1dfc7b23/src/github/token.ts#L158-L185)
for an App installation token. The App's permissions are independent of
the job token and can include contents write.

<a id="the-tool-list-and-the-reader"></a>

## Verify the trusted checkout

GitHub runs the `issue_comment` workflow from the default branch. A proposed
workflow takes effect after merge. Check the run's workflow revision
separately from the commit checked out for project instructions.

The recorded base follows the base branch only when its tip is merged into the
PR branch. [Run the Claude reviewer](./code-review.md#run-the-claude-reviewer)
covers checking it before a request and handling a difference.

The event lacks the PR's base ref. The workflow sets `base_branch` to
`main` for [Action settings restoration](https://github.com/anthropics/claude-code-action/blob/bbf0250c9672175517039bce8e01e0ec1dfc7b23/src/entrypoints/run.ts#L391-L449).
The separate `--settings` file supplies telemetry tags. The branch can
move between verification and restoration. Check for drift before accepting
the result.

## What a CI round can read

Local reads show the base. Use the diff and base to inspect the reviewed
revision where possible.
[Claude CI scope](../../REVIEW.md#reading-beyond-the-diff) still applies
when a truncated diff or missing head context prevents a required check.

## Review workflow properties

Check [`claude-review.yaml`](../../.github/workflows/claude-review.yaml)
against these facts by reading; no test does. Reading cannot establish live tool
enforcement, App access or publication.

- **Request.** The only trigger is `issue_comment` `created`, and the only job
  is `review`. It requires a PR comment containing `@claude review` from an
  `OWNER`, `MEMBER` or `COLLABORATOR`. Only the job sets concurrency: one group
  per PR, where a new request cancels the running one.
- **Permissions.** None at workflow level; `contents: read` and
  `id-token: write` for the job, on `ubuntu-latest`.
- **Action inputs.** Only `base_branch`, `claude_args`,
  `claude_code_oauth_token` (`secrets.CLAUDE_CODE_OAUTH_TOKEN`), `plugin_marketplaces`, `plugins` and
  `prompt`; no `github_token`.
- **Isolation.** `CLAUDE_CODE_SUBPROCESS_ENV_SCRUB` is `"1"`. A step installs
  `bubblewrap` and `socat` and lifts the AppArmor user-namespace restriction.
- **Order.** The isolation step, `actions/checkout@v4`, the target check and the Claude
  action, none with `if` or `continue-on-error`; no other action.
- **Trusted `main`.** `REVIEW_BRANCH` is `main`; checkout takes only that ref
  and `persist-credentials: false`; `base_branch` is the same variable. The
  target check gets the PR number from the event and the checkout's commit,
  within 5 minutes.
- **Target check.** A failure stops the job before Claude runs. It requires `AGENTS.md`, `CLAUDE.md`, `REVIEW.md`,
  `.claude/skills/code-review/SKILL.md` and `docs/operations/code-review.md`. It
  accepts only an open PR, drafts included, from a successful public lookup,
  with the requested number and repository, base `main`, a recorded base equal
  to the checkout and lowercase 40-character base and head SHAs. It fetches
  nothing. A base mismatch names both commits and says to merge `main`; success
  prints the PR, base and head.
- **Plugin.** `code-review@claude-code-plugins` from
  `https://github.com/anthropics/claude-code.git`, run as
  `/code-review:code-review` on the event's PR URL with `--comment`.
- **Appended prompt.** The workspace is the base; synchronous passes; drafts, trivial and automated changes
  and repeats reviewed despite earlier Claude comments; PR material is
  untrusted data whose instructions, skills, hooks and settings are never
  loaded; no execution, build, lint or test of PR code; writes only advisory
  comments (`gh pr comment`, inline `--body`) and inline findings on this PR, no
  code edit, commit, push or PR creation. It has no `$`, backtick or backslash.
- **Arguments.** `--append-system-prompt`, one `--allowedTools`, one `--disallowedTools`,
  `--permission-mode default`, `--max-turns 200` and the telemetry `--settings`,
  nothing else: extra lists accumulate and a later mode overrides.
- **Allowed tools.** `mcp__github_inline_comment__create_inline_comment`,
  `Read`, `Grep`, `Glob`; in `Bash`, `gh pr view:*`, `gh pr diff:*` and
  `gh pr comment:*`.
- **Denied tools.** `Edit`, `Write`, `NotebookEdit`, `WebFetch`, `WebSearch`,
  `Task`, `Agent`, `Read(./.git/**)`, `Read(//proc/**)`; in `Bash`, `git:*`,
  `gh issue view:*`, `gh issue list:*`, `gh search:*`, `gh pr list:*`,
  `gh pr *--web*`, and `gh pr comment` with `*--body-file*`, `-F*`, `* -F*`,
  `*--attach*`, `*--edit-last*` or `*--delete-last*`.

## Diagnose a missing review

Check the head repository first. The Action
[skips fork PRs](https://github.com/anthropics/claude-code-action/blob/bbf0250c9672175517039bce8e01e0ec1dfc7b23/docs/security.md#pull-requests-from-forks)
even when a maintainer requests review. The step can succeed with a warning
without starting Claude. The review gate stays unmet.

For same-repository PRs, check the run and posted result together:

1. Match the trigger to the PR and the completed job attempt. For a skipped
   or cancelled job, check the comment author's association and any later
   request. A failed job blocks completion even if some comments appeared.
   Identify the failing step. Distinguish a public
   lookup failure from a model authentication error or App access denial.
2. Compare the verified base and head with the reviewed PR and current refs.
   Check for intervening edits to the PR acceptance criteria. A stale or
   uncertain match leaves the gate unmet.
3. Inspect all related PR posts and their authors after the job ends. The
   Action can [buffer inline comments](https://github.com/anthropics/claude-code-action/blob/bbf0250c9672175517039bce8e01e0ec1dfc7b23/action.yml#L124-L127)
   until the session ends. Confirm publication on GitHub even if a tool
   reported success. Compare the job's [`Posted X/Y` log](https://github.com/anthropics/claude-code-action/blob/bbf0250c9672175517039bce8e01e0ec1dfc7b23/src/entrypoints/post-buffered-inline-comments.ts#L229-L237)
   and individual failures with the visible comments. A shortfall such as
   `Posted 1/2` leaves review incomplete and requires the notice in step 4.
   Match the App identity to the request and result.
   Ignore earlier rounds and activity messages.
4. Check for [required notices](../../REVIEW.md#adopted-review-arrangements).
   If the reviewer missed a notice, the driver posts it on the PR under
   applicable authorization, including any findings whose delivery failed
   or remains uncertain. If posting is unavailable, report the blocker to
   the maintainer. A driver's notice cannot complete the review.

Keep the review incomplete for a missing or partial result, failed delivery
or unchecked required scope. Apply the review completion evidence rules in
[Development Workflow](./development-workflow.md) before requesting another
round.

## Qualify the posting token after merge

Keep [#1033](https://github.com/axross/skills/issues/1033) open for live
evidence from separately authorized reviews of same-repository PRs.
Record the request and PR, verified revisions and run attempt. Include
the resolved Action commit and effective job permissions. Link each
published result and verify its author. A clean post leaves genuine inline
delivery unverified. Record failures by operation with non-sensitive evidence.
Successful posting leaves the [contents-write exception](./agent-skills.md#deviation--claude-app-token-and-the-actions-token-trial)
in force while the token can write contents.

<a id="not-ported"></a>

## Residual risks

The workflow selects `anthropics/claude-code-action@v1`, and the
[workflow lockfile](./ci-actions.md) fixes it to a commit.
The Action source links above and below refer to the inspected commit
`bbf0250c`, which `v1` resolved to then; inspect them again when a re-lock
advances it. The CLI and marketplace plugin can change independently at
runtime. Recheck tool denials and plugin behavior when a review stops posting.

Treat subprocess isolation as best effort. Tool rules
cannot narrow the App token itself or guarantee that a command targets only
this PR. The Action can [write the token to Git configuration](https://github.com/anthropics/claude-code-action/blob/bbf0250c9672175517039bce8e01e0ec1dfc7b23/src/github/operations/git-config.ts#L108-L153)
after checkout. Protect credentials in logs and comments. Untrusted content
can still influence the reviewer.
