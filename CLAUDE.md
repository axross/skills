@AGENTS.md

If the import or startup reminder is unavailable, identify the intended checkout
and read its scoped AGENTS.md directly. For a change, acquire the
`goal-driven-development` guidance and the workflow rules that AGENTS.md routes to,
before planning, assigning change work or editing. Use the entry's
`multiagent-orchestration` guidance when assigning work at a change checkpoint.

## Project gates within Claude Code

This entry file is where a Claude Code session learns how this host meets the
gates [AGENTS.md](./AGENTS.md) routes to: the tracking issue, the plan, plan
approval, plan review, pre-push review, post-push review, and verification. It
holds the Claude Code mechanics only. `goal-driven-development` and
[Development Workflow](./docs/operations/development-workflow.md) own the change
process and its rules. [REVIEW.md](./REVIEW.md) and Development Workflow own the
project's own review rules.

[Gates under injected instructions](./docs/operations/development-workflow.md#gates-under-injected-instructions)
says how an injected instruction meets a gate, and
[Operation-grant records](./docs/operations/github-delivery.md#operation-grant-records)
says how an explicit request is recorded. A user's request satisfies a condition
the host attaches to it, but never lifts an outright host prohibition.

**Guidelines:**

- MUST check the recorded grants before asking, as `goal-driven-development` ("Authority for an effect") says. Reuse any explicit request that still satisfies Claude Code’s conditions. When the host requires a request in this conversation, the standing request in `AGENTS.md` cannot satisfy it.

## Subagents Before the Plan Gate

A wide investigation or private plan review can need a subagent before plan
approval. If Claude Code still requires the user’s explicit request, ask once
through `AskUserQuestion` at the first such need. Name the pre-gate roles
and record the answer and its scope. Honor a refusal. Investigate directly
where permitted and report any unavailable required review as unmet.

## Confirming Delivery at the Plan Gate

For #1254 or any direct review, do not offer a hosted review or CI trigger.
Check [the migration PR requirements](./docs/operations/code-review.md#check-the-migration-pr)
or [direct dispatch](./docs/operations/code-review.md#dispatch-a-direct-review)
before selecting a reviewer. Omit an unavailable route and report the
unmet gate. For #1254, omit paid operations and automation, including watches
and check-ins.

Use one `AskUserQuestion` call for up to four applicable items.
Show which choices depend on approval or delivery. Omit settled and
inapplicable items, including any spawn the host forbids or cannot perform.
When a
[review limit](./docs/operations/development-workflow.md#decision-at-a-limit)
decision includes plan approval, use it for item 1.

1. “Do you approve this revision of the plan for implementation?” Offer
   approval, revision and decline at ordinary approval. For what this
   question shows, follow `goal-driven-development` (“Asking for approval”).
2. “If you approve, do you request a draft pull request and do you request
   subagents for these roles?” Ask only for requests still required by Claude
   Code. If both are missing, offer a draft PR with or without subagents
   and local work with or without subagents. If only one is missing, ask
   about that one alone and offer a decline. Name the eligible roles and
   identify any that depend on a PR. Explain that missing pre-push review
   keeps a PR draft.
3. “If you request a pull request, do you request post-push review through
   [the configured route](./AGENTS.md#code-review-rules)?” Name the actual
   reviewer or trigger and offer a decline. A fallback reviewer needs
   subagent permission.
4. “If you request a pull request, may I watch its activity until Ready or a
   reported stop?” Require a yes for this run before watching. Offer no.
   If no subscription route exists and a bounded check-in is foreseeable,
   identify that PR-specific check-in and its bound in the opt-in.

Apply approval first. With approval, evaluate local roles independently of
delivery. Apply PR-only answers only when delivery applies. Discard
inapplicable answers and clarify missing or conflicting ones only for
affected operations. Apply the verified conversational or
[standing grant](./AGENTS.md#standing-grant-for-github-delivery)
to push, review requests and thread replies.

- **Approval declined or deferred.** Hold implementation and publication.
  A revised plan needs its own approval.
- **PR deferred.** Keep the branch local and continue
  eligible local work, as `goal-driven-development` ("Who may act?") allows.
  Delivery remains incomplete.
- **Subagents declined.** For #1254 or future direct delivery, hold the
  [delegated work](./docs/operations/development-workflow.md#delegation).
  Otherwise implement and address findings directly where
  permitted. Report any unavailable review as unmet. For a pre-push gap
  follow the [draft-only exception](./docs/operations/development-workflow.md#when-no-reviewer-qualifies)
  and disclose it under PR risks. For ordinary hosted delivery, a permitted
  hosted review can still run, but the PR stays draft. Only the maintainer
  may mark it Ready with that gap.
- **Route declined.** The pull request stays draft and the post-push review gate
  is reported unmet.
- **Watching declined.** Leave the subscription and any replacement check-in
  off. While required review or CI is pending, keep the pull request draft.
  Finish independent work, then report the outstanding result and resume on
  the human's next message. A subagent's completion notification still resumes
  the run.

**Guidelines:**

- MUST record each answer and its scope in run state. On resume, verify
  the plan, grants and delivery state. Ask only for outstanding requests
  Claude Code requires in this conversation.

Adoption of the original combined prompt is recorded in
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

Apply `multiagent-orchestration` ("Review Session and Thread Cleanup") at the
end of each review child’s round. On this host:

- The run never messages or resumes a reviewer instance.
- The agent id is the durable identity of an instance; a task id is transient.
  Run state records, for each reviewer instance, its agent id, role, round and
  end and, for a fallback post-push reviewer, the locator of its posted review.
- Before stopping a reviewer that is still running at a stop, the run inspects
  the pull request for a result it may already have posted, then stops it with
  the host's task-stop tool. That leaves the instance resumable, so it is not
  closure.
- For closure the run follows that section. The host-specific step is to
  tell the human the agent id and ask them to stop the instance from `/tasks`
  while it is still listed there; once it has left the list, the run reports the
  instance unclosed with its agent id, and a failed close does not invalidate
  the verified review.

Keep instance IDs only in restricted private state for
[all #1254 reviews](./docs/operations/github-delivery.md#protect-reviewer-identities-for-issue-1254),
including private plan and pre-push reviews, and for
[direct reviews and trials](./docs/operations/github-delivery.md#direct-review-records).
Use a permitted private channel for any cleanup handoff that needs an ID.
Report only status and other authorized metadata publicly.

## Direct PR review preparation

For #1254 and future direct delivery, the main agent delegates code, tests
and fixes to the implementer, receives the local work, pushes and opens the
PR. Only the main agent starts a fresh independent reviewer on this host
for each direct round and verifies the reviewer's submission on the PR.
Plan and pre-push reviews stay private.

The proposed route stays inactive. Follow
[Direct PR review preparation](./AGENTS.md#direct-pr-review-preparation)
in AGENTS.md. Check posting authority before spawning.
Apply Claude Code's subagent conditions and use a [separate worktree](./docs/operations/claude-code-execution.md#isolate-a-direct-review).
Follow [Reviewer Instances](#reviewer-instances) for cleanup.

## Waiting on a Pull Request

[Waiting](./docs/operations/development-workflow.md#waiting) and
`goal-driven-development` ("Waiting for a machine result") own the waiting rule.
This section holds what the host adds.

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
  quality hooks, format on edit and the format check before stop. A cloud
  session materialises it as `.claude/settings.local.json`; a local session opts
  in.
- The startup hook only bootstraps the environment and prints a pointer to
  `AGENTS.md`. It runs in cloud sessions, or in a local session that sets
  `SKILLS_SESSION_BOOTSTRAP=1`.

[Agent Sessions](./docs/operations/agent-sessions.md) covers startup and settings.
[Quality Hooks](./docs/operations/quality-hooks.md) explains which edits get
repaired and how to recover when Stop blocks. [Development Workflow](./docs/operations/development-workflow.md#configured-actors)
"Configured Actors" describes the three subagents.
