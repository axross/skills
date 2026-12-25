---
type: Convention
title: CI Actions
description: How maintainers lock, update and verify the GitHub Actions this repository's workflows run, how the weekly relock reports moved references, and what the lockfile does not establish.
---

# CI Actions

Every workflow in this repository runs the commits recorded in a workflow
lockfile, `.github/workflows/actions.lock`, which `gh actions-lock` generates.
The workflow files name actions by version tag and the lockfile fixes each tag,
and every action it reaches, to a commit. `application-security`, CI Action
Identity and Exposure, owns the identity and exposure judgment; this
procedure records how maintainers select, lock and verify this repository's
references.

GitHub documents
[workflow dependency lockfiles](https://docs.github.com/en/actions/concepts/security/workflow-dependency-lockfiles).
The repository's "Require lockfile" Actions policy is on for every workflow: a
workflow missing from the lockfile ends in `startup_failure` without running any
job, and [Actions Merge Checks](#verify-the-lockfile) flags it on its pull
request. To turn the policy off, a maintainer disables it under the
repository's Settings, Actions, Policies;
[#1113](https://github.com/axross/skills/issues/1113) records how it was turned
on and checked.

## Select a reference

A reference is a version tag in the workflow or composite action file, never a
commit SHA. It is the major tag where the publisher provides one, so a bump is
one line in the file and one regenerated lockfile entry, and an exact tag only
where the publisher provides none. Today that is only the verify action:
`github/gh-actions-lock` publishes no major tag for it, so its entry is
`verify/v0.5.1`. A local composite action is called as
`$/.github/actions/<name>`, which the lockfile resolves like any other
reference. These are the only accepted references:

| Reference                              | Where it runs             |
| -------------------------------------- | ------------------------- |
| `actions/checkout@v7`                  | any workflow or composite |
| `actions/setup-node@v4`                | any workflow or composite |
| `actions/upload-artifact@v4`           | any workflow or composite |
| `actions/download-artifact@v4`         | any workflow or composite |
| `anthropics/claude-code-action@v1`     | `claude-review.yaml` only |
| `github/gh-actions-lock@verify/v0.5.1` | composite actions only    |

The [action inventory properties](#action-inventory-properties) state what
each reference must satisfy.

Trust attaches to an action repository, not to every repository under a
similarly named account. Maintainers MUST assess an action before adding it to
this table, and record the assessment here when the action
holds a secret or a token that can write.

- **`actions/*`.** Published by GitHub. Which credentials each job gives them
  is [bounded below](#what-the-lockfile-does-not-establish).
- **`anthropics/claude-code-action`.** Published by Anthropic and used only by
  the Claude review job, which holds the `CLAUDE_CODE_OAUTH_TOKEN` secret, the
  token for the usage records and `id-token: write`, from which the Claude GitHub
  App issues its own token.
  It runs
  `oven-sh/setup-bun`, which the lockfile records as a transitive entry.
  [Claude CI Reviewer Controls](./review-automation.md#requirements) cover the
  token, the permissions and the checks around the job.
- **`github/gh-actions-lock`.** Published by GitHub. It verifies, and in the
  relock job it re-resolves references and rewrites the lockfile in the
  runner's working tree only. The job that runs it has `contents: read`, a
  checkout that persists no credentials and no secret.

A version tag is not immutable. The lockfile fixes the commit.

## Add, bump or re-lock a reference

Never edit the lockfile by hand. Generate it with the extension, after every
workflow or composite edit is done:

```bash
gh actions-lock --no-narrow
```

`--no-narrow` is required on every locking command. The plain command narrows a
newly pinned major tag such as `v4` to the exact patch tag that currently
resolves to the same commit, rewriting the workflow files and defeating the
one-line bump this procedure relies on.

- **Add an action.** Assess it, add its `owner/repo@ref` to the table above with
  its assessment, use it in the workflow, and regenerate the lockfile.
- **Bump a reference.** Preserve the selected major unless the approved change
  calls for an upgrade. Review the release changes against this repository's
  inputs and the exposure of the jobs that run the action. Change the reference
  in the table and every use together, then regenerate. `claude-review.yaml` is a
  [copy](./review-automation.md): change a reference that it names in
  axross/dotfiles first, and copy the file here.
- **Re-lock without a bump.** A tag can move upstream, and the plain command
  leaves an already-locked entry on its old commit. Run
  `gh actions-lock --relock --no-onboard --no-narrow`, which re-resolves every
  reference and advances each moved one to its current commit, then read the
  diff. `--no-onboard` makes the command refuse to add an entry for a workflow
  or action the lockfile does not track yet and re-pin only the entries it
  has, which is the form the weekly job runs and the one
  [Actions Relock](#relock-moved-references-weekly) tells a maintainer to use.
  Drop `--no-onboard`, or run the plain command, only when the same change adds
  a workflow or action that needs its entries.
- **A locked commit left the tag's history.** When verification reports
  "Pinned commit not in upstream history", `--relock` refuses to write. The
  lockfile may have been edited by hand, or the tag's history rewritten or the
  tag moved to an unrelated commit, the case a hijacked tag produces; the tool
  cannot tell which. Fetch, then compare the lockfile with `origin/main`; if
  it differs in an entry you did not change, restore it
  (`git checkout origin/main -- .github/workflows/actions.lock`) and
  regenerate with `gh actions-lock --no-narrow`. If verification still reports
  the pin, run `gh actions-lock --accept-moved --no-narrow`, which advances
  every moved entry in one run, including entries verification did not flag,
  and read the whole diff as under
  [Read a lockfile diff](#read-a-lockfile-diff) before committing it. A
  transitive entry, such as `oven-sh/setup-bun` under
  `anthropics/claude-code-action`, cannot be accepted this way: upgrade or
  replace the action that pins it.
- **Add a workflow or a composite action.** Regenerate the lockfile.
- **After changing `.github/actions/**` or `.github/scripts/ci-log.sh`.** Check
  the [composite action properties](#composite-action-properties) and run these
  shell tests, which no CI job runs:

  ```bash
  bash .github/actions/relock-actions-lock/test-actions-relock-lib.sh
  bash .github/actions/relock-actions-lock/test-collect-actions-relock.sh
  bash .github/actions/propose-actions-relock/test-propose-actions-relock.sh
  bash .github/actions/report-actions-relock/test-report-actions-relock.sh
  bash .github/scripts/test-ci-log.sh
  ```

Run the format check in [Development Setup](./development-setup.md#commands).
Publish through the approved draft PR and post-push review route that
[Development Workflow](./development-workflow.md) and
[GitHub Delivery](./github-delivery.md) set out, inspect actual PR checks, and
leave merge to the human. Scheduled and issue-comment workflows
run their default-branch versions until a change merges, so a pull request's
checks do not exercise a proposed reference for them. A manual dispatch or
reviewer trigger requires its own matching authorization.

## Read a lockfile diff

The maintainer reads every lockfile diff. The Claude CI reviewer sees the diff
but cannot check the upstream commits, so the maintainer's reading is the
control.

- Check that each changed entry follows from an edit to a workflow or a
  reference, and that an entry changed without one is a moved tag you meant to
  take.
- Check that `owner_id` and `repo_id` of an existing entry did not change. A
  change means the repository behind the name is a different one.
- Read what the new commit changed in the action's repository, from the
  previous commit to the new one, before accepting it.
- Give an advance that runs in a job holding a secret or a write token the
  [closer reading](#advances-that-need-a-closer-reading) below.
- A transitive entry is a dependency of an action, not something a workflow
  names. A new or changed one needs the same reading as a direct entry.

## Advances that need a closer reading

Read the upstream changes between the old and the new commit line by line,
instead of skimming the compare, when the action runs in a job that holds a
secret or a token that can write. That is `anthropics/claude-code-action` and
the `oven-sh/setup-bun` entry under its `uses:`, and any `actions/*` entry that
a job in `claude-review.yaml` or the `propose` and `report` jobs of
`actions-relock.yaml` uses, since those jobs hold
`CLAUDE_CODE_OAUTH_TOKEN`, the token for the usage records, the optional relock
token or write permissions. For the Claude Action, check also what the
[review workflow depends on](./review-automation.md#residual-risks).

## Verify the lockfile

**Actions Merge Checks** ([`actions-merge-checks.yaml`](../../.github/workflows/actions-merge-checks.yaml))
runs the `verify-actions-lock` composite, which runs `gh actions-lock --verify`
over every workflow. It is advisory and gates nothing; [Verification Gates](../conventions/verification-gates.md#the-actions-merge-checks)
says why. Only superseded pull request runs are cancelled.

- **It catches** a `uses:` that changed, or a workflow or composite that was
  added, without a regenerated lockfile. It catches a locked commit that is no
  longer in its tag's upstream history, as after a force-moved tag, and, for an
  exact tag, a locked commit that is not the tag's own commit.
- **It misses** a stale commit behind a major tag that moved forward: such an
  entry still verifies, because verification checks the lockfile against the
  references as written. Re-lock to advance it, as above. It only warns about
  an entry for a workflow that was deleted.

The check reads the lockfile on the pull request head, so it cannot see a tag
that moves after merge. Locally, `gh actions-lock --verify` does the same; run
it before opening a pull request that changes a workflow or a composite.

## Relock moved references weekly

**Actions Relock**
([`actions-relock.yaml`](../../.github/workflows/actions-relock.yaml)) looks
for the moved tags that verification misses. It runs every Friday at 17:00 UTC
and on a manual dispatch, re-resolves every locked reference, and tells a
maintainer which entries moved upstream. It is a scheduled maintenance workflow
outside the merge gate, and [Verification
Gates](../conventions/verification-gates.md#the-actions-relock-workflow) says
why. The [Actions workflow properties](#actions-workflow-properties) cover its
triggers, permissions and secret.

The `relock`, `propose` and `report` jobs are serialized by a concurrency group
that never cancels a run in progress: a second run would race the first one's
force-push of the proposal branch and could report the same drift in two
issues. A newer run waits, and replaces an older one that is still pending.

The `relock` job runs an action that downloads a binary at run time, so it
holds no secret and no write token. It fails when the run changes any file but
the lockfile. The `propose` and `report` jobs hold the write credentials and
never run that action. Each treats the artifact as untrusted bytes: it accepts
the artifact only as a lockfile in which nothing but the locked commits of
existing entries changed, and with each key that names a commit still locking
that commit. `collect-actions-relock.sh --compare` owns the exact rule. Each job
then builds its own list of changed entries, with their compare links, from the
two lockfiles and reads nothing else from the artifact.

### Expected results

- **Nothing moved.** `relock` succeeds and uploads nothing, `propose` is
  skipped, and `report` comments on and closes any open relock issue.
- **A reference moved.** `relock` uploads the relocked lockfile and `report`
  opens or updates the relock issue, which lists each moved entry with its
  upstream compare link and the local relock steps. With the optional token,
  `propose` also opens or updates a pull request from the
  `noissue-actions-relock` branch; without it, `propose` succeeds with a
  notice, and the issue tells a person to relock by hand.
- **The relock differs from the lockfile in more than commits.** A new entry, a
  changed key or a reordered line is not a moved tag. The `relock` job warns,
  `propose` refuses the file when it holds the token, and `report` opens or
  updates the issue with a generic body that lists no entries and then fails the
  run. Relock by hand and read the whole diff.

### The relock issue

There is one open issue for the branch the run is on, titled "Moved action refs
in actions.lock" and found by a hidden marker among the issues that
`github-actions[bot]` created, so renaming it does not detach it. A manual
dispatch on a branch other than the default branch gets its own issue, whose
title starts with `[<branch>] `, the branch name with each byte outside
`A-Za-z0-9._-` replaced by `-` and cut to 60 characters. Its
proposal branch is `noissue-actions-relock-` followed by that name and a
checksum of the exact branch name, so the run cannot replace the default
branch's proposal, and its pull request targets that branch. A new issue is
assigned to the repository owner, or to the login in the repository variable
`ACTIONS_RELOCK_ASSIGNEE` when it is set, and only when GitHub says that login
can be assigned; an update never assigns again, so a person's unassignment
stands. Every run that finds moved references rewrites the issue body, and a
comment announces a changed set of entries because editing a body notifies
nobody; put notes in comments. The first run that finds nothing moved closes the
issue, which can be a week after a relock pull request merges. A closed issue is
never reopened: closing it while references are still moved gets a new issue on
the next run.

Act on the issue as under [Read a lockfile diff](#read-a-lockfile-diff): relock
locally with `gh actions-lock --relock --no-onboard --no-narrow`, read the diff,
and open a pull request, or review and merge the relock pull request when there
is one.

### The failure notice

A scheduled run that fails is the notice: the run is red in the Actions tab, and
[GitHub sends the notification](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)
to the user who last modified the cron line of the workflow file. A failure is
not a moved tag. Read the failing job's log, where the scripts print the reason
as an error, before relocking.

### The 60-day inactivity rule

GitHub [disables scheduled workflows](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule)
in a public repository when no repository activity has occurred in 60 days.
Until a maintainer re-enables the workflow from its page in the Actions tab, no
relock runs and no issue reports drift, so after a quiet period check that
Actions Relock is enabled.

## The optional relock token

Only the `propose` job reads the repository secret
`ACTIONS_RELOCK_GITHUB_TOKEN`. The token is optional and is not created today.
Without it the workflow reports through the issue alone, which needs no secret.
With it, `propose` pushes the `noissue-actions-relock` branch with force,
because every run replaces it, and opens or updates one pull request. A token
that may push and manage pull requests is needed because the job token does not
start the workflows of a pull request it opens, so the pull request would show
none of its checks.

Creating the secret is a repository settings change that needs the
maintainer's own decision. The token must be able to push a branch and manage
pull requests in this repository and nothing else, and it must also be allowed to
change workflow files. The proposal commit changes
`.github/workflows/actions.lock`, and GitHub refuses a push with a personal
access token that touches `.github/workflows/` unless the token has the
`workflow` scope (a classic token) or the Workflows: write permission (a
fine-grained token). Confirm a first push with the token when it is created,
before relying on it.

When `propose` fails, the relock issue says that an expired or revoked token is
the likely cause. A token without the workflow permission is another cause, and
the failing job's log has GitHub's actual error.

## Action inventory properties

No test checks these. Every `uses:` in `.github/workflows/` and in a composite's
steps, however YAML spells the key:

- is a local composite, `$/.github/actions/<name>`, whose
  `[a-z0-9][a-z0-9-]*` name has an action file, or an exact `owner/repo@ref` of the table
  under [Select a reference](#select-a-reference), used where that table says;
- is never a `./` path, commit SHA, other tag, branch, `docker://` image or
  job-level `uses:`.

Every table entry is used.

## Composite action properties

No test checks these.

- **Steps.** `verify-actions-lock`: only `Verify Lockfile`, the verify action
  with no `with`, so it verifies every workflow. `relock-actions-lock`:
  `Relock Workflow Dependencies` (the verify action with only
  `args: --relock --no-onboard --no-narrow`), `Collect Relock Result` (`id:
collect`), `Upload Relock Result`. `propose-actions-relock`:
  `Download Relock Result`, `Propose Relock Pull Request` (`id: propose`).
  `report-actions-relock`: `Download Relock Result` (only if
  `inputs.changed == 'true'`), `Report Moved Action Refs`.
- **Scripts.** Each script step is `shell: bash` running
  `bash "$GITHUB_ACTION_PATH/<script>" relock-output`; no `run:` contains `${{`.
  The only action `propose` and `report` use is `actions/download-artifact@v4`.
- **Environment.** A script step's `env` holds exactly what the script's
  `--list-env` prints: nothing for collect, `GH_TOKEN` for propose, and for
  report `GH_TOKEN` plus each input as a variable (`PROPOSE_RESULT` for
  `propose-result`).
- **Artifact.** Relock uploads `relock-output` as `actions-relock` with
  `actions/upload-artifact@v4`, only when `steps.collect.outputs.changed` is
  `'true'`, with `if-no-files-found: error` and `overwrite: true` for reruns.
  Propose and report download that name into that directory.
- **Inputs and outputs.** Verify and relock take no input. Propose takes an
  optional `github-token`; report takes `changed` (required), `propose-result`,
  `propose-outcome`, `propose-pull-request` and `assignee`. Relock outputs only
  `changed`; propose outputs `outcome` and `pull-request`, each from its step.
- **Callers.** `actions-merge-checks.yaml` calls verify and
  `actions-relock.yaml` the others, passing only declared inputs and every
  required one.
- **Credentials.** None names `secrets.`. Relock holds no token, neither
  `github.token` nor the relock secret. Propose uses `inputs.github-token` once,
  as its script's `GH_TOKEN`, and never `github.token`. Report has no token or
  secret input and uses `github.token` once, as its script's `GH_TOKEN`.
- **Branch.** The propose script sets
  `default_proposal_branch=noissue-actions-relock`.

## Actions workflow properties

No test checks these.

- **Merge checks** (`actions-merge-checks.yaml`). Triggers are only
  `pull_request`, and `push` to `main`, both on `.github/workflows/**` and
  `.github/actions/**`. Permissions are `contents: read`. Its one job, on
  `ubuntu-latest` with a 15-minute timeout, has two steps: checkout with only
  `persist-credentials: false`, and the verify composite.
- **Relock triggers** (`actions-relock.yaml`). Only the schedule `0 17 * * 5`
  and `workflow_dispatch`; never `pull_request`, `pull_request_target` or
  `push`. Concurrency group `${{ github.workflow }}`, never cancelling a run.
- **Relock jobs.** Only `relock`, `propose` and `report`, each on
  `ubuntu-latest` with a 15-minute timeout and a checkout setting only
  `persist-credentials: false`. The workflow and each job have `contents: read`;
  only `report` adds `issues: write`.
- **Relock secret.** Only `propose` reads one, once:
  `secrets.ACTIONS_RELOCK_GITHUB_TOKEN`. No other job or top-level key names
  `secrets` in any form.
- **Nothing else runs relock.** No npm script, `merge-checks.yaml` step or hook
  under `.claude/hooks/` names `actions-relock`, a relock composite,
  `test-ci-log` or `ci-log.sh`; no npm script or hook reaches into
  `.github/actions/` or `.github/scripts/test-*`.
- **Emitted links.** Every `docs/` anchor the relock composites and `ci-log.sh`
  print, `_anchor=` assignments included, is a heading on this page.

## Why a locked commit is enough

`application-security` prefers a full commit SHA where immutable action
identity is required. Its concern is the identity the runner executes, not
where the SHA is written. For a locked workflow the runner uses the commit in the
lockfile, not whatever the tag points at when the job starts, and the entry
records the repository's owner and repository ids, so a repository that is
deleted and recreated under the same name does not match. A changed commit shows
as a lockfile diff that the maintainer reads. That gives the same immutable
selection and a visible review point without a SHA and a release label in every
workflow file.

That skill's other requirements stand unchanged: assess the action's job
exposure, and do not treat locking as proof of what the action later downloads.

## What the lockfile does not establish

- **Run-time downloads.** The Node distribution that `actions/setup-node`
  fetches, the Claude CLI and the marketplace plugin that
  `anthropics/claude-code-action` fetches, and the verify binary that
  `github/gh-actions-lock` fetches are not locked. A lockfile fixes the action
  code, not what it later downloads.
- **Reusable workflow calls.** A job-level `uses:` is not covered, which is why
  the [inventory](#action-inventory-properties) excludes it.
- **Trust in the publisher.** A locked commit is the commit a maintainer
  accepted, not a safe one. Reading the diff is the control.
- **Artifact and credential boundaries.** Checkout defaults to `github.token`
  and persisted Git credentials; the Claude review job disables checkout
  persistence. Artifact upload and download use runner runtime credentials.
  Locking the transport action does not admit the payload.
- **Runtime behavior.** Maintainers MUST label ref and source inspection as
  static evidence, not live CI success, verified secret provisioning, complete
  token-scope proof or exploit demonstration. A green check run establishes
  what it checked, not artifact provenance or complete supply-chain
  isolation.

## Install the extension

Locking and local verification need the `gh actions-lock` extension, pinned to
the version whose verify action the composite uses:

```bash
gh extension install github/gh-actions-lock --pin v0.5.1
```

Cloud agent sessions do not have it or install it at startup. A
change to a workflow reference from such a session cannot regenerate the
lockfile; hand the regeneration to a session or a maintainer that can, and say
so in the pull request. Keep the extension version equal to the `verify/v0.5.1`
tag in the composite action when either changes.
