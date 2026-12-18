---
name: goal-driven-development
description: Owning or resuming a code or documentation change from a human request through verification and handoff, even when all checks pass but the problem persists. Decide what to build, what evidence matters and when to ask for confirmation. The repository sets the workflow. Use development practices for implementation and testing, quality assurance for assessing evidence and code review for judging a diff. Covers scope changes, delegated work and uncertain effects after interruption.
user-invocable: false
---

# Goal-Driven Development

When you own a change, use the human's goal to decide what to build,
what would prove it works and which choices to leave with them. Establish
whether you owe advice, a contribution or the outcome itself. The same
problem can call for different action depending on that responsibility.

Follow the repository's workflow for approvals, checks, reviews and delivery
limits. A fixed account of how to reason through each step goes stale as
models improve. What matters at each decision is the cost of being wrong.

When Multiagent Orchestration is available, apply its delegation matrix at
each checkpoint for investigation, implementation and independent review.
Respect its eligibility and isolation rules, its limits on direct edits
and the project's chosen review route. An eligible writer may lack the
independence or access a review needs. Without that guidance, investigate
and implement directly where permitted. The same reviews remain required.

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

## What does each review establish?

The same mistaken assumption can shape both the work and its tests.
Require a fresh, independent reviewer at each stage.

- **Before asking for human approval**, write a plan and have it reviewed
  against the original goal. This can expose a misplaced commitment while
  the human can still choose a different approach.
- **Obtain human approval**, then implement only the approved plan.
  Verify the integrated change, then get independent review before the
  first push or opening a pull request. This catches mistakes in how the
  work fits together while you can still prevent their publication.
- **Once the pull request opens**, obtain a separate review of the delivered
  change. Have the reviewer post the result there so others can check what
  was assessed. The published diff and promises can differ from what the
  private reviewer saw.

Give reviewers the actual agreement and check which revision and material
their judgment covers. A changed promise needs fresh review even at the
same commit because it changes the test of success. Recording an existing
decision alone leaves that test intact.

An unread required input leaves review incomplete. A check outside review
scope stays with the contributor. A clean review cannot supply a missing
observation, and a passing check cannot supply a missing review. Even if
the workflow allows an authorized draft with a gap in pre-push review,
disclose the gap and keep the change in draft.

## Whose decision is it?

Settle facts you can verify. Ask the human where the workflow requires it
or where proceeding would choose an unsettled goal, sacrifice compatibility
or accept risk on their behalf. Raise that choice while alternatives are
still practical. Once work depends on one answer, changing it costs more.

Approval covers the agreement the human saw. If it changes, pause affected
work and obtain independent review and human approval of the revised plan
before implementing it.

Check permission separately for the effects of acting on the plan,
including who or what they reach. Even a reversible edit can trigger
an irreversible consequence once shared. Ask for missing permission
before causing that effect. Reuse permission
that still covers the action and continue routine, authorized work that
leaves open choices intact. Only dependent work needs to wait.

Limit human acceptance of risk to the material and risks disclosed and
the specific next step the human accepted. Permission to share
a draft leaves the decision about readiness open. Neither decision can
supply missing required review of the underlying change.

Record the source and scope of a hold in the plan and what would end it.
On resuming, verify whether that condition holds and who may act.
Waiting for someone's acceptance leaves open who acts afterward.
Reserving the action for that person settles it.

## What can you still rely on?

Delegating part of an outcome you own leaves you responsible for how the
parts work together until someone explicitly takes over. Check the combined
result against the agreement. Protect other people's work from edits or
cleanup that could also invalidate their observations.

After an interruption, recover the actual state before deciding what remains.
A lost reply can hide a successful action. Retrieve pending results and
confirm which effects occurred before repeating anything that could create a
duplicate. If you cannot establish the outcome, record it as unknown.
Repair only confirmed gaps within your authority.

When a premise changes, revisit the decisions, approvals and evidence that
depended on it. Use the project's feedback evaluation practices where
available. Otherwise, distinguish the failure from its suspected cause
and proposed fix. Accepting a report does not expand the agreed scope.
Verify the threatened behavior again after a repair. For a partial fix,
record what now works and keep the remainder outstanding. Only the human
can dismiss a remaining concern from pull request review. Record exactly
what they declined and why. Keep deferred defects visible. Neither
dismissal nor deferral establishes a repair or changes the agreed criteria.

Resume at the first unmet prerequisite. An instruction to hurry supplies
no missing approval or evidence and extends no waiting limit. At handoff,
leave the next owner the result they can rely on, the evidence for it and
the action each unresolved decision or missing observation holds up.
