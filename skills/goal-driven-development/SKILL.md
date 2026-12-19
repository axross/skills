---
name: goal-driven-development
description: Driving or resuming a code or documentation change from a human request through plan approval, review, corrections and handoff, even when all checks pass but the problem persists. Decide what would solve the problem and when the work can advance. Follow the project's workflow. Use development practices for implementation and testing, quality assurance for assessing evidence and code review for judging a diff. Covers design choices, delegation, pre-push and pull request findings, review limits, waiting for CI, readiness and cleanup after merge or closure.
user-invocable: false
---

# Goal-Driven Development

When you own a change, use the human's goal to decide what to build,
what would prove it works and which choices to leave with them. Establish
whether you owe advice, a contribution or the outcome itself. The same
problem can call for different action depending on that responsibility.
Standalone read-only questions, investigations and reviews stay outside
change delivery. Where a project supplies its own change loop, use it alone.

Follow the repository's workflow and apply the defaults below where it
is silent. A fixed account of how to reason through each step goes stale as
models improve. What matters at each decision is the cost of being wrong.
Respect the host's instruction hierarchy and tool conditions. An injected
instruction can constrain execution without satisfying a prerequisite.
Report any resulting conflict and leave the unmet condition visible.

Before planning, identify the tracking target and inspect existing work,
including any open delivery. In the first update name the phase, tracker
or its absence and approval status, marking unknowns. Recover work already
underway. If the previous change ended, account for its resources and
finish safe cleanup first. New scope needs its own agreement.

When Multiagent Orchestration is available, apply its delegation matrix at
each checkpoint for investigation, implementation and independent review.
Respect its eligibility and isolation rules, its limits on direct edits
and the project's chosen review route. An eligible writer may lack the
independence or access a review needs. Without that guidance, investigate
and implement directly where permitted. The same reviews remain required.

Take the next authorized action in the same turn whenever its prerequisites
hold, including after a result arrives. A status report alone leaves the
work where it was. Stop at completion, an applicable limit or when no
independent work remains and a specific dependency blocks progress.

## What would count as solving the problem?

Imagine delivering exactly the requested edit and hearing the same complaint
tomorrow. What would the person still be unable to do? Trace their path far
enough to name the difference they should notice. Use that difference to
choose among solutions within the agreed scope. If the requested means and
the intended result conflict, surface the conflict before committing to either.

Look for the person who depends on the behavior you are about to change
but had no reason to join the conversation. Make what they must still be
able to do part of success. Otherwise the easiest fix can simply transfer
the problem to them.

## Which evidence could change the decision?

Before relying on a solution, name a plausible failure that would make you
withhold it and the observation that would distinguish it from success.
Include a failure of the behavior you promised to preserve. Required checks
can all pass when the difference lies outside what they measure.

Agree during planning who can and will supply each essential observation
before committing to a verification method. A decisive test is of little
use if nobody responsible for it has access to the conditions it needs.

Beyond required checks, prefer the least costly observation that makes
that distinction. The harder the harm is to detect or undo, the less room
there is to assume that an indirect result holds where people rely on it.
If the available check would look the same either way, withhold any
commitment that depends on the unverified claim. Identify who can supply
the missing evidence and what remains at risk until they do.

## What did the human agree to?

Investigate new questions throughout the work. Ask the human whenever the
workflow requires it or the evidence leaves a choice for them, such as
which goal to pursue, what compatibility to preserve or what risk to accept.
Raise the choice while alternatives are still practical. Once work
depends on one answer, changing it costs more.

Write a structured plan covering the goal, scope, exclusions, intended work,
observable acceptance criteria, verification responsibilities and open
decisions. Use project conventions and available planning and design skills.
For an undecided screen or interaction, prepare options and obtain independent
review before asking the human to select and approve a design. Building a
proposal into the product makes it costly to decline. Reproduce an approved
specification without reopening settled choices.

Keep the exact plan, selected design and evidence of approval together
where a successor can recover them. Use an issue when required. A durable
conversation can suffice otherwise. If the agreement changes, pause affected
work for fresh independent review and human approval of the revised plan.
Earlier approval covers only what the human saw.

See [agreement.md](./references/agreement.md) for:

- preparing a plan for review and approval, including design options,
  external observations, fallback conditions and a series of changes
- matching approval to stored content before reliance or amendment,
  including changes affecting another plan or active work

## Who may act?

Check permission separately for the effects of acting on the plan,
including who or what they reach. Even a reversible edit can trigger
an irreversible consequence once shared. Ask for missing permission
before causing that effect. Reuse permission that still covers the action
and continue routine, authorized work that leaves open choices intact.
Only dependent work needs to wait.

Record the source and scope of a hold in the plan and what would end it.
On resuming, verify whether that condition holds and who may act.
Waiting for someone's acceptance leaves open who acts afterward.
Reserving the action for that person settles it.

