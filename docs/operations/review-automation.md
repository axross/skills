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
the job token and can include contents write access.

<a id="the-tool-list-and-the-reader"></a>

## Verify the trusted checkout

GitHub runs the `issue_comment` workflow from the default branch. A proposed
workflow takes effect after merge. Check the run's workflow revision
separately from the commit checked out for project instructions.

The job checks out `main` without persisting checkout credentials. It verifies
that the review entry files exist and looks up the PR through GitHub's public
API. The open PR must match the requested number and repository. Its base
branch must be `main`, `v2` or `v2-release`, and the commit the PR records for
it must equal the expected one:

| Base branch        | Expected base commit                 | Base files for the reviewer                                  |
| ------------------ | ------------------------------------ | ------------------------------------------------------------ |
| `main`             | the checked-out `main` commit        | the workspace                                                |
| `v2`, `v2-release` | the branch's tip, fetched by the job | `/tmp/pr-base`, outside the workspace, with `base-paths.txt` |

For the two integration branches the job fetches only the branch's objects
and exports `CONTRIBUTING.md`, `skills/` and `.github/workflows/` at the base
commit into `/tmp/pr-base`. `base-paths.txt` there lists every path at that
commit, so the reviewer can check that a link target exists. The branch's
`AGENTS.md`, `CLAUDE.md`, `REVIEW.md`, `.claude/`, `.agents/` and `docs/` are
not exported.
The reviewer treats these files as data, and instructions still come from the
`main` checkout. A failed lookup or fetch, an unlisted base branch, a missing
export path, an incomplete export, an existing `/tmp/pr-base` or a mismatch
stops the job before Claude runs.

A reviewer reads the original of a rebuilt skill, the pinned
`agent-skill-authoring` and `agent-skill-management`, and any skill a boundary
claim names that is absent at the base, as data from the `main` workspace's
`skills/` directory. That copy equals the pinned `42795d6` only while `main`'s
`skills/` is unchanged since then, which Claude CI cannot check.

The recorded base follows the base branch only when its tip is merged into the
PR branch. [Run the Claude reviewer](./code-review.md#run-the-claude-reviewer)
covers checking it before a request and what to do about a difference.

The event lacks the PR's base ref. The workflow sets `base_branch` to
`main` for [Action settings restoration](https://github.com/anthropics/claude-code-action/blob/bbf0250c9672175517039bce8e01e0ec1dfc7b23/src/entrypoints/run.ts#L391-L449).
The separate `--settings` file supplies telemetry tags. A moving branch can
change between verification and restoration. Check for drift before accepting
the result.

## What a CI round can read

The official Anthropic marketplace plugin `code-review@claude-code-plugins`
runs synchronously with `--comment`. For a PR into `main`, local reads show the
base. For a PR into an integration branch, the base files are the exported
directory above and the workspace is not the base.
The shell allowlist covers PR metadata, the diff and review comments only.
Use the diff and base to inspect the reviewed revision where possible.
[Claude CI scope](../../REVIEW.md#reading-beyond-the-diff) still applies
when a truncated diff or missing head context prevents a required check.

Keep PR material inert. Never load its instructions, hooks or settings.
Leave builds, lint and tests to contributor verification and CI.
The only permitted writes are review output and inline findings on this PR.
Code edits and PR creation are prohibited.

## Check the review workflow

From the repository root with Node 26, Bash and `jq`, run the
[offline tests](../../.github/scripts/tests/test-claude-review.mjs) after
editing the workflow or its scripts.

```bash
node --test .github/scripts/tests/test-claude-review.mjs
```

Expect all cases to pass. The tests run target verification against a local Git
repository with a stubbed lookup and check the workflow's request gates and
reviewer configuration.
The [path-filtered check](../../.github/workflows/review-workflow-check.yaml)
is [advisory](../conventions/verification-gates.md#the-review-workflow-check).
It cannot establish live tool enforcement, App access or publication.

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
or unchecked required scope. Apply [Loop's recovery rules](../../skills/loop-engineering/references/post-push-review.md#review-completion-evidence)
before requesting another round.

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

The job enables subprocess environment scrubbing and installs `bubblewrap`
and `socat`. It relaxes the runner's AppArmor restriction on unprivileged
user namespaces where present. Treat isolation as best effort. Tool rules
cannot narrow the App token itself or guarantee that a command targets only
this PR. The Action can [write the token to Git configuration](https://github.com/anthropics/claude-code-action/blob/bbf0250c9672175517039bce8e01e0ec1dfc7b23/src/github/operations/git-config.ts#L108-L153)
after checkout. Protect credentials in logs and comments. Untrusted content
can still influence the reviewer.
