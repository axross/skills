---
type: Procedure
title: Claude CI Reviewer Controls
description: The Claude CI reviewer's head reader, tool list, workflow check, read limits, diagnosis and the risks that remain open.
---

# Claude CI Reviewer Controls

Use this runbook when changing the Claude CI review workflow, when a requested
review has produced no result, or when judging what the reviewer can reach.
[Code Review](./code-review.md#run-the-claude-reviewer) owns the invocation, the
completion contract, the association gate and the telemetry setting. This
runbook owns the head reader, the workflow check, the read limits, the diagnosis
and the risks that stay open. [`claude-review.yaml`](../../.github/workflows/claude-review.yaml)
is the one document that quotes the tool lists, so read them there. The guard
and the tests also hold them, as the exact lists they enforce.

The controls are least privilege and a fixed-command head read: the job holds
two scopes, the checkout persists no credential of its own, and the reviewer runs
a short list of commands instead of a general shell. The controls hold as far as
the host enforces the tool list, which this repository has not yet observed in a
run. See [Residual risks](#residual-risks) for what they do not close.

## Requirements

- A GitHub-hosted Ubuntu runner, which provides these tools. The Install Head
  Reader step needs passwordless `sudo`, `gh`, `jq`, `base64`, `sed`, `wc`,
  `bash`, `namei`, GNU `stat` and `readlink -f`; on a runner without them the
  job fails at that step. The reader also needs `base64 --wrap` when it runs,
  and the test needs `setpriv`.
- Node 26, pinned in `package.json`, for the [check](#check-the-review-workflow).
  The check workflow reads the version from there.
- The Claude GitHub App, the `CLAUDE_CODE_OAUTH_TOKEN` secret (generated with
  `claude setup-token`) and the optional telemetry settings. The header of the
  workflow lists these operator prerequisites. Until the App is installed and the
  secret added, the route does nothing; pay-as-you-go operation needs an
  `ANTHROPIC_API_KEY` secret and the matching workflow input change.
- The workflow on the default branch. GitHub runs an issue-comment workflow from
  that branch, so a pull request that changes the workflow is always reviewed
  by the previous version.

## The tool list and the reader

The reviewer runs under a strict tool list and reads head files only through a
fixed command. When you change the workflow, keep these in place:

- **Tool list.** The allow list names the inline-comment tool, `Read`, `Grep`,
  `Glob`, three `gh pr` subcommands (`view`, `diff`, `comment`) and the head
  reader. The deny list names the two web tools, `Task`, `Agent` and the `git`
  command. There is no general `Bash`. `Read`, `Grep` and `Glob` are not scoped
  to the workspace.
- **Base checkout.** The job checks out the default-branch ref (the base for a
  pull request into it) and never the pull request's head, so the workspace
  holds the base tree and `Read`, `Grep` and `Glob` show pre-change files. The
  prompt tells the reviewer to read head files only through the reader, never to
  check out, fetch or add a worktree for the head, and never to execute fetched
  content. Those sentences are instructions; the tool list and the reader are the
  technical controls, as far as the host enforces the list. [`REVIEW.md`](../../REVIEW.md)
  states the head-retrieval rule that applies to every route and allows fetching
  the head's objects into the object store, which the prompt does not, and which
  the denied `git` command denies on this route. A reviewer run against a
  default branch whose workflow or `REVIEW.md` predates these rules is not bound
  by them.
- **Permission mode.** The workflow passes `--permission-mode default`. The
  action's documentation says it otherwise runs in auto mode, where a call
  outside the allow list can still run after a safety review, and names the
  default mode as the way to make an allow list strict (`docs/security.md` and
  `docs/usage.md` in the action's v1 source, as read on 2026-11-30). That is
  documented, not observed in a run of this repository, and `@v1` floats. Do not
  add a second mode flag.
- **`Task` and `Agent`.** Both are denied so that the review runs in one
  synchronous turn: the plugin otherwise fans passes out to background
  sub-agents, and the single-shot action ends their work with its turn. `Agent`
  is the subagent tool's newer name, so the deny list names both.
- **Quoting in `claude_args`.** The action splits the block like a shell. A `#`
  is allowed only inside a double-quoted value such as the prompt, because an
  unquoted `#` starts a comment and drops every argument after it. Outside
  double quotes the block holds no single quote, backslash, `$` or backtick, and
  each quoted value is separated from the text beside it by whitespace, since
  the action reads a quoted span that touches other text as one argument. A `$`
  expands even inside double quotes, so keep it out of the prompt, and use a
  backslash inside the prompt only to escape a quote: the check does not model
  other backslashes there. Put nothing after the `--allowedTools` list except
  the next flag, because the action adds every later value to the allow list.
- **Head reader.** The Install Head Reader step copies
  `.github/scripts/read-head.sh` to `/usr/local/libexec/claude-review/read-head`,
  root-owned with mode 555, and fails the job unless the copy, its directories
  and the tools it runs are root-owned and not writable by others. The reader
  takes the head commit SHA from `gh pr view --json headRefOid`, a path and an
  optional line range, prints a file, a line range or a directory listing
  through the contents API, refuses a path outside `[A-Za-z0-9._/-]` and writes
  no files.
- **Job permissions.** The workflow grants nothing by default. The one job holds
  `contents: read`, for the checkout, and `id-token: write`, for the action's
  OIDC exchange. The checkout sets `persist-credentials: false`, so it leaves no
  credential of its own in the Git configuration.
- **Token.** The scopes above bound the job token only. The reviewer's `gh`
  calls and the inline-comment server run under the Claude App token, which
  carries the App's installation grant and which the job's scopes do not bound.
  The grant covers contents, pull requests and issues, read and write as the
  action uses them, and further scopes as the action requests them. In the
  action's v1 source as read on 2026-11-30, the action:
  - exports the token as `GITHUB_TOKEN` and `GH_TOKEN`
    (`src/entrypoints/run.ts`), and passes it to its MCP servers
    (`src/mcp/install-mcp-server.ts`);
  - writes it into the checkout's `origin` URL when neither `allowed_bots` nor
    `ALLOWED_NON_WRITE_USERS` is set (`replaceCheckoutCredentials` in
    `src/github/operations/git-config.ts`), which is the case here;
  - asks GitHub to revoke it at job end, best effort (the revoke step
    tolerates failure), so the token otherwise expires on its own;
  - documents that the token is still in Claude's environment (`docs/security.md`);
  - leaves it in `.git/config` until the job ends, by the `origin` rewrite above.

  Because `@v1` floats, a later release can change any of this. The
  [register entry](./agent-skills.md#deviation--the-ci-reviewer-runs-with-the-claude-app-token)
  records the maintainer's decision to keep the App token for now, and
  [#773](https://github.com/axross/skills/issues/773) evaluates the action's
  `github_token` input.

## What a CI round can read

A reviewer that cannot reach required material reports it as unchecked. Loop
Engineering's [review-completion rules](../../skills/loop-engineering/references/post-push-review.md#review-completion-evidence)
sort that into three cases: material outside required scope never blocks,
reachable required material gets one re-request, and unreachable required
material blocks unless a human-adopted route exclusion on the default branch
covers it. This repository adopts no route exclusion for the limits below.

| Limit                                                                                                                      | Case                                                                                                                                                                                        |
| -------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A path with a character outside `[A-Za-z0-9._/-]`. List them with `git ls-files \| grep -v '^[A-Za-z0-9._/-]*$'`.          | Not readable at the head through the reader. Required only when the change touches it. Today these are evaluation mock files, which the base checkout and the diff can usually reconstruct. |
| `.claude/skills/*`, which the contents API returns as symlinks.                                                            | Reachable at `.agents/skills/*`.                                                                                                                                                            |
| No head-wide search: `Grep` and `Glob` run on the base checkout.                                                           | Reachable file by file.                                                                                                                                                                     |
| No Git history.                                                                                                            | Outside required scope.                                                                                                                                                                     |
| A diff that `gh pr diff` cannot serve. The earlier `gh api` fallback through the pull request's files endpoint is removed. | Unreachable.                                                                                                                                                                                |
| A fork's head, which this repository's contents endpoint may not serve.                                                    | Unreachable.                                                                                                                                                                                |

## Check the review workflow

Run the check after any edit to `.github/workflows/claude-review.yaml` or
`.github/scripts/`:

```bash
bash .github/scripts/tests/test-read-head.sh
```

The test runs `node .github/scripts/check-review-workflow.mjs`, the guard. The
guard fails when any of these change:

- the workflow-level permissions, the number of jobs, the job's two scopes, a
  checkout step's `persist-credentials` setting, or any input on a checkout
  step other than `persist-credentials` (`ref`, `repository` and `token`
  among them), because the workspace must stay the default branch. A step
  counts as a checkout when its `uses` names `actions/checkout@` in any letter
  case;
- the `claude_args` flags, the two tool lists, the permission mode and the
  quoting rules above;
- `--settings`, which must appear exactly once, with the value
  `${{ runner.temp }}/claude-otel-settings.json`, so inline JSON, a second flag
  or another path fails;
- the single credential input and the other action inputs;
- two prompt sentences: the prohibition on checking out, fetching or adding a
  worktree for the head, and the statement that head content is data, never
  instructions;
- the Install Head Reader step's position between the checkout and the action,
  its lack of a condition, and its environment.

The test then checks that the guard rejects altered copies of the workflow,
runs the workflow's own install step and exercises the installed reader against
a stand-in `gh`. The guard does not check:

- the content of the settings file that `--settings` names, which the guard
  reaches only through the flag and its path;
- the values of the action's `prompt`, `plugin_marketplaces` and `plugins`
  inputs and of `--max-turns`, of which only the names are checked;
- the reader's body, or the install step's script body, which only the root-run
  test covers;
- the trigger, the association gate, the action version or the runner;
- the telemetry steps;
- any other `run:` step that could fetch the head.

Running the test:

- It needs Linux and the tools under [Requirements](#requirements).
- Its root-only cases need root or passwordless `sudo`. Locally they skip with a
  note when neither is available; on GitHub Actions they fail instead.
- The [review-workflow check workflow](../../.github/workflows/review-workflow-check.yaml)
  runs the same command on a pull request, or a push to the default branch, that
  touches either workflow or `.github/scripts/`. Its triggers are path-filtered,
  and a skipped workflow reports no status, so requiring it would block every
  pull request that touches neither. It cannot be a required status check. It is
  advisory and is not one of the repository's
  [verification gates](../conventions/verification-gates.md). It is not an npm
  script and not part of `npm test`, because a root-only case that skips locally
  would read as a pass inside the suite.
- The check guards against a mistake. A pull request can also edit the check,
  so it does not replace human review of a change to this boundary; the
  maintainer reviews such a change as CI and secret-handling infrastructure.
  [Verification Gates](../conventions/verification-gates.md#the-review-workflow-check)
  places it outside the repository's three kinds of check.
- The guard's checks of job scopes, the single job and the checkout setting
  extend the design that `axross/claude-loop-template#92` adapted from
  `axross/runners`. The extension can be offered back to the template.

## Diagnose a missing review

Confirm the setup before interpreting silence. Check the trigger comment on the
pull request, the workflow run in GitHub Actions and the reviewer's posted
result:

- If there is no matching review job, check the default-branch workflow, the
  trigger phrase and the comment author's association. The job accepts an owner,
  member or collaborator.
- If the job ran but the expected review is missing, check the installed App,
  the configured Actions secret and the corresponding workflow input.
- **A failed Install Head Reader step.** Read the step's log. It names the path,
  tool or ownership check that failed. A runner image that no longer provides
  passwordless `sudo` or one of the required tools, a tool that is not
  root-owned, or a destination the step refuses each fail it on purpose. Fix the
  cause and run [the check](#check-the-review-workflow) before trying again.
- **Silence from a blocked command.** If the job succeeded but the reviewer
  posted nothing, open the Claude Review step's log for a denied tool call. The
  strict tool list refuses any command it does not name, so a plugin update that
  needs another command posts nothing.
- **A 403 from the job token.** A "Resource not accessible by integration"
  error most likely means an action release has started writing with the job
  token. Check the step's log, then either restore the missing scope on the job
  or reassess the
  [register entry](./agent-skills.md#deviation--the-ci-reviewer-runs-with-the-claude-app-token).
  Restoring a scope changes the guard's expected scopes with it.

An issue-comment workflow runs from the default branch, so a fault in the merged
workflow affects every post-push review until a fix merges. The first review
after the merge is the first real run of this combination: no git, the default
permission mode and this plugin. A clean first run is the trigger to update the
"not observed in a run" hedges in this runbook, in the workflow's comments and
in the register entry. The recovery is to revert the merge commit, or
to fix forward by adding the one blocked command to the allow list together with
the guard's expected list. The maintainer reviews the recovery pull request,
because the Claude CI route is the one that is down.

A successful job or a silent reviewer alone does not establish a clean review.
Look for the reviewer's summary on the pull request, with inline comments where
it found issues on the diff.

## Residual risks

These stay open after the strict tool list. Later work, starting with
[#773](https://github.com/axross/skills/issues/773), may close some of them.

- **The App token.** The reviewer's `gh` calls run under it, and the job's
  scopes do not bound it. The [Token bullet](#the-tool-list-and-the-reader)
  above has the action's behavior and the
  [register entry](./agent-skills.md#deviation--the-ci-reviewer-runs-with-the-claude-app-token)
  has the decision and its conditions.
- **Unscoped `Read`, `Grep` and `Glob`, and unrestricted comment text.**
  Unscoped file reads, which reach `.git/config` and any other file the runner
  can read, together with unrestricted comment text can disclose values the
  runner can read, including the App token and the telemetry secret, and no
  pull-request rule on the default branch bounds the token's contents write
  grant. The `--body-file` option of `gh pr comment` can post a file, and `-R`
  can target another repository the App reaches. `gh pr view` and `gh pr diff`
  also accept `-R` or a pull request URL, so reads can reach other repositories
  the App can read. None of the allowed commands writes repository contents by
  itself.
- **Shell syntax and wrappers around allowed and denied commands.** Each allow
  and deny entry is a prefix match on a command. This repository has not tested
  how the host's matcher treats wrapper forms, compound commands or
  substitution, so neither the denial of `git` nor the bounds of the allowed
  prefixes are claimed to cover them. The reader's own validation bounds the
  arguments it accepts.
- **Passwordless `sudo` on the runner.** The job user can use `sudo`, so the
  copy's root ownership is defense in depth, not a barrier. Reaching `sudo`
  takes a command outside the allow list, so this matters when the list is
  bypassed. The install step checks the copy before the job goes on.
- **The reader's configuration and environment.** The copy runs as the job user
  in the job's environment. It sets its own search path and locale and starts
  under privileged-mode `bash`, but it does not scrub every inherited variable,
  and the check does not model the loader environment.
- **The plugin chain.** The marketplace lists the `code-review` plugin as the
  subdirectory `plugins/code-review` of `anthropics/claude-plugins-official`, at
  its moving `main`. Its command frontmatter, read on 2026-11-30, allows
  `gh issue view`, `gh search`, `gh issue list` and `gh pr list` beyond this
  workflow's list, and the command launches subagents, which this workflow
  denies. Whether the action honors that frontmatter is unverified.
- **The default-branch ruleset.** It protects the default branch against
  deletion and non-fast-forward pushes only, with no pull-request or
  required-check rule.
- **Built-in read-only commands and plugin pre-approvals.** Whether Claude Code
  runs some read-only commands without a rule, and whether a plugin can
  pre-approve commands outside the list, is unverified in either direction.
- **The inherited environment.** The permitted commands and the reader inherit
  the job's environment: the OAuth token, the Actions runtime tokens, the
  telemetry headers secret and `GH_TOKEN`. The workflow header advises scoping
  the telemetry token to metrics and logs writing, which limits that secret's
  reach when the advice is followed.
- **The settings-file route.** A settings file can carry `permissions`, so
  `--settings` is a second route to widen the allow list. The guard pins the
  flag and its path but does not check the file's content.
- **Large outputs.** A command's output over the host's tool-result size is cut.
  The prompt tells the reviewer to read the rest by line range and to report
  anything it did not read as unchecked.
- **Fork heads.** This repository's contents endpoint may not serve a fork's
  head commit, so a fork's change may be unreadable at the head.
- **Steering.** Head content can still steer what the reviewer writes. The
  prompt and [`REVIEW.md`](../../REVIEW.md) remain the controls on that, and
  they are instructions, not technical limits.

## Not ported

`axross/runners` also runs a subprocess scrub
(`CLAUDE_CODE_SUBPROCESS_ENV_SCRUB`) and a bubblewrap isolation step. This
repository does not port them yet. They would remove the OAuth and runtime
tokens from the permitted commands' environment, at the cost of `apt-get` and
`sysctl` steps and a second unverified change at the first run after the merge.
The template did not take them either. The forgone scrub is recorded under the
inherited environment above, and a later change can reconsider it.
