---
type: Convention
title: Verification Gates
description: The merge gate and the four places that state it, the advisory and maintenance workflows outside it, and the traps a change to any of them can fall into.
---

# Verification Gates

This repository has one **merge gate**, a check that blocks a pull request: the
Prettier format check. Three workflows sit outside it:
[The Actions Merge Checks](#the-actions-merge-checks),
[The Actions Relock Workflow](#the-actions-relock-workflow) and
[The Claude Review Workflow](#the-claude-review-workflow). A new check is a
merge gate, a reporting tool or a scheduled audit, as the
[Glossary](../glossary.md) defines them, or an advisory check, which reports on
a pull request and blocks nothing. A reporting tool also belongs to no npm
script and no hook. A check that does not gate needs a stated reason.

## The Enforced-Gate Set Lives in Four Places

`package.json`'s scripts, `.github/workflows/merge-checks.yaml`, [Development
Setup](../operations/development-setup.md#commands)'s commands table and
`REVIEW.md`'s do-not-report list all state the same enforced-gate set, and all
four MUST agree. Nothing ties the four together mechanically, so changing the
gate set means editing all four by hand, and a reviewer's job is to check that a
change did.

Cold merge-check jobs MUST prepare dependencies with `npm ci` before their gate.
A manifest and lockfile mismatch then fails instead of repairing the committed
lockfile before verification. The existing `cache: npm` reuses downloaded
package content, not an installed `node_modules` tree, so that cache does not
weaken the frozen install. No check enforces the `npm ci` rule, so a reviewer
checks it.

Warm agent startup is a different boundary: SessionStart retains `npm install`
for dependency reuse, and orb setup skips an unchanged warm restore. Replacing
these with `npm ci` would discard cached `node_modules`, not improve the cold
gate. [Agent Sessions](../operations/agent-sessions.md) owns those lifecycle
paths; [Development Setup](../operations/development-setup.md#commands) defines
both dependency commands.

`merge-checks.yaml` excludes no path from the gate. An exclusion added to it
MUST NOT key on a branch name: on a `pull_request` trigger, `branches` and
`branches-ignore` filter the base branch, and a head branch name is a public
string anyone could adopt to skip the gate. Key it on the changed paths. A
skipped workflow reports no status, so if the check is a required status check,
the exclusion MUST be a job-level `if:`, which still reports. Such an `if:`
cannot read the changed paths, so an earlier job computes them, and the gate
MUST still run when that job fails. No check enforces these rules, so a reviewer
checks them.

## The Actions Merge Checks

[`actions-merge-checks.yaml`](../../.github/workflows/actions-merge-checks.yaml)
runs `gh actions-lock --verify` through the local
[`verify-actions-lock`](../../.github/actions/verify-actions-lock/action.yml)
composite action and reports whether the workflow lockfile matches every
workflow. It is an advisory check: it is not in `merge-checks.yaml`, so it
blocks nothing; it is not in the four-place enforced set above; its workflow is
path-filtered to `.github/workflows/**` and `.github/actions/**`, so it cannot
be a required status check; and it is not an npm script.
[CI Actions](../operations/ci-actions.md#verify-the-lockfile) owns what it
catches, what it misses and the local command.

`REVIEW.md`'s do-not-report list does not cover it, so a reviewer reports a
change that breaks the workflow or the composite. No test checks either, so a
reviewer also checks the [listed properties](../../REVIEW.md#listed-properties),
and such a change gets human review as CI infrastructure.

## The Actions Relock Workflow

[`actions-relock.yaml`](../../.github/workflows/actions-relock.yaml) re-resolves
the locked action references every Friday and reports the ones whose tag moved
upstream. It is a scheduled maintenance workflow, not a check on a change: it
runs only on a schedule or a manual dispatch, against already-merged text, so it
is not a merge gate and cannot be a required status check. It is not a scheduled
audit either. An audit only reads, and its failure is the finding; this
workflow's `report` job holds `issues: write` to open, update and close one
issue, so its token is not read-only.

Its other jobs hold less. `relock` has `contents: read` and no secret, and
`propose` is the only job that reads a secret, the optional relock token,
passed to its script.
[CI Actions](../operations/ci-actions.md#relock-moved-references-weekly) owns the
jobs, the expected results, the failure notice and the shell tests. CI runs none
of those tests.

The workflow MUST NOT gain a `pull_request`, `pull_request_target` or `push`
trigger, for two different reasons. A `pull_request` or `push` run uses the copy
of the workflow in the commit that triggered it, which the author of that
commit can edit, so a change could rewrite the `report` job and the `propose`
job and run the edit with their write token and the relock token. A
`pull_request_target` run uses the base branch's copy, which the pull request
cannot edit, but it runs with a write token and secrets while the pull request's
head is untrusted content that the workflow could be pointed at. No check
enforces this, and none stops an npm script from running the workflow or its
shell tests. A reviewer checks the
[Actions workflow properties](../operations/ci-actions.md#actions-workflow-properties).

## The Claude Review Workflow

[`claude-review.yaml`](../../.github/workflows/claude-review.yaml) runs a
reviewer on request and checks nothing itself.
[Claude CI Reviewer Controls](../operations/review-automation.md) owns it. No
test checks it, so a change to it gets human review as CI and secret-handling
infrastructure, and a reviewer checks its
[properties](../operations/review-automation.md#review-workflow-properties).

## The Naive-Directory-Walk Trap

`.claude/skills/` is a directory of symlinks, and `Dirent.isDirectory()` is
**false** for a symlink pointing at a directory, so code that filters directory
entries on it sees an empty root. An empty root is exactly what a passing,
checked-nothing run looks like: `All 0 skill(s) passed` or `no drift` reads
identically to a real pass. Anything that walks a skill root MUST stat through
the link instead of filtering on `isDirectory()`, or it silently checks nothing
rather than failing loudly.
