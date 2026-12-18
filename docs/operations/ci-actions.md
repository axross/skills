---
type: Convention
title: CI Actions
description: How maintainers lock, update and verify the GitHub Actions this repository's workflows run, and what the lockfile does and does not establish.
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
request.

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
  An advance of its commit gets the closer reading
  [below](#read-a-lockfile-diff). It runs `oven-sh/setup-bun`, which the
  lockfile records as a transitive entry.
  [Claude CI Reviewer Controls](./review-automation.md#requirements) cover the
  token, the permissions and the checks around the job.
- **`github/gh-actions-lock`.** Published by GitHub. It only verifies: the job
  that runs it has `contents: read`, a checkout that persists no credentials and
  no secret. The verify action downloads its binary at run time, which the
  lockfile does not cover.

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
  `gh actions-lock --relock --no-narrow`, which re-resolves every reference and
  advances each moved one to its current commit, then read the diff.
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
- **After changing `.github/actions/**`.** Run the composite's contract test
  from [Development Setup](./development-setup.md#commands); no CI job runs it.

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
- Read more closely when the action runs in a job that holds a secret or a
  token that can write. That is `anthropics/claude-code-action` and the
  `oven-sh/setup-bun` entry under its `uses:`, and any `actions/*` entry that a
  job in `claude-review.yaml` or `evaluation-dispatch.yaml` uses, since those
  workflows' jobs hold `CLAUDE_CODE_OAUTH_TOKEN` or write permissions.
- A transitive entry is a dependency of an action, not something a workflow
  names. A new or changed one needs the same reading as a direct entry.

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
