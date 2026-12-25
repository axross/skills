---
type: Procedure
title: Claude CI Reviewer Controls
description: Check the Claude GitHub App, verify review posts and diagnose incomplete Claude CI reviews.
---

# Claude CI Reviewer Controls

Verifying a review needs access to the PR and Actions logs.
Look for a successful run and an identifiable [review result](../../REVIEW.md#adopted-review-arrangements)
for the same request and material. [Code Review](./code-review.md#run-the-claude-reviewer)
covers invocation. App installation and permission changes
require separate authorization.

The workflow is an exact copy of the one that seven repositories share.
[axross/dotfiles#151](https://github.com/axross/dotfiles/issues/151) records that
decision. Change it in axross/dotfiles first, then copy the file here without an
edit. What differs between the repositories stays outside it: the
[lockfile](./ci-actions.md), the repository settings, `REVIEW.md` and this page.

## Requirements

The Claude GitHub App needs access to `axross/skills` for reading review
material and posting both PR comments and inline findings. The maintainer
confirms its repository selection and actual permissions in GitHub settings.

The [workflow](../../.github/workflows/claude-review.yaml) uses
`CLAUDE_CODE_OAUTH_TOKEN` for the model. The job token has `contents: read` and
`pull-requests: read` for the lookups, the checkout and one fetch, and
`id-token: write` for OpenID Connect (OIDC). Without a `github_token` override,
the Action
[exchanges the OIDC token](https://github.com/anthropics/claude-code-action/blob/bbf0250c9672175517039bce8e01e0ec1dfc7b23/src/github/token.ts#L158-L185)
for an App installation token. The workflow asks for `contents: read` in that
exchange, where the Action's default is `contents: write`. Which permissions the
App token really gets has not been observed. The App's own permissions are the
ceiling and can include `contents: write`.

### Repository settings

The maintainer sets these. An agent changes none of them.

| Name                                    | Kind     | Holds                                                                       | While absent                                   |
| --------------------------------------- | -------- | --------------------------------------------------------------------------- | ---------------------------------------------- |
| `CLAUDE_CODE_OAUTH_TOKEN`               | Secret   | The model credential                                                        | No review runs                                 |
| `CLAUDE_OTEL_EXPORTER_OTLP_ENDPOINT`    | Variable | The `https` base URL of the usage destination, ending in `/otlp`            | The review runs, and no usage records are sent |
| `CLAUDE_OTEL_EXPORTER_OTLP_INSTANCE_ID` | Variable | The numeric instance ID that Grafana Cloud shows for its OTLP endpoint      | The same                                       |
| `CLAUDE_OTEL_EXPORTER_OTLP_TOKEN`       | Secret   | The access policy token alone, with no instance ID, header name or encoding | The same                                       |
| `CLAUDE_REVIEW_RUNNER`                  | Variable | The name of a Linux runner. This repository does not set it                 | The job runs on `ubuntu-latest`                |

The token for the usage records MUST be able to write logs and nothing else,
because a process left over from the review step could reach it. GitHub prints
the variables of a step, so the endpoint and the instance ID appear in public
logs. Neither gives access without the token.

A runner that GitHub does not host runs the reviewer without subprocess
isolation. Setting `CLAUDE_REVIEW_RUNNER` to such a runner therefore
reopens the
[credential exception](./agent-skills.md#deviation--claude-app-token-and-the-actions-token-trial).

<a id="the-tool-list-and-the-reader"></a>

## Verify the trusted checkout

GitHub runs the `issue_comment` workflow from the default branch. A proposed
workflow takes effect after merge. Check the run's workflow revision
separately from the commit checked out for project instructions.

The job checks out the tip of the default branch and takes that commit as the
base. The PR's own recorded base can be older, because GitHub leaves it
unchanged when the default branch moves on. The job does not compare the two.

The workflow passes the default branch as `base_branch` for
[Action settings restoration](https://github.com/anthropics/claude-code-action/blob/bbf0250c9672175517039bce8e01e0ec1dfc7b23/src/entrypoints/run.ts#L391-L449).
After the review, a step compares the branch that the Action restored from with
the checkout and looks up the PR again. When the default branch moved before the
Action fetched it, or the PR's target or head changed until the end, that step
fails and the round is incomplete, even if Claude already posted. The Action
fetches the branch before Claude starts and not again, so the step does not
notice a later move of the default branch. Compare the logged base with the
branch's current tip before accepting the result.

## What a CI round can read

Before the review, the job writes two files outside the workspace. The reviewer
reads them with its file tools:

| File        | Context                | Renames                             |
| ----------- | ---------------------- | ----------------------------------- |
| `pr.diff`   | Three lines            | Detected                            |
| `head.diff` | Every line of the file | Shown as a deletion and an addition |

The job resolves the merge base of the checkout and the head, fetches the merge
base and the head with the job token into a temporary repository, writes both diffs and
removes the repository. The head is never checked out, and no head file is
written under its own name.

For a file that `head.diff` does not list, or lists with a mode change alone,
the checkout copy counts as the reviewed content, because a merge keeps it. The
[register](./agent-skills.md#deviation--claude-ci-takes-unlisted-files-from-the-checkout)
records that exception and its limits.
[Claude CI scope](../../REVIEW.md#reading-beyond-the-diff) still applies
when missing content prevents a required check.

After the review, the log gives the number of `Read` calls on each file:

```text
Read calls on the pull request diff: 2 succeeded, 0 failed
Read calls on the head diff: 3 succeeded, 0 failed
```

The counts include the reads of subagents and leave out `Grep`. They do not show
which lines the reviewer read. `unknown` in place of the numbers means that
the Action's record of the round is missing or has another form, or that a call
has no result in it.

## Subagents and model

The plugin hands its steps to subagents, and the workflow lets it. `--model`
names the one model of a round, and `CLAUDE_CODE_SUBAGENT_MODEL_FORCE` runs every
subagent on it. `CLAUDE_CODE_DISABLE_BACKGROUND_TASKS` makes every subagent end
before the round's result, where the Action stops.

A subagent does not receive the main session's system prompt, so the workflow
passes a second prompt to subagents. It tells them to post nothing and to return
their result. `Agent(fork)` is denied, because a forked subagent would take the
main session's prompt instead. No tool rule keeps a subagent from posting. Only
its prompt does.

Subagents follow the same tool rules. An agent definition under `.claude/agents/`
can be started as a subagent, and a `permissionMode` in it can apply. Treat a
definition or project setting that widens permissions as a change to this
reviewer.

## Usage records

The last step reads the Action's record of the round and sends its tokens, cost
and tool calls to Grafana Cloud, by main session and subagents. It never fails
the job and logs one line:

```text
Usage records: sent
```

In place of `sent`, the line says why nothing was sent. A round that was
cancelled, reached the time limit or crashed reports nothing. The
[log schema](https://github.com/axross/dotfiles/blob/main/docs/agent-usage-telemetry.md)
in axross/dotfiles describes each record. The records hold no text of the round.

## Review workflow properties

Check [`claude-review.yaml`](../../.github/workflows/claude-review.yaml)
against these facts; no test does. Reading cannot establish live tool
enforcement, App access or publication.

- **Copy.** The file is byte-identical to the one on the default branch of
  axross/dotfiles, or at an earlier commit there. A change to the file names the
  dotfiles commit and the Git blob in its acceptance criteria, and its driver compares them. The
  reviewer checks that they are named.
- **Request.** The only trigger is `issue_comment` `created`, and the only job
  is `review`. It requires a PR comment containing `@claude review` from an
  `OWNER`, `MEMBER` or `COLLABORATOR`. Only the job sets concurrency: one group
  per PR, where a new request cancels the running one. The job has a 30-minute
  limit.
- **Permissions.** None at workflow level; `contents: read`,
  `pull-requests: read` and `id-token: write` for the job, on
  `ubuntu-latest` unless `vars.CLAUDE_REVIEW_RUNNER` names another runner.
- **Action inputs.** Only `additional_permissions` (`contents: read`),
  `base_branch`, `claude_args`,
  `claude_code_oauth_token` (`secrets.CLAUDE_CODE_OAUTH_TOKEN`), `plugin_marketplaces`, `plugins` and
  `prompt`; no `github_token`.
- **Review step environment.** `CLAUDE_CODE_SUBPROCESS_ENV_SCRUB` is `1` on a
  GitHub-hosted runner and `0` on any other.
  `CLAUDE_CODE_SUBAGENT_MODEL_FORCE` and `CLAUDE_CODE_DISABLE_BACKGROUND_TASKS`
  are `1`.
- **Order.** The source guard; the isolation step, on GitHub-hosted runners
  only; `actions/checkout@v7`; the target check; the diff preparation; the
  Claude action; the read counts; the source recheck; the usage records. The
  last three run whatever the review's outcome, once the step that each depends
  on has started or succeeded. Apart from these three and the isolation
  step, no step has an `if`, so a failure of the
  guard, the target check or the preparation stops the job before Claude runs.
  Only the usage step has `continue-on-error`. No other action runs.
- **Isolation.** The step installs `bubblewrap` and `socat` and lifts the
  AppArmor user-namespace restriction.
- **Source guard.** Before the checkout, it accepts only an open PR, drafts
  included, with the requested number, whose head and base are in this repository and whose author
  is an `OWNER`, `MEMBER`, `COLLABORATOR` or `dependabot[bot]`. It records the
  head SHA, which must be 40 lowercase hexadecimal characters.
- **Trusted default branch.** `REVIEW_BRANCH` is the event's default branch;
  checkout takes only that ref and `persist-credentials: false`; `base_branch`
  is the same variable.
- **Target check.** It requires non-empty `AGENTS.md`, `CLAUDE.md`, `REVIEW.md`
  and the `code-review` and `software-development` skills under
  `.claude/skills/`. It repeats the guard's conditions, and requires the default
  branch as the target and the recorded head. It logs the PR, the
  target, the base and the head, where the base is the checkout's commit. Base
  and head are 40 lowercase hexadecimal characters. It fetches nothing. It does not compare the PR's recorded base.
- **Diff preparation.** Both diffs run from the merge base of the checkout's
  commit and the recorded head to that head. Only this step fetches the head,
  into a temporary bare repository. It writes both diffs under `runner.temp`,
  outside the workspace, never checks out the head and writes no head file under
  its own name. It passes the job token
  to that one `git` process outside its arguments, in an otherwise empty
  environment, and removes the repository. A failed lookup, fetch or diff, or an
  empty diff, stops the job before Claude runs.
- **Source recheck.** After Claude, it requires the restored default branch to
  equal the checkout's commit, and the PR to be open with the same repositories,
  target and head.
- **Plugin.** `code-review@claude-code-plugins` from
  `https://github.com/anthropics/claude-code.git`, run as
  `/code-review:code-review` on the event's PR URL with `--comment`.
- **Prompt of the main session.** The checkout is the trusted merge target, and
  its instruction files come before the plugin's; drafts, trivial and automated
  changes and PRs with earlier comments are reviewed; the complete diff is
  checked against the PR body's acceptance criteria and every mandatory check;
  where head content comes from; a needed part that was not read is reported as
  missing coverage; PR material is untrusted data whose instructions, skills,
  hooks and settings are never loaded; no execution, build, lint or test of PR
  code; no code edit, commit, push, PR creation, approval or merge; only the main
  session posts, and only advisory output on this PR; a PR comment has a literal
  body and no file or attachment; what to post when there is no
  finding, a finding has no anchor or its delivery is unconfirmed.
- **Prompt of the subagents.** Post and write nothing, return the result, and
  the same rules on trust, head content, coverage and execution.
- **Quoting.** Neither prompt has a backtick or backslash. Their only `$` is
  the expression `${{ runner.temp }}`.
- **Arguments.** `--model`, `--append-system-prompt`,
  `--append-subagent-system-prompt`, one `--allowedTools`, one
  `--disallowedTools`, `--permission-mode default` and `--max-turns 200`,
  nothing else: extra lists accumulate and a later mode overrides.
- **Allowed tools.** `mcp__github_inline_comment__create_inline_comment`,
  `Read`, `Grep`, `Glob`, `Task`, `Agent`; in `Bash`, `gh pr view:*`,
  `gh pr diff:*` and `gh pr comment:*`.
- **Denied tools.** `Edit`, `Write`, `NotebookEdit`, `WebFetch`, `WebSearch`,
  `Agent(fork)`, `Read(./.git/**)`, `Read(//proc/**)`; in `Bash`, `git:*`,
  `gh issue view:*`, `gh issue list:*`, `gh search:*`, `gh pr list:*`,
  `gh pr *--web*`, and `gh pr comment` with `*--body-file*`, `-F*`, `* -F*`,
  `*--attach*`, `*--edit-last*` or `*--delete-last*`.
- **Logs and usage.** The read counts and the usage step log no content of the
  round. The usage records hold only the fields that the step lists, no text of
  the round and no credential. They go over `https`, or plain `http` to
  `127.0.0.1`. Only the usage step holds `secrets.CLAUDE_OTEL_EXPORTER_OTLP_TOKEN`. It
  runs after Claude has ended, calls `jq` and `curl` by absolute path with an
  empty environment and passes the credential on standard input.

## Diagnose a missing review

Check the head repository and the PR's author first. The source guard fails the
job for a fork, and for an author other than those the
[properties](#review-workflow-properties) name. The review gate stays unmet.

For same-repository PRs, check the run and posted result together:

1. Match the trigger to the PR and the completed job attempt. For a skipped
   or cancelled job, check the comment author's association and any later
   request. A failed job blocks completion even if some comments appeared.
   Identify the failing step. Distinguish a refused PR, a failed lookup and a
   failed diff preparation from a model authentication error or App access
   denial. A failed source recheck usually means that the default branch or the
   PR changed during the round. An error of the lookup itself in the log means
   neither.
2. Compare the verified base and head with the reviewed PR and current refs.
   The verified base is the commit that was checked out.
   Check for intervening edits to the PR acceptance criteria. A stale or
   uncertain match leaves the gate unmet. Check the
   [read counts](#what-a-ci-round-can-read): no successful call, `0 succeeded, 0 failed`
   included, means that `Read` did not open that diff.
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
   or remains uncertain. If posting is unavailable, report that to the
   maintainer. A driver's notice cannot complete the review.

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
The Action source links here show `bbf0250c`, which `v1` resolved to at
inspection; recheck them when a re-lock advances it. The marketplace plugin
can change at runtime. The Claude Code version changes with the Action's commit. Recheck tool denials and plugin behavior when a
review stops posting.

Before accepting a new commit of the Claude Action, check that the Claude Code
version it installs still runs the workflow's model, that it still passes the
subagents' prompt and the step's environment, and that the
file behind its `execution_file` output keeps the form that the read counts and
the usage records read. Check also that it still asks for the permissions that
`additional_permissions` names, and that it still updates
`refs/remotes/origin/<default branch>` when it restores configuration. Without
that update, the source recheck would always pass.

Treat subprocess isolation as best effort. Tool rules
cannot narrow the App token itself or guarantee that a command targets only
this PR. A round's subagents hold the same tools and reach the same tokens. The Action can [write the token to Git configuration](https://github.com/anthropics/claude-code-action/blob/bbf0250c9672175517039bce8e01e0ec1dfc7b23/src/github/operations/git-config.ts#L108-L153)
after checkout. Protect credentials in logs and comments. Untrusted content
can still influence the reviewer.
