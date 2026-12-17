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

| Session host | Answers as                                                            | Runs from                                                               |
| ------------ | --------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| Claude Code  | Claude GitHub App (expect `claude[bot]`, verify on the PR)            | [`claude-review.yaml`](../../.github/workflows/claude-review.yaml) here |
| Codex        | `chatgpt-codex-connector[bot]`                                        | The Codex GitHub integration, configured outside this repository        |
| Amp          | The review thread's permitted GitHub identity, with agent attribution | A separately qualified Amp thread                                       |

A route that fails or is unavailable leaves the post-push review gate unmet, as
[Review Terms](../../skills/loop-engineering/references/review-workflow.md#review-terms)
defines.

## Run the Amp reviewer

After creating the draft PR, start a fresh review child thread through the
qualified [Amp thread route](./amp-execution.md).
Use Multiagent Orchestration's [post-push review child procedure](../../skills/multiagent-orchestration/references/review-sessions.md#post-push-routes-that-create-a-review-child)
for the assignment, its direct PR post and cleanup.
The assignment selects `REVIEW.md` and the applicable review practices. The
thread's workspace starts on the project's default branch, so direct it to read
the PR's head material as data by retrieving it at the head revision, without
checking out or executing the head, rather than review that initial checkout.
That is an instruction to the child; this repository does not enforce it.

Publication uses the qualified GitHub channel and REVIEW.md's Amp arrangement:
a non-gating `COMMENT` review with the repository's agent attribution.
To close the reviewer, Amp's thread menu supplies **Archive**, which retains the
thread URL and history; use an equivalent permitted lifecycle tool when the
active session exposes one. The [thread documentation](https://ampcode.com/docs/threads)
describes that operation. No hosted bot trigger is posted for this route.

## Run the Claude reviewer

Post `@claude review` in a dedicated comment on an open same-repository PR
targeting `main`, `souls`, `souls-release`, `v2` or `v2-release`. The Action
checks the requester's write access and
[skips forks](./review-automation.md#diagnose-a-missing-review).
The [workflow](../../.github/workflows/claude-review.yaml) matches the phrase
anywhere in a new PR comment from an owner, member or collaborator.
A new matching request supersedes a running review of that PR. Unrelated
comments leave the run alone.

The [#1057 child route](./agent-skills.md#deviation--codex-hosted-rebuild-children-use-the-claude-review-route)
requires Claude on PRs into those four integration branches. The
[rebuild fallback](../../REVIEW.md#adopted-review-arrangements) remains
exclusive to the final PR into `main` under its stated diff limit.

Before requesting a review, wait over a minute after your last push, because
GitHub can cache the public lookup for 60 seconds. Then compare the PR's
recorded base commit (`gh pr view <number> --json baseRefOid`) with the base
branch's tip (`git ls-remote origin refs/heads/<branch>`). If they differ, merge
the base branch into the PR branch and push first. A stopped request still
counts as a round. See
[the target check](./review-automation.md#verify-the-trusted-checkout).

Use the [review runbook](./review-automation.md) to check access and
[verify the result](./review-automation.md#diagnose-a-missing-review).
Optional telemetry uses the `CLAUDE_OTEL_EXPORTER_OTLP_ENDPOINT` repository
variable and `CLAUDE_OTEL_EXPORTER_OTLP_HEADERS` secret. Leave the endpoint
unset to disable telemetry. Limit the ingestion token to metrics and logs
writes because the job receives the headers.

## Run the Codex reviewer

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
including P2 and P3, needs a disposition under Loop and Delivery.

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
   against REVIEW.md's adopted arrangement. Apply
   [Loop Engineering's review-completion boundary](../../skills/loop-engineering/references/post-push-review.md#review-completion-evidence)
   rather than requiring affirmative assertions for every successful check,
   custom labels, a formal review object, a zero tally or a boilerplate-free
   summary. Do not translate priorities or manufacture a compliant tally.
4. Record actual provider input and configuration only when exposed by permitted
   read-only provider evidence. Distinguish assembled input from references
   actually loaded, including the policy revision used. Mark inaccessible fields
   unknown. Protect sensitive input; restrict public evidence to Delivery's
   correlation metadata.
5. Keep missing or uncorrelated results, explicit missing-material or
   unchecked-required-scope reports, and concrete violations of the adopted
   completion contract as unmet gates on the draft. An accepted reporting
   filter is not such a limitation. Unknown provider input alone does not
   establish failure or require a positive coverage audit. Return a blocker the
   applicable recovery phase cannot resolve to the Owner before changing policy
   or the external control plane. Completion is not convergence: unresolved
   findings and other readiness conditions still follow Loop and Delivery.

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

## Review a change to the review arrangement through the session's own route

A change to this document, to [Claude CI Reviewer Controls](./review-automation.md),
to [`REVIEW.md`](../../REVIEW.md), to
[`claude-review.yaml`](../../.github/workflows/claude-review.yaml), to the
scripts under [`.github/scripts/`](../../.github/scripts), or to the
skills a selected route reads is reviewed the same way anything else is: through
whichever route the session's host selects. A proposed change to the review
arrangement still needs review outside the author's context; selecting a route
does not itself establish which policy revision that reviewer consumed.

That review does not by itself establish that proposed routing took effect.
Record the available base/head policy revisions and qualify the revision
actually consumed only when observable; otherwise leave it unknown.
