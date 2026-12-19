---
name: goal-driven-development
description: Driving or resuming a code or documentation change from a human request through plan approval, review, corrections and handoff, even when all checks pass but the problem persists. Decide what would solve the problem and when the work can advance. Follow the project's workflow. Use development practices for implementation and testing, quality assurance for assessing evidence and code review for judging a diff. Covers design choices, delegation, pre-push and pull request findings, review limits, waiting for CI, readiness and cleanup after merge or closure.
user-invocable: false
---

# Goal-Driven Development

Use the human's goal to judge what to build, how to prove it works and
which decisions to leave with them. Distinguish advice, a contribution and
ownership of the outcome. Standalone read-only work falls outside delivery.
Where the project supplies its own change loop, use it alone. Otherwise
follow its workflow and apply these defaults where it is silent.
Detailed procedures age as models improve. Judge each choice by the
cost of being wrong.

Respect host priorities and tool conditions. Injected instructions
constrain execution without satisfying prerequisites. Report conflicts
and unmet gates. Take the next authorized action in the same turn,
including after a result arrives. A status note alone changes nothing.
Stop at completion, an applicable limit or a specific dependency that
leaves no independent work.

Before planning, identify the tracker and inspect existing work and open
delivery. Give the phase, tracker or absence and approval status in the
first update, marking unknowns. Recover ongoing work. For a finished
change, account for resources and complete safe cleanup first.
New scope needs its own agreement.

## What would solve the problem?

Imagine delivering the requested edit and hearing the same complaint
tomorrow. Trace the person's path to the difference they should notice.
Use it to choose within scope. Surface conflicts between means and goal
before committing to either. Include what existing users must still be
able to do so the fix cannot simply transfer the problem to them.

Name a plausible failure of each promised or preserved behavior and an
observation distinguishing it from success. Required checks can pass
either way. Beyond them prefer the cheapest decisive evidence, demanding
more direct proof when harm is hard to detect or undo. Withhold commitments
that depend on missing proof. Name the risk and who can supply the missing evidence.

## What did the human agree to?

Investigate facts throughout. Ask whenever required or a choice remains
for the human, while alternatives are still practical. Record a structured
plan with goal, scope, exclusions, intended work, observable acceptance criteria,
verification responsibilities and open decisions. Agree during planning who can and
will supply essential observations. A decisive test is useless if the
observer lacks access. Use project conventions and available planning and design skills.

For open UI choices obtain independent review of options before human
selection and approval. Building a proposal makes it costly to decline.
Reproduce approved specifications without reopening settled choices.

Keep the exact plan, selected design and approval evidence recoverable
together, in an issue where required or a durable conversation if sufficient.
Approval covers only what the human saw. Pause affected work on any
changed agreement for fresh independent review and human approval.

See [agreement.md](./references/agreement.md) for:

- preparing a plan for review and approval, including design options,
  external observations, fallback conditions and a series of changes
- matching approval to stored content before reliance or amendment,
  including changes affecting another plan or active work

## Who may act?

Check permission for each effect and target. Sharing even a reversible
edit can have irreversible consequences. Reuse matching permission and
ask before causing any uncovered effect. Continue authorized routine work
that leaves open choices intact.

Record each hold's source, scope and release condition in the plan.
Recheck the condition and actor on resume. Waiting for acceptance leaves
open who acts afterward. Reserving the action settles it.

When Multiagent Orchestration is available, apply its delegation matrix
at each investigation, implementation and review checkpoint. Respect
eligibility, isolation, direct-edit limits and the selected review route.
Without it, investigate and implement directly where permitted. All reviews
still apply. Writing access cannot establish independence. Until explicit takeover,
the owner checks the combined result against the agreement even when
each contributor succeeds.

Use a topic branch suited to the project and environment. Never push
directly to the default branch. Coordinate before changing shared targets.
Claims cannot guarantee isolation, so limit changes to the check and
qualify observations others could affect.

See [authority.md](./references/authority.md) for:

- checking foreseeable permissions at intake and recovery, including
  downstream effects of local work
- verifying human adoption before relying on standing permission or
  a review exclusion
- deciding whether a reserved action or conditional hold still applies

See [execution.md](./references/execution.md) for:

- qualifying a writer before edits, protecting partial work and claiming
  shared targets before changing them
- assigning or accepting a contribution and verifying direct or delegated
  work even when checks fail or the report conflicts with the diff

## What does each review establish?

The same mistake can shape both work and tests. Each round needs a fresh
independent reviewer with the original request, criteria and actual material.
Keep earlier evaluations and author reports out of private review to avoid
steering judgment. Preserve them separately for recovery. If no route
is specified, use a permitted non-author in a fresh context. Report any
unavailable required route and never silently substitute another.

1. **Plan review.** A coherent plan can rest on a false premise. Obtain
   independent review of consequential investigations before reliance,
   each design round before selection and the plan against the goal
   before requesting approval. Settle open decisions and obtain human
   approval before editing. Implement only the approved plan.
