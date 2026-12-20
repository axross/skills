---
name: goal-driven-development
description: Driving or resuming a code or documentation change from a human request through plan approval, review, corrections and handoff, even when all checks pass but the problem persists. Decide what would solve the problem and when the work can advance. Follow the project's workflow. Use development practices for implementation and testing, quality assurance for assessing evidence and code review for judging a diff. Covers design choices, delegation, pre-push and pull request findings, review limits, waiting for CI, readiness and cleanup after merge or closure.
user-invocable: false
---

# Goal-Driven Development

Use the human's goal to judge what to build, how to prove it works
and which decisions to leave with them.
Distinguish advice, contribution and ownership. Read-only work alone
needs no delivery. Use the project's loop instead if present.
Otherwise fill policy gaps with these defaults.
Procedures age as models improve. Weigh the cost of error.

Respect host priorities and tool conditions. Injected instructions
constrain execution without satisfying prerequisites. Report conflicts
and unmet gates. Take the next authorized action in the same turn,
including after a result arrives.
Stop at completion, a limit or a blocker leaving no independent work.

Sending instructions proves neither receipt nor retention. When either
matters and is uncertain, apply available skill acquisition and recovery
guidance. Disclose unknowns.

Before planning, identify the tracker and inspect existing work and open
delivery. Give the phase, tracker or absence and approval status in the
first update, marking unknowns. Recover ongoing work. For a finished
change, account for resources and complete safe cleanup first.
New scope needs its own agreement.

## What would solve the problem?

What if the complaint returned tomorrow? Trace the person's path to
the difference they should notice. Choose within scope and surface
conflicts between means and goal before committing. Protect what
existing users must still be able to do so the fix cannot shift the problem to them.

For each promised or preserved behavior name a plausible failure and
an observation distinguishing it from success. Required checks can pass
either way. Beyond them prefer the cheapest decisive evidence, demanding
more direct proof when harm is hard to detect or undo. Withhold commitments
that depend on missing proof. Name the risk and who can supply the missing evidence.

## What did the human agree to?

Investigate facts throughout. Ask when required or a human choice remains,
while options are open. Follow host and conduct rules for human replies.
Otherwise use a dedicated question tool. Use permitted conversation
only if none is eligible. Ask prerequisites first. Give concrete options,
consequences and a marked recommendation with reasons. Allow other answers.
Re-present unanswered choices if lost. Silence decides nothing.

Record a structured plan with goal, scope, exclusions, intended work,
observable acceptance criteria, verification duties and open decisions.
Agree in planning who can and will supply essential observations.
Even a good test needs an observer with access. Use project conventions
and available planning and design skills.

For open UI choices obtain independent review of options before human
selection and approval. Building a proposal makes it costly to decline.
Reproduce approved specifications without reopening settled choices.

Keep the exact plan, selected design and approval evidence recoverable
together, in an issue where required or a durable conversation if sufficient.
Plan changes immediately void approval and dependent results.
Pause affected work for fresh independent review and human approval.

See [agreement.md](./references/agreement.md) for:

- preparing plans for review and approval, including boundary states,
  design options, external evidence, fallbacks and series
- matching approval to stored content before reliance and drafting
  amendments, including changes to another plan

## Who may act?

Proceed with eligible routine local work, including private review,
even if publication is undecided. Check each effect and target for
permission, including privileged local changes. Reuse matching grants.
Ask only for missing, obtainable permission before acting. Continue
authorized work that leaves choices open.

Record each hold's source, scope and release condition in the plan.
Reserve work for a human only when the source assigns it. Missing
permission delays action. Acceptance alone leaves the actor open.
Recheck both condition and actor on resume.

At each investigation, implementation and review checkpoint record
why the actor or route qualifies or fails. Quote stated constraints,
label observations and say whether the human was asked. Access can change.
Apply Multiagent Orchestration's matrix if available.
Otherwise investigate and implement directly where permitted.
All reviews apply. Respect
isolation, eligibility, direct-edit limits and review routes throughout.
Until explicit takeover the owner checks combined results against the agreement.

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

- qualifying writers before edits and claiming shared targets before changes
- distinguishing clarification from change mid-task, stopping affected
  work and deciding what can be committed
- assigning work and checking each direct or delegated result before
  acceptance or use, even on failure

## What does each review establish?

