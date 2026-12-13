# Selecting Review Workflows

Name each review checkpoint once, select the invocation route for each without changing what the checkpoint means, and use each created review child for a single round. Three terms cover every review the loop runs. A different reviewer or tool changes neither a checkpoint's input, finding authority, limits, nor completion conditions.

## Review Terms

This section is the single owner of the three definitions; every other file uses the terms as defined here.

- **Plan review** is review of every pre-approval deliverable (investigation conclusions, plans and design options) by a reviewer in a fresh, non-author context. [plan-review.md](./plan-review.md) owns it.
- **Pre-push review** is review of the initial implementation after it is verified and before the first `git push`, and only then. Each round uses a fresh reviewer instance. Findings return privately to the driver, which triages them. Fixes made once the pull request exists go to post-push re-review. [pre-push-review.md](./pre-push-review.md) owns it.
- **Post-push review** is review of the pull request after it is opened. Follow the [Post-Push Review Route](#post-push-review-route) for the project and host. Whatever the route, post-push review has these properties:
  - It uses a fresh non-author context: non-fork, not resumed, and given no pre-push findings.
  - The reviewer, or the review service, posts its own result; the posted review is the completion evidence.
  - It gates the ready transition.
  - An unavailable selected route leaves the gate unmet; no substitute route replaces it.

  [post-push-review.md](./post-push-review.md) owns its rounds, completion evidence, waiting and ready gate.

The earlier terms "independent review", "external review", "advisory pre-flight" and "phase-deliverable review" are retired; read each as the matching term above (plan review for a phase deliverable, pre-push review for pre-flight, post-push review for the others).

## Review Limits

Each stage sets an initial limit. An extension changes only how many fresh assessments that stage can request. For example, after round four of post-push review, a grant covering four requests leaves both the extra rounds and their hosted usage to the human.

**Guidelines:**

- MUST count each new assessment request before sending it, even a failed or replacement request. Collect a pending result first without counting it again. For unavailable routes or unknown outcomes or counts, stop dependent work and [recover](./resuming-and-handoff.md#reconstructing-state).
- MUST stop reviewing on convergence, even on the last round. At each verified limit without convergence, pause autonomous review and addressing. Ask the human to choose between the options below. End any watch under [Waiting Bound](./post-push-review.md#waiting-bound).
- MUST show the stage, count, reviewed and current material, coverage gaps, unresolved findings, unreviewed corrections, consequences and other blockers. Use the project’s conduct practice for asking the human when available. Without it, use an eligible dedicated question tool or, if none qualifies, permitted turn output. Recommend an option with reasons and allow another answer.
- MUST offer **up to two more fresh rounds** for this stage. Include any missing request or authorization for the named route, usage cost and publication in that option. Resume fresh review on that choice within the approved increase, using only permitted, authorized effects. Ask again at the new limit if still unresolved.
- MUST offer **end review and proceed** with the current stage’s specific action. Include only missing, obtainable permissions. Name each risk and proposed disposition with its reason. Respect earlier refusals. Make explicit any remaining conditions that would still block that action.
- MUST wait for a matching human answer before dependent work. Carry out the chosen action once without another confirmation when prerequisites hold. Silence, a receipt, an ambiguous continuation or acceptance of different material leaves the decision open.
- MUST limit risk acceptance to ending further review of the disclosed revision, including its listed corrections. A changed target invalidates that acceptance. Retain the actual verdict, incomplete coverage and human decisions. Never claim clean review or waive missing required review evidence, verification, approval of changed scope, project restrictions or unrelated gates.

## Select Each Checkpoint's Route

An installing project can choose a route in ordinary prose in the project's agent entry files (such as `AGENTS.md`), project documents or an applicable skill. No special configuration file or schema is needed. Resolve instructions through their actual source, scope and priority; a skill does not automatically outrank project instructions or vice versa. [Post-Push Review Route](#post-push-review-route) leads to examples for the selected host and route.

When Multiagent Orchestration is installed, give it this selected assignment. Its actor qualification does not start a second review or choose a different route.

**Guidelines:**

- MUST identify applicable review instructions separately for plan review, pre-push review and post-push review, and record the selected route and its grounds in existing run state.
- MUST follow an explicitly selected route, including one named by a single sentence or an applicable skill. Use the post-push fallback when no applicable instruction selects a post-push override.
- MUST preserve [pre-push review's existing contract](./pre-push-review.md) and the mandatory [post-push review contract](./post-push-review.md). Pre-push review never satisfies the post-push review gate, which follows pull request creation; conflicting timing instructions require resolution, not silently moving or skipping a stage.
- MUST keep pre-push review's existing default and checkpoint qualification when its route is unspecified; the post-push fallback below neither replaces nor disables it.
- MUST NOT silently replace an explicitly selected unavailable or failed route with the fallback or any other substitute. Record the unmet checkpoint and seek resolution through the applicable blocker and human-decision practices.

## Post-Push Review Route

Use the override selected by the project's agent entry files, project documents or an applicable skill for the current host. For a [hosted trigger](#hosted-trigger-overrides), request the configured service. If the override calls for a [review child](#routes-that-create-a-review-child), assign it the review specified by that override. With no applicable override, use the [fallback child assignment](#fallback-child-assignment). The fallback assumes a pull request. A project using another delivery target specifies its own override.

**Guidelines:**

- MUST qualify the selected route's access to required material, review purpose, publication capability and authorization under the current host's permitted tool contracts. Consult official documentation where needed. When a project's mechanism differs from a host example, qualify the project's equivalent fresh-context mechanism.
- MUST preserve access to the required policy, artifacts and surrounding code. The reviewer judges author explanations and self-assessed acceptance criteria against that material and the applicable requirements. Authorship and revision history can remain visible.
- MUST verify the post by the reviewer or review service on the delivery target. Match its locator to the request and reviewed material, including the acceptance-criteria projection, under [Review Completion Evidence](./post-push-review.md#review-completion-evidence). A reaction, service status, private reply or parent summary alone leaves the gate unmet.

### Hosted Trigger Overrides

Request the service through the mechanism the project selects. For a comment-triggered override, post a dedicated pull request comment containing the configured trigger. For example, a project can say “In Claude Code sessions, use `@claude review` for post-push review.”

| Authoring host | Example pull request comment |
| -------------- | ---------------------------- |
| Claude Code    | `@claude review`             |
| Codex          | `@codex review`              |

On a hosted route with a fixed reviewer prompt, use the request comment only to trigger the round. Put required scope in the project's review policy or the reviewer's instructions. Review-scoping practices govern how the reviewer treats other text in the comment.

Verify the service's posted result under the [common route requirements](#post-push-review-route) and the configured service's completion contract. Apply [Start and Rounds](./post-push-review.md#start-and-rounds) to fix batches. If the configured trigger fails or is unavailable, record the unmet gate and seek resolution through the [checkpoint blocker guidance](#select-each-checkpoints-route).

The Codex example was verified against [Codex's GitHub review documentation](https://developers.openai.com/codex/integrations/github/) on 2026-11-05.

### Routes That Create a Review Child

Multiagent Orchestration’s selected review assignment covers the child brief, available tool restrictions, return channel and lifecycle. With Loop alone, give a fresh non-author child the target, revisions, artifacts, policy and acceptance criteria, excluding author context and prior findings. For a post-push child keep the required read and publication channels available, distinguish enforced restrictions from instructions, and verify the child's own posted result.

### Fallback Child Assignment

With no post-push override, select a code-review-capable child to post a COMMENT-type review on the pull request, including inline findings or the adopted no-findings report. Multiagent Orchestration supplies the fallback child assignment when installed. With Loop alone, direct the child to review the actual change without editing or further delegation and to return its posted locator and coverage limitations.

## Review Session and Thread Cleanup

Use Multiagent Orchestration’s review session and thread cleanup when installed. With Loop alone, verify the result and exact child before closing it under the host's documented lifecycle. Preserve its history. If closure needs permission or fails, seek permission or hand the identifiable child to the human with the reason and closure steps. If the host documents no close operation, record the stopped or completed status and documentation and leave the child unused. Keep ambiguous identity, missing evidence and unverified publication pending.