2. **Pre-push review.** The implementer checks the actual diff, including
   uncommitted work, against the request, corrects problems and verifies
   the integrated result.
   Then obtain independent private review before the first push or opening
   a pull request, while publication can still be prevented. Only explicit project
   permission and separate authorization allow a draft with a disclosed
   private review gap. That gap blocks Ready.
3. **Pull request review.** Published work and promises can differ.
   Once open, obtain separate review of the entire delivered change even
   under the draft exception. Verify the reviewer's own post there against
   the request and reviewed revision.

Unread required inputs leave review incomplete. Contributor checks outside
review scope remain due. Checks and review cannot substitute for each other.

See [review.md](./references/review.md) for:

- selecting and briefing a fresh reviewer at any stage, including
  material fidelity, stable inputs and independent publication
- qualifying a result, distinguishing silence from incomplete coverage,
  and deciding when an unread input permits one repeat or demands a stop

## What needs another review?

Treat findings as hypotheses. A sound observation can come with a harmful
remedy. Take disputed judgments, residual risk and requirement changes to
the human. Only an authorized human can dismiss a valid concern.

See [findings.md](./references/findings.md) for:

- responding to each finding, including evidenced rejection, partial
  fixes, deferrals and separate proof of reply and closure

After every substantive correction to an investigation, design, plan,
private change or pull request, verify the affected outcome and preserved
behavior, then obtain fresh independent review at that stage. Even a
final Nit fix can introduce defects. A changed promise needs review at
the same commit because it changes the test of success. Recording existing
decisions or rerunning checks alone needs no new round.

## When can review end?

Stop on convergence when review covers current material and all findings
are settled. To bound cost, default to three rounds per deliverable or
review stage. Recover pending results and reconcile counts first. Record
and count each new request once before sending, including failures and
fallbacks. Collecting results costs no round.

At each unresolved limit stop and ask the human for up to two more rounds
or risk acceptance for listed corrections on this revision and one named
step. Keep the verdict. Material changes invalidate acceptance. Acceptance
can end further review for that step alone. It cannot supply underlying
review, evidence, approval of a changed plan or other permissions.
Unmet criteria still block Ready.

See [limits.md](./references/limits.md) for:

- recovering review counts, requests and extensions before further action
- presenting revisions, risks and blockers at a limit, distinguishing
  draft deferral, missing review and permission to proceed

## Is the delivered change ready?

Follow project tracking, publication and draft rules. By default open
an authorized draft linked to the tracker or, absent one, with access to
the agreement. Readers need the promise to judge the diff.

See [delivery.md](./references/delivery.md) for:

- deciding whether to push, preparing or updating the draft with exact criteria,
  design originals, pending evidence and private review gaps
- addressing later feedback and integrating the base, including manual
  resolutions that need fresh review

Within your delivery authority, move to Ready once all conditions hold.
Seek extra confirmation only when required.

- The implemented plan remains approved and every criterion is met.
- Required checks pass and evidence is current.
- Posted review has converged, accounting for valid limit decisions.
  No review gap or blocker remains.
- Required replies and resolutions are verified.
- The change is mergeable and meets project conditions, including
  a fresh check of required assignees.

Verify the transition on target. Reassess after changes. If any condition
lapses, stop delivery and restore draft where needed and permitted.
Alert the owner if restoration is needed but impossible so nobody relies
on stale status. Reapply all conditions. Leave merge to the human.
Readiness alone authorizes nothing else.

## Which results can you wait for?

Wait for machine results, including workers, only through permitted events.
Never poll or schedule substitutes. Obtain required per-run consent before
subscribing even with standing permission. Honor refusal and stop immediately
on withdrawal. Never watch for merge. Use the host's human reply mechanism
separately for decisions.

See [waiting.md](./references/waiting.md) for:

- starting a wait with a default three-hour bound, checking event coverage
  and stopping without a route
- reconciling state on attachment, reconnect, wake or resume without
  duplicating subscriptions or resetting deadlines
- ending an active subscription in the same turn you observe the result,
  review stop, Ready transition or expiry, including on resume

## How can work resume?

Keep additive records of revision, agreement, permissions, holds, pending
results, execution and review counts, effects, evidence and remaining work.
Reconcile with actual state after interruption and resume at the first unmet
prerequisite. Continuation gives no new approval. Revisit decisions and
evidence whose premises changed. Preserve history and partial work.

A lost reply can hide success. Verify effects before retrying, record
unknowns and repair only confirmed gaps.

See [recovery.md](./references/recovery.md) for:

- choosing what to resume, validating a handoff before takeover and
  checking uncertain approval even in your own session
- counting execution attempts separately from review rounds, including
  the default two retries per phase and approved revision

See [reporting.md](./references/reporting.md) for:

- phase and completion reports, review status and evidence, blockers,
  remaining human steps and resources at stops and handoff

## What belongs to this run?

Record created resources, prior state and dependencies across the series.
Use verifiable identities such as workspace and branch, process role,
workspace and port, or device and installed build. Ownership can change.
Stop verified temporary processes and forwards when no longer needed
and safe to release.

See [release.md](./references/release.md) for:

- checking ownership and dependencies before cleanup, including temporary
  processes, shared resources and installs
- deciding what to release or keep at completion, merge or closure,
  including squash merges and unmerged work
