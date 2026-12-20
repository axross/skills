# Selecting and Qualifying Actors

With an installed change loop, apply the matrix and defaults only at its checkpoints. The host selects actors and routes standalone reads and work outside that loop. Without a loop use the matrix for actual tasks, including standalone investigations, writing and reviews. The active host always supplies invocation mechanisms and tool conditions.

## Checkpoint Qualification

Qualify one assignment at its checkpoint or standalone task where the matrix applies. A role or visible tool proves neither permission for that purpose nor access to current material.

For a wide search with no permission requirement, use an eligible reader without asking first. If a rule requires an explicit request, “Use readers for this investigation” can cover several searches. An applicable ban in global, project or runtime instructions rules out the reader.

**Guidelines:**

- Before relying on a route identify the checkpoint or standalone task, purpose, proposed invocation route, eligibility conditions, role and material access and required authorization.
- Start an available eligible subagent the task calls for without asking unless a rule requires a user decision. Silence creates no gate. Reuse any request satisfying that rule here. If a choice remains, ask about starting the subagent and hold only that assignment until answered.
- Skip prohibited, refused or unavailable assignments. Use a permitted fallback or report the unmet requirement. Never ask for an override or invent work to appear eligible.
- Record each determination and grounds, including the failed condition if no route qualifies. Distinguish missing capability, prohibited purpose, missing material, missing authorization, failed execution and unknown outcome under the [handoff result contract](./implementation-package.md).
- Record whether each selected review ran, the actual current artifact, required material and policy covered. Apply the [review-result contract](./implementation-package.md#review-result) because even zero findings from a named reviewer can hide gaps.
- Requalify on relevant purpose, material, policy or capability changes. Preserve earlier results and applicable retry and review budgets. Requalification cannot renew authority or refresh stale coverage.

## Conditional Host Defaults

Hosts differ in what they expose. Use applicable guidance for this operation without requiring private settings, plugins, named actors or adapters. Absent guidance default to eligible subagent implementation. The driver implements only if delegation is unavailable or disallowed or the brief exceeds the diff, per the [delegation matrix](#delegation-matrix). Review still needs a fresh eligible non-author context separate from driver execution.

**Guidelines:**

- Follow host guidance within actual tool conditions. Without guidance use these defaults and current permitted tool contracts, reporting any required capability you cannot establish.
- Require no universal actor ranking, role name, model, tool, separate checkout, live conversation or resumable child. Never switch mechanisms to evade a prohibited purpose.

## Delegation Matrix

Apply only needed rows after [qualification](#checkpoint-qualification). The matrix qualifies no route and grants no tool use, publication or other authority. Approval and publication depend on the governing task.

| Actor    | Work it holds                                                                                                                                                                                                                                            | Work it does not hold                                                                                                                                         |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Driver   | Intake, plan authorship, questions to the human, approvals, finding triage, push and pull request operations (a post-push reviewer posts its own review), [integration of the diff](./coordination-and-recovery.md#integration-boundary), and reporting. | A large-input reduction, which a reader takes, and implementation after approval, which a writer takes, except where the brief would be longer than the diff. |
| Reader   | A task whose input is large and whose conclusion is small: a wide search, a long log (including diagnosing a CI failure), a long pull request thread reduced to a finding list, or history.                                                              | An exact single lookup, which the driver does directly.                                                                                                       |
| Writer   | Implementation after any required approval; running the checks; self-review; committing locally.                                                                                                                                                         | An edit whose brief would be longer than the diff, which the driver makes; pushing; and the driver’s integration check.                                       |
| Reviewer | A fresh instance for each round of plan review, pre-push review and post-push review. Without an installed change loop, a fresh reviewer performs the requested standalone assessment.                                                                   | Resumption, the author's conversation, and an earlier round's findings.                                                                                       |

**Guidelines:**

- Assign as shown, honoring the exceptions and the post-push reviewer's own publication. This keeps large inputs out of planning and the author's reasoning out of review.
- Bound briefs and returns by shape. Never impose numeric token caps because they can cut evidence. Readers return conclusions and locators. Writers return the [execution record](./implementation-package.md#execution-result).

## Compatibility Preflight

Check required reads, writes, commands, return path and material fidelity against actual permitted capabilities. A late failure can leave partial effects.

When preflight concerns applicable skill material in a controlled internal actor,
consult the project's actor-local skill-acquisition practices, where present,
for required versus observed material in that actor's current context. Without
that owner, report the acquisition-assessment limit; the required access and
judging-actor context rules here still apply.

**Guidelines:**

- Before execution confirm access to every required item at declared fidelity. Visual access requires rendering the image to the actor.
- Return a non-complete result before editing for any source, revision, uncommitted diff, required material, permission or return-path mismatch.
