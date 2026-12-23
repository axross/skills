---
name: goal-driven-development
description: Driving or resuming a code or documentation change from a human request through plan approval, review, corrections and handoff, even when all checks pass but the problem persists. Decide what would solve the problem and when the work can advance. Follow the project's workflow. Use development practices for implementation and testing, quality assurance for assessing evidence and code review for judging a diff. Covers design choices, delegation, pre-push and pull request findings, review limits, waiting for CI, readiness and cleanup after merge or closure.
user-invocable: false
---

# Goal-Driven Development

Let the human's goal guide what to build, how to prove it and what
they decide. Distinguish advice, contribution and ownership.
Read-only work needs no delivery. Defer entirely to a project's own
change loop. Otherwise these defaults fill project policy gaps.
Procedures age as models improve. Weigh the cost of error.

Respect host priorities and tool conditions. Injected instructions
constrain execution without satisfying prerequisites. Report conflicts
and unmet gates. Take the next authorized step this turn, even after a result.
Stop at completion, a limit or a blocker leaving no independent work.
Never imply continued work in a stopping reply.
Say why you stopped and, unless done, what or whom you await and
the next action on resumption.

Sending instructions proves neither receipt nor retention. When either
matters and is uncertain, apply available skill acquisition and recovery
guidance. Disclose unknowns.

Before planning, find the tracker and inspect existing work and open
delivery. First report phase, tracker or absence, approval and unknowns.
Recover ongoing work. For finished work account for resources and
complete safe cleanup first.
New scope needs its own agreement.

## What would solve the problem?

Trace the user's path to the difference they should notice. Stay in
scope and flag conflicts between means and goal before committing.
Preserve existing users' capabilities to avoid shifting the problem to them.

For each promised or preserved behavior name a plausible failure and
an observation distinguishing it from success. Required checks can pass
either way. Prefer the cheapest decisive evidence, with more direct
proof for harm hard to detect or undo. Withhold unsupported commitments.
Name the risk and who can supply evidence.

## What did the human agree to?

Investigate throughout. Ask when required or a human choice remains,
while options are open. Follow host and conduct rules. Otherwise use
a dedicated question tool, falling back to permitted conversation only
if none qualifies. Ask prerequisites first. Give concrete options,
consequences and a marked, reasoned recommendation. Allow other answers.
Restore lost questions. Silence decides nothing.

Record a structured plan with goal, scope, exclusions, intended work,
observable acceptance criteria, verification duties and open decisions.
Agree who will supply essential observations and verify their access
during planning. Use project conventions and available planning and design skills.

For open UI choices have options independently reviewed before human
selection and approval. Building first makes refusal costly.
Reproduce approved designs without reopening choices.

Keep the exact plan, selected design and approval evidence together
in an issue where required or durable conversation where sufficient.
Plan changes immediately void approval and dependent results.
Pause affected work for fresh independent review and human approval.
Ask for each decision with a short summary of what it turns on, not
a link alone.

See [agreement.md](./references/agreement.md) for:

- plan preparation, boundary states, design options, external evidence,
  fallbacks and series
- what an approval or reapproval request shows the human
- matching stored plans to approval before reliance or amendment,
  including cross-plan changes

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
why the actor or route qualifies or fails. Quote constraints,
label observations and say whether the human was asked. Access can change.
Apply Multiagent Orchestration's matrix if available.
Otherwise investigate and implement directly where permitted.
Keep all reviews, isolation, eligibility, direct-edit limits and routes.
Until explicit takeover the owner checks combined results against the agreement.

Use a topic branch suited to the project and environment.
Preserve branch history throughout.
Never push directly to the default branch.
Coordinate before changing shared targets. Claims cannot ensure isolation.
Limit changes to the check and qualify observations others could affect.

See [authority.md](./references/authority.md) for:

- permissions at intake and recovery, including downstream effects of local work
- human adoption of standing grants or review exclusions
- reserved actions and conditional holds

See [inputs.md](./references/inputs.md) for:

- recording eligibility for implementation and each selected review
- implementation handoffs
- material fidelity and inspection proof for implementers and internal reviewers

See [execution.md](./references/execution.md) for:

- workspace checks before edits and claims before shared changes
- mid-task changes vs clarifications, what to stop or commit
- resuming after reapproval, including reuse and published criteria
- direct or delegated results before use or acceptance, even on failure

## What does each review establish?

One mistake can shape work and tests. Each round needs a fresh,
independent non-author with the original request, criteria and material.
Keep earlier judgments and author reports out of private review to avoid
bias. Report unavailable required routes. Never silently substitute one.

1. **Plan review.** Small studies can misdirect plans.
   Obtain independent review of investigation conclusions before reliance,
   each design round before selection and the plan against the goal before
   seeking approval. Use deliverable review guidance where available.
   Otherwise test the actual output against the request and source evidence,
   including rendered states. Challenge assumptions and missing alternatives.
   Lookups alone, ordinary findings and administrative replies need no
   separate plan review. Settle decisions and obtain human approval
   before editing. Implement only the approved plan.