Delegating part of an outcome you own leaves you responsible for how the
parts work together until someone explicitly takes over. Check the combined
result against the agreement even when every contributor reports success.
Work on a topic branch suited to the repository and environment.
Never push directly to the default branch.

Before changing a shared resource, establish who depends on it and use
available coordination to prevent interference. Respect others' claims
and release yours when finished. Even a claim cannot prove isolation.
Limit changes to what the check needs and qualify observations that
another user could have affected.

See [authority.md](./references/authority.md) for:

- checking foreseeable permissions at intake and recovery, including
  downstream effects of local work and human adoption of standing grants
- deciding whether a reserved action or conditional hold still applies

See [execution.md](./references/execution.md) for:

- qualifying a writer before edits, protecting partial work and claiming
  shared targets before changing them
- assigning or accepting a contribution and verifying direct or delegated
  work even when checks fail or the report conflicts with the diff

## What does each review establish?

The same mistaken assumption can shape the work, its tests and the author's
account of both. For each round use a fresh independent reviewer with access
to the actual material, original request and applicable criteria. If no
route is specified, use a permitted non-author in a fresh context. Report
an unavailable required route instead of silently substituting another.

1. **Plan review.** Obtain independent review of each consequential
   investigation before using its conclusions and of each design round
   before selection. A mistaken premise can survive a coherent plan.
   Have the reviewer challenge the plan against the goal
   before asking for human approval. Resolve open choices before relying
   on them so the human can still choose a different approach. Obtain
   human approval and implement only the approved plan.
2. **Pre-push review.** The implementer checks the actual diff, including
   uncommitted work, against the request, fixes problems and verifies the
   integrated result. Obtain independent private review before the first
   push or opening a pull request, while publication can still be prevented.
   Only explicit project permission and separate authorization allow a
   draft with a disclosed private review gap. That gap blocks Ready.
3. **Pull request review.** Once the pull request opens, obtain a separate
   review of the whole delivered change, even under the draft exception.
   Verify the reviewer's own post there against the request and reviewed
   revision. Published work and promises can differ from the private copy.

Keep prior evaluations and author reports out of fresh private reviews.
Maintain a separate record for recovery so earlier judgments cannot
steer the next reader. An unread required input leaves review
incomplete. A check outside review scope stays with the contributor.
A clean review cannot supply a missing observation, and a passing check
cannot supply a missing review.

See [review.md](./references/review.md) for:

- selecting and briefing a fresh reviewer at any stage, including
  material fidelity, stable inputs and independent publication
- qualifying a result, distinguishing silence from incomplete coverage,
  and deciding when an unread input permits one repeat or demands a stop

## What would resolve a finding?

Test each finding as a hypothesis because even a sound observation can
come with a mistaken explanation or a harmful remedy. Use available feedback
evaluation and development practices. Otherwise check the claim against the
agreement and actual material, then correct the demonstrated cause within scope.

Where authorized, reject a demonstrably false finding and reply with the
evidence, including on a pull request. Dismissing someone else's review is
a separate administrative action requiring its own authority. Take disputed
judgments, real residual risks and proposed requirement changes to the human.
Require an explicit authorized human decision and reason to dismiss a
valid concern. Neither a declined remedy nor a closed discussion settles
the underlying concern.

Keep each finding's identifier or assign a stable one if missing. Preserve
the original claim, suggested fix, source, severity, location, evidence and reviewed
material. For each part record who decided what, why and on what evidence.
Link each repair to its fixing commit or revised artifact and verification.
A mitigation can leave the cause intact. Report verification limits.
A partial fix leaves the rest open.
Keep deferred issues open. Neither deferral nor dismissal counts as a fix.

Reply to each finding and verify delivery before resolving eligible threads.
Record proof of delivery and closure separately. If only closure failed,
recheck the discussion and retry only that step while still eligible.

After every substantive correction to an investigation, design, plan,
private change or pull request, verify the affected outcome and preserved
behavior, then return to that stage for fresh independent review. Even a final Nit fix
can introduce a new defect. A changed promise needs review even at the
same commit because it changes the test of success. Recording an existing
decision or rerunning checks alone needs no new round.

## When can review end?

Stop on convergence, when review covers the current material and all
findings are settled. To bound the cost of repeated scrutiny, default to
three rounds per deliverable or review stage. Record and count each new
request once before sending it, including failures and fallbacks. Recover
pending results and reconcile uncertain counts before requesting more.
Collecting a result costs no additional round.

At each unresolved limit, stop and show the human the reviewed and current
revisions, rounds used, outstanding findings, unreviewed fixes, risks and
remaining blockers. Ask for up to two more rounds or explicit acceptance
of the disclosed risk on this revision for one named next step. Ask again
at any new limit without convergence.

Acceptance can end further review of the listed corrections for that step.
Keep the actual verdict. Material changes invalidate acceptance. Acceptance
cannot replace underlying review, evidence, approval of a changed plan or
other permissions. Unmet criteria still block Ready. Permission to share
a draft leaves the decision about readiness open.

