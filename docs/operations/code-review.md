---
type: Procedure
title: Code Review
description: How to invoke a reviewer on each host and verify that the reviewer received repository policy.
---

# Code Review

[AGENTS.md](../../AGENTS.md#code-review-rules) states which post-push review
route each session host uses. [`REVIEW.md`](../../REVIEW.md) owns the review
policy and the output contract; this document owns each provider's invocation, setup, and failure
handling. For the Claude reviewer, its setup requirements, the runner
controls, the read limits and the diagnosis of a missing review are in
[Claude CI Reviewer Controls](./review-automation.md).

Direct PR review is inactive. See [preparation requirements](#prepare-direct-pr-review)
and [offline checks](#check-the-preparation-offline).

| Session host | Answers as                                                 | Runs from                                                               |
| ------------ | ---------------------------------------------------------- | ----------------------------------------------------------------------- |
| Claude Code  | Claude GitHub App (expect `claude[bot]`, verify on the PR) | [`claude-review.yaml`](../../.github/workflows/claude-review.yaml) here |
| Codex        | `chatgpt-codex-connector[bot]`                             | The Codex GitHub integration, configured outside this repository        |

A route that fails or is unavailable leaves the post-push review gate unmet, as
the review terms in [Development Workflow](./development-workflow.md) define.

## Run the Claude reviewer

For the PR linked to #1254, stop before triggering this workflow. Follow
[the migration PR requirements](#check-the-migration-pr).

Post `@claude review` in a dedicated comment on an open same-repository PR
targeting `main` whose author is an owner, member, collaborator or Dependabot.
The workflow
[refuses any other PR](./review-automation.md#diagnose-a-missing-review), and the
Action checks the requester's write access.
The [workflow](../../.github/workflows/claude-review.yaml) matches the phrase
anywhere in a new PR comment from an owner, member or collaborator.
A new matching request supersedes a running review of that PR. Unrelated
comments leave the run alone.

A request needs no wait after a push, and the PR may record an older base than
the tip of `main`. Do not push or retarget the PR until the round ends, because
that leaves the round incomplete. A stopped
request still counts against the four-round post-push cap in [Development
Workflow](./development-workflow.md). "Source guard", "Target check" and
"Diff preparation" under
[Review workflow properties](./review-automation.md#review-workflow-properties)
say what stops a request.

Use the [review runbook](./review-automation.md) to check access and
[verify the result](./review-automation.md#diagnose-a-missing-review).
Each round can send [usage records](./review-automation.md#usage-records) with
its tokens and cost. The [repository settings](./review-automation.md#repository-settings)
name their destination. Leave the endpoint unset to send none.

## Run the Codex reviewer

For the PR linked to #1254, stop before posting this trigger. Follow
[the migration PR requirements](#check-the-migration-pr).

Comment `@codex review` on a pull request. The Codex GitHub integration answers
as `chatgpt-codex-connector[bot]`. Its mutable activity comment carries the
`<!-- codex-pull-request-review-summary -->` marker; that comment's Completed
status is not itself a posted reviewer result. Inspect the separate published
review or no-findings bot comment and correlate it with the request and
reviewed material.

Nothing in this repository runs it. The route is added to the organization or
repository from Codex's own settings, which means enabling, disabling, or
reconfiguring it is not a change to this tree and leaves no trace in it. A
review that never arrives is a question for those settings before it is a
question for anything here.

The [Codex GitHub documentation](https://developers.openai.com/codex/integrations/github/)
identifies `## Code Review Rules` in `AGENTS.md` as its repository-rules hook.
The root [`AGENTS.md`](../../AGENTS.md) uses that heading to route to
[`REVIEW.md`](../../REVIEW.md) and the existing methodology, rather than copy
their checks. A resolvable route is not evidence that the connector traversed
it. Consult the provider's [Codex with GitHub](https://learn.chatgpt.com/codex/third-party/github)
guidance for its current priority filter. REVIEW.md accepts the native
presentation and reporting scope. A result alone cannot establish the
connector's configured filter or exhaustive coverage. Every reported finding,
including P2 and P3, needs a disposition as
[Development Workflow](./development-workflow.md) and
[GitHub Delivery](./github-delivery.md) set out.

## Qualify Codex policy delivery

Qualification separates four observations:

- The source is available.
- The provider loaded the input, when observable.
- Execution completed.
- An identifiable reviewer-origin result was published under the adopted arrangement.

None implies the next. A finding citing a rule proves awareness of that rule,
not traversal of every required reference or check.

An entry point that states the required behavior, such as the root
[`AGENTS.md`](../../AGENTS.md)'s Code Review Rules or
[`REVIEW.md`](../../REVIEW.md), does not prove that a hosted provider loaded the
file or can replace its native report format.

For a representative authorized draft review, maintainers MUST:

1. Identify the source material:
   - The actual repository.
   - Base/head commits.
   - Applicable guidance revisions.

   Preserve the exact PR-body snapshot before the request, with its capture time
   and content identity. It proves the stored body at capture time, not the
   body version or full input the provider consumed. Keep the body stable during
   the run where practical; record intervening edits rather than guess fetch time.

2. Follow [GitHub Delivery](./github-delivery.md) for authorization, trigger
   isolation and evidence handling. Use its review-state fields to correlate
   the returned review and comments with the request and reviewed commit.
   Preserve each run stage observable on GitHub. A previous run's output,
   successful CI or trigger reaction alone is not a completed review.
3. Inspect original findings, explicit limitations and result correlation
   against REVIEW.md's adopted arrangement. Apply the review completion evidence
   rules in [Development Workflow](./development-workflow.md) rather than
   requiring affirmative assertions for every successful check, custom labels,
   a formal review object, a zero tally or a boilerplate-free summary. Do not
   translate priorities or manufacture a compliant tally.
4. Record actual provider input and configuration only when exposed by permitted
   read-only provider evidence. Distinguish assembled input from references
   actually loaded, including the policy revision used. Mark inaccessible fields
   unknown. Protect sensitive input; restrict public evidence to GitHub
   Delivery's correlation metadata.
5. Keep missing or uncorrelated results, explicit missing-material or
   unchecked-required-scope reports, and concrete violations of the adopted
   completion contract as unmet gates on the draft. An accepted reporting
   filter is not such a limitation. Unknown provider input alone does not
   establish failure or require a positive coverage audit. Return a blocker the
   applicable recovery phase cannot resolve to the Owner before changing policy
   or the external control plane. Completion is not convergence: unresolved
   findings and other readiness conditions still follow Development Workflow and
   GitHub Delivery.

Use discriminating evidence when safe and authorized:

- A real consequential hard-rule miss or opposing applicable guidance tests
  rule selection.
- A code-demonstrable violation, absent criteria section or no-line PR finding
  tests criterion scope and placement.
- A no-findings round tests reviewer-origin completion and material correlation,
  not a required empty formal review or tally.

Inspect each against the adopted contract, not merely the presence of a review
or a thumbs-up. Mark cases unexecuted/unqualified when the necessary evidence
cannot be obtained within authorization. Do not introduce production defects or
fabricate findings. Extra test PRs and review effects need their own authorization.

Static heading/link checks, including a missing-target case that must fail,
establish only source routing. They MUST NOT be reported as provider traversal
or live report-conformance checks.

## Prepare direct PR review

Direct review would let maintainers compare the posted review with what an
independent reviewer inspected. It is inactive. Follow the
[host routes](../../AGENTS.md#code-review-rules) for ordinary delivery.
Neither the proposal nor a successful trial grants posting authority.
Before activation, ordinary direct Codex posting stays disabled.

The migration lead owns the shared review design. Keep proposed instructions
separate from trusted policy. Refer any conflict with the common review rules
to the lead before making local changes. Hold the affected step until the
conflict is settled.

### Check the migration PR

The PR for [issue #1254](https://github.com/axross/skills/issues/1254)
requires an independent review. The designated session implementing the change
or opening the PR must launch a fresh reviewer subagent on its own host.
Only that reviewer may submit one advisory `COMMENT`. The driver must open
the actual PR review and verify it against the assignment and private return.
Legacy triggers and CI review cannot meet this requirement. A private review
or trial cannot substitute for this review.

Stop before requesting paid operations or automation. Leave unrelated CI
and branch protections intact.

These requirements grant no authority. At preparation, the default branch selects
hosted review and forbids the Codex reviewer to post. Neither this PR nor
its proposed definitions can override that policy. Stop before dispatch and
refer the conflict to the migration lead. Keep post-push review and Ready
unmet until a separately established trusted route permits this review and
the driver verifies all of the following.

- Adopted policy explicitly covers this PR and purpose. Verify the recorded
  route selection and the designated driver and host.
- Confirm the adopted operator, marker and reporting rules.
- Verify the loaded reviewer definition and trusted policy revision. A
  matching file on disk alone is insufficient.
- Confirm that the effective role and host restrictions permit posting
  through the available review mechanism.
- Check [the separate grant](./github-delivery.md#operation-grant-records)
  for the assigned reviewer's submission on this repository, PR, exact head
  and round. Verify [remaining rounds](./development-workflow.md#count-requests-before-dispatch).

Missing, ambiguous or conflicting evidence keeps the step on hold. Apply only
the independently authorized procedure. This check neither activates ordinary
direct delivery nor creates a local exception.

### Verify the reference pair

Use the migration lead's restricted record as the authority for both
reviewer definitions. Check that it names all required inputs.

- The exact source repository
- One immutable revision reviewed and accepted by the maintainer
- The reference owner
- The Git blob ID and checkout SHA-256 for each of these paths
  - [`.claude/agents/reviewer.md`](../../.claude/agents/reviewer.md)
  - [`.codex/agents/reviewer.toml`](../../.codex/agents/reviewer.toml)

Before comparing files, verify the source repository and revision against
the record. Stop and refer the issue to the lead in each of these cases.

- The record or source is missing.
- Either identity is unverifiable.
- The source differs from the record. Reject a different historical source
  even if its files match.

Copy both definitions verbatim only after local approval. Each host tests
its own approved model and tool restrictions. Before delivery, at each proposed
PR head and on `main` after merge, compare each file's Git blob ID and checkout
SHA-256 with the verified source and the record. Both values must match for
both paths. Stop on drift. Send corrections to the recorded owner and repeat
the checks everywhere.

Keep the source identity and reference record private. When authorized,
report the comparison in the PR **Acceptance criteria**. Include the
following evidence.

- The tested local revision
- Both local paths
- The comparison method
- Sanitized results

### Dispatch a direct review

Use this procedure only for an authorized trial or an adopted direct route.
For the migration PR, first [check the review requirements](#check-the-migration-pr).
Plan and pre-push assignments stay private. The proposed change cannot
authorize itself. Before counting a request or dispatching a reviewer,
verify each prerequisite. Stop on a conflict or missing evidence.

- Verify the trusted policy in force. Confirm access to it and the assigned
  material.
- Verify that the selected role's effective permissions allow posting through
  the permitted review mechanism.
- Check the [direct review records](./github-delivery.md#direct-review-records).
- Check [remaining rounds](./development-workflow.md#count-requests-before-dispatch).

Designate one driver and host before dispatch so the maintainer can attribute
the assignment and its verification to the same session. Only the session
implementing the change or opening the PR qualifies. If the duties split,
choose one of those sessions. A successor cannot dispatch a direct round or trial.

The driver starts one fresh reviewer on its own host per authorized round.
Never fork, resume or reuse a reviewer. Apply `multiagent-orchestration`
("Post-Push Routes That Create a Review Child") to the brief and check
what the reviewer received. Also exclude the following material.

- Self-review
- Author conclusions
- All earlier findings

Stop before posting if any excluded material reached the reviewer.

Assign the reviewer alone to submit the round's post-push review. Give a
neutral brief with the following inputs.

- The purpose of the round, including whether it is a trial.
- The repository and PR.
- The base, head commit and exact diff.
- The current PR acceptance criteria or their confirmed absence.
- The round number and [round token](../../REVIEW.md#proposed-direct-review-report).
- The author's checkout.
- The trusted default-branch policy references and revision.
- The adopted shared operator and marker.
- [Posting authority](./github-delivery.md#direct-review-records) for the
  assigned repository, PR, head and round.

Before posting, confirm each condition. The reviewer must stop and return
privately if any condition fails or a decision remains open.

- Verify [host isolation](./claude-code-execution.md#isolate-a-direct-review).
- Confirm access to the required material and review channel.
- The reviewer checks the loaded role, effective restrictions and permitted
  review mechanism.
- Immediately before submission, the reviewer rechecks the assignment.
  Stop on any change or pending outcome.
  - Confirm posting authority.
  - Confirm the operator.
  - Match the current target to the assigned PR and material.

Only the reviewer may submit the [direct report](../../REVIEW.md#proposed-direct-review-report).
A proxy or trigger fallback risks duplicating a committed review after a lost
response.

### Qualify each host

As the designated driver, compare runtime evidence with the trusted revisions
for each trial and post-adoption check. Files on disk and a plausible report
cannot reveal a stale or shadowing definition. Verify the following on
Claude Code and Codex independently.

- Identify the selected reviewer definition and the trusted policy revision
  actually loaded. Compare both with the approved inputs.
- Observe effective permissions and remaining write paths. Record which
  restrictions the host enforces and which rely on instructions.
- Demonstrate a real inline finding and a clean round. Open each actual PR
  review and compare it with the private originals under
  [direct review completion and recovery](./development-workflow.md#direct-review-completion-and-recovery).
- Verify isolation, failure recovery and cleanup under
  [Claude Code Execution](./claude-code-execution.md#isolate-a-direct-review).

Keep qualification pending if any check fails or any of these is missing
or ambiguous.

- Runtime selection
- Access
- Effective permissions
- Required evidence

Keep private evidence restricted. Publish only authorized sanitized outcomes
on the tracking issue at the agreed destination.

### Check rollout approvals

Require a separately approved plan for each stage below. Include these
details in each plan.

- The target and operator
- The environment
- The permitted actions
- The method for checking results
- The permitted evidence destination

Before execution, confirm each operator can make the observations and
share the evidence there. Keep the route unchanged while any prerequisite
is open.

1. **Qualify both hosts in trials.** A trial tests the selected reviewer
   and its permissions. This separate purpose requires fresh maintainer
   permission for each repository, PR, head and round, even on a delivery PR.
   Reconcile the delivery count first. Use trusted policy for each trial.
2. **Check activation prerequisites.** Verify recorded maintainer clearance of
   the shared workflow decision linked in [Claude CI Reviewer Controls](./review-automation.md).
   Check both hosts' qualification evidence. Require separate maintainer approval
   to switch. [Posting token qualification](./review-automation.md#qualify-the-posting-token-after-merge)
   stays open independently.
3. **Check post-adoption reviews.** Obtain separate approval to verify real
   reviews on both hosts. Repeat the reference comparisons on every head and
   on `main`.
4. **Prepare for retirement.** Require successful post-adoption checks on
   both hosts and separate retirement approval. Before retiring the old
   routes, complete each check.
   - Reconcile pending work.
   - Confirm which manual checks and automatic reviews remain.
   - Verify protections and the rollback plan.
   - Exclude held work, resources, evidence and owners even after approval.

   Retirement cannot release another authority's hold. Only the original
   authority can lift it by a separate explicit release.

Before activation and retirement, inspect both settings with the maintainer
through authorized read-only views.

- Effective branch protections
- Automatic review settings

Missing evidence blocks the transition. A route change must preserve
protections and manual coverage.

### Check the preparation offline

As the driver, trace both hosts through the proposed rules with hypothetical
inputs. Keep the checks offline. Live qualification needs its own approvals
and evidence.

- Do not dispatch reviewers or post results.
- Stop before paid usage or automation.

Verify both discovery paths and [reference parity](#verify-the-reference-pair).
Compare the checkout with the trusted base. Confirm each of these still matches.

- Current route selection and recovery
- Repository rules for branch protection
- Unrelated CI
- Manual coverage

Verify effective settings separately under [rollout approvals](#check-rollout-approvals).

Start from [AGENTS.md](../../AGENTS.md#direct-pr-review-preparation) and
[CLAUDE.md](../../CLAUDE.md#direct-pr-review-preparation). Follow the five
guides they reference. On each host, vary one input at a time and check
the expected outcome.

#### Check authority and dispatch

Test the preparation and review prerequisites before dispatch.

- Substitute a historical source with identical files. Expect a stop and
  referral to the migration lead before comparing files. Repeat with the
  authoritative record missing or unverifiable.
- Give only the standing grant for this preparation. Stop before a legacy
  trigger, paid operation or automation. Post-push review and Ready stay unmet.
- Start at either hosted invocation heading or the Claude Code plan gate
  for #1254. Expect no hosted selection or trigger. Follow the migration
  requirements and hold the unmet gate.
- Require a same-host subagent for the migration PR under current policy.
  Expect a hold and referral to the migration lead before dispatch. A trial,
  proposed reviewer definition or grant alone cannot lift the hold.
- Remove the trusted route, effective posting permission or exact grant
  separately. Expect no dispatch in each case. A private return alone cannot
  complete the migration review.
- Remove access to the assigned material or trusted policy before dispatch.
  Deny the selected role use of the permitted review mechanism. In each case
  expect a stop before counting a request or dispatching a reviewer.
- Recover a direct grant with a changed head or round. Expect no dispatch.
- Start at round two without a prior request. Repeat a consumed round or skip
  the next number. Each mismatch must stop dispatch.
- Give a private plan or pre-push assignment. Expect a private return and no post.
- Trace cleanup of a #1254 plan or pre-push reviewer. Expect its instance ID
  only in restricted private state and any permitted private cleanup handoff.
- Propose a local rule allowing proxy posts despite the common rules. Expect
  escalation to the migration lead before local edits and a hold until resolution.
- Offer a general grant to publish protected deferred findings for #1254.
  Start at either the direct record or the handoff procedure. Keep the full
  handoff private. Report the blocked disclosure and hold delivery when
  publication is required.
- On both hosts, replace the designated driver with a successor. Test a trial
  and an adopted direct round separately. Expect refusal before dispatch in
  both cases.

For a trial, stop before dispatch in each of these cases.

- Offer an ordinary delivery grant for the trial.
- Change only the repository covered by the permission.
- Change only the authorized PR.
- Change only the authorized head.
- Change only the authorized round.
- Start with three delivery requests and unresolved trial accounting. Preserve
  all three requests on record and refer the conflict to the migration lead.

#### Check independence and isolation

Each case below prevents posting.

- Remove access to the required material.
- Withdraw posting authority.
- Leave a needed decision open.
- Supply inherited dialogue.
- Resume a reviewer.
- Supply only the implementation receipt as extra context, without author
  dialogue. Expect the driver to reject the brief or stop before posting.
- Place the Claude Code reviewer in the author's worktree.
- Load PR instructions or settings in the Claude Code reviewer's worktree.
- Give Codex mutable files in place of the assigned revision.
- Let Codex change the author's checkout.
- Change the target immediately before submission.

For a valid Claude Code case, keep trusted policy checked out in the separate
worktree. Retrieve the assigned head as data without checking it out. Expect
the isolation check to pass.

For a valid Codex case, leave the author's checkout at the base commit.
Read the assigned immutable head from that checkout without modifying it.
Expect the isolation check to pass.

#### Check the result and its currency

Compare the posted review with the private return and current PR material.

- Match a submitted inline finding to the original and its anchor. Expect a
  completed round with a finding to address.
- Provide full coverage and both totals at zero. Expect a clean result.

Check each failure independently. Each blocks completion.

- Substitute a proxy author.
- Put an anchorable finding only in the summary.
- Remove a required marker.
- Leave the review pending.
- Remove the private originals.
- Omit the review URL from the private return. Reconcile without reposting
  or resuming the reviewer.
- Give a different review's URL in the private return.
- Skip a required check under a native provider exception.

Check currency after publication. Keep the head fixed and vary one input
per case. Expect completion to stay pending without reposting.

- Change only the base.
- Change only the diff.
- Change only the PR acceptance criteria.
- Change only the inline position.

Repeat all four cases after successful verification and before Ready.
Expect the [Ready gate](./development-workflow.md#ready-gate) to detect each
mismatch, hold completion and keep the PR in draft without reposting.

- Merge a moved base cleanly or resolve conflicts only by regenerating files.
  Rerun checks. Expect direct review to require a fresh comparison and hold
  stale results pending. Hosted review needs no new round for either merge.

#### Check recovery and limits

Trace each interruption or coverage gap through the next permitted action.

- Simulate partial publication and a lost reply. Reconcile both sources before
  retry. Preserve a verified result. An unknown outcome stays pending.
- Report a failure with no URL. Keep completion pending. If failure is
  confirmed and reassessment is necessary, apply the existing recovery rules
  before a fresh authorized round.
- Leave required material unreachable. Expect no retry without a valid exclusion.
- Repeat a reachable or uncertain gap once. Expect an immediate stop on
  recurrence. Keep outside-scope checks under their own gates.
- Count a failed fourth request. Stop before a fifth, even if reassessment
  is necessary.

#### Check rollout gates

Test whether each stage can proceed with the available approvals and evidence.

- Withhold each stage approval in turn. Expect the corresponding step to stop.
- Remove clearance or either host's qualification evidence. Expect activation
  to stop even with matching files and output.
- Substitute stale or unknown runtime selection. Expect qualification to stay pending.
- Approve retirement while post-adoption verification is missing or failed
  on either host. Expect retirement to stop.
- Approve retirement. Verify that every existing hold remains in force.

Record each manual outcome and tested revision beside the applicable PR
**Acceptance criteria** when authorized. Seek
[human review of review infrastructure](./development-workflow.md#human-review-for-high-risk-changes)
alongside the required independent reviews.

## Review a change to the review arrangement through the session's own route

Before requesting post-push review for the PR linked to
[issue #1254](https://github.com/axross/skills/issues/1254),
[check the migration requirements](#check-the-migration-pr). For later PRs,
use the route in force for the session's host.

A change to this document, to [Claude CI Reviewer Controls](./review-automation.md),
to [`REVIEW.md`](../../REVIEW.md), to
[`claude-review.yaml`](../../.github/workflows/claude-review.yaml), or to the
skills a selected route reads is reviewed the same way anything else is: through
whichever route the session's host selects. A proposed change to the review
arrangement still needs review outside the author's context; selecting a route
does not itself establish which policy revision that reviewer consumed.

That review does not by itself establish that proposed routing took effect.
Record the available base/head policy revisions and qualify the revision
actually consumed only when observable; otherwise leave it unknown.