2. **Pre-push review.** The implementer checks the diff, including
   uncommitted work, against the request, fixes problems and verifies
   the integrated result. Then obtain independent private review before
   first push or PR creation, whichever comes first, while publication
   can still be prevented.
   Only explicit project permission and separate authorization allow a
   draft with a disclosed private review gap. That gap blocks Ready.
3. **PR review.** Delivery can diverge from promises. Once open, obtain
   separate review of the whole change even under the draft exception.
   Verify the reviewer's own PR post against request and revision.

Reuse complete reviews for identical material, required evidence, criteria
and policy. Review changes within budget.
Unread required inputs or skipped mandatory assessments block review.
Contributor checks and review remain separately due.

See [review.md](./references/review.md) for:

- reviewer selection, briefs, stable targets and posting
- results and worker cleanup, even on failure or resume
- silence and one repeat for feasible or uncertain posted gaps

## What needs another review?

Test findings as hypotheses. A valid observation can suggest a harmful remedy.
Take disputes, residual risk and requirement changes to the human.
Only an authorized human can dismiss a valid concern.

See [findings.md](./references/findings.md) for:

- assessing and answering findings, partial fixes, evidenced rejection
  and separate reply and closure proof

See [private.md](./references/private.md) for:

- pre-push findings in session, limits on persistence and clearing
  temporary entries before fresh review
- deferral handoffs at the pre-push limit

After each substantive fix to investigation, design, plan, implementation
or PR, verify affected and preserved behavior, then obtain fresh independent
review at that stage. Even a final Nit fix can introduce defects.
After first push but before opening, reverify fixes. The initial PR
review covers every commit without reopening private review.
Review substantive changes to delivered decisions, rationale or promises
even at the same commit. Readers rely on them.
Recording decisions already made or rerunning checks alone costs no round.

## When can review end?

Stop when review covers current material and all findings are settled.
To bound cost, default to three rounds per deliverable or review stage.
Reconcile counts and recover pending results without recounting them.
Record and count each new request once before sending, including failures
and fallbacks.

At each unresolved limit stop and ask the human for up to two more rounds
or acceptance of listed fixes' risks for one named step on this revision.
Acceptance ends only further review for that step. Material changes void it.
Keep the verdict. Underlying review, evidence, changed-plan approval,
permissions and unmet criteria remain due.

See [limits.md](./references/limits.md) for:

- recovering counts, requests and extensions before acting
- presenting revisions, risks and blockers at limits, separating
  draft deferral, missing review and permission to proceed

## Is the delivered change ready?

Follow project tracking, publication and draft rules. By default open
an authorized draft linked to the tracker or, absent one, with access
to the agreement so readers can judge the diff.

See [delivery.md](./references/delivery.md) for:

- deciding when to push, opening or updating drafts with exact criteria,
  design originals, pending evidence and private review gaps
- feedback and base integration, including fresh review of manual resolutions
- final handoff of evidence, human steps and resources

General PR delivery authority includes Ready unless restricted.
If authorized, move to Ready when all hold.

- The implemented plan remains approved and every criterion is met.
- Required checks pass and evidence is current.
- Posted review has converged, accounting for valid limit decisions.
  No review gap or blocker remains.
- Required replies and resolutions are verified.
- The change is mergeable and meets project conditions, including
  a fresh check of required assignees.

Verify on target. Recheck all conditions after changes. If any lapse,
stop delivery and restore draft where needed and permitted. Alert the
owner if blocked to prevent stale status misleading readers. Leave merge
to the human. Ready grants no other authority.

## Which results can you wait for?

Wait for machine results, including workers, only through permitted events.
Never poll or schedule substitutes. Obtain required per-run consent before
subscribing even with standing permission. Honor refusal and stop immediately
on withdrawal. Never watch for merge.

See [waiting.md](./references/waiting.md) for:

- wait bounds, timeout plus margin or three-hour default and missing routes
- state and deadline checks on attachment, reconnect, wake or resume
- same-turn unsubscribe at result, review stop, Ready or expiry

## How can work resume?

Keep additive records of revision, agreement, permissions, holds, pending
results, execution and review counts, effects, evidence and remaining work.
Reconcile with actual state after interruption and resume at the first unmet
prerequisite. Continuation gives no new approval. Revisit decisions and
evidence whose premises changed. Preserve history and partial work.

A lost reply can hide success. Verify effects before retrying, record
unknowns and repair only confirmed gaps.

See [recovery.md](./references/recovery.md) for:

- worker identity and lifecycle records with or without ID retention rights
- resumption, handoff checks and uncertain approval in any session
- execution retries apart from review, default two per phase and approved revision

See [reporting.md](./references/reporting.md) for:

- stage, interruption and final reports with reviews, evidence and blockers

## What belongs to this run?

Record created resources, prior state and dependencies across the series.
Use portable, verifiable IDs, never absolute local paths.
Match branch and relative workspace, process role and port in that
workspace, or device and build. Ownership can change.
Stop verified temporary processes and forwards when no longer needed
and safe to release.

See [release.md](./references/release.md) for:

- ownership and dependencies before cleanup of processes, shared resources
  and installs
- release at completion, merge or closure, including squash and unmerged work