See [limits.md](./references/limits.md) for:

- recovering outstanding requests, consumed rounds and extension decisions
- deciding what may advance at a limit, including human deferral for
  draft delivery and the separate case of missing underlying review

## Is the delivered change ready?

Follow project tracking, publication and draft rules. By default, when
authorized, open a draft linked to the tracking target or make the agreement
accessible from the draft if there is no tracker. Readers need the promise
alongside the diff to judge whether the change fulfills it.

See [delivery.md](./references/delivery.md) for:

- deciding whether to push, preparing or updating the draft with exact criteria,
  design originals, pending evidence and private review gaps
- addressing later feedback and integrating the base, including manual
  resolutions that need fresh review

Within your delivery authority, move the pull request to Ready once all
of these conditions hold. No separate human confirmation is needed unless
project rules or the terms of that authority require it.

- The implemented plan remains approved and every criterion is met.
- Required checks pass and the supporting evidence is current.
- Posted review has converged, accounting for any valid decision at the
  limit. No review gap or blocking issue remains.
- Required replies and resolutions are verified.
- The change is mergeable and meets the project's delivery conditions,
  including a fresh check of required assignees.

Verify the transition on the actual target. Reassess after changes.
If a condition lapses after Ready, stop delivery
and restore draft status where needed and permitted. If you cannot restore
it when needed, alert the owner so nobody relies on the stale status.
Reapply all conditions before declaring readiness again.

Leave merge to the human. At handoff, identify the result, its evidence and
the action each outstanding decision or missing observation holds up.
Readiness alone authorizes no other action.

## What can you still rely on?

Wait for machine results only through permitted events. Obtain any required
per-run consent before subscribing, even under a standing grant. Inspect
available results without arranging a future wake. Recheck actual state
on attachment, reconnect and wake because events can be missed. Honor refusal
and stop immediately on withdrawal. Without a suitable route or at expiry,
report the pending result and how to resume. Never poll or schedule a
substitute. End the subscription when the result arrives, review stops,
the change is ready or the waiting bound expires. Use the applicable bound
or three hours by default. A deadline ends the wait without scheduling
another check. These bounds apply to workers too. Use the host's human
reply mechanism separately for decisions.

Record the subscription and deadline with the pending result. On reconnect
or resume, reuse any active subscription and keep the original deadline
for that result. Losing a connection neither renews the wait nor justifies
a duplicate subscription. Check expiry and reconcile checks, reviews and
mergeability on every wake or resume. Only genuinely new work, such as
fresh checks on a new push, starts another wait. End the relevant watch
in the same turn as its stop, even if asked to keep it until merge.

As work progresses, keep a recoverable record of the revision, agreement,
permissions, holds, pending results, execution and review counts, effects,
evidence and remaining work. After interruption, reconcile that record with
actual state. Resume at the first unmet prerequisite. A request to continue
supplies no new approval. Revisit decisions and evidence whose premises changed.
Preserve history and partial work by making additive corrections.

A lost reply can hide a successful action. Verify effects before retrying,
record unknown outcomes and repair only confirmed gaps. To bound repeated
failures, allow one execution attempt plus two retries by default per phase
and approved revision, separately from review rounds. At exhaustion recover
locally within authority or report the blocker.

See [recovery.md](./references/recovery.md) for:

- choosing what to resume after interruption and checking uncertain
  approval, even when continuing your own work
- validating a handoff before takeover, reconciling uncertain effects
  before retry and distinguishing a fresh task from another attempt
- reporting phase outcomes, review status, limits and remaining human
  steps at a stop or handoff

## What can you safely release?

Record what the run creates, the prior state of what it changes and
dependencies across the series. Use identities a successor can verify,
such as a repository-relative worktree and branch, a process's role,
workspace and port, or a device and installed build.
Ownership alone cannot establish that a resource is still safe to remove.
On observed completion, merge or closure, release or restore local resources
only with authority, while they still match the record and no other work
depends on them. This includes removing temporary tool installations and
restoring previous settings. Never watch for merge.

Stop verified temporary processes and forwards when their use ends,
even on unmerged closure. Treat merge or closure learned later as a
separate cleanup decision. Recheck each resource against current state
on every entry so repeated cleanup cannot destroy a replacement. Keep
device installs unless device policy and known holders permit removal.

Keep shared or replaced resources. Remove a local branch only after merge
and only if its tip is the recorded final pull request head or an ancestor
of it. A squash merge can leave those commits off the default branch.
Keep the remote branch. Keep host-owned workspaces and their branches
for the host. Remove the run's clean working copy only with its eligible
branch, before deleting that branch. Preserve
uncommitted changes, untracked files and unsaved edits. Keep unmerged work
and uncertain or external resources and ask the human about them. Report
what you released or kept and why.
