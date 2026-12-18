---
type: Convention
title: Verification Gates
description: Criteria for merge gates, advisory reports and scheduled audits, the checks and the maintenance workflow that sit outside them, and where each is enforced.
---

# Verification Gates

Apart from two advisory checks and one maintenance workflow, a check on this
repository is exactly one of three things: a **merge gate** that blocks a pull
request, a **reporting tool** that never blocks anything, or a **scheduled
audit** that can fail but runs only against already-merged text.
`docs/glossary.md` defines all three; this document states which is which here,
why the boundary sits where it does, and the traps a change to any of them can
fall into. Three things sit outside the three, and
[The Review-Workflow Check](#the-review-workflow-check),
[The Actions Merge Checks](#the-actions-merge-checks) and
[The Actions Relock Workflow](#the-actions-relock-workflow) say why.

## The Enforced-Gate Set Lives in Four Places

`package.json`'s `check` chain, `.github/workflows/merge-checks.yaml`,
[Development Setup](../operations/development-setup.md#commands)'s commands
table, and `REVIEW.md`'s do-not-report list all state the same enforced-gate
set, and all four MUST agree — this document does not restate that set itself;
that commands table is the one place it is enumerated. Two of the four are tied
together mechanically:
`tests/repository/gate-consistency.test.mjs` compares the scripts
`merge-checks.yaml` runs against `package.json`'s `check` chain and fails on a
mismatch. The other two copies are tied to nothing. Changing the gate set
therefore means editing all four by hand, and a reviewer's job is to check
that a change did.

`vitest.config.mjs` is part of the same fragility one level down: every gate
folded inside `npm test` runs through it, so a small mismatch there breaks the
verification gate outright rather than one test file.

The `skill-markdownlint` gate in the suite declares `skills` and
`.agents/skills` as separate collections, with corpus measurements and
the repository's standard rules. A passing run accounts for the checked paths
and collection membership of each root. The full-tree installed-copy comparison
and the offline link check across repository Markdown run separately.
For the legacy-to-current ownership map and the behavior differences
verified at cutover, see [Skill Validator Migration](../operations/skill-validator-migration.md).

Cold merge-check jobs MUST prepare dependencies with `npm ci`, as the
evaluation aggregation job already does. A manifest/lockfile mismatch fails
instead of repairing the committed lockfile before verification. The existing
`cache: npm` reuses downloaded package content, not an installed `node_modules`
tree, so that cache does not weaken the frozen install. Gate-consistency also
checks that each cold job installs before running its gate.

Warm agent startup is a different boundary: SessionStart retains `npm install`
for dependency reuse, and orb setup skips an unchanged warm restore. Replacing
these with `npm ci` would discard cached `node_modules`, not improve the cold
gate. [Agent Sessions](../operations/agent-sessions.md) owns those lifecycle
paths; [Development Setup](../operations/development-setup.md#commands) defines both
dependency commands.

## The Measurement Pull Request's Exclusion

`merge-checks.yaml`'s `pull_request` trigger excludes
`tools/evaluation/measurements/**` by `paths-ignore`. That exclusion MUST NOT
key on branch name instead: GitHub does not even offer that lever — on a
`pull_request` trigger, `branches` and `branches-ignore` filter the _base_
branch, never the head — and a path is the better signal regardless, since a
branch name is a public string any contributor could adopt to skip every gate,
where a path is a fact about what the pull request actually changes. The two
platform behaviours this section leans on are GitHub's, not this project's, so
read them at the source rather than here: [events that trigger
workflows](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows)
for the filters, and [GITHUB_TOKEN](https://docs.github.com/en/actions/concepts/security/github_token)
for what a token-authored pull request does to a trigger.

The pull request this excludes is opened under `GITHUB_TOKEN`, by
`evaluation-dispatch.yaml`'s `land` job (see [Evaluation
Dispatch](../operations/evaluation-dispatch.md)). A `pull_request` opened under
`GITHUB_TOKEN` does create workflow runs, but GitHub holds them in an
approval-required state that nobody here approves, so this exclusion held true
by accident of platform behaviour before `paths-ignore` made it declared — a
future change to that platform behaviour can no longer silently move which gate
is responsible for measurement data.

Measurement data is rerouted, not left unchecked: `land` runs `npm run check`
before it commits, and `merge-checks.yaml`'s `push` trigger — which carries no
`paths-ignore` of its own — runs the same three gates again once the pull
request merges. Ordinary code is checked by the `pull_request` trigger, as
usual; nothing is checked by neither. The exclusion adds no `run:` line of its
own, so it carries none of the gate-consistency coupling the previous section
states.

A skipped _workflow_ reports no status at all. If these three checks ever
become required status checks on the default branch, this exclusion MUST move
from the trigger to a job-level `if:` — keyed on both the branch prefix and the
`github-actions[bot]` author — because a skipped _job_ still reports and
satisfies a required check, where a skipped workflow does not.
`tests/repository/reporting-tools.test.mjs` asserts the exclusion's current
shape.

## Gate, Report, or Scheduled Audit

A **merge gate** blocks a pull request and can say a change is wrong — a yes
or no. A **reporting tool** produces a number, a ranking, or a routing outcome
and never fails; it belongs to no gate, no npm script, and no hook, so running
one is a deliberate act rather than a side effect of proposing a change. A
**scheduled audit** only reads and can fail, and it runs from a schedule against
already-merged text rather than against a proposed change.

A check earns reporting-tool or scheduled-audit status for a stated reason,
never by default — each of the four below states its own.

## The Three Reporting Tools

This repository ships the <!-- count:first-reporting-tool-ordinal -->twelfth<!-- /count -->, the <!-- count:second-reporting-tool-ordinal -->thirteenth<!-- /count -->, and the <!-- count:third-reporting-tool-ordinal -->fourteenth<!-- /count --> scripts that report instead of judging. None belongs to a gate, an npm script, or a
hook, and `tests/repository/reporting-tools.test.mjs` keeps all three out of
the enforced set on purpose, so wiring any of them into a gate has to be a
deliberate act that breaks a test first.

### `report-obligation-burden.mjs`

Answers "how many rules is an agent holding right now?" — the concurrent
RFC-2119 obligation count across a set of skills, as a **range**: the floor
those skills cost with only their `SKILL.md` bodies read, and the ceiling once
every `references/*.md` is read too.

```bash
node scripts/report-obligation-burden.mjs --mandated
node scripts/report-obligation-burden.mjs --help
```

Pass skills by path, by name, or via `--mandated` for the three cumulative
tiers of a human-facing driver under the project entry in `AGENTS.md`:
Professional Behavior, then Software Development for project work, then Loop
Engineering and Multiagent Orchestration for changes. A delegated assignment
has its own applicable set. Use explicit names to measure that set. The burden
and duplication reports both read guideline obligations
through [guidelines.mjs](../../skills/agent-skill-authoring/scripts/guidelines.mjs).

It defines **no threshold** and never fails: it exits 0 on every valid
invocation however large the numbers. There is no evidence for a defensible
limit in this skill corpus yet, and a threshold nobody can defend becomes
either a rule people route around or a warning people stop reading.

### Skill evaluation, as a reporting tool

[Skill Evaluation](../specs/skill-evaluation.md) measures how a skill changes
what an agent does in a project and whether the agent reaches for the skill.
The results are advisory. Probe outcomes vary between runs, each live probe
costs money, and reasoning judgments need a credential unavailable to a
fork's pull request. These properties rule out running live measurements as
a merge gate. The instrument's own deterministic checks still run in the test
suite.

Use the [evaluation guides](../evaluation/index.md) to run a measurement or
interpret an incomplete result. A refusal on the planned probe count is itself
a finding. Review the selected scenarios, conditions and repetitions before
changing the limit.

### `report-skill-duplication.mjs`

Answers "which rule is stated in more than one skill?" — a cross-skill
comparison outside the document-level format rules.

```bash
node scripts/report-skill-duplication.mjs
node scripts/report-skill-duplication.mjs --help
```

Two rules are compared as sets of content words, cross-skill only, and every
pair above the similarity floor is listed with both `file:line` sites and both
rules in full.

Its reason for never gating is the strongest of the three, and it is not a
missing threshold: **the defect is not decidable from the text.** The Portable
Source Exception lets a self-contained distributable skill restate a rule
another skill owns, and every skill here is distributable — so two identical
bullets may be one rule with two sources of truth (Major, per
`REVIEW.md`'s severity floors) or a portable skill correctly standing on its
own. Only intent separates them, and intent is not in the skill corpus. The
ranking is a place to look; a human decides.

## The Scheduled Audit

`link-freshness/check.mjs` answers "do the URLs this repository cites still
resolve?" — a question nothing else here asks, because `check-links.mjs`
resolves relative `.md` targets on disk and ignores `http(s)://` entirely. It
exists because the vendor skills are moving off reproduced option tables and
onto a link plus the non-obvious caveat, which trades a table that goes stale
**visibly** for a link that rots **silently**.

```bash
node skills/agent-skill-authoring/scripts/link-freshness/check.mjs --dry-run
node skills/agent-skill-authoring/scripts/link-freshness/check.mjs --help
```

**Only a link confirmed dead fails it** — a 404 or 410 that survives a retry.
A host that rate-limits, blocks datacentre egress, or times out is reported as
`unverifiable` and never affects the outcome, and a permanent redirect is
reported as `moved` without failing. This repository cites roughly 80 hosts,
several of which refuse CI traffic by policy, and an audit that went red
whenever a publisher throttled a runner would be red most weeks.

It ships inside `agent-skill-authoring` rather than at this repository's root:
the rot it catches is a rot in cited skill prose, which is that skill's
subject. What cannot travel with the skill is this repository's wiring, so the
skill states the schedule-only, never-`pull_request` rule as a `MUST NOT` of
its own — a consuming project inherits the argument, not just the code.

### The Scheduled Audit's Never-`pull_request` Rule

`link-freshness.yaml` MUST NOT gain a `pull_request` trigger, and MUST NOT have
its token broadened beyond read-only. It dereferences every URL in the tree —
triggered by a pull request, it would dereference URLs an outside contributor
just wrote. Scheduled, it only ever probes
text already merged. `tests/repository/scheduled-audit-tools.test.mjs` holds
all of that mechanically — the trigger shape, the read-only token, and its
absence from every gate, npm script, and hook.

Being merged makes a URL reviewed; it does not make the **host** honest, so
the audit follows redirects by hand and re-validates every hop — the first
included — against `address-guard.mjs`, which refuses loopback, RFC 1918,
carrier-grade NAT, link-local (`169.254.169.254`), and their IPv6 and
IPv4-mapped equivalents. A refused hop is reported as `unverifiable` and does
not fail the run; `address-guard.mjs` also states the DNS-rebinding window the
check does not close, and why the residual risk is bounded to blind
reachability probing.

Because scheduled workflows run only from the default branch, the audit does
not run on the pull request that changes it. `--dry-run` is the offline
preview, and it is what `npm test` exercises — no test in this repository
probes a live URL.

## The Review-Workflow Check

`node --test .github/scripts/tests/test-claude-review.mjs` checks the Claude
CI review workflow. It is none of the three kinds: it is not in
`merge-checks.yaml`, so it blocks nothing; it is not in the four-place enforced
set above, so no document enumerates it as a gate; its workflow,
[`review-workflow-check.yaml`](../../.github/workflows/review-workflow-check.yaml),
is path-filtered, so it cannot be a required status check; and it is not an npm
script or part of `npm test`. It is an advisory check.
[Claude CI Reviewer Controls](../operations/review-automation.md#check-the-review-workflow)
owns how it runs, what it checks and what it does not establish, and
[Development Setup](../operations/development-setup.md#commands) lists it as a
non-gate command.

`REVIEW.md`'s do-not-report list does not cover it, so a reviewer reports a
change that breaks it. A pull request can edit the check, so a change to the
review workflow or its scripts gets human review as CI and secret-handling
infrastructure.

## The Actions Merge Checks

[`actions-merge-checks.yaml`](../../.github/workflows/actions-merge-checks.yaml)
runs `gh actions-lock --verify` through the local
[`verify-actions-lock`](../../.github/actions/verify-actions-lock/action.yml)
composite action and reports whether the workflow lockfile matches every
workflow. It is the second check outside the three kinds, and it is an advisory
check: it is not in `merge-checks.yaml`, so it blocks nothing; it is not in the
four-place enforced set above; its workflow is path-filtered to
`.github/workflows/**` and `.github/actions/**`, so it cannot be a required
status check; and it is not an npm script or part of `npm test`.
[CI Actions](../operations/ci-actions.md#verify-the-lockfile) owns what it
catches and what it misses, and [Development Setup](../operations/development-setup.md#commands)
lists its local equivalents, `gh actions-lock --verify` and the composite
action's contract test, as non-gate commands. That contract test runs nowhere
in CI, so a change to the composite is checked only by a local run.

`REVIEW.md`'s do-not-report list covers the lockfile's content, not this check's
workflow, so a reviewer reports a change that breaks the workflow or the
composite. A pull request can edit the check, so such a change gets human review
as CI infrastructure.

## The Actions Relock Workflow

[`actions-relock.yaml`](../../.github/workflows/actions-relock.yaml) re-resolves
the locked action references every Friday and reports the ones whose tag moved
upstream. It is the third thing outside the three kinds, and it is a scheduled
maintenance workflow, not a check on a change: it runs only on a schedule or a
manual dispatch, against already-merged text, so it is not a merge gate and
cannot be a required status check. It is not one of the scheduled audits either.
An audit only reads, and its failure is the finding; this workflow's `report`
job holds `issues: write` to open, update and close one issue, so it joins no
audit registry and its token is not read-only.

Its other jobs hold less. `relock` has `contents: read` and no secret, and
`propose` is the only job that reads a secret, the optional relock token,
passed to its script.
[CI Actions](../operations/ci-actions.md#relock-moved-references-weekly) owns the
jobs, the expected results and the failure notice, and
[Development Setup](../operations/development-setup.md#commands) lists the
workflow's composite contract tests and shell tests as non-gate commands. They
run nowhere in CI, so a change to the workflow, its composites or the log helper
is checked only by a local run.

The workflow MUST NOT gain a `pull_request`, `pull_request_target` or `push`
trigger, for two different reasons. A `pull_request` or `push` run uses the copy
of the workflow in the commit that triggered it, which the author of that
commit can edit, so a change could rewrite the `report` job and the `propose`
job and run the edit with their write token and the relock token. A
`pull_request_target` run uses the base branch's copy, which the pull request
cannot edit, but it runs with a write token and secrets while the pull request's
head is untrusted content that the workflow could be pointed at.
`tests/repository/actions-relock.test.mjs` holds that mechanically, and also
that no `npm` script runs the workflow or its shell tests.

## The Naive-Directory-Walk Trap

`.claude/skills/` is a directory of symlinks, and `Dirent.isDirectory()` is
**false** for a symlink pointing at a directory — so code that filters
directory entries on it sees an empty root. An empty root is exactly what a
passing, checked-nothing run looks like: `All 0 skill(s) passed` or `no drift`
reads identically to a real pass. Every enumeration in this repository stats
through the link instead of filtering on `isDirectory()`, and anything new
that walks a skill root MUST do the same — otherwise it silently checks
nothing rather than failing loudly.
