---
type: Convention
title: CI Actions
description: How maintainers lock, update and verify the GitHub Actions this repository's workflows run, how the weekly relock reports moved references, and what the lockfile does and does not establish.
---

# CI Actions

Every workflow in this repository runs the commits recorded in a workflow
lockfile, `.github/workflows/actions.lock`, which `gh actions-lock` generates.
The workflow files name actions by version tag and the lockfile fixes each tag,
and every action it reaches in turn, to a commit. [Application Security's
supply-chain guidance](../../skills/application-security/references/supply-chain.md#ci-action-identity-and-exposure)
owns the identity and exposure judgment; this procedure records how maintainers
select, lock and verify this repository's references.
[Development Workflow](./development-workflow.md) and
[GitHub Delivery](./github-delivery.md) retain the approval and publication
gates.

GitHub's [workflow dependency lockfile](https://docs.github.com/en/actions/concepts/security/workflow-dependency-lockfiles)
documentation describes the mechanism. The repository's "Require lockfile"
Actions policy is turned on only after the v2 release reaches `main`, and
[#1113](https://github.com/axross/skills/issues/1113) records when it is and
how to turn it off. While it is off, a workflow missing from the lockfile
still starts and runs its actions unlocked;
[Actions Merge Checks](#verify-the-lockfile) is what flags it on its pull
request. A weekly workflow, [Actions Relock](#relock-moved-references-weekly),
reports locked references whose tag has moved upstream.

## Select a reference

A reference is a version tag in the workflow or composite action file, never a
commit SHA. It is the major tag where the publisher provides one, so a bump is
one line in the file and one regenerated lockfile entry, and an exact tag only
where the publisher provides none. Today that is only the verify action:
`github/gh-actions-lock` publishes no major tag for it, so its entry is
`verify/v0.5.1`, kept equal to the extension version below. A local composite
action is called as `$/.github/actions/<name>`, which the lockfile resolves
like any other reference; `./` paths are not used. These are the only accepted
references:

| Action                                                                            | Reference                              | Where it runs                                   |
| --------------------------------------------------------------------------------- | -------------------------------------- | ----------------------------------------------- |
| [actions/checkout](https://github.com/actions/checkout)                           | `actions/checkout@v4`                  | any workflow or composite action                |
| [actions/setup-node](https://github.com/actions/setup-node)                       | `actions/setup-node@v4`                | any workflow or composite action                |
| [actions/upload-artifact](https://github.com/actions/upload-artifact)             | `actions/upload-artifact@v4`           | any workflow or composite action                |
| [actions/download-artifact](https://github.com/actions/download-artifact)         | `actions/download-artifact@v4`         | any workflow or composite action                |
| [actions/github-script](https://github.com/actions/github-script)                 | `actions/github-script@v7`             | any workflow or composite action                |
| [anthropics/claude-code-action](https://github.com/anthropics/claude-code-action) | `anthropics/claude-code-action@v1`     | `claude-review.yaml` only                       |
| [github/gh-actions-lock](https://github.com/github/gh-actions-lock)               | `github/gh-actions-lock@verify/v0.5.1` | composite actions under `.github/actions/` only |

`tests/repository/action-pins.test.mjs` holds this inventory as exact
`owner/repo@ref` pairs and checks every workflow step and every composite
action's `runs.steps` against it. It rejects commit SHAs, exact patch tags
other than the verify entry, `./` paths, any other reference and a job-level
`uses:`, which calls a reusable workflow that the lockfile does not cover. It
also fails when this page omits an inventory entry. It checks the references as written; the lockfile, not this
test, fixes the commits.

Trust attaches to an action repository, not to every repository under a
similarly named account. Maintainers MUST assess an action before adding it to
the inventory and this table, and record the assessment here when the action
holds a secret or a token that can write.

- **`actions/*`.** Published by GitHub. Which credentials each job gives them
  is [bounded below](#what-the-lockfile-does-not-establish).
- **`anthropics/claude-code-action`.** Published by Anthropic and used only by
  the Claude review job, which holds the `CLAUDE_CODE_OAUTH_TOKEN` secret and
  `id-token: write`, from which the Claude GitHub App issues its own token.
  An advance of its commit gets the
  [closer reading](#advances-that-need-a-closer-reading). It runs
  `oven-sh/setup-bun`, which the lockfile records as a transitive entry.
  [Claude CI Reviewer Controls](./review-automation.md#requirements) cover the
  token, the permissions and the checks around the job.
- **`github/gh-actions-lock`.** Published by GitHub. It verifies, and in the
  relock job it re-resolves references and rewrites the lockfile in the
  runner's working tree only. The job that runs it has `contents: read`, a
  checkout that persists no credentials and no secret. The verify action
  downloads its binary at run time, which the lockfile does not cover.

Version tags in the files are not a claim of immutability. The lockfile is what
fixes the commit; see [why a locked commit is enough](#why-a-locked-commit-is-enough).

## Add, bump or re-lock a reference

Never edit the lockfile by hand. Generate it with the extension, after every
workflow or composite edit is done, with the commands in
[Development Setup](./development-setup.md#commands):

```bash
gh actions-lock --no-narrow
```

`--no-narrow` is required on every locking command. The plain command narrows a
newly pinned major tag such as `v4` to the exact patch tag that currently
resolves to the same commit, rewriting the workflow files and defeating the
one-line bump this procedure relies on.

- **Add an action.** Assess it, add its `owner/repo@ref` to the inventory in
  `tests/repository/action-pins.test.mjs` and to the table above with its
  assessment, use it in the workflow, and regenerate the lockfile.
- **Bump a reference.** Preserve the selected major unless the approved change
  calls for an upgrade. Review the release changes against this repository's
  inputs and the exposure of the jobs that run the action. Change the reference
  in the inventory, this table and every use together, then regenerate.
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
- **Add a workflow or a composite action.** Regenerate the lockfile. A workflow
  that is not in it is the case Actions Merge Checks flags.
- **After changing `.github/actions/**` or `.github/scripts/ci-log.sh`.** Run
  the contract test of each composite you changed, and the shell tests of the
  relock composites and the log helper, from
  [Development Setup](./development-setup.md#commands); no CI job runs them.

Run the documented format, lint and aggregate checks in
[Development Setup](./development-setup.md#commands). Publish through the
approved draft-PR and post-push review route, inspect actual PR checks, and
leave merge to the human. Scheduled and issue-comment workflows run their
default-branch versions until a change merges, so a pull request's checks do not
exercise a proposed reference for them. A manual dispatch or reviewer trigger
requires its own matching authorization.

## Read a lockfile diff

The maintainer reads every lockfile diff alone. [REVIEW.md](../../REVIEW.md)
tells the CI reviewer not to report lockfiles and generated files, so nothing in
review reads the commits.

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
a job in `claude-review.yaml`, `evaluation-dispatch.yaml` or the `propose` and
`report` jobs of `actions-relock.yaml` uses, since those jobs hold
`CLAUDE_CODE_OAUTH_TOKEN`, the optional relock token or write permissions.

## Verify the lockfile

**Actions Merge Checks** ([`actions-merge-checks.yaml`](../../.github/workflows/actions-merge-checks.yaml))
runs the `verify-actions-lock` composite, which runs `gh actions-lock --verify`
over every workflow. It is advisory and gates nothing; [Verification Gates](../conventions/verification-gates.md#the-actions-merge-checks)
says why. It runs on pull requests and on pushes to `main` that change
`.github/workflows/**` or `.github/actions/**`, with `contents: read`, no
persisted credentials and a concurrency group that cancels only superseded pull
request runs.

- **It catches** a `uses:` that changed, or a workflow or composite that was
  added, without a regenerated lockfile.
- **It catches** a locked commit that is no longer in its tag's upstream
  history, as after a force-moved tag, and, for an exact tag, a locked commit
  that is not the tag's own commit.
- **It misses** a stale commit behind a major tag that moved forward: such an
  entry still verifies, because verification checks the lockfile against the
  references as written. Re-lock to advance it, as above. It only warns about
  an entry for a workflow that was deleted.

The check reads the lockfile on the pull request head, so it cannot see a tag
that moves after merge. Locally, `gh actions-lock --verify` does the same.

## Relock moved references weekly

Verification misses a stale commit behind a major tag that moved forward, so
**Actions Relock** ([`actions-relock.yaml`](../../.github/workflows/actions-relock.yaml))
looks for them. It runs every Friday at 17:00 UTC and on a manual dispatch,
re-resolves every locked reference, and tells a maintainer which entries moved
upstream. It is a scheduled maintenance workflow outside the three gates, and
[Verification Gates](../conventions/verification-gates.md#the-actions-relock-workflow)
says why. It has no `pull_request`, `pull_request_target` or `push` trigger, and
no `npm` script, hook, gate registry entry or step of `merge-checks.yaml` runs
it or its shell tests; `tests/repository/actions-relock.test.mjs` checks both. A scheduled workflow runs the default branch's copy, so a pull
request does not exercise a change to it, and a manual dispatch needs its own
authorization.

The workflow has three jobs, each with a 15-minute timeout and serialized by a
concurrency group that never cancels a run in progress: a second run would
race the first one's force-push of the proposal branch and could report the
same drift in two issues. A newer run waits, and replaces an older one that is
still pending.

| Job       | Permissions                       | Secret                                                                      | What it does                                                                                                                           |
| --------- | --------------------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `relock`  | `contents: read`                  | none                                                                        | Runs the verify action with `--relock --no-onboard --no-narrow`, accepts a change to the lockfile only, and uploads it as an artifact. |
| `propose` | `contents: read`                  | the [optional token](#the-optional-relock-token), passed only to its script | Opens or updates a relock pull request when the lockfile changed and the token exists.                                                 |
| `report`  | `contents: read`, `issues: write` | none; the job's own token                                                   | Opens, updates or closes the relock issue.                                                                                             |

The trust split follows from what runs where. The `relock` job runs an
action that downloads and runs a binary at run time, so it holds no secret and
no write token, and it fails when the run changes any file other than the
lockfile. The `propose` and `report` jobs, which hold the write credentials,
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
title starts with `[<branch>] `, the branch name with each character outside
letters, digits, `.`, `_` and `-` replaced by `-` and cut to 60 characters. Its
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

The `propose` job reads the repository secret `ACTIONS_RELOCK_GITHUB_TOKEN`
and nothing else holds it; the workflow passes it to the composite's one script
step. The token is optional and is not created today. Without it the workflow
reports through the issue alone, which needs no secret. With it, `propose` pushes
the `noissue-actions-relock` branch with force, because every run replaces it,
and opens or updates one pull request. A token that may push and manage pull
requests is needed because the job token does not start the workflows of a pull
request it opens, so the pull request would show none of its checks.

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

## Why a locked commit is enough

The supply-chain guidance prefers a full commit SHA where immutable action
identity is required. Its concern is the identity the runner executes, not
where the SHA is written. For a locked workflow the runner uses the commit in the
lockfile, not whatever the tag points at when the job starts, and the entry
records the repository's owner and repository ids, so a repository that is
deleted and recreated under the same name does not match. A changed commit shows
as a lockfile diff that the maintainer reads. That gives the same immutable
selection and a visible review point without a SHA and a release label in every
workflow file.

The guidance's other requirements stand unchanged: assess the action's job
exposure, and do not treat locking as proof of what the action later downloads.

## What the lockfile does not establish

- **Run-time downloads.** The Node distribution that `actions/setup-node`
  fetches, the Claude CLI and the marketplace plugin that
  `anthropics/claude-code-action` fetches, and the verify binary that
  `github/gh-actions-lock` fetches are not locked. A lockfile fixes the action
  code, not what it later downloads.
- **Reusable workflow calls.** A job-level `uses:` is not covered, which is why
  the reference-policy test rejects it.
- **Trust in the publisher.** A locked commit is the commit a maintainer
  accepted, not a safe one. Reading the diff is the control.
- **Artifact and credential boundaries.** Checkout defaults to `github.token`
  and persisted Git credentials; the Claude review job disables checkout
  persistence. Artifact upload and download use runner runtime credentials, and
  evaluation's `permissions: {}` jobs can produce artifacts consumed by the
  write-enabled `land` job. Locking the transport action does not admit the
  payload.
- **Runtime behavior.** Maintainers MUST label ref and source inspection as
  static evidence, not live CI success, verified secret provisioning, complete
  token-scope proof or exploit demonstration. A green repository suite
  establishes its checked contracts, not artifact provenance or complete
  supply-chain isolation.

## Install the extension

Locking and local verification need the `gh actions-lock` extension, pinned to
the version whose verify action the composite uses:

```bash
gh extension install github/gh-actions-lock --pin v0.5.1
```

Cloud agent sessions do not have it, and their startup does not install it. A
change to a workflow reference from such a session cannot regenerate the
lockfile; hand the regeneration to a session or a maintainer that can, and say
so in the pull request. Keep the extension version equal to the `verify/v0.5.1`
tag in the composite action when either changes.
