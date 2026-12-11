---
type: Procedure
title: Amp Execution
description: How to qualify Amp executors, transfer work, wait for completion and recover uncertain actions.
---

# Amp Execution

Maintainers running this repository in Amp use the simplest permitted execution
route. This reference maps portable assignments to Amp operations;
it does not grant tool access or replace the current tool definitions.
[Development workflow](./development-workflow.md) owns project gates,
[Loop Engineering](../../skills/loop-engineering/SKILL.md) owns transitions and
evidence, [Multiagent Orchestration](../../skills/multiagent-orchestration/SKILL.md)
maps change checkpoints to assignments, and [Professional Behavior](../../skills/professional-behavior/SKILL.md)
owns decisions and question content. Direct and delegated changes keep the same
approval, verification, and review requirements for plan review, pre-push review
and post-push review.

Consult Amp's [modes and subagents](https://ampcode.com/docs/models-and-subagents)
and [agent-to-agent documentation](https://ampcode.com/docs/orbs/agent-to-agent)
for the execution model. Before choosing a route, a session MUST check which
tools it exposes and their permitted purposes.

## Qualify the executor

Before effects, compare the assignment with the executor's actual access to
files, shell commands, network, images, communication, interruption, resumption,
and workspace. A parent MUST NOT infer a child's capabilities from its own.
Require the child to confirm the source, revision, required material and return
path before editing; missing access returns a non-complete result.

Use Multiagent Orchestration's [assignment and result contracts](../../skills/multiagent-orchestration/references/implementation-package.md)
once Amp selects a delegated route, including for read-only investigations.
[Select a route by purpose](#select-a-route-by-purpose) governs standalone work. For a Loop
implementation, include [the approved plan and discussion](../../skills/loop-engineering/references/implementation-package.md#assignment)
at their required fidelities. In this repository, identify `axross/skills`, the checkout and base/head revisions,
and any uncommitted files or patches with content identifiers. Local `main`
and `origin/main` are not interchangeable. A commit ID alone does not identify
uncommitted work. Supply exact text or images where the assignment requires
them, and have the executor actually view required images rather than accept
a description as equivalent evidence.

Keep four failure cases distinct:

| Observation                           | Next action                                                                    |
| ------------------------------------- | ------------------------------------------------------------------------------ |
| Required tool or material missing     | Return `unavailable`; identify the missing access.                             |
| Tool present, but purpose denied      | Use a permitted route, usually direct work; do not emulate the forbidden call. |
| Operation needs human permission      | Return `authorization-waiting`; ask for that operation only.                   |
| Response lost after a possible effect | Return `outcome-unknown`; inspect actual state before retrying.                |

## Select a route by purpose

Follow the session's applicable general delegation guidance. Where configured
Implementer or Reviewer roles are available, use the matching role through a
route whose current purpose conditions qualify for that assignment. Configuration
and a standing mandate do not waive those conditions. When implementation
delegation does not qualify, the parent implements the coherent approved change
directly; complexity, file count, and routine self-review alone do not establish
eligibility. Qualify each Loop checkpoint separately, not once for the run.

Amp does not inherit Claude Code's configured Investigator. A loaded Amp plugin
can independently provide that role; source routing changes do not activate
plugin or personal-guidance revisions. Mixed source and active revisions remain
partial adoption until separately authorized publication and loaded-content
verification establish alignment.

The active contracts determine which of these host routes fits the requested
purpose:

| Route       | Appropriate use in this repository                                                                                                                                         |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shell reads | Exact paths, symbols, and bounded local inspection.                                                                                                                        |
| Finder      | Behavior-level local discovery or related searches across modules.                                                                                                         |
| Librarian   | External repositories, dependency internals, or remote history; not local first-party reads.                                                                               |
| Oracle      | A specific unresolved, high-impact judgment after direct investigation; not routine review or an approval gate.                                                            |
| Task        | Independently specifiable parallel work, a bounded unit whose intermediate output needs isolation, or explicit user-requested delegation, as its current contract permits. |
| Threads     | A separately owned outcome or a post-push review child thread; not a second route into the same runner and checkout merely to gain access.                                 |

Specialist calls do not remove the parent's responsibility to inspect evidence.
Keep implementation single-threaded unless writers have genuinely disjoint
targets. Do not invent an actor ranking or map the Claude actor names to Amp
tools. Omit mode overrides normally; custom/plugin modes and ultra require the
explicit selection prescribed by `create_thread`. Record observable requested
and returned metadata, and mark an unobservable model or effort unknown rather
than infer it from a role name.

## Advance the available transition

After observing a phase result, apply Loop's available-next-action and
legitimate-stop contract before ending the current turn. When current evidence,
required input, a permitted route, and any required recovered operation grant
support the next action, invoke its Amp tool and verify the result rather than
returning a progress-only report. Use the purpose routes below for the action and
[Wait for the right result](#wait-for-the-right-result) for an actual pending
machine event.

Request post-push review as [AGENTS.md](../../AGENTS.md#code-review-rules)
selects for Amp, with setup per [Code Review](./code-review.md). Apply the same
progression to thread creation, review execution, direct PR publication and
thread closure. A failed launch, private reply, missing post or result from an
older round does not complete the review. Continue from the last verified stage
rather than launching a duplicate reviewer or reposting its result. Once
[Loop's Ready Gate](../../skills/loop-engineering/references/post-push-review.md#ready-gate)
is satisfied, that satisfaction is itself sufficient warrant to publish the
ready transition — no separate operation grant is required for that one
effect.

## Qualify the pre-push reviewer

At the pre-push review checkpoint selected by
[Development workflow](./development-workflow.md), verify that a fresh review
context has the following qualifications:

- a permitted purpose
- access to the stable source and uncommitted diff
- the current policy
- the approved plan and required materials
- a usable return channel

A route name alone proves none of these. Use only mechanisms whose current
contracts permit the actual review assignment, including explicit requested
critique where eligible; use a matching configured Reviewer when qualified.
Do not substitute Task, Oracle or another specialist when its purpose excludes
that assignment, or solicit an Oracle exception to bypass it. An independently
eligible narrow Oracle consultation is not a full review checkpoint. Freeze competing
writers before supplying the actual target under the [pre-push review child procedure](../../skills/multiagent-orchestration/references/review-sessions.md#pre-push-review-child).

If no route qualifies, record whether the cause is a missing capability,
prohibited purpose or missing material and identify the failed qualification.
Return that result under the
[review handoff contract](../../skills/multiagent-orchestration/references/implementation-package.md#review-result);
Development Workflow owns the delivery restriction, and
[Loop recovery](../../skills/loop-engineering/references/resuming-and-handoff.md)
owns which checkpoint resumes. Earlier implementation or plan-review
availability is not evidence for this reader; preserve whether review ran and
its actual target, material coverage, policy, and limitations separately.

## Return questions from one-shot work

Task receives the supplied prompt, not the parent's conversation. Its final
result is the return channel; the parent cannot guide it midway through the
call. A Task encountering an unresolved human decision MUST return the question,
verified findings, partial changes, blocked work and any remaining processes.
It MUST NOT assume a live parent answer or same-instance resumption.

[Choosing the Route](../../skills/professional-behavior/references/asking-the-human.md#choosing-the-route)
owns question routing, including mechanism eligibility and fallback. This guide
names no dedicated question mechanism for Amp and no channel more interruptive
than the conversation; qualify a route from the session's actual tools,
permitted purposes and usage conditions rather than from the host's name. The
parent presents the question through a permitted route and stops dependent work;
this is not a licence to record the question and proceed on the recommendation.

After an answer, use a fresh assignment if more one-shot work is warranted. A
changed approval target follows Loop's reapproval rules; a child's
recommendation is not the human's answer. A failed question delivery leaves the
decision unresolved, not approved.

## Establish thread materials and workspace

`create_thread` selects the child's executor, not a restriction on the caller's
executor. An orb starts from the project's default branch and does not inherit
the parent's local files. If the outcome depends on a user's machine, use an
appropriate live runner from a fresh `list_runners` result or ask the user;
do not silently substitute an orb. Name the project and give the child a complete
owned task, with no nested delegation unless the user requested it.

Confirm the destination checkout rather than assume all threads are separated
or shared. For shared checkouts, agree on write ownership before starting.
For separate checkouts, explicitly transfer required materials and results.
`send_thread_message` carries instructions and findings, not files or commits.

Use `upload_thread_file` for required local files, and `download_thread_file`
for an arbitrary result file from a running workspace, subject to their limits.
`download_thread_changes` recovers the latest captured changes even when the
source executor is unavailable; it is not a copy of the entire workspace or
proof of the latest uncaptured work. Inspect reported deletions and skipped files.
Use a staging destination and avoid overwriting local work without checking it.
Transfer patches or other revision material explicitly when needed; forwarding
image paths or attachments also requires the destination to confirm access.

Before integration, compare the result's plan and material revision with the
assignment. Compare its self-review target, policy, outcome, unresolved findings
and limitations with the returned commits, files or patch. Then inspect the
actual contents, account for deletions and uncommitted changes, and run the
affected checks in the destination checkout. Missing, stale or mismatched
self-review evidence is not clean. Changes made during integration require a
current parent self-review of the integrated diff. Neither a completion message
nor a downloaded file proves integrated correctness.

## Coordinate writers and late results

Parallelize independent reads when permitted. Treat formatters, installed-copy
generation, Git operations and tests that write shared state as writers too.
Do not run the repository-wide formatter while another actor edits its inputs.
A read of a changing file is not stable review evidence; provide a fixed material
revision for review.

When new input changes the plan, stop affected execution using an available,
permitted interruption mechanism. If no such mechanism exists, do not claim
cancellation: keep conflicting work stopped, identify possible ongoing effects,
and recover partial results. A late result remains tied to its original plan;
audit any reusable material before adopting it under a newly approved plan.
Loop's [writing and recovery contract](../../skills/loop-engineering/references/writer-ownership-and-recovery.md)
owns retries and approval invalidation, not the tool chosen to stop work.

## Wait for the right result

Process, child, thread, CI and human completion are different events:

| Awaited result         | Amp route and completion check                                                                                                                                                                                                                                         |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shell command          | Follow the returned PID with `shell_command_status`; check exit status and output. A tool wait timeout does not stop the process.                                                                                                                                      |
| Task                   | Inspect its final result and actual evidence; a partial result is not a finished change.                                                                                                                                                                               |
| Thread, reply path     | Ask the child to reply and continue independent work. Do not also call `wait_for_threads` for that child.                                                                                                                                                              |
| Thread, join path      | Not for a Loop wait, which uses the reply path under Waiting Bound. Elsewhere, do not request a reply; use `wait_for_threads` only when progress depends on the result, and inspect status/content afterward: idle, approval-waiting or error is not proof of success. |
| CI or post-push review | Use a subscription route when one exists, as below; on each wake read checks and review evidence through the permitted GitHub route. A successful trigger is not a successful review.                                                                                  |
| Human decision         | Ask and end the turn; never poll for human approval.                                                                                                                                                                                                                   |

Use expected-duration waits on a tracked process, not repeated tiny status
checks. `shell_command_kill` is
for a demonstrably hung tracked process under its current conditions, not for
a normal long test or a command whose tool timeout merely elapsed. Service
shutdown follows the service lifecycle, not process-pattern killing.

Loop defines the [execution retry budget](../../skills/loop-engineering/references/writer-ownership-and-recovery.md#retry-budget),
[pre-push round cap](../../skills/loop-engineering/references/pre-push-review.md#round-cap),
[post-push round cap](../../skills/loop-engineering/references/post-push-review.md#round-cap)
and [waiting bound](../../skills/loop-engineering/references/post-push-review.md#waiting-bound). In Amp, cleanup MUST use a permitted mechanism, or
report the still-running process; reaching a Loop bound does not authorize
`shell_command_kill` on an otherwise healthy process.

Waiting on CI or post-push review follows Loop's
[Waiting Bound](../../skills/loop-engineering/references/post-push-review.md#waiting-bound),
which owns the rules. In Amp, thread completion through the reply path is a
subscription route, and a pull-request event subscription is another only where
the session exposes one. For the no-route case that Waiting Bound permits with
the user's explicit permission, load the `building-schedules` skill before
schedule tools. Missing cache-TTL or cost timing metrics never block otherwise
permitted work.

## Recover uncertain effects

After connection failure, let connectivity stabilize, then inspect the tracked
process, worktree, partial commits and any external operation's stored result.
Do not infer cancellation or absence of effects from a missing response. Avoid
repeating a non-idempotent operation merely to recover output. If inspection
cannot settle the outcome, keep it `outcome-unknown` and report the needed access.

Recover the approval revision, attempts, pending result and remaining processes
through Loop's [recovery contract](../../skills/loop-engineering/references/resuming-and-handoff.md).
GitHub state storage and post-push review invocation remain in
[GitHub Delivery](./github-delivery.md) and
[code review operations](./code-review.md). A pre-push or local specialist
result cannot substitute for the post-push review thread's direct PR post.

## Keep host operations separate

[Agent sessions](./agent-sessions.md) owns provisioning, hooks, service lifecycle
and telemetry. This guide changes none of their settings or event semantics.
Use Amp's supervised service tools when a service is actually needed; this
repository currently has no development server. Do not create one to exercise
an execution guide.

[Agent skills](./agent-skills.md) owns installation and refresh. Active source
and content verification follows its Amp procedure, not this guide; a reload or
successful install alone is not evidence of which content an actor loaded.

Claude Code and Codex consume the same semantic assignments and results, but
their operational APIs are not Amp aliases. Their configured actors remain in
[development workflow](./development-workflow.md), and their startup, hooks and
telemetry stay in [agent sessions](./agent-sessions.md). Qualify communication,
resume and workspace access from each actual session rather than assume that
Claude actor configuration supplies Amp capabilities. Preserve existing behavior;
mark an unavailable host path untested instead of claiming cross-host coverage.

## Exercise bounded scenarios

Use these cases when checking this guide. Record the target revision, input,
observed result and limitations with the delivery evidence. A walkthrough or
simulation MUST NOT be labeled an actual host execution. Run safe representative
cases only when tool purposes permit them; do not manufacture external effects,
schedule requests, unavailable APIs or expensive modes to prove prose.

| Case                                                            | Required observation                                                                                                           |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Parent or child implements an approved change                   | Both reach the same pre-push review before initial publication; implementation itself is not forced into another actor.        |
| Eligible Task independently inspects a fixed material revision  | Final evidence identifies that revision; an unresolved decision returns to the parent without live dialogue.                   |
| Two writers share a checkout                                    | Overlapping edits, formatter and Git mutations wait for ownership; no concurrent overwrite.                                    |
| Separate thread reviews an uncommitted file                     | HEAD alone fails preflight; transfer the file, verify its content identity, retrieve and inspect the result.                   |
| Required image or tool unavailable                              | Non-complete result identifies missing access; prose is not visual verification.                                               |
| No permitted fresh pre-push reviewer                            | Record the failed qualification and pre-push review gap; separately authorized draft delivery may proceed, but never as clean. |
| Review pending, no subscription route, no scheduling permission | No schedule created; end the turn as pending with recovery information.                                                        |
| Lost response after a write                                     | Inspect stored bytes and process state before any retry.                                                                       |
| Plan changes before a child returns                             | Old result does not satisfy new approval; recover and audit it first.                                                          |
| Review trigger exists but the run or its result does not land   | Preserve its correlated stage; no old summary or workflow completion satisfies review.                                         |
| Base integration produces only mechanical conflicts             | Resolve them append-only and rerun affected checks; request a post-push round only where a hand-edited hunk changed content.   |
| Conflicting edits express different intended behavior           | Return the decision to the human; do not guess or rewrite history.                                                             |
| Existing host or post-push review route unavailable             | Report the untested path; post-push review remains unmet until obtained.                                                       |

Run the documented format, lint and aggregate checks in
[Development Setup](./development-setup.md#commands) after edits. The aggregate suite includes the docs
validators; it checks structural consistency, not actual host compatibility.
