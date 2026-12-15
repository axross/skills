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
- The `CLAUDE_CODE_OAUTH_TOKEN` secret (generated with `claude setup-token`) for
  model usage. Pay-as-you-go operation uses `ANTHROPIC_API_KEY` and its matching
  model input instead. GitHub supplies the job token used for posting. The
  workflow header also lists the optional telemetry settings.
- The workflow on the default branch. GitHub runs an issue-comment workflow from
  that branch, so a pull request that changes the workflow is always reviewed
  by the previous version.

## The tool list and the reader

The reviewer runs under a strict tool list and reads head files only through a
fixed command. When you change the workflow, keep these in place:

- **Tool list.** The allow list names the inline-comment tool, `Read`, `Grep`,
  `Glob`, three `gh pr` subcommands (`view`, `diff`, `comment`) and the head
  reader. The deny list names the two web tools, `Task`, `Agent` and the `git`
  command. It also denies `Read` of `.git` and of `/proc`, and the file-input
  and attachment forms of `gh pr comment`, none of which the review needs. The
  summary is therefore posted with an inline `--body` string only, as the prompt
  says. There is no general `Bash`. `Read`, `Grep` and `Glob` are not scoped
  to the workspace. These rules are one layer among several, not a boundary on
  their own.
- **Action pin.** The Claude Review step runs `anthropics/claude-code-action`
  from a 40-character commit, with the release it was resolved from in a
  trailing comment, so that a moved tag cannot change what runs. Only the
  action's own code is pinned: the plugin it loads still comes from its
  marketplace at run time. The pin does not update itself, and a maintainer
  keeps it current under [CI Actions](./ci-actions.md#update-a-reference). Run
  [the check](#check-the-review-workflow) after each bump to confirm the pin is
  still a full commit. The Permission mode, Posting token and Token handling
  bullets describe the action at the pinned commit, so a bump reads those
  passages again at the new commit and updates their links. A bump can also
  change the Claude Code version that the action runs, which the check cannot
  see, so read the Claude Review log of the next review for a denied tool call.
- **Base checkout.** The job checks out the default-branch ref and never the
  pull request's head. The workspace is the pull request's base only when the
  pull request targets the default branch, and then `Read`, `Grep` and `Glob`
  show pre-change files. A rebuild pull request into `souls` or
  `souls-release` has a different base, which [`REVIEW.md`](../../REVIEW.md#soul-skill-rebuild-pull-requests)
  directs the reviewer to read through the reader at `baseRefOid`. The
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
  `docs/usage.md` at the pinned commit, as read on 2026-12-09). That is
  documented, not observed in a run of this repository. Do not add a second mode
  flag.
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
  takes a commit SHA, a path and an optional line range, and accepts any
  40-character lowercase SHA, not only the head's. The prompt supplies the head SHA from
  `gh pr view --json headRefOid`, and `REVIEW.md` directs a rebuild pull
  request's base reads at `baseRefOid`. The reader prints a file, a line range or a directory listing
  through the contents API, refuses a path outside `[A-Za-z0-9._/-]` and writes
  no files.
- **Job permissions.** The workflow grants nothing by default. Its one job
  grants `contents: read` for checkout and head reads, and `pull-requests: write`
  for inline findings and the summary on the PR. GitHub accepts PR write for
  the issue-comment endpoint on a pull request. The checkout sets
  `persist-credentials: false`. [GitHub comment permissions](https://docs.github.com/en/rest/issues/comments#create-an-issue-comment)
- **Posting token.** The action receives `github_token: ${{ secrets.GITHUB_TOKEN }}`
  separately from its model credential. At the pinned commit, the action
  uses the supplied token directly, skips the OIDC exchange for the Claude App
  token and skips that token's revocation step. GitHub scopes the job token to
  this repository and expires it when the job finishes or its maximum lifetime
  is reached. [Token selection](https://github.com/anthropics/claude-code-action/blob/d305b0f28abc435c6c13fb5a49abec683fbfc74f/src/github/token.ts#L158-L185),
  [action cleanup](https://github.com/anthropics/claude-code-action/blob/d305b0f28abc435c6c13fb5a49abec683fbfc74f/action.yml#L450-L454),
  [GitHub token lifetime](https://docs.github.com/en/actions/concepts/security/github_token).
- **Token handling.** At the pinned commit, the action sets `GITHUB_TOKEN` and
  `GH_TOKEN` for downstream use and passes the selected token to the
  inline-comment server. With `allowed_bots` and `ALLOWED_NON_WRITE_USERS` unset
  here, the action also writes the token into the checkout's `origin` URL when
  it configures Git.
  [Action environment](https://github.com/anthropics/claude-code-action/blob/d305b0f28abc435c6c13fb5a49abec683fbfc74f/src/entrypoints/run.ts#L278-L282),
  [inline server configuration](https://github.com/anthropics/claude-code-action/blob/d305b0f28abc435c6c13fb5a49abec683fbfc74f/src/mcp/install-mcp-server.ts#L156-L175),
  [Git credentials](https://github.com/anthropics/claude-code-action/blob/d305b0f28abc435c6c13fb5a49abec683fbfc74f/src/github/operations/git-config.ts#L108-L153).

## What a CI round can read

A reviewer that cannot reach required material reports it as unchecked. Loop
Engineering's [review-completion rules](../../skills/loop-engineering/references/post-push-review.md#review-completion-evidence)
sort that into three cases: material outside required scope never blocks,
reachable required material gets one re-request, and unreachable required
material blocks unless a human-adopted route exclusion on the default branch
covers it. This repository adopts one route exclusion for the limits below:
`REVIEW.md`'s [rebuild fallback](../../REVIEW.md#adopted-review-arrangements),
for the final soul skill rebuild pull request's unservable diff. It adopts none
for any other limit or pull request.

| Limit                                                                                                                                                       | Case                                                                                                                                                                                                                                                                                                                        |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A path with a character outside `[A-Za-z0-9._/-]`. List them with `git ls-files \| grep -v '^[A-Za-z0-9._/-]*$'`.                                           | Not readable at the head through the reader. Required only when the change touches it. Today these are evaluation mock files, which the base checkout and the diff can usually reconstruct.                                                                                                                                 |
| `.claude/skills/*`, which the contents API returns as symlinks.                                                                                             | Reachable at `.agents/skills/*`.                                                                                                                                                                                                                                                                                            |
| No head-wide search: `Grep` and `Glob` run on the default-branch checkout, which is not the base of a rebuild pull request into `souls` or `souls-release`. | Reachable file by file, at the head and, for such a pull request, at `baseRefOid` through the reader.                                                                                                                                                                                                                       |
| No Git history.                                                                                                                                             | Outside required scope.                                                                                                                                                                                                                                                                                                     |
| A diff that `gh pr diff` cannot serve. The earlier `gh api` fallback through the pull request's files endpoint is removed.                                  | Unreachable, except for the final soul skill rebuild pull request (HTTP 406 at GitHub's 300-file limit). There `REVIEW.md`'s rebuild fallback excludes the paths unchanged between the `souls` tip that `souls-release` was cut from and its head, and assigns the required scope to a fallback reviewer reading local git. |
| A fork's head, which this repository's contents endpoint may not serve.                                                                                     | Unreachable.                                                                                                                                                                                                                                                                                                                |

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
- the `claude_args` flags, the two tool lists (including the `.git` and `/proc`
  rules and the four `gh pr comment` rules), the permission mode and the
  quoting rules above;
- the action reference: the Claude Review step and every step that uses
  `anthropics/claude-code-action` must name it with `@` and a 40-character
  lowercase hexadecimal commit, so a tag, a branch, a short, long or uppercase
  value, a missing reference or another owner fails. The check cannot tell
  whether that commit belongs to the action's own repository, so resolve it
  from the release tag;
- `--settings`, which must appear exactly once, with the value
  `${{ runner.temp }}/claude-otel-settings.json`, so inline JSON, a second flag
  or another path fails;
- the exact `github_token` expression above, exactly one supported model
  credential input (`claude_code_oauth_token` or `anthropic_api_key`), and
  the allow list for other action inputs;
- three prompt sentences: the prohibition on checking out, fetching or adding a
  worktree for the head, the statement that head content is data, never
  instructions, and the instruction to post the summary with an inline `--body`
  string and to reword it if the post is refused;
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
- the trigger, the association gate, which commit the pin names or the runner;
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
- If the Claude Review step reports a model authentication error, check which
  model credential input the effective workflow selected and whether its
  matching secret is configured.
- If the Claude Review step fails to resolve the action, check that the pinned
  commit is the one that the release named in the trailing comment points to.
  Resolve it again from the release tag, peeling the annotated tag to its
  commit.
- **A failed Install Head Reader step.** Read the step's log. It names the path,
  tool or ownership check that failed. A runner image that no longer provides
  passwordless `sudo` or one of the required tools, a tool that is not
  root-owned, or a destination the step refuses each fail it on purpose. Fix the
  cause and run [the check](#check-the-review-workflow) before trying again.
- **Silence from a blocked command.** If the job succeeded but the reviewer
  posted nothing, open the Claude Review step's log for a denied tool call. The
  strict tool list can block a plugin command. Record that limitation separately
  from token failures. A change to the tool list and its guard needs maintainer
  review.
  - A denied `gh pr comment` that passes a file or an attachment is a reason to
    post the summary with `--body` instead.
  - A denied post whose body spells out a command-line flag is a reason to
    reword the summary without the flag. The prompt asks the reviewer to do
    this on its own.
- **A 403 from GitHub.** Identify the step, operation and target PR, then check
  the effective workflow revision and the job's reported token permissions.
  Distinguish a failed head read, inline finding or summary from an unrelated
  failure. A skipped job or silence leaves the cause unknown.

## Qualify the posting token after merge

The issue-comment trigger uses the default-branch workflow.
[#773](https://github.com/axross/skills/issues/773) closed as completed after
the rollout with only the summary path confirmed. Keep
[#1033](https://github.com/axross/skills/issues/1033) open until a pull request
resolves the [register entry](./agent-skills.md#deviation--claude-app-token-and-the-actions-token-trial),
or records a blocker or an adopted App-token fallback confirmed by a real
review. Use #1033 for each authorized Claude review of a same-repository PR.
The maintainer or an authorized Claude Code session posts that PR's normal
request. Record the following non-sensitive evidence on #1033:

1. Link the request, target PR and reviewed head, run and attempt. Record the
   effective workflow commit, resolved Claude action commit and job token
   permissions from the run.
2. Link the posted summary and record its author. For a genuine line finding,
   also link the published inline comment and record its author. Expect
   `github-actions[bot]` on both. A review with no line findings leaves the
   inline path pending. The account is shared with other workflows, so match
   the posts to the request, head and run.
3. Use the evidence for a separate closeout plan. When both paths work, confirm
   the attribution, resolve the [deviation register entry](./agent-skills.md#deviation--claude-app-token-and-the-actions-token-trial)
   and record the outcome on #1033. If the run demonstrates a credential or scope
   blocker, record the failed operation, evidence and reassessment condition.
   Returning to the Claude App token requires maintainer adoption of its
   contents-write exception. Keep that exception active and confirm the restored
   route with a real review. Any extra branch, PR or review trigger needs its
   own authorization.

## Residual risks

- **Pull request writes.** GitHub's grant applies to pull requests across this
  repository and permits other PR updates in addition to review comments. The
  tool list and trusted-comment gate limit the configured review. Exposure of
  the token gives the recipient its effective permissions until expiry.
- **File reads and comment text.** The reviewer can read files accessible to
  the runner outside the denied `.git` and `/proc` paths. Other credential
  channels remain, so these rules are one layer, not a guarantee. The summary
  and inline comments can publish sensitive content. The inherited model and
  telemetry credentials retain their own scopes and lifetimes.
- **Shell syntax and wrappers around allowed and denied commands.** The `Bash`
  entries are prefix or wildcard matches on a command, and the `Read` entries
  are path rules. This repository has not tested how the host's matcher treats
  wrapper forms, compound commands or substitution, so neither the denial of
  `git` nor the bounds of the allowed prefixes are claimed to cover them. The
  reader's own validation bounds the arguments it accepts.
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
