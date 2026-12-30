---
type: Procedure
title: GitHub Delivery
description: How to store an approved plan, transfer issue state to a pull request and route review evidence.
---

# GitHub Delivery

This procedure tells maintainers how to store and publish this repository's
records of a change. It assumes a tracked change and the applicable gates in
[Development Workflow](./development-workflow.md). It does not choose a host
tool, grant authorization or define what a phase means.

Before a GitHub operation, apply `github-operation` for channel qualification,
identity, target validation, body fidelity and read-back. Host guidance names
that skill and does not copy its API rules. Before evaluating a
transition, apply `goal-driven-development` and
[Development Workflow](./development-workflow.md). The storage below encodes
their rules without replacing them.

For a change the maintainer requests, the
[standing grant](../../AGENTS.md#standing-grant-for-github-delivery) on the
current default branch is the repository's authorization record. Store its
verified adoption locator and scope in the `Authorization` field of the current
delivery target. The issue holds it until a verified draft pull request (PR)
takes over. Then record the branch and PR identities on that PR. On intake and
resume, check the grant again as `goal-driven-development` ("Authority for an
effect") says. When an effect needs a separate confirmation, follow
[Gates under injected instructions](./development-workflow.md#gates-under-injected-instructions).
Record a check or review in progress in the waiting field, with its run or
request locator.

## Store the plan on the issue

The tracking issue body MUST hold the canonical plan. Plan clarification,
amendment, and approval activity stays on that issue even after a PR exists.
Store the plan revision and a locator for the actual human approval in the state
block; a conversation approval can be linked rather than reposted as though the
agent were the human.

Refine the issue title to name the concrete deliverable in the same write that
records the plan. The title a free-form request or an early investigation
arrived under rarely survives planning intact, and it is what every later
reader of a list, a link, or a notification sees instead of the plan body.

When replacing an original description with a plan, preserve that description
verbatim inline or in a marked archival comment. An inline archive SHOULD use a
collapsed `<details>` section after the plan; an archival comment MUST be
verified before removing the original from the body, with its URL retained in
the issue. Keep the archive and the state block outside the
[canonical content](./development-workflow.md#plan-identity-and-approval).

## Encode recoverable state in the body

The current delivery target MUST begin with an HTML comment that holds the run
state: the issue before a PR exists, the PR afterward. MUST open a new record
with `<!-- goal-driven-development` and end it with `-->`. An older record that
opens with another skill name stays valid. Keep status in this block and in the
conversation, not in separate attention comments.

Ephemeral worker handles stay in the session, not on GitHub. So do the processes
and port forwards a run created, which end with that session. Of the created
resources, the `Recovery` field carries only these durable ones:

- branches
- working copies
- installs
- series dependencies

The block carries ordinary labeled text, not a new machine schema. Put the run
state that `goal-driven-development` ("How can work resume?") requires into
these fields, and include conditional evidence only when relevant:

| Information      | Stored representation                                                                                                                                                                                       |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Target and phase | Issue/PR locators, branch, phase                                                                                                                                                                            |
| Approval         | Canonical plan locator, revision identity, approval evidence                                                                                                                                                |
| Authorization    | Operation targets, route/lifetime, human evidence, limits and exclusions                                                                                                                                    |
| Execution        | Assignment scope and revision, execution mode/status, attempt count, self-review status and permitted evidence locator, latest result locator                                                               |
| Actual material  | Commit/revision, uncommitted files or retrievable diff, evidence locators                                                                                                                                   |
| Verification     | Commands and outcomes, skipped checks and residual risk, CI/check locators                                                                                                                                  |
| Review           | Round, route, applicable trigger/run/result identities and permitted durable findings                                                                                                                       |
| Waiting          | Waiting state, unresolved question or authorization, next action                                                                                                                                            |
| Recovery         | Partial effects and object IDs, unknown effects, remaining processes and retrievable materials, and durable created resources by checkable identity (never an absolute path) with their series dependencies |

### Operation-grant records

Keep `Approval` and `Authorization` separate. Each authorization record is a
compact prose entry, not a new schema. An explicit request that the human gives
at the plan gate is such a grant. Name all of these fields:

- the repository, branch and PR
- the permitted operations
- the human-evidence locator
- the provider route and lifetime
- the limits
- the exclusions

Compare all of those fields before using a recovered grant. A session or phase
change does not expire a matching grant. A changed PR, route, lifetime, limit or
operation requires authorization only for the difference. Keep evidence of
the reviewed snapshot and material currency separate from authorization.
Outside direct review and trials, do not add an exact-head field.

For a direct review or trial, use [Direct review records](#direct-review-records)
for the assignment and publication scope. On recovery, verify that the exact
head and round in the grant match the current assignment. A mismatch or
missing value leaves the request unauthorized.

For a hosted post-push review request, the record MUST include these fields.

- the exact trigger
- the direct publication effects on the PR
- its limit

The standing grant covers hosted requests only within the first
[four rounds](./development-workflow.md#post-push-round-cap). Record any
extension with its separate authorization for usage and publication.

The work-item grant does not include these effects, unless the human separately
names the effect:

- secret or variable creation
- workflow enablement
- bot allowlisting
- fork or private policy
- spend or retention settings
- release or deployment

No grant covers merge, which stays with the human.

Decide whether to subscribe under [Waiting](./development-workflow.md#waiting)
and, in Claude Code,
[the project's watch confirmation](../../CLAUDE.md#confirming-delivery-at-the-plan-gate).
Record an authorized subscription among the work item's effects, so recovery can
check it again. Record permission for a scheduled check-in as a scoped grant
that names the check-in. That permission applies only where no subscription
route exists.

Two effects need no operation grant: marking the PR Ready once the
[ready gate](./development-workflow.md#ready-gate) is satisfied, and the
[release of local resources](./development-workflow.md#release-of-local-resources)
that the run recorded.

### Review-state fields

The `Review` entry records only safe correlation metadata:

- the round, with the consumed and authorized round counts
- the route
- the trigger comment ID and actor for hosted reviews
- the workflow run ID and attempt, where applicable
- the reviewed snapshot and a sanitized result locator
- the closure status and the last observed stage

For direct reviews and trials, use [Direct review records](#direct-review-records)
to correlate the assignment with the submitted review.

Put the pending question or the decision locator under `Waiting` or `Recovery`,
and partial or unknown effects under `Recovery`. No entry carries:

- issue text
- credentials
- raw API or model output
- rejected output

These limits do not remove other required material from a permitted internal plan
or handoff.

`goal-driven-development` ("Private pre-push findings") decides which finding
details may be stored during a wait. This block MUST NOT store more than that,
or replace lost evidence with a claim of success. Record only the process
information that recovery needs, without credentials or transient worker
handles.

Keep these parts of the executor's self-review in a permitted internal handoff,
and link the delivery target to that record:

- the outcome
- the unresolved findings
- the limitations

What lands on the delivery target is recovery evidence. It does not replace
fresh input for pre-push or post-push review. Reviewers check the PR against its
**Acceptance criteria** section, which is not a self-review handoff.

### Extract the state block without reading the whole body

For a status-only read, take the block and stop. Do not bring the plan and the
archive into context only to read the state. This command returns the block, or
nothing when the body does not open with one. For a PR, use `pulls/<number>`:

```sh
gh api repos/axross/skills/issues/<number> --jq '
  (.body // "") | gsub("\r"; "")
  | select(test("^<!-- ai-agent\\b") | not)
  | match("^<!-- [a-z]+(-[a-z]+)+([ \t]*\n|:)(?s:.*?)-->").string
'
```

The expression accepts any hyphenated name in lowercase letters, followed by a
line break or a colon. It also works in
`jq`. It never returns the agent-comment marker.

**Guidelines:**

- MUST keep the match at the start of the body, non-greedy and across line breaks. A plan can mention the same token in its prose, so the position identifies the block, not the token.
- MUST NOT extract the block with a line-range selection such as `sed -n '/<!--/,/-->/p'`. A range does not close on the line that opened it, so a one-line block returns unrelated text and no error.
- MUST read the full stored body when the command returns nothing, or returns a truncated block. Some old, closed records put a comment or other text before the block, and the route can degrade. An empty result does not show that no run exists.
- MUST read the whole stored body before writing it back, unless the run itself wrote all of the new body. A write replaces the whole body, and the extracted block cannot restore the rest. Follow `github-operation` ("Body Integrity") for every replacement.

## Direct review records

These records apply only to a separately authorized trial or an adopted direct
round. The driver owns the round record. A shared login alone cannot tell a
maintainer whether the reviewer or the driver posted.

Before dispatch, check each prerequisite and record the evidence locators
in `Authorization`.

- Verify explicit adoption of the shared operator and
  [agent marker](#use-the-repositorys-comment-marker).
- Confirm the actual posting operator.
- Verify the reviewer's grant to submit one advisory review on the named
  repository and PR. Include the exact head and round in the grant scope
  in prose. Use the [operation-grant records](#operation-grant-records)
  for the other terms.
- For a trial, verify fresh maintainer permission for that target and round.
  A general delivery grant cannot supply it.

Record the request in `Review` before dispatch. Include the
[review-state fields](#review-state-fields) and the round token. Apply the
[counting rules](./development-workflow.md#count-requests-before-dispatch)
across route changes. Record the reviewed snapshot separately from the grant.
Use the review locator for correlation. A direct round has no trigger comment
or CI run to cite. Track partial or uncertain effects in `Recovery` under
[direct review completion and recovery](./development-workflow.md#direct-review-completion-and-recovery).

A complete private return from the reviewer to the driver includes the
following evidence for comparison with the actual PR.

- The assignment.
- The actual repository and PR.
- The reviewed base, head, diff and PR acceptance criteria.
- The original summary, inline texts and anchors retained before submission.
- The outcome and the submitted review URL.
- The scope checked and each gap, including reachability.
- The posting identity and working directory.
- The restrictions the host enforced and those followed by instruction alone.
- Remaining write paths.

For failure or uncertainty, report the outcome privately with the available
evidence. Include the URL if known and state when it is unknown. This report
cannot complete the round. Follow
[direct recovery](./development-workflow.md#match-the-submitted-review)
without reposting or resuming the reviewer.

For direct reviews and trials, keep private evidence in the agreed restricted
location and out of the delivery record. Protect all of the following.

- Private reviews and the original texts and anchors
- Raw handoffs
- Workspace details and runtime identifiers

Publish only authorized, sanitized outcomes and safe correlation metadata
at the agreed destination. Keep the submitted review on its PR. For #1254,
a general grant cannot release protected findings. Before any disclosure,
check the [deferred handoff restrictions](#publish-deferred-pre-push-handoffs).

## Protect reviewer identities for issue 1254

Keep reviewer instance IDs only in restricted private state for every #1254
review, including private plan and pre-push reviews. Use a permitted private
channel for cleanup. Never copy those IDs into public records.

## Publish deferred pre-push handoffs

For #1254, keep protected pre-push findings private even under the standing
grant. Preserve the complete handoff in the permitted restricted record.
Report the blocked publication to the human privately. If delivery requires
forbidden disclosure, hold delivery. Do not publish the findings or their
private evidence in a comment or state block. Stop before the publication
steps below for any protected handoff.

At the pre-push limit the human can decline to fix a finding. That decision
ends pre-push review with risks still open, so the record of the decision must reach
the human. `goal-driven-development` ("Deferral for draft delivery") says what
the record holds. Publish it as one complete record on the PR.

**Guidelines:**

- MUST publish one marked PR comment per decision to defer, covering every finding the human declined, when that effect is authorized, identifying it as deferred pre-push handoff evidence rather than canonical requirements or review input.
- MUST retain in that comment the pre-push round and reviewed material identity; each finding's ID, severity, citation, substance, suggested fix and `deferred` disposition; the decision reason and supporting evidence; and locators for the human decision and the tracking Issue.
- MUST preserve corrections in later marked comments rather than overwriting the evidence the human already received.
- MUST keep compact handoff status and locators in the PR's state block, so a resumed run finds the record without reading every comment.
- MUST treat publication as an effect under the recovered operation grant. Without authorization, retain the full ledger in the current permitted internal handoff, report its substance and the exact blocked effect to the human, and keep delivery incomplete; a local artifact is not a durable substitute.
- MUST NOT feed the comment to a fresh pre-push assignment or treat it as replacement input for post-push review; public readability does not imply reviewer invisibility.
- MUST report a missing record as lost evidence, as `goal-driven-development` ("Deferral for draft delivery") says. Add only verified GitHub process and decision locators, and the blocked publication effects.

## Hand state over to the pull request

Once publication is authorized, use this order to avoid leaving two competing
records or recreating an existing PR after interruption:

1. Check for an existing PR for the branch and tracking issue. Recover that
   target if found rather than creating another.
2. Prepare the PR with the current state block, a pointer to the issue's plan
   and approved revision, and [the repository's PR template](../../.github/pull_request_template.md).
   Put `Closes #<issue-number>` in its **Related issues** section, or
   `Part of #<issue-number>` in a part of a split change other than its last, as
   `software-development` ("Linking and Merging a Split Change") says. In its
   **Acceptance criteria** section, quote the approved plan's diff-verifiable
   and designated out-of-tree criteria verbatim, each with its status, and name
   the plan revision they come from. Add the number of criteria not carried and
   the issue that holds them. `goal-driven-development` ("What a reviewer can
   see") covers the evidence links. An issue or PR number alone is not an
   evidence link. Evidence embedded in the PR body MAY use a fragment link once
   it is published. Reviewers work from the PR alone, and contributors remain
   responsible for external verification. A projection that names a superseded
   revision is stale, not approved.
3. Publish the PR in draft and verify its actual body, head branch/revision,
   linked issue, and draft status through the qualified route.
4. Point the issue's state block at the verified PR. From that point, update
   current run state on the PR; the issue remains the plan's owner.

If publication succeeds but the issue pointer update fails, the PR is still
the delivery target. Record the partial result and recover from its verified
object ID or URL. A stale issue-side block MUST NOT restart planning or replace
PR-side state. Use `github-operation` ("Recover Partial or Unknown Outcomes")
to settle an uncertain write before continuing this handover.

## Route evidence and review activity

For #1254, apply the [deferred handoff restrictions](#publish-deferred-pre-push-handoffs)
and [migration review stop](./code-review.md#check-the-migration-pr)
before using the destinations below.

Use the following destinations after resolving the target under `github-operation`:

| Content or operation                      | Destination                                                                       |
| ----------------------------------------- | --------------------------------------------------------------------------------- |
| Plan, plan questions, amendments          | Tracking issue                                                                    |
| Plan-stage evidence                       | Marked tracking-issue comment, outside the canonical plan range                   |
| Current run state                         | Issue before PR creation; PR afterward                                            |
| Substantive deferred pre-push handoff     | Marked PR comment; locators in the state block                                    |
| Acceptance criteria and their status      | PR **Acceptance criteria**, quoted verbatim, naming the plan revision             |
| Required local results CI does not cover  | PR **Acceptance criteria**, with the check, result and tested revision            |
| Manual checks and before/after visuals    | PR **Acceptance criteria**, beside the criteria they bear on                      |
| Skipped required checks and residual risk | PR **Risks and breaking changes**                                                 |
| Full verification report                  | Session report, with evidence locators in the state block                         |
| Hosted post-push review request           | Dedicated marked PR comment carrying the selected trigger phrase and nothing else |
| Fix evidence and finding reply            | The finding's PR review thread                                                    |
| Draft/ready status and PR metadata        | The PR, never the tracking issue                                                  |

[Code Review](./code-review.md) owns the selected reviewers' invocation,
eligibility and setup.
[REVIEW.md](../../REVIEW.md) owns severity and output policy. Delivery MUST use
the selected invocation only when the review request and its publication
effects are authorized; preparing a comment or assignment does not publish it.

### Finding dispositions

[Who may dismiss a finding](./development-workflow.md#who-may-dismiss-a-finding)
says who decides, and `goal-driven-development` ("What would resolve a
finding?") covers partial fixes. This section owns the reply format and
destination. Reply on the finding according to its disposition:

- Fixed: MUST identify the fixing commit with `Resolved in <short-hash>`
  (link the commit), normally followed by one sentence.
- Human-dismissed: MUST link the decision and its rationale, with the wording
  "dismissed, not fixed".
- Outstanding: MUST state the remaining action or risk.

For a terminal disposition, MUST verify the required reply, then complete the
granted, eligible closure of its thread, as `github-operation` ("Verify
Review-Conversation Effects Separately") says. A permitted pending closure is
the agent's next action, not a handoff to a human. When a route is unavailable
or closure fails, MUST record the exact blocked effect. Keep the verified reply
as partial delivery. It is not completed delivery, or a reason to post the reply
again.

Keep fuller reasoning only when the disposition evidence alone would leave the
commenter unable to tell what happened, such as a fix diverging from the proposed
change or landing away from the anchored line. That extra room MUST NOT be spent
restating the finding, re-explaining why it mattered, or recounting verification
the pull request already records. The finding thread, not an unrelated issue
comment, is the evidence target.
A finding the reviewer raises in its summary rather than on a diff line has no
thread to reply on; retain its disposition and evidence in the current review
state. Use a required fresh review's summary as rerun evidence, not as a reason
to invent a fixing commit or request a round solely for outcome bookkeeping.

### Ready status

The PR stays draft until the [ready gate](./development-workflow.md#ready-gate)
is satisfied. Publish the ready transition then, and leave merging to the human
as [AGENTS.md](../../AGENTS.md#project-overview) states. The ready read-back
includes the assignees that `github-operation` requires. If a compliant
post-push review cannot be established, record the actual unmet gate on the PR
and keep it draft. An unrelated review defect is neither a new acceptance
criterion nor permission to weaken review policy.

## Use the repository's comment marker

[AGENTS.md](../../AGENTS.md#project-overview) names this repository's fixed
marker for new agent comments; this section owns its usage. Use that marker on
every new agent comment, and recognize the retired `<!-- claude-code -->` marker
as agent output on historical issues and PRs, but never use it for a new
comment. `github-operation` owns the attribution test and the trigger-isolation
rule. The marker rules in this section are the repository's own, not a second
attribution policy.

When external writes are not authorized or no permitted route can perform them,
return prepared content and the exact blocked operation to the human. Do not
silently store required issue/PR state only in a local file and call the
delivery gate satisfied.