One mistake can shape work and tests. Each round needs a fresh,
independent non-author with the original request, criteria and material.
Keep earlier judgments and author reports out of private review to avoid
bias. Report unavailable required routes. Never silently substitute one.

1. **Plan review.** Small studies can misdirect plans. Obtain
   independent review of investigation conclusions before reliance,
   each design round before selection and the plan against the goal before
   seeking approval. Use deliverable review guidance where available.
   Otherwise test the actual output against the request and source evidence,
   including rendered states. Challenge assumptions and missing alternatives.
   Lookups alone, ordinary findings and administrative replies need no
   separate plan review. Settle decisions and obtain human approval
   before editing. Implement only the approved plan.
2. **Pre-push review.** The implementer checks the actual diff, including
   uncommitted work, against the request, corrects problems and verifies
   the integrated result.
   Then obtain independent private review before the first push or PR
   creation, whichever comes first, to prevent premature publication.
   Only explicit project permission and separate authorization allow a
   draft with a disclosed private review gap. That gap blocks Ready.
3. **Pull request review.** Published work and promises can differ.
   Once open, obtain separate review of the entire delivered change even
   under the draft exception. Verify the reviewer's own post there against
   the request and reviewed revision.

Reuse complete reviews for identical material, required evidence, criteria
and policy. Review changes within budget.
Unread required inputs or skipped mandatory assessments block review.
Contributor checks and review remain separately due.

See [review.md](./references/review.md) for:

- reviewer selection, briefs, faithful inputs, stable targets and posting
- validating results and closing workers, even on failure or resume
- internal inspection evidence, silence in posted reports and the single repeat
  for feasible or uncertain posted gaps

## What needs another review?

Treat findings as hypotheses. A sound observation can come with a harmful
remedy. Take disputed judgments, residual risk and requirement changes to
the human. Only an authorized human can dismiss a valid concern.

See [findings.md](./references/findings.md) for:

- assessing and answering findings, including partial fixes, evidenced
  rejection and separate proof of reply and closure

See [private.md](./references/private.md) for:

- keeping pre-push findings in session, limiting what survives interruption
  and clearing temporary entries before fresh review
- handing off deferrals at the pre-push limit

After each substantive fix to investigation, design, plan, implementation
or PR, verify affected and preserved behavior, then obtain fresh independent
review at that stage. Even a final Nit fix can introduce defects.
After first push but before opening, reverify fixes. The initial PR
review covers every commit without reopening private review.
Review substantive changes to delivered decisions, rationale or promises
even at the same commit. Readers rely on them.
Recording decisions already made or rerunning checks alone costs no round.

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
- final handoff of evidence, human steps and resources

General PR delivery authority includes Ready unless restricted.
Within that scope move to Ready once all conditions hold.

- The implemented plan remains approved and every criterion is met.
- Required checks pass and evidence is current.
- Posted review has converged, accounting for valid limit decisions.
  No review gap or blocker remains.
- Required replies and resolutions are verified.
- The change is mergeable and meets project conditions, including
  a fresh check of required assignees.

Verify the transition on target. Recheck after changes. If a condition
lapses, stop delivery and restore draft where needed and permitted.
Alert the owner if blocked to prevent reliance on stale status. Reapply
all conditions. Leave merge to the human. Ready grants no other authority.

## Which results can you wait for?

Wait for machine results, including workers, only through permitted events.
Never poll or schedule substitutes. Obtain required per-run consent before
subscribing even with standing permission. Honor refusal and stop immediately
on withdrawal. Never watch for merge.

See [waiting.md](./references/waiting.md) for:

- choosing a wait bound, timeout plus margin or three-hour default,
  checking event coverage and stopping without a route
- rechecking state on attachment, reconnect, wake or resume while
  preserving subscriptions and deadlines
- unsubscribing on result, review stop, Ready or expiry in the same
  turn, even on resume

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

- reporting each stage, interruption or completion, including review
  status, evidence and blockers

## What belongs to this run?

Record created resources, prior state and dependencies across the series.
Use portable, verifiable IDs, never absolute local paths.
Match branch and relative workspace, process role and port in that
workspace, or device and build. Ownership can change.
Stop verified temporary processes and forwards when no longer needed
and safe to release.

See [release.md](./references/release.md) for:

- checking ownership and dependencies before cleanup, including temporary
  processes, shared resources and installs
- deciding what to release or keep at completion, merge or closure,
  including squash merges and unmerged work
