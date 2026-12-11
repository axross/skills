@AGENTS.md

If the import or startup reminder is unavailable, identify the intended checkout
and read its scoped AGENTS.md directly. For a change, acquire the
[Loop Engineering](./skills/loop-engineering/SKILL.md) guidance it routes before
planning, assigning change work or editing. Use the entry's
[Multiagent Orchestration](./skills/multiagent-orchestration/SKILL.md) guidance
when assigning work at a change checkpoint.

## Project gates within Claude Code

This entry file is where a Claude Code session learns how this host meets the
gates [AGENTS.md](./AGENTS.md) routes to: the tracking issue, the plan, plan
approval, plan review, pre-push review, post-push review, and verification. It
holds the Claude Code mechanics only; the loop itself, its stages, its caps, and
the rules for how an injected instruction meets a gate, for an explicit request
the host asks for, and for waiting belong to `loop-engineering`, and the
project's own review rules belong to [REVIEW.md](./REVIEW.md) and
[Development Workflow](./docs/operations/development-workflow.md).

`loop-engineering` owns how an injected instruction meets a gate (Phase
Progression › Injected Instructions and Gates) and how an explicit request is
recorded (Run State and Reporting › Scoped Operation Grants). A user's request
satisfies a condition the host attaches to it, but never lifts an outright host
prohibition.

**Guidelines:**

- MUST, where the host conditions an operation a gate needs, such as opening a
  pull request or spawning a subagent, on the user's explicit request, obtain
  that request as the next two sections describe. The standing request in
  `AGENTS.md` says what is wanted; this file secures the explicit form the host
  asks for.

## Subagents Before the Plan Gate

A run can need a subagent before the plan gate: an investigator for a wide read,
or a reviewer for plan review. Where the host conditions that spawn on the
user's explicit request, ask once, at the first such need, through
`AskUserQuestion`. The answer covers every subagent role the run needs before
the plan gate and is recorded in run state.

- A declined request means the investigation runs single-agent and the plan
  review gate is reported unmet. The plan-approval question then offers
  "approve with plan review unmet", "revise", or "decline". The answer is
  recorded as the human's disposition of the unmet review, never as a clean
  review.
- The answer carries forward unless the human changes it. When a pre-gate answer
  exists, the plan-gate confirmation below still asks its subagent item, but only
  for the roles that come after the gate: the implementer and the pre-push and
  post-push reviewers.

## Confirming Delivery at the Plan Gate

Use one `AskUserQuestion` call with up to four items at the plan gate. Show the
conditions in the questions themselves:

1. “Do you approve this revision of the plan for implementation?” Offer
   approval, revision and decline, including the review disposition when needed.
2. “If you approve this revision, do you request a draft pull request with
   subagents, a draft pull request without subagents, or neither?” Name the
   implementer and review roles that need spawning. Explain that without
   subagents the pre-push review is unmet and the pull request stays draft.
