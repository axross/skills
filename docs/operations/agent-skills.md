---
type: Procedure
title: Agent Skills
description: Install and refresh distributed skills, check discovery, source identity and active content across hosts, and register adopted deviations.
---

# Agent Skills

This document holds this repository's skill procedures for Codex and Claude
Code, and the register of departures that the maintainer adopted.
[Directory Structure](../conventions/directory-structure.md) covers where the
source and the two installed roots live; `agent-skill-management` covers the
general lifecycle and evidence model these host procedures apply.

For an installed-rule finding or a bounded project exception, use
`agent-skill-management` ("Changes to installed rules"). It distinguishes local
conventions, approved deviations, and upstream proposals. This operation keeps
the [register](#register) in that format, and adds no exception policy.

## Installing and Refreshing

Regenerate `.agents/skills/` from the source under `skills/` with the
`vercel-labs/skills` CLI. `skills@1.7.6` is the version that writes this
repository's `skills-lock.json`. A plain `npx skills` resolves the latest
release, whose refresh rewrites every hash and the lockfile schema (observed
with 1.9.0), so every command here names the version:

```bash
npx --yes skills@1.7.6 add ./skills --agent codex --skill '*' --yes
```

For a targeted refresh, replace `'*'` with the skill's name:

```bash
npx --yes skills@1.7.6 add ./skills --agent codex --skill agent-skill-management --yes
```

Inspect the installer summary and generated diff before committing. A targeted
refresh MUST NOT become a bulk update or unrelated lockfile cleanup.

The CLI copies rather than symlinks when the source is a local path, so this
command does not write `.claude/skills/<name>`. Those links are made once and
kept:

```bash
for d in .agents/skills/*/; do
  n=$(basename "$d")
  ln -sfn "../../.agents/skills/$n" ".claude/skills/$n"
done
```

Commit both roots and `skills-lock.json` with the source in the same change.
They are tracked artifacts, not build output.

No CI job runs a skill validator, an installed-copy check or a link audit until
the evaluation tooling is rebuilt. Run the installed-copy check by hand, as
`agent-skill-management` ("Installed-Copy Drift Check") says.

## Keeping the Symlink Root in Step

Claude Code's `.claude/skills/` root contains symlinks into `.agents/skills/`.
Claude Code follows each skill directory link to its `SKILL.md`; the installed
bytes remain in one root.

A skill added or removed needs the corresponding `.claude/skills/<name>` link
added or removed with it. The installed-copy check, run on both roots, reports a
missing link. It skips a link that points nowhere, so after a removal also run
`find -L .claude/skills -maxdepth 1 -type l`, which must print nothing.

## Check discovery in Codex and Claude Code

Apply the evidence model of `agent-skill-management` ("Verify the active skill")
using the current host's inspection route. Codex and Claude Code expose these
discovery checks in a fresh session:

- **Codex** — run `/skills` and inspect the listing and any context-budget
  warnings, not only names.
- **Claude Code** — run `/context` and inspect the skills listed there.

A catalog listing establishes discovery. To check what Claude Code delivered,
inspect a native activation in the actor that needed the skill. Active loading
in Codex remains unverified by the listing.

## Diagnose a same-name skill in Claude Code

1. Record the Claude Code version and consult its
   [skill location and precedence rules](https://code.claude.com/docs/en/skills#where-skills-live).
   Among ordinary roots the documented order is enterprise, then personal, then
   project. A same-name personal install can therefore mask a project pin.
   Plugin-qualified names have a distinct scope. Do not change plugin
   registration to repair this library's installation.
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

Apply these controls to an isolated fixture with identifiable revisions. A
fixture cannot qualify a live host.

| Expected test input                       | Source observation                | Content observation                                  |
| ----------------------------------------- | --------------------------------- | ---------------------------------------------------- |
| Expected root and current body delivered  | Matches after resolving any alias | Matches expected body                                |
| A different same-name root wins           | Different resolved root           | Compare independently; synchronized copies can match |
| Expected root but previous body delivered | Matches                           | Stale                                                |
| Catalog or disk inventory only            | Active selection unknown          | Delivery unknown                                     |

A visible base directory with no observable body qualifies only the source.
Keep missing actor, reference or delivery evidence unknown. For an adopter
comparison, keep private paths and transcripts local and share the result and
its limits in aggregate.

## Exercise failure cases without changing global skills

Run this matrix when changing the host integration or the loading evidence
model. An ordinary skill-content refresh needs only the
[discovery check](#check-discovery-in-codex-and-claude-code) and, for a
collision in Claude Code, the
[same-name diagnosis](#diagnose-a-same-name-skill-in-claude-code).

Use an isolated test installation and distinct body passages to distinguish
the expected and unexpected sources. Do not edit personal/global skills or
settings for a test without authorization. Exercise the following cases through
the available host, recording its scope separately from static walkthroughs:

| Case                                                | Expected observation                                                              |
| --------------------------------------------------- | --------------------------------------------------------------------------------- |
| Install passes, another same-name source wins       | Installation passes; active source mismatch                                       |
| Disk changes while the session retains the old body | Source agreement passes; active body remains stale until reload and re-invocation |
| Source or load evidence is hidden                   | Active verification unavailable, not success                                      |

If an isolated host run is unavailable, record the unexecuted case and its
residual risk. A fixture or walkthrough cannot prove the live host's precedence
or reload behavior.

## When `npx skills` Fails to Resolve

In a fresh container, or with a stale npx cache, a bare `npx skills …` aborts
with `npm error could not determine executable to run`. That error is a
resolution failure, not a broken command. Run the commands above as written, version
included.

If `npx --yes skills@1.7.6 …` itself fails to resolve, report the failure and
what was tried. Do not substitute `skills@latest`: its refresh can rewrite the
lockfile, so moving to it is a separately scoped change, not a fallback.

## Register

This register lists the departures that this repository's maintainer adopted,
from a skill rule or from this repository's own process documents. Each entry
follows the format in `agent-skill-management` ("Deviation Register"). It names
the rule by its heading path and the commit the rule was re-read at, a
counterexample, what this repository does instead, why, the scope, the adoption
evidence, and when to reassess it. An entry does not quote the skill, whose
text changes with each refresh. A link to a rule read at an earlier commit is
fixed to that commit and keeps the name the rule had there.

The register is not exhaustive, because this repository has not audited its
other documents for departures. An unlisted departure is judged under the
validity rules in `agent-skill-management` ("Distinguish addition, exception,
and proposal"), not reported for being unlisted.

Adoption evidence follows the same section. In Claude Code the plan approval and
other answers arrive through `AskUserQuestion`. They leave no human-authored
record on the tracking issue, and the operator login is shared, so they are
provenance only. The adoption evidence is the maintainer's merge of the pull
request resolving the issue the entry names, or
[#770](https://github.com/axross/skills/issues/770) if it names none. That pull
request's body lists each departure with its rule, counterexample and scope.
Where the maintainer posts a comment on the issue naming the accepted
departures, that comment becomes the primary locator.

The last seven entries, all Resolved, come from
[#1114](https://github.com/axross/skills/issues/1114), the v2 rebuild. They
record departures from process documents as well as from skill rules, read at
42795d6 unless an entry says otherwise. Their provenance is the maintainer's
approval of #1114's plan. They took effect only from their adoption evidence,
the maintainer's merge of the pull request resolving
[#1116](https://github.com/axross/skills/issues/1116). They grant no operation:
#1114's recorded Authorization did. The entries name the parts of the rebuild as
follows:

- C1-0: the interim standard
- C2: the tooling reduction
- step 4: the child changes
- step 9: the entry and process update
- step 10: the release

### Index of Active entries

- [Deviation — Claude App token and the Actions token trial](#deviation--claude-app-token-and-the-actions-token-trial)
- [Deviation — Claude CI review scope](#deviation--claude-ci-review-scope)
- [Deviation — Claude CI reads prepared diffs](#deviation--claude-ci-reads-prepared-diffs)
- [Deviation — Claude CI takes unlisted files from the checkout](#deviation--claude-ci-takes-unlisted-files-from-the-checkout)
- [Deviation — Claude CI divides a review among subagents](#deviation--claude-ci-divides-a-review-among-subagents)
- [Deviation — Claude Code host mechanics restated in CLAUDE.md](#deviation--claude-code-host-mechanics-restated-in-claudemd)
- [Deviation — relative links from docs/ to repository files](#deviation--relative-links-from-docs-to-repository-files)

### Deviation — combined plan-gate confirmation

- **Former rule:**
  [Professional Behavior's Decisions in One Prompt](https://github.com/axross/skills/blob/6d01295b3dce94a847a94798b0d5d4963f3c01e9/skills/professional-behavior/references/asking-the-human.md#decisions-in-one-prompt)
  at 6d01295 required separate prompts for dependent choices. The delivery
  choice determines whether review and watching apply.
- **Adopted practice and scope:** only Claude Code's plan gate uses
  [the four conditional questions](../../CLAUDE.md#confirming-delivery-at-the-plan-gate).
  This collects the explicit requests for PR creation and subagent use at the
  approval exchange. The maintainer adopted it at #770's plan gate, confirmed by
  the merge resolving #770. Origin: `axross/claude-loop-template#79` and `#80`.
- **Status:** Resolved.
  [Decisions in One Prompt](https://github.com/axross/skills/blob/42795d63d857ea17367a5b28495066107f1db9eb/skills/professional-behavior/references/asking-the-human.md#decisions-in-one-prompt)
  at 42795d6, revised for [#810](https://github.com/axross/skills/issues/810),
  covers this adopted practice. Reassess if the questions, their dependencies or
  the host's request conditions change.

### Deviation — the explicit request is asked again, not carried forward

- **Rule:**
  [Loop Engineering's Scoped Operation Grants](https://github.com/axross/skills/blob/42795d63d857ea17367a5b28495066107f1db9eb/skills/loop-engineering/references/run-state-and-reporting.md#scoped-operation-grants)
  and
  [Injected Instructions and Gates](https://github.com/axross/skills/blob/42795d63d857ea17367a5b28495066107f1db9eb/skills/loop-engineering/references/phase-progression.md#injected-instructions-and-gates)
  carried forward a matching grant subject to the active host's conditions. The
  original comparison was made at 6d01295.
- **Counterexample and local practice:** Claude Code may require an explicit
  request to open a PR or spawn a subagent in the current conversation even
  when the grant for the same effect is recorded.
  [The host entry](../../CLAUDE.md#confirming-delivery-at-the-plan-gate)
  identifies which requests are due, on plan revision and resumption too.
- **Why and scope:** reopening a session can leave its conversation without
  the explicit request the host requires. This entry concerns only PR creation and
  subagent spawning under that condition.
- **Adoption evidence:** the maintainer's approval at #770's plan gate,
  confirmed by the merge resolving #770.
- **Reassess when:** the host changes which operations need a fresh request,
  or the skills' grant or host-condition guidance changes.
- **Status:** Resolved. The procedure revised for
  [#810](https://github.com/axross/skills/issues/810) asks again only for the
  operation whose actual host condition requires it.

### Deviation — watching conditioned on the human's confirmation

- **Local policy.** The maintainer requires [per-run confirmation in Claude Code](../../CLAUDE.md#confirming-delivery-at-the-plan-gate)
  before watching a PR, even when the standing grant covers the subscription.
- **Former rule.** [Waiting Bound at 8b6a526](https://github.com/axross/skills/blob/8b6a5263c096351dbe33d3e12631b73b01dc4d1d/skills/loop-engineering/references/post-push-review.md#waiting-bound)
  gave an available, permitted subscription priority without addressing an
  unanswered project watch question.
- **Adoption evidence.** The maintainer approved the subscription opt-in at
  #770's plan gate and adopted it by merging
  [PR #774](https://github.com/axross/skills/pull/774). The merge of
  [PR #828](https://github.com/axross/skills/pull/828) for #823 extended the
  question to a bounded check-in when no subscription route exists. Origin:
  `axross/claude-loop-template#80`.
- **Status.** Resolved.
  [Waiting Bound at 42795d6](https://github.com/axross/skills/blob/42795d63d857ea17367a5b28495066107f1db9eb/skills/loop-engineering/references/post-push-review.md#waiting-bound)
  allowed the project to require consent for each run. Reassess if that rule or
  the local watch policy changes.

<a id="deviation--the-ci-reviewer-runs-with-the-claude-app-token"></a>

### Deviation — Claude App token and the Actions token trial

- **Rule.** Code Review ›
  [Running a Reviewer Safely in CI](https://github.com/axross/skills/blob/94f93a49fccd6c70dbaa663401031c0f05017b4f/skills/code-review/references/posted-review-policy.md#running-a-reviewer-safely-in-ci)
  at 94f93a49 excludes credentials with contents write access.
- **Exception.** For Claude CI only, the Claude GitHub App can issue a token
  with contents write access even when the Actions job has read-only access
  to contents. The workflow asks for read access to contents, but nobody has
  observed whether the App token is narrowed. The workflow uses the App for
  reviewer attribution and publication. The
  [standing grant](../../AGENTS.md#standing-grant-for-github-delivery)
  limits permitted writes to review output on the requested PR.
- **Exposure since [#1239](https://github.com/axross/skills/issues/1239).** The
  job token can also read pull requests. A round's subagents read untrusted PR
  text with the same tools and tokens as the main session, and only their prompt
  keeps them from posting. The repository variable `CLAUDE_REVIEW_RUNNER` could
  move the job to a runner without subprocess isolation, and is not set. The
  token for the usage records reaches only a step that runs after Claude. A
  process left over from the review could still read it, so it may only write
  logs.
- **Adoption and status.** Active only from the maintainer's merge into
  `main` of the PR closing [#1091](https://github.com/axross/skills/issues/1091).
  The exposure since #1239 is active only from the maintainer's merge into `main`
  of the PR for that issue. Reassess when App access, Action token handling, the
  job's permissions, its runner or the tools of its subagents change. The Actions token
  trial confirmed [summary posting](https://github.com/axross/skills/issues/773#issuecomment-7424096216)
  but left inline posting unconfirmed. Track [live evidence](./review-automation.md#qualify-the-posting-token-after-merge)
  separately from this exception.

### Deviation — Claude CI review scope

- **Rule.** Code Review ›
  [Reading Surrounding Context](https://github.com/axross/skills/blob/94f93a49fccd6c70dbaa663401031c0f05017b4f/skills/code-review/references/scoping.md#reading-surrounding-context)
  at 94f93a49 requires full changed files, even for a one-line correction in a
  large reference.
- **Exception.** Claude CI uses [targeted context](../../REVIEW.md#reading-beyond-the-diff)
  so the synchronous review can spend its time on the full diff and required
  checks. Explicit scope still applies. Other routes keep their reading rules.
- **Adoption and status.** Active only from the maintainer's merge into
  `main` of the PR closing [#1091](https://github.com/axross/skills/issues/1091).
  Reassess if the review route or surrounding-context rule changes.

### Deviation — Claude CI reads prepared diffs

- **Rule.** Code Review ›
  [Running a Reviewer Safely in CI](https://github.com/axross/skills/blob/310f53fe60bbff6e8fc3023721791f629fb263b0/skills/code-review/references/posted-review-policy.md#running-a-reviewer-safely-in-ci)
  at 310f53f runs the reviewer against the diff read through the platform API.
- **Counterexample.** The commands the reviewer may run cannot reliably cut a
  long `gh pr diff` output into parts, and the diff shows three lines of context.
- **Exception.** For Claude CI only, the job builds
  [two diff files](./review-automation.md#what-a-ci-round-can-read) with Git from
  the merge base and the head. The reviewer uses `gh pr diff` only when a file
  cannot be read. The rule's aim holds: the base is checked out, the head is not,
  and both files lie outside the workspace and every instruction path. GitHub can
  refuse an anchor on a change larger than its own diff shows. The reviewer then
  posts that finding as a PR comment.
- **Adoption and status.** Active only from the maintainer's merge into `main`
  of the PR for [#1239](https://github.com/axross/skills/issues/1239). Reassess
  if that rule or the preparation changes, or a round shows a prepared diff that
  differs from the PR's change.

### Deviation — Claude CI takes unlisted files from the checkout

- **Rule.** Code Review ›
  [Reading Surrounding Context](https://github.com/axross/skills/blob/310f53fe60bbff6e8fc3023721791f629fb263b0/skills/code-review/references/scoping.md#reading-surrounding-context)
  at 310f53f requires reads at the reviewed revision, not from a local tree that
  holds another revision.
- **Counterexample.** A check needs a file that the PR does not change. The
  checkout holds the tip of `main`, and no head file is on disk.
- **Exception.** For Claude CI only, the checkout copy counts as the reviewed
  content of a path that the diff with whole files does not list, or lists with a
  mode change alone. A merge keeps that content. A path through a symbolic link
  is judged by the file it resolves to at the head. The exception does not cover
  a file that `main` renamed and the PR edits. There the reviewer reports a gap if
  a check depends on the file under its new name.
- **Adoption and status.** Active only from the maintainer's merge into `main`
  of the PR for [#1239](https://github.com/axross/skills/issues/1239). Reassess
  if that rule changes, that diff stops listing every changed path, or a round
  relies on a copy that differs from the merged content.

### Deviation — Claude CI divides a review among subagents

- **Rule.** Code Review ›
  [The Reviewer Reports, It Does Not Act](https://github.com/axross/skills/blob/310f53fe60bbff6e8fc3023721791f629fb263b0/skills/code-review/references/escalation.md#the-reviewer-reports-it-does-not-act)
  at 310f53f tells the reviewer not to delegate the review elsewhere.
- **Counterexample.** The review plugin hands its steps, such as the search for
  bugs, to subagents. The rule can be read as forbidding that.
- **Exception.** For Claude CI only, the main session can use
  [subagents of the same round](./review-automation.md#subagents-and-model). They
  return their results to it, and it alone is told to post. The review does not
  leave the round.
- **Adoption and status.** Active only from the maintainer's merge into `main`
  of the PR for [#1239](https://github.com/axross/skills/issues/1239). Reassess
  if that rule, the plugin's steps or the subagents' tools change.

### Deviation — Claude Action release tag

- **Rule.** CI Actions ›
  [Select a reference](https://github.com/axross/skills/blob/94f93a49fccd6c70dbaa663401031c0f05017b4f/docs/operations/ci-actions.md#select-a-reference)
  at 94f93a49 required a full SHA for actions outside the trusted set.
- **Exception.** Only steps in `claude-review.yaml` could use
  `anthropics/claude-code-action@v1.0.298`. The exact release tag made the
  selected release visible without a separate SHA mapping. It could move.
- **Adoption evidence.** The maintainer's merge into `main` of the PR closing
  [#1091](https://github.com/axross/skills/issues/1091).
- **Status.** Resolved. [CI Actions](./ci-actions.md#select-a-reference) no
  longer requires a SHA for any action: every reference is a version tag from
  its inventory, and the workflow lockfile fixes its commit. The review workflow
  now uses `anthropics/claude-code-action@v1` under that same rule.

### Deviation — Claude Code host mechanics restated in CLAUDE.md

- **Rule:** `agent-skill-management` › Agent entry-file contract ›
  [What an entry file carries](https://github.com/axross/skills/blob/fa0a9b2c362c8d57f2476a1f2e2afcac337c73e8/skills/agent-skill-management/references/entry-file-contract.md#what-an-entry-file-carries),
  read at fa0a9b2, which forbids an entry file from restating a rule that a
  loaded skill owns. `CLAUDE.md` is an entry file in that sense: Claude Code
  loads it in every session and it imports `AGENTS.md`.
- **Counterexample:** `CLAUDE.md` "Host Mechanics" says that a subagent returns
  an unresolved decision to the main agent. `adaptive-communication` owns that
  rule.
- **What this repository does instead:** `CLAUDE.md` keeps five passages that
  each pair a host tool with a rule another source owns, and routes to the owner
  for the rest:
  1. the subscription bullets in "Waiting on a Pull Request", which restate when
     a watch ends. [Waiting](./development-workflow.md#waiting) and
     `goal-driven-development` ("Waiting for a machine result") own that rule;
  2. the scheduling-tool list in the same section, which restates the check-in
     rule of the same two owners;
  3. the Host Mechanics bullet that a subagent returns an unresolved decision to
     the main agent, which restates `adaptive-communication` ("Returning a
     Question You Cannot Ask");
  4. the answers "Subagents Before the Plan Gate" and "Confirming Delivery at
     the Plan Gate" record in run state, which restate the recording rules of
     [Operation-grant records](./github-delivery.md#operation-grant-records) and
     `goal-driven-development` ("Authority for an effect");
  5. the "Reviewer Instances" subsection, which pairs the agent id, `/tasks` and
     the host's task-stop tool with `multiagent-orchestration` ("Review Session
     and Thread Cleanup").
- **Why:** each passage names the host instrument that carries the rule, which a
  skill may not name, and this repository places Claude Code guidance in
  `CLAUDE.md`. Keeping the passages as the template has them keeps later syncs
  with it mechanical. It is not a skill change because the tool names are host
  mechanics that [Skill Portability](../conventions/skill-portability.md) keeps
  out of a skill.
- **Scope:** the five passages above. A restatement elsewhere in `CLAUDE.md` is
  judged under the validity rules this register's introduction states, not
  covered by this entry.
- **Adoption evidence:** the maintainer's merge of the pull request that
  resolves #770 adopted the five passages. The owners named here are adopted by
  the maintainer's merge into `main` of the rebuild's final pull request, linked
  from #1114. Origin only, not evidence here: `axross/claude-loop-template#79`
  and `axross/claude-loop-template#80`, where the template adopted the same file.
- **Reassess when:** the entry-file contract or any of the sections the five
  passages restate changes, or `CLAUDE.md` changes one of the passages.
- **Status:** Active.

### Deviation — relative links from docs/ to repository files

- **Rule:** `technical-writing` › Cross-References ›
  [Portable targets](https://github.com/axross/skills/blob/fa0a9b2c362c8d57f2476a1f2e2afcac337c73e8/skills/technical-writing/references/links.md#portable-targets),
  read at fa0a9b2, which requires a fixed, durable URL for a link that leaves a
  doc set and forbids a relative one.
- **Counterexample:** `docs/operations/development-workflow.md` links to
  `AGENTS.md`, which is outside `docs/`. The rule asks for a fixed URL.
- **What this repository does instead:** a link from `docs/` to a repository
  file that is not a skill stays relative. Only a link to a past version uses a
  fixed URL.
- **Why:** a relative link opens the version in the reader's checkout, and a
  check script can resolve it.
- **Scope:** links from `docs/` to repository files outside it, except skills,
  which documents name and do not link to.
- **Adoption evidence:** the maintainer's
  [decision on #1114](https://github.com/axross/skills/issues/1114#issuecomment-7939163164)
  (provenance), confirmed by the maintainer's merge into `main` of the rebuild's
  final pull request, linked from #1114.
- **Reassess when:** the rule changes, or `docs/` is published or exported
  outside a checkout.
- **Status:** Active from that merge.

### Deviation — Codex-hosted rebuild children use the Claude review route

- **Rule:**
  [AGENTS.md › Code Review Rules](https://github.com/axross/skills/blob/42795d63d857ea17367a5b28495066107f1db9eb/AGENTS.md#code-review-rules)
  names the Codex route for Codex sessions, and
  [Loop Engineering › Post-Push Review Route](https://github.com/axross/skills/blob/42795d63d857ea17367a5b28495066107f1db9eb/skills/loop-engineering/references/review-workflow.md#post-push-review-route)
  applies that override.
- **Counterexample:** a rebuild child running in Codex opens a pull request
  into `v2`. The rule sends its post-push review to the Codex route.
- **What this repository did instead:** Codex-hosted rebuild children requested
  post-push review through the Claude review route, as Claude Code children did.
  The
  [Claude review workflow](https://github.com/axross/skills/blob/23a88adfc2fe0a1b527199058662e3c92ec94c61/docs/operations/code-review.md#run-the-claude-reviewer)
  accepted these bases.
- **Why:** the maintainer chose one review route for every rebuild child.
- **Scope:** post-push review requests on rebuild pull requests whose base is
  `v2` or `v2-release`, up to four rounds each. Every other Codex session keeps
  the Codex route.
- **Adoption evidence:** the maintainer's merge resolving #1116.
- **Status:** Resolved. Takes effect when the rebuild's final pull request
  merges into `main`. Until then the Active text on `main` governs.
- **Closed by:** that merge, which ends such pull requests.

### Deviation — Claude CI supplies an integration base as data

- **Rule:** Code Review ›
  [Running a Reviewer Safely in CI](https://github.com/axross/skills/blob/2b71758601adb4bf699199dc9b91d4b1e9b24f90/skills/code-review/references/posted-review-policy.md#running-a-reviewer-safely-in-ci)
  requires the **base** ref checked out for context. Read at 2b71758.
- **Counterexample:** Claude CI reviews a pull request into `v2`. Checking out
  `v2` would load that branch's stale instruction files, while the reviewer must
  follow the instructions on `main`.
- **What this repository did instead:** the job kept `main` checked out for
  instructions. For a base of `v2` or `v2-release` it exported the base files
  the reviewer needs to a directory outside the workspace, and the
  [reviewer read them as data](https://github.com/axross/skills/blob/23a88adfc2fe0a1b527199058662e3c92ec94c61/docs/operations/review-automation.md#verify-the-trusted-checkout).
  The pull request's head was never written to disk. The skills named by the
  reading exception in
  [REVIEW.md](https://github.com/axross/skills/blob/23a88adfc2fe0a1b527199058662e3c92ec94c61/REVIEW.md#v2-rebuild-pull-requests)
  came from `main`'s `skills/`, which equalled the pinned 42795d6 only while
  unchanged. Claude CI could not check that.
- **Why:** it kept other revisions' instruction files out of the place where the
  host loads instructions.
- **Scope:** Claude CI reviews of same-repository pull requests into `v2` and
  `v2-release`. A pull request into `main` keeps the checked-out base.
- **Adoption evidence:** the maintainer's merge resolving #1116.
- **Status:** Resolved. Takes effect when the rebuild's final pull request
  merges into `main`. Until then the Active text on `main` governs.
- **Closed by:** that merge, which ends such pull requests.

### Deviation — the orchestration session squash-merges rebuild pull requests

- **Rule:**
  [Loop Engineering › Delivery Defaults](https://github.com/axross/skills/blob/42795d63d857ea17367a5b28495066107f1db9eb/skills/loop-engineering/references/phase-progression.md#delivery-defaults)
  leaves merging to the human, and
  [AGENTS.md › Project overview](https://github.com/axross/skills/blob/42795d63d857ea17367a5b28495066107f1db9eb/AGENTS.md#project-overview)
  leaves it to the maintainer.
- **Counterexample:** a child pull request into `v2` reaches Ready. The rule
  leaves its merge to the maintainer.
- **What this repository did instead:** under #1114's Authorization and step 4,
  the orchestration session squash-merged a Ready pull request into `v2` or
  `v2-release`. Ready here means that its post-push review converged and its CI
  passed. It merged a pilot only at the head the maintainer confirmed, or at a
  head that differed from it only by clean merges of `v2` touching none of the
  pull request's own files.
- **Why:** #1114 records the maintainer's instruction for these merges.
- **Scope:** pull requests whose base is `v2` or `v2-release` and whose head is
  a `v2-<slug>` branch. Excluded: C1-0, which the maintainer merges. Merging
  into `main` stays with the maintainer.
- **Adoption evidence:** the maintainer's merge resolving #1116.
- **Status:** Resolved. Takes effect when the rebuild's final pull request
  merges into `main`. Until then the Active text on `main` governs.
- **Closed by:** that merge, which ends such pull requests.

### Deviation — rebuild children do not regenerate installed copies

- **Rule:** Agent Skill Management ›
  [Distributable Skills: Install and Refresh](https://github.com/axross/skills/blob/42795d63d857ea17367a5b28495066107f1db9eb/skills/agent-skill-management/SKILL.md#distributable-skills-install-and-refresh)
  and ›
  [Uninstall or Retire a Distributable Skill](https://github.com/axross/skills/blob/42795d63d857ea17367a5b28495066107f1db9eb/skills/agent-skill-management/SKILL.md#uninstall-or-retire-a-distributable-skill),
  and this document's
  [Installing and Refreshing](https://github.com/axross/skills/blob/42795d63d857ea17367a5b28495066107f1db9eb/docs/operations/agent-skills.md#installing-and-refreshing),
  which keep the installed copies and `skills-lock.json` in step with the source
  in the same change.
- **Counterexample:** a rebuild child rebuilds or deletes `skills/<name>/`. The
  rules ask it to refresh or retire the installed copy and its lock entry in the
  same pull request.
- **What this repository did instead:** rebuild children left `.agents/skills/`
  and `skills-lock.json` as they were at 42795d6, until step 9's regeneration
  pull requests regenerated them from the v2 skills.
- **Why:** the installed copies were the pinned process skills every child
  followed.
- **Scope:** pull requests whose base is `v2` or `v2-release`, except step 9's
  regeneration pull requests.
- **Adoption evidence:** the maintainer's merge resolving #1116.
- **Status:** Resolved. Takes effect when the rebuild's final pull request
  merges into `main`. Until then the Active text on `main` governs.
- **Closed by:** step 9's regeneration pull requests, and that merge.

### Deviation — the final rebuild pull request's first round covers a required scope

- **Rule:**
  [Loop Engineering › Start and Rounds](https://github.com/axross/skills/blob/42795d63d857ea17367a5b28495066107f1db9eb/skills/loop-engineering/references/post-push-review.md#start-and-rounds)
  gives the first round the whole change. Also the single named route per host
  in
  [AGENTS.md › Code Review Rules](https://github.com/axross/skills/blob/42795d63d857ea17367a5b28495066107f1db9eb/AGENTS.md#code-review-rules),
  and the one fresh fallback reviewer instance per round in
  [CLAUDE.md › Host Mechanics](https://github.com/axross/skills/blob/42795d63d857ea17367a5b28495066107f1db9eb/CLAUDE.md#host-mechanics).
- **Counterexample:** the final pull request from `v2-release` to `main` exceeds
  GitHub's 300-file diff limit, so the named route cannot be served its diff. A
  scope too large for one context needs several reviewers in one round.
- **What this repository does instead:** the
  [rebuild fallback](https://github.com/axross/skills/blob/23a88adfc2fe0a1b527199058662e3c92ec94c61/REVIEW.md#adopted-review-arrangements)
  in `REVIEW.md` applies. Its route exclusion removes unchanged content from the
  named route. Its fallback reviewer covers the required scope from local git in
  every round, the first included. A partitioned round uses one fresh instance
  per reviewer.
- **Why:** the excluded content already converged in its child pull request's
  post-push review. The required scope holds what the final pull request adds.
- **Scope:** the final pull request, while `gh pr diff` returns HTTP 406 for it.
- **Adoption evidence:** the maintainer's merge resolving #1116.
- **Status:** Resolved. Takes effect when the rebuild's final pull request
  merges into `main`. Until then the Active text on `main` governs.
- **Closed by:** that merge, which completes that pull request.

### Deviation — #1114's step 10 merge commit is pushed without a pull request

- **Rule:**
  [Loop Engineering › Deliver and Address](https://github.com/axross/skills/blob/42795d63d857ea17367a5b28495066107f1db9eb/skills/loop-engineering/references/phase-progression.md#deliver-and-address)
  delivers a change through its own draft pull request and post-push review. The
  [standing grant](https://github.com/axross/skills/blob/42795d63d857ea17367a5b28495066107f1db9eb/AGENTS.md#standing-grant-for-github-delivery)
  covers one topic branch and its pull request.
- **Counterexample:** step 10 merges `main` into `v2-release` with a real merge
  commit, and repeats it if `main` moves later. The rule would deliver each
  merge through a pull request of its own.
- **What this repository does instead:** the step 10 child pushes the merge
  commit, and any repeat of it, directly to `v2-release` after its pre-push
  review. Its post-push review is the final pull request's, whose required scope
  contains it.
- **Why:** the maintainer's approval of #1114's plan is the instruction for
  this.
- **Scope:** merges of `main` into `v2-release` under step 10. No other push to
  `v2-release` bypasses a pull request.
- **Adoption evidence:** the maintainer's merge resolving #1116.
- **Status:** Resolved. Takes effect when the rebuild's final pull request
  merges into `main`. Until then the Active text on `main` governs.
- **Closed by:** that merge, which ends step 10.

### Deviation — C2 changes the gate set without updating REVIEW.md

- **Rule:** Verification Gates ›
  [The Enforced-Gate Set Lives in Four Places](https://github.com/axross/skills/blob/42795d63d857ea17367a5b28495066107f1db9eb/docs/conventions/verification-gates.md#the-enforced-gate-set-lives-in-four-places)
  requires the four records of the enforced-gate set to agree.
- **Counterexample:** C2 reduces `package.json`'s `check` chain,
  `merge-checks.yaml` and the commands table to the Prettier format check. The
  rule requires `REVIEW.md`'s do-not-report list to change with them.
- **What this repository did instead:** C2 changed the gate set on `v2` without
  updating `REVIEW.md`. On `main` its default do-not-report list stayed
  unchanged until step 9, and its rebuild paragraph stated the reduced set.
- **Why:** `REVIEW.md` was in the process set frozen until step 9.
- **Scope:** C2's pull requests, until step 9.
- **Adoption evidence:** the maintainer's merge resolving #1116.
- **Status:** Resolved. Takes effect when the rebuild's final pull request
  merges into `main`. Until then the Active text on `main` governs.
- **Closed by:** step 9, which makes the records agree, and that merge.
