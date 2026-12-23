# Coordinating Writers and Recovering Assignments

Coordinate actual workspaces, processes and shared runtime targets before concurrent work or transfer. Use host workspace, isolation, interrupt and wait mechanisms. The task sets permitted writes, required evidence and retry limits.

## Writing Coordination

The assignment sets the workspace arrangement. Concurrent writers need explicit host or project isolation and integration rules because either can invalidate the other's checks.

**Guidelines:**

- Specify permitted writes, protected changes, conflict coordination and commit delivery for every writer.
- Prevent competing writes on one surface unless explicit isolation and integration make them safe.
- Account for background processes that can still write before transferring responsibility or accepting completion.
- Require a shared checkout, worktree or branch prefix only when policy or assignment requires it. Use [matrix](./subagent-delegation.md#delegation-matrix) commit delivery unless project policy or assignment overrides it.
- Judge executor permission requests by the action. Apply current host permission policy to approved work within assignment. Deny destructive or out-of-scope requests and ask the executor for a safe alternative. Return product, security, privacy and platform choices to the human.
- Surface required human authorization. Never invent it. Leave writing with the executor while pending to avoid a competing writer.
- Verify actual workspace identity before writing. Coordinate shared workspaces. For separate ones explicitly transfer, retrieve, integrate and verify material. A message transfers no file. An agreement enforces no lock.

## Changed Instructions and Retries

The task or workflow sets approvals, retry limits and recovery evidence. A clarification that leaves the plan unchanged allows the same assignment to continue.

**Guidelines:**

- A changed plan can invalidate partial work. Pause affected work and collect actual state. After revision and required reapproval use a fresh delegated context. Include valid and potentially obsolete changes, prior results and why the plan changed.
- A lost response can hide success. Inspect actual files, commits, processes and external effects before retrying an unknown outcome. Recover actual effects before repeating a potentially non-idempotent operation.
- Reuse a still-valid executor only if permitted and supported. Otherwise give a new executor the full assignment, previous attempt, partial changes, failure, processes and confirmed stop. When retries run out the driver continues from established state.

## Integration Boundary

When you delegate a contribution and retain the whole change, `complete` closes only that assignment. You still verify integrated evidence and advance the workflow because integration can change the result.

Before accepting an investigation conclusion or using a returned plan or design in dependent work, apply governing deliverable review under the [review result contract](./implementation-package.md#review-result).

**Guidelines:**

- Before acceptance compare the contribution with actual material and the assigned task or approved revision. Check a writer's self-review material, policy, outcome, findings and limits against changed files, uncommitted state, commits, checks and processes.
- Never count missing, stale or mismatched required self-review evidence as clean. The driver reruns the final check on the integrated diff and performs current self-review if integration changes it.
- Inspect the integrated result. A receipt alone cannot show readiness.
