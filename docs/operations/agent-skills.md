---
type: Procedure
title: Agent Skills
description: Install and refresh distributed skills, check discovery, source identity and active content across hosts, and register adopted deviations from a skill rule or from this repository's process documents.
---

# Agent Skills

Installing and refreshing a skill in this repository, checking discovery in
Codex and Claude Code, inspecting the active source and content in Claude Code
and Amp, and keeping the register of departures that the maintainer adopted,
from a skill rule or from this repository's own process documents.
[Directory Structure](../conventions/directory-structure.md)
covers where the source and the two installed roots live;
[agent-skill-management](../../skills/agent-skill-management/SKILL.md) covers
the general lifecycle and evidence model these host procedures apply.

For an installed-rule finding or a bounded project exception, use management's
[installed-rule change guidance](../../skills/agent-skill-management/references/installed-rule-changes.md).
It distinguishes local conventions, approved deviations, and upstream proposals.
This operation keeps the [register](#register) of adopted deviations in that
guidance's format, and adds no exception policy of its own.

## Installing and Refreshing

Regenerate `.agents/skills/` from the source under `skills/` with the
`vercel-labs/skills` CLI. `skills@1.7.6` is the version that writes this
repository's `skills-lock.json`; a plain `npx skills` resolves the registry's
latest release, whose refresh rewrites every hash and the lockfile schema
(observed with 1.9.0), so every command here names the version:

```bash
npx --yes skills@1.7.6 add ./skills --agent codex --skill '*' --yes
```

For a targeted refresh, replace `'*'` with the intended skill name. For example:

```bash
npx --yes skills@1.7.6 add ./skills --agent codex --skill agent-skill-management --yes
```

Inspect the installer summary and generated diff before committing. A targeted
refresh MUST NOT become a bulk update or unrelated lockfile cleanup.

The CLI copies rather than symlinks when the source is a local path —
`--copy`'s "instead of symlinking" in the CLI's own help text governs a
remote or `node_modules`-mediated install, not this one — so
`.claude/skills/<name>` is not written by this command. Those links are made
once and simply kept:

```bash
for d in .agents/skills/*/; do
  n=$(basename "$d")
  ln -sfn "../../.agents/skills/$n" ".claude/skills/$n"
done
```

Commit both roots and `skills-lock.json` alongside the source in the same
change — they are tracked artifacts, not build output to leave uncommitted.

## Keeping the Symlink Root in Step

Claude Code's `.claude/skills/` root contains <!-- count:claude-skill-symlinks -->34<!-- /count -->
symlinks into `.agents/skills/`. Claude Code follows each skill directory link
to its `SKILL.md`; the installed bytes remain in one root.

A skill added or removed needs the corresponding `.claude/skills/<name>` link
added or removed with it; the installed-copy check
(`skills/agent-skill-management/scripts/check-installed-copies.mjs`) fails on
either half being missed on its own.

## Check discovery in Codex and Claude Code

Apply [the management evidence model](../../skills/agent-skill-management/references/active-loading.md)
using the current host's inspection route. Codex and Claude Code expose these
discovery checks in a fresh session:

- **Codex** — run `/skills` and inspect the listing and any context-budget
  warnings, not only names.
- **Claude Code** — run `/context` and inspect the skills listed there.

A catalog listing establishes discovery. To check what Claude Code delivered,
inspect a native activation in the actor that needed the skill. Active loading
in Codex remains unverified by the listing.

## Diagnose a same-name skill in Claude Code

1. Record the Claude Code version and consult its [skill location and precedence
   rules](https://code.claude.com/docs/en/skills#where-skills-live).
   Among ordinary enterprise, personal and project roots the documented order is
   enterprise, then personal, then project. A same-name personal install can
   therefore mask a project pin. Plugin-qualified names have a distinct scope.
2. Identify the intended source revision. Compare its body and applicable
   references with the project installation, inspect the relevant
   `skills-lock.json` entry and compare any same-name personal candidate.
   Resolve symlinks before calling two paths different roots.
3. In a fresh session, inspect the intended actor's skill activation and its
   returned `Base directory for this skill:` line where available. Compare the
   resolved directory and the delivered body independently against the declared
   source and expected content. Check delivery of any applicable reference
   separately before relying on its revision. A parent's activation, a
   successful file read or the lockfile hash alone leaves native selection in
   a child unknown.
4. Choose the effective source for the deployment. A project-owned pin can
   govern after the owner resolves a competing personal install. If the
   personal copy is intentional, synchronize its contents with the pin and
   record that the personal root wins. Inspect fresh actor evidence again
   after an authorized change. Record the unchanged-content baseline
   in the comparison before changing the skill, then compare the new
   revision at the same effective level.

Apply these controls to an isolated fixture with identifiable revisions. They
describe expected observations; a fixture cannot qualify a live host.

| Expected test input                       | Source observation                | Content observation                                  |
| ----------------------------------------- | --------------------------------- | ---------------------------------------------------- |
| Expected root and current body delivered  | Matches after resolving any alias | Matches expected body                                |
| A different same-name root wins           | Different resolved root           | Compare independently; synchronized copies can match |
| Expected root but previous body delivered | Matches                           | Stale                                                |
| Catalog or disk inventory only            | Active selection unknown          | Delivery unknown                                     |

A visible base directory with no observable body qualifies only the source.
Keep missing actor, reference or delivery evidence unknown. For an adopter
comparison, retain private paths and transcripts locally and share the result
and its limits in aggregate.

## Verify Amp's selected source and content

Use [Amp's skill documentation](https://ampcode.com/docs/customize/skills)
and check the active session's tool contracts. A child session can expose
different tools from its parent.

Consult the linked documentation for Amp's current precedence when diagnosing
a collision. A local global skill can mask this project.
The `.claude/skills/` name is not a compatibility defect; this repository's
links resolve to the existing `.agents/skills/` content.

After an authorized refresh, verify the intended skill in the active thread:

1. Record the expected source path and a distinguishing passage from the updated
   body. Compare the installed files against source and inspect the lockfile
   diff. For `agent-skill-management`, the installed root is
   `.agents/skills/agent-skill-management`; the `.claude/skills/` link resolves
   there too.
2. Ask Amp to list the available skills and where each came from. For a separate
   shell inventory, use `amp skills list --json`; that inventory does not prove
   the existing thread's state.
3. Use the active thread's `reload_skills` tool. It rescans local directories and
   refreshes server-managed skills. Running `amp skills list` in a shell does
   **not** reload the thread.
4. Invoke the intended skill with the thread's skill-loading tool. Compare the
   returned base directory and body with the expected source and distinguishing
   passage recorded in step 1 for this refresh.
5. Evaluate the returned evidence using the management model linked above.

When the result is missing or unexpected, diagnose before changing files:

- Inspect same-name sources and symlink targets; different path strings can
  resolve to the same content. Identify the actual selected source rather than
  treating every alias as a collision.
- Check `amp.skills.disableClaudeCodeSkills` when only a Claude-compatible
  location is missing. Disabled compatibility discovery does not disable this
  repository's `.agents/skills/` root and does not justify adding another tree.
- Check broken links, source access, and metadata diagnostics separately. Keep
  standard metadata rules with skill authoring. For host extensions, consult
  the active host's documentation rather than removing another host's fields
  merely because Amp does not use them.
- Treat plugin-bundled names such as `<plugin-name>:<skill-name>` as qualified
  names, not bare-name collisions. Do not change plugin registration to repair
  this library's installation.

## Exercise failure cases without changing global skills

Run this matrix when changing the host integration or the loading evidence
model. An ordinary skill-content refresh uses the applicable host procedure
above and does not require this matrix.

Use an isolated test installation and distinct body passages to distinguish
the expected and unexpected sources. Do not edit personal/global skills or
settings for a test without authorization. Exercise the following cases through
the available host, recording its scope separately from static walkthroughs:

| Case                                                | Expected observation                                                              |
| --------------------------------------------------- | --------------------------------------------------------------------------------- |
| Install passes, another same-name source wins       | Installation passes; active source mismatch                                       |
| Disk changes while the session retains the old body | Source agreement passes; active body remains stale until reload and re-invocation |
| Compatibility discovery is disabled                 | Claude-compatible candidate absent; no duplicate tree created                     |
| Source or load evidence is hidden                   | Active verification unavailable, not success                                      |

If an isolated host run is unavailable, record the unexecuted case and its
residual risk. A fixture or walkthrough cannot prove the live host's precedence
or reload behavior.

## When `npx skills` Fails to Resolve

In some environments — a fresh container with no local install, or a stale
npx cache — a bare `npx skills …` aborts with
`npm error could not determine executable to run`, which reads like a broken
command rather than a resolution failure. The commands above name
`skills@1.7.6`, the version recorded for this repository's lockfile, so run them
as written.

If `npx --yes skills@1.7.6 …` itself fails to resolve, report the failure and
what was tried. Do not substitute `skills@latest`: its refresh can rewrite the
lockfile, as [Installing and Refreshing](#installing-and-refreshing) records, so
moving to it is a deliberate, separately scoped change rather than a fallback.

## Register

This register lists the departures that this repository's maintainer adopted,
from a skill rule or from this repository's own process documents. Each entry follows management's
[deviation register format](../../skills/agent-skill-management/references/installed-rule-changes.md#deviation-register).
It names the rule by its heading path and the commit the rule was re-read at,
a counterexample, what this repository does instead, why, the scope, the
adoption evidence, and when to reassess it. An entry does not quote the skill,
because the skill's text changes with each refresh.

The rebuild entries record departures from this repository's own process
documents as well as from skill rules. Their provenance is the maintainer's
decision in the plan approval of
[#1114](https://github.com/axross/skills/issues/1114), the v2 rebuild. They use
the same fields. Each names the maintainer's merge of the pull request resolving
[#1116](https://github.com/axross/skills/issues/1116) as its adoption evidence
and takes effect only from that merge. An entry records a departure and grants
no operation: #1114's recorded Authorization authorizes the operations. The
rebuild's changes are named as in
[`REVIEW.md`](../../REVIEW.md#v2-rebuild-pull-requests): C1-0 (the interim
standard), C1′ and C1″ (the charter, catalog and later amendments in
`CONTRIBUTING.md`), C2 (the tooling reduction already on `v2`), step 8 (the
charter cleanup), step 9 (the entry and process update) and step 10 (the
release).

The register is not exhaustive. This repository has not audited its other
documents for departures from a skill rule or a process document, and declaring the register
exhaustive without that audit would turn every unlisted departure into a
finding. A departure no entry lists is judged under the validity rules in
management's [installed-rule change guidance](../../skills/agent-skill-management/references/installed-rule-changes.md#distinguish-addition-exception-and-proposal),
not reported for being unlisted.

Adoption evidence follows management's
[installed-rule change guidance](../../skills/agent-skill-management/references/installed-rule-changes.md#distinguish-addition-exception-and-proposal).
In Claude Code the plan approval and the answers to open questions arrive as an
`AskUserQuestion` answer in the session. The answer leaves no human-authored
record on the tracking issue, and the operator login is shared, so the answer is
provenance only. Each entry's adoption evidence is the maintainer's merge of
the pull request resolving the issue its adoption evidence names:
[#770](https://github.com/axross/skills/issues/770) unless the entry says
otherwise. That pull request's body lists each departure with its rule,
counterexample and scope. Where the maintainer posts a comment on the issue
naming the accepted departures, that comment becomes the primary locator.

Each entry's status and the index follow the
[register format](../../skills/agent-skill-management/references/installed-rule-changes.md#deviation-register).

### Index of Active entries

- [Deviation — Claude App token and the Actions token trial](#deviation--claude-app-token-and-the-actions-token-trial)
- [Deviation — Claude CI review scope](#deviation--claude-ci-review-scope)
- [Deviation — Claude Code host mechanics restated in CLAUDE.md](#deviation--claude-code-host-mechanics-restated-in-claudemd)
- [Deviation — Codex-hosted rebuild children use the Claude review route](#deviation--codex-hosted-rebuild-children-use-the-claude-review-route)
- [Deviation — Claude CI supplies an integration base as data](#deviation--claude-ci-supplies-an-integration-base-as-data)
- [Deviation — the orchestration session squash-merges rebuild pull requests](#deviation--the-orchestration-session-squash-merges-rebuild-pull-requests)
- [Deviation — rebuild children do not regenerate installed copies](#deviation--rebuild-children-do-not-regenerate-installed-copies)
- [Deviation — the final rebuild pull request's first round covers a required scope](#deviation--the-final-rebuild-pull-requests-first-round-covers-a-required-scope)
- [Deviation — #1114's step 10 merge commit is pushed without a pull request](#deviation--1114s-step-10-merge-commit-is-pushed-without-a-pull-request)
- [Deviation — C2 changes the gate set without updating REVIEW.md](#deviation--c2-changes-the-gate-set-without-updating-reviewmd)

### Deviation — combined plan-gate confirmation

- **Former rule:** Professional Behavior's Decisions in One Prompt at 6d01295
  required separate prompts for dependent choices. The delivery choice
  determines whether review and watching apply.
- **Adopted practice and scope:** only Claude Code's plan gate uses
  [the four conditional questions](../../CLAUDE.md#confirming-delivery-at-the-plan-gate).
  This collects the explicit requests for PR creation and subagent use at the
  approval exchange. The host entry owns the wording. The maintainer adopted it
  at #770's plan gate, confirmed by the merge resolving #770. The template
  examples `axross/claude-loop-template#79` and `#80` identify its origin.
- **Status:** Resolved. [Decisions in One Prompt](../../skills/professional-behavior/references/asking-the-human.md#decisions-in-one-prompt),
  revised for [#810](https://github.com/axross/skills/issues/810), now covers
  this adopted practice. Reassess if the questions, their dependencies or the
  host's request conditions change.

### Deviation — the explicit request is asked again, not carried forward

- **Rule:** Loop Engineering's [Scoped Operation Grants](../../skills/loop-engineering/references/run-state-and-reporting.md#scoped-operation-grants)
  and [Injected Instructions and Gates](../../skills/loop-engineering/references/phase-progression.md#injected-instructions-and-gates)
  carry forward a matching grant subject to the active host's conditions.
  The original comparison at 6d01295 recorded a repeated confirmation with
  every revision and in every fresh conversation that lacked it.
- **Counterexample and local practice:** Claude Code may require an explicit
  request to open a PR or spawn a subagent in the current conversation even
  when the grant for the same effect is recorded. Secure that request for the
  pending operation. Before the plan gate, ask at the first required spawn.
  At plan approval, ask for the roles needed after the gate. On plan revision
  or resumption, [the host entry](../../CLAUDE.md#confirming-delivery-at-the-plan-gate)
  identifies which requests are due. A revised plan needs its own approval.
- **Why and scope:** reopening a session can leave its conversation without
  the explicit request the host requires. This local procedure concerns PR
  creation and subagent spawning under that condition. Other effects retain
  their applicable grants and gates.
- **Adoption evidence:** the maintainer's approval at #770's plan gate,
  confirmed by the maintainer's merge of the pull request resolving #770.
- **Reassess when:** the host changes which operations need a fresh request,
  or the skills' grant or host-condition guidance changes.
- **Status:** Resolved. The procedure revised for [#810](https://github.com/axross/skills/issues/810)
  recovers covered effects and asks again only for the affected operation when
  its actual host condition requires it.

### Deviation — watching conditioned on the human's confirmation

- **Local policy.** The maintainer requires [per-run confirmation in Claude Code](../../CLAUDE.md#confirming-delivery-at-the-plan-gate)
  before watching a PR, even when the standing grant covers the subscription.
- **Former rule.** [Waiting Bound at 8b6a526](https://github.com/axross/skills/blob/8b6a5263c096351dbe33d3e12631b73b01dc4d1d/skills/loop-engineering/references/post-push-review.md#waiting-bound)
  gave an available, permitted subscription priority without addressing an
  unanswered project watch question.
- **Adoption evidence.** The maintainer approved the subscription opt-in at
  #770's plan gate and adopted it by merging [PR #774](https://github.com/axross/skills/pull/774).
  The merge of [PR #828](https://github.com/axross/skills/pull/828) for #823
  extended the question to a bounded check-in when no subscription route exists.
  The watch question originated in `axross/claude-loop-template#80`.
- **Status.** Resolved. [Waiting Bound](../../skills/loop-engineering/references/post-push-review.md#waiting-bound)
  now allows the project to require consent for each run. Reassess if that rule
  or the local watch policy changes.

<a id="deviation--the-ci-reviewer-runs-with-the-claude-app-token"></a>

### Deviation — Claude App token and the Actions token trial

- **Rule.** Code Review › [Running a Reviewer Safely in CI](../../skills/code-review/references/posted-review-policy.md#running-a-reviewer-safely-in-ci)
  at 94f93a49 excludes credentials with contents write access.
- **Exception.** For Claude CI only, the Claude GitHub App can issue a token
  with contents write access even when the Actions job has read-only access
  to contents. The workflow uses the App for reviewer attribution and
  publication. The [standing grant](../../AGENTS.md#standing-grant-for-github-delivery)
  limits permitted writes to review output on the requested PR.
- **Adoption and status.** Active only from the maintainer's merge into
  `main` of the PR closing [#1091](https://github.com/axross/skills/issues/1091).
  Reassess when App access or Action token handling changes. The Actions token
  trial confirmed [summary posting](https://github.com/axross/skills/issues/773#issuecomment-7424096216)
  but left inline posting unconfirmed. Track [live evidence](./review-automation.md#qualify-the-posting-token-after-merge)
  separately from this exception.

### Deviation — Claude CI review scope

- **Rule.** Code Review › [Reading Surrounding Context](../../skills/code-review/references/scoping.md#reading-surrounding-context)
  at 94f93a49 requires full changed files, even for a one-line correction in
  a large reference.
- **Exception.** Claude CI uses [targeted context](../../REVIEW.md#reading-beyond-the-diff)
  so the synchronous review can spend its time on the full diff and required
  checks. Explicit scope still applies. Other routes keep their reading rules.
- **Adoption and status.** Active only from the maintainer's merge into
  `main` of the PR closing [#1091](https://github.com/axross/skills/issues/1091).
  Reassess if the review route or surrounding-context rule changes.

### Deviation — Claude Action release tag

- **Rule.** CI Actions › Select a reference at 94f93a49
  required a full SHA for actions outside the trusted set.
- **Exception.** Only steps in `claude-review.yaml` could use
  `anthropics/claude-code-action@v1.0.298`. The exact release tag made the
  selected release visible without a separate SHA mapping. It could move.
- **Adoption and status.** The exception was active from the maintainer's merge
  into `main` of the PR closing [#1091](https://github.com/axross/skills/issues/1091).
- **Status.** Resolved. [CI Actions](./ci-actions.md#select-a-reference) no
  longer requires a SHA for any action: every reference is a version tag from
  its inventory, and the workflow lockfile fixes its commit. The review workflow now uses
  `anthropics/claude-code-action@v1`, the same rule as every other reference.

### Deviation — Claude Code host mechanics restated in CLAUDE.md

- **Rule:** `agent-skill-management` › Agent entry-file contract › What an entry
  file carries, checked at 6d01295, which forbids an entry file from restating a
  rule that a loaded skill owns. `CLAUDE.md` is an entry file in that sense:
  Claude Code loads it in every session and it imports `AGENTS.md`.
- **Counterexample:** `CLAUDE.md` "Waiting on a Pull Request" unsubscribes at
  four points: the ready transition, the round cap, the waiting bound, or the end
  of a run that cannot be marked ready. The skill's Waiting Bound names three
  stops: the ready transition, non-convergence at the round cap, and the waiting
  bound. The two lists already diverge, and the fourth stop is adopted with the
  passage.
- **What this repository does instead:** `CLAUDE.md` keeps five passages that
  each pair a host tool with a rule a skill owns, and routes to the skill for the
  rest:
  1. the subscription bullets in "Waiting on a Pull Request", which restate
     Waiting Bound's teardown rule;
  2. the scheduling-tool list in the same section, which restates Waiting
     Bound's check-in rule;
  3. the Host Mechanics bullet that a subagent returns an unresolved decision to
     the main agent, which restates Asking the Human › Returning a Question You
     Cannot Ask;
  4. the answers "Subagents Before the Plan Gate" and "Confirming Delivery at
     the Plan Gate" record in run state, which restate Run State and Reporting's
     recording rule;
  5. the "Reviewer Instances" subsection, which pairs the agent id, `/tasks` and
     the host's task-stop tool with the [review child cleanup procedure](../../skills/multiagent-orchestration/references/review-sessions.md#review-session-and-thread-cleanup).
     Loop Engineering owned that procedure when the maintainer adopted this exception.
- **Why:** each passage names the host instrument that carries the rule, which a
  skill may not name, and this repository places Claude Code guidance in
  `CLAUDE.md`. Keeping the passages as the template has them keeps later syncs
  with it mechanical. It is not a skill change because the tool names are host
  mechanics that [Skill Portability](../conventions/skill-portability.md) keeps
  out of a skill.
- **Scope:** the five passages above. A restatement elsewhere in `CLAUDE.md` is
  judged under the validity rules this register's introduction states, not
  covered by this entry.
- **Adoption evidence:** the maintainer's approval at #770's plan gate
  (provenance), confirmed by the maintainer's merge of the pull request that
  resolves #770. Origin only, not evidence here: `axross/claude-loop-template#79`
  and `axross/claude-loop-template#80`, where the template adopted the same file.
- **Reassess when:** the entry-file contract or any of the skill sections the
  five passages restate changes, or `CLAUDE.md` changes one of the passages.
- **Status:** Active.

### Deviation — Codex-hosted rebuild children use the Claude review route

- **Rule:** [AGENTS.md](../../AGENTS.md#code-review-rules) › Code Review Rules
  names the Codex route for Codex sessions, and Loop Engineering › Selecting
  Review Workflows › Post-Push Review Route applies that per-host override.
  Both were read at 42795d6.
- **Counterexample:** a rebuild child running in Codex opens a pull request
  into `v2`. The rule sends its post-push review to the Codex route.
- **What this repository does instead:** Codex-hosted rebuild children request
  post-push review through the Claude review route, the one the review trigger
  phrase starts, as Claude Code children do. The
  [Claude review workflow](./code-review.md#run-the-claude-reviewer) accepts
  these bases.
- **Why:** #1114 records the maintainer's choice of one review route for every
  rebuild child, Codex-hosted ones included, overriding the Codex route for
  that project only.
- **Scope:** post-push review requests on rebuild pull requests whose base is
  `v2` or `v2-release`, up to four rounds per pull request. Every other Codex
  session keeps the Codex route.
- **Adoption evidence:** the maintainer's decision recorded in #1114's plan
  approval (provenance), confirmed by the maintainer's merge of the pull request
  resolving #1116.
- **Reassess when:** step 9 rewrites `AGENTS.md`, or at the final merge.
- **Status:** Active.

### Deviation — Claude CI supplies an integration base as data

- **Rule:** Code Review › [Running a Reviewer Safely in CI](../../skills/code-review/references/posted-review-policy.md#running-a-reviewer-safely-in-ci)
  requires the **base** ref checked out for context. Read at 2b71758.
- **Counterexample:** Claude CI reviews a pull request into `v2`. Checking out
  `v2` would load that branch's stale instruction files, while the reviewer must
  follow the instructions on `main`.
- **What this repository does instead:** the job keeps `main` checked out for
  instructions. For a base of `v2` or `v2-release` it exports
  `CONTRIBUTING.md`, `skills/`, `.github/workflows/` and a list of every path
  at the verified base commit to a directory outside the workspace. The
  [reviewer reads them as data](./review-automation.md#verify-the-trusted-checkout).
  Fetching adds objects only, and the pull request's head is never written to
  disk. The reviewer reads the skills that
  [REVIEW.md](../../REVIEW.md#v2-rebuild-pull-requests)'s reading exception
  names as data from the `main` workspace's `skills/` directory. That copy
  equals the pinned 42795d6 only while `main`'s `skills/` is unchanged since
  then, and Claude CI cannot check that.
- **Why:** it keeps the rule's purpose, that no instruction file of another
  revision sits where the host loads instructions, and still gives the
  reviewer the standard and neighbor skills that
  [REVIEW.md](../../REVIEW.md#v2-rebuild-pull-requests) names.
- **Scope:** Claude CI reviews of same-repository pull requests into `v2` and
  `v2-release`. A pull request into `main` keeps the checked-out base.
- **Adoption evidence:** the maintainer's decision recorded in #1114's plan
  approval (provenance), confirmed by the maintainer's merge of the pull request
  resolving #1116.
- **Reassess when:** the rebuild ends or the rule changes.
- **Status:** Active.

### Deviation — the orchestration session squash-merges rebuild pull requests

- **Rule:** Loop Engineering › Phase Progression › Delivery Defaults, which
  leaves merging to the human, and [AGENTS.md](../../AGENTS.md#project-overview)
  › Project overview, which leaves merging to the maintainer. Both were read at
  42795d6.
- **Counterexample:** a child pull request into `v2` reaches Ready. The rule
  leaves its merge to the maintainer.
- **What this repository does instead:** as #1114's Authorization and step 4
  state, the orchestration session squash-merges a Ready pull request whose base
  is `v2` or `v2-release`. Ready here means its post-push review converged and
  its CI passes. It merges a pilot only at the head the maintainer confirmed, or
  at a head that differs from it only by clean merges of `v2` touching none of
  the pull request's own files. Precondition: this entry has merged into `main`.
- **Why:** #1114 records the maintainer's instruction that the orchestration
  session merges Ready child pull requests into the integration branches, while
  only the maintainer merges into `main`.
- **Scope:** pull requests whose base is `v2` or `v2-release` and whose head is
  a `v2-<slug>` branch. Excluded: C1-0, which the maintainer merges. Merging
  into `main` stays with the maintainer.
- **Adoption evidence:** the maintainer's decision recorded in #1114's plan
  approval (provenance), confirmed by the maintainer's merge of the pull request
  resolving #1116.
- **Reassess when:** the final pull request merges, or the maintainer withdraws
  the instruction.
- **Status:** Active.

### Deviation — rebuild children do not regenerate installed copies

- **Rule:** Agent Skill Management › Distributable Skills: Install and Refresh
  and › Uninstall or Retire a Distributable Skill, and this document's
  [Installing and Refreshing](#installing-and-refreshing),
  which keep the installed copies and `skills-lock.json` in step with the
  source in the same change. Both were read at 42795d6.
- **Counterexample:** a rebuild child rebuilds `skills/<name>/`, or deletes a
  current skill's source. The rules ask it to refresh or retire the installed
  copy and its `skills-lock.json` entry in the same pull request.
- **What this repository does instead:** rebuild children do not regenerate
  or edit `.agents/skills/` or `skills-lock.json`, which stay as they were at
  42795d6, until step 9's regeneration pull requests regenerate them from the v2
  skills.
- **Why:** the installed copies are the pinned process skills every child
  follows, so regenerating them mid-rebuild would change the process under the
  children's feet.
- **Scope:** pull requests whose base is `v2` or `v2-release`, except step 9's
  regeneration pull requests.
- **Adoption evidence:** the maintainer's decision recorded in #1114's plan
  approval (provenance), confirmed by the maintainer's merge of the pull request
  resolving #1116.
- **Reassess when:** step 9's regeneration pull requests merge, or at the final
  merge.
- **Status:** Active.

### Deviation — the final rebuild pull request's first round covers a required scope

- **Rule:** Loop Engineering › Post-Push Review and Readiness › Start and
  Rounds, which gives the first round the whole change. Also
  [AGENTS.md](../../AGENTS.md#code-review-rules) › Code Review Rules' single
  named route per host, and [CLAUDE.md](../../CLAUDE.md#host-mechanics) › Host
  Mechanics' one fresh fallback reviewer instance per round. All were read at
  42795d6.
- **Counterexample:** the final pull request from `v2-release` to `main`
  exceeds GitHub's 300-file diff limit. The named route cannot be served its
  diff, so the first round cannot cover the whole change on that route, and a
  required scope too large for one context needs several reviewer instances in
  one round.
- **What this repository does instead:** `REVIEW.md`'s
  [rebuild fallback](../../REVIEW.md#adopted-review-arrangements) applies:
  - its route exclusion removes unchanged content from the named route
  - its fallback reviewer covers the required scope from local git
  - each round, the first included, covers that required scope on the fallback
    route
  - a partitioned round uses one fresh instance per reviewer
- **Why:** the excluded content already passed a converged post-push review in
  its child pull request. The required scope holds what the final pull request
  adds: the merge resolution, the review fixes, and the files that govern the
  repository.
- **Scope:** the final pull request, while `gh pr diff` returns HTTP 406 for it.
- **Adoption evidence:** the maintainer's decision recorded in #1114's plan
  approval (provenance), confirmed by the maintainer's merge of the pull request
  resolving #1116.
- **Reassess when:** the final pull request merges or closes, or GitHub serves
  its diff.
- **Status:** Active.

### Deviation — #1114's step 10 merge commit is pushed without a pull request

- **Rule:** Loop Engineering › Phase Progression › Deliver and Address, under
  which a change is delivered through its own draft pull request and post-push
  review. Also the [standing grant](../../AGENTS.md#standing-grant-for-github-delivery),
  which covers one topic branch and its pull request. Both were read at
  42795d6.
- **Counterexample:** #1114's Todo step 10 merges `main` into `v2-release` with
  a real merge commit, and repeats it if `main` moves after the final pull
  request is open. The rule would deliver each merge through a pull request and
  post-push review of its own.
- **What this repository does instead:** the step 10 child pushes the merge
  commit, and any repeat of it, directly to `v2-release` after its pre-push
  review. The commit is reviewed post-push only through the final pull
  request's required scope, which contains it.
- **Why:** #1114 records the maintainer's approval of its plan as the
  instruction for this merge, and routes the resolution's post-push review
  through the final pull request's required scope.
- **Scope:** merges of `main` into `v2-release` under #1114's Todo step 10. No
  other push to `v2-release` bypasses a pull request.
- **Adoption evidence:** the maintainer's decision recorded in #1114's plan
  approval (provenance), confirmed by the maintainer's merge of the pull request
  resolving #1116.
- **Reassess when:** the final pull request merges or closes.
- **Status:** Active.

### Deviation — C2 changes the gate set without updating REVIEW.md

- **Rule:** [Verification Gates](../conventions/verification-gates.md#the-enforced-gate-set-lives-in-four-places)
  › The Enforced-Gate Set Lives in Four Places, which requires the four records
  of the enforced-gate set to agree. Read at 42795d6.
- **Counterexample:** C2 reduces `package.json`'s `check` chain,
  `merge-checks.yaml` and the commands table to the Prettier format check. The
  rule requires `REVIEW.md`'s do-not-report list to change with them.
- **What this repository does instead:** C2 changes the gate set on `v2`
  without updating `REVIEW.md`. `REVIEW.md`'s default do-not-report list stays
  unchanged on `main` until step 9, and its rebuild paragraph states the
  reduced set for rebuild pull requests only. Step 9 restores agreement.
- **Why:** `REVIEW.md` is in the frozen process set that rebuild children follow
  and do not edit until step 9.
- **Scope:** C2's pull requests, until step 9.
- **Adoption evidence:** the maintainer's decision recorded in #1114's plan
  approval (provenance), confirmed by the maintainer's merge of the pull request
  resolving #1116.
- **Reassess when:** step 9 rewrites `REVIEW.md`.
- **Status:** Active.