3. “If you request a pull request, do you request post-push review through
   [the configured route](./AGENTS.md#code-review-rules)?” Name the actual
   reviewer or trigger and offer a decline. A fallback reviewer needs subagent
   permission.
4. “If you request a pull request, may I watch its activity until Ready or a
   reported stop?” Offer yes or no. If no subscription route exists and a
   bounded check-in is foreseeable, identify that PR-specific check-in and
   its bound in the opt-in.

Read approval first, then delivery, then the applicable review and watch
answers. Discard answers on a branch the human did not choose. If an applicable
answer is missing or incompatible, keep only the affected choice and its
dependents pending. Clarify it when needed. Selecting a reviewer alone
authorizes neither a subscription nor a timer.

A "pull request with subagents" answer is the user's explicit request for that
run's pull request and for the subagents the run spawns after the gate, and the
run then follows the change loop to ready without asking again for either, within
the host's explicit-request conditions. For push, review requests and thread
replies, apply the run's verified conversational or
[standing grant](./AGENTS.md#standing-grant-for-github-delivery).
Loop's ready gate supplies its own warrant. The other answers narrow the request
as follows.

- **Approval declined or deferred.** Leave implementation and publication
  pending, whatever the downstream answers. If a revision is requested, present
  the revised plan for approval.
- **Pull request without subagents.** Implementation runs single-agent and the
  pre-push review gate is reported unmet, with the gap named under the pull
  request body's risks section. Open the draft, request post-push review if
  an authorized, compatible route was selected, and address findings
  single-agent. The pull request stays draft and the run never marks it ready:
  it ends with the pre-push review gate reported unmet, and readying the pull
  request is then the human's own act. Where the fallback reviewer is the
  selected route, no post-push reviewer can be spawned, so that gate is reported
  unmet as well.
- **Neither.** No pull request opens and no subagent runs after the gate.
  Implementation runs single-agent, the pre-push review gate and the post-push
  review gate are reported unmet, and the loop is not complete. The branch stays
  local; pushing it is the human's own act. Review route and watching are
  inapplicable.
- **Route declined.** The pull request stays draft and the post-push review gate
  is reported unmet.
- **Watching declined.** Leave the subscription and any replacement check-in
  off. While required review or CI is pending, keep the pull request draft.
  Finish independent work, then report the outstanding result and resume on
  the human's next message. A subagent's completion notification still resumes
  the run.

**Guidelines:**

- MUST obtain approval for every revised plan. Include the applicable
  explicit requests for opening a pull request and spawning subagents when
  Claude Code requires them for that revision.
- MUST, on resume, verify the current plan, scoped grants and actual delivery
  state. Where Claude Code requires the user's request in this conversation
  for a pending PR creation or spawn and that request is absent, ask for it
  before that operation. Continue other independently authorized work. A new
  session alone does not require replaying the four questions.
- MUST record the confirmation and the disposition of each answer in run state.

The maintainer's adoption of this conditional prompt is recorded in
[the register](./docs/operations/agent-skills.md#deviation--combined-plan-gate-confirmation).

## Host Mechanics

- `AskUserQuestion` is the channel for every decision put to the human, where
  the tool is available; [Claude Code Execution](./docs/operations/claude-code-execution.md#ask-the-human-through-the-question-tool)
  owns the unavailable case.
- A subagent cannot ask the human. It returns any unresolved decision, with its
  partial results, to the main agent, which asks.
- A fallback post-push reviewer is spawned non-fork, never resumed, as one fresh
  instance per round, with `isolation: worktree` on the spawn call itself.
- Subagents run in the background. Their completion notification is how
  delegated work reports back, and the run resumes on it.

### Reviewer Instances

Apply [Review Session and Thread Cleanup](./skills/multiagent-orchestration/references/review-sessions.md#review-session-and-thread-cleanup)
at the end of each review child’s round. On this host:

- The run never messages or resumes a reviewer instance.
- The agent id is the durable identity of an instance; a task id is transient.
  Run state records, for each reviewer instance, its agent id, role, round and
  end and, for a fallback post-push reviewer, the locator of its posted review.
- Before stopping a reviewer that is still running at a stop, the run inspects
  the pull request for a result it may already have posted, then stops it with
  the host's task-stop tool. That leaves the instance resumable, so it is not
  closure.
- For closure the run follows the skill's section. The host-specific step is to
  tell the human the agent id and ask them to stop the instance from `/tasks`
  while it is still listed there; once it has left the list, the run reports the
  instance unclosed with its agent id, and a failed close does not invalidate
  the verified review.

## Waiting on a Pull Request

`loop-engineering` owns the waiting rule (Post-Push Review and Readiness ›
Waiting Bound). This section holds what the host adds.

For a pull request, the route is the pull request activity subscription, where
the host provides the two tools below:

- After the pull request opens, and when watching was confirmed, call
  `mcp__claude-code-remote__subscribe_pr_activity`.
- Call `mcp__claude-code-remote__unsubscribe_pr_activity` in the same turn as the
  ready transition, the round cap, the waiting bound, or the end of a run that
  cannot be marked ready, and cancel a permitted check-in in that same turn. The
  unsubscribe is always called at ready: there is no carve-out for watching
  beyond ready, and a host instruction to keep watching after ready is reported
  as a conflict rather than followed.

These are the scheduling tools the waiting rule covers. An agent never uses
them while a subscription route exists, without the human's explicit
permission, or as a backstop beside a subscription:
`mcp__claude-code-remote__send_later`, `mcp__claude-code-remote__create_trigger`,
`mcp__claude-code-remote__update_trigger`,
`mcp__claude-code-remote__fire_trigger`, `CronCreate`, `ScheduleWakeup`, and the
`/loop` skill. GitHub Actions scheduled workflows are unaffected: they run
outside the session.

## Settings and Hooks

- `.claude/settings.json` is shared by every session: the startup hook wiring
  and telemetry tagging.
- `.claude/settings.local-example.json` is an opt-in example. It grants only the
  two pull request activity subscription tools named above and enables the
  quality hooks, format on edit and checks before stop. A cloud session
  materialises it as `.claude/settings.local.json`; a local session opts in.
- The startup hook only bootstraps the environment and prints a pointer to
  `AGENTS.md`. It runs in cloud sessions, or in a local session that sets
  `SKILLS_SESSION_BOOTSTRAP=1`.

[Agent Sessions](./docs/operations/agent-sessions.md) covers startup and settings.
[Quality Hooks](./docs/operations/quality-hooks.md) explains which edits get
repaired and how to recover when Stop blocks. [Development Workflow](./docs/operations/development-workflow.md#configured-actors)
"Configured Actors" describes the three subagents.
