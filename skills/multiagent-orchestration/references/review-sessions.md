# Executing a Selected Review Assignment

Use this reference when the selected review route creates a reviewer. The caller or governing workflow selects the checkpoint, route, delivery mechanism, completion criteria and applicable lifecycle procedure. A hosted service request may have no caller-created child. Continue an existing request or use its verified current result when appropriate.

## Brief and Return Channel

A neutral brief lets the reviewer inspect the same material as the author independently. An internal review can return privately. A reviewer assigned to post on a delivery target needs access to that target and a permitted publication channel.

**Guidelines:**

- MUST supply the original task, settled constraints, policy, actual stable revision or uncommitted diff, required artifacts and permitted return channel. Include the delivery target and acceptance-criteria projection when the assignment requires them. Keep author receipts, the author's conversation, accumulated implementation reasoning and earlier findings out of fresh review input. The artifact's own history and rationale may remain visible.
- MUST use a fresh, qualified, non-author context for each new assessment. Restrict editing and further delegation while preserving necessary read and return access. Report which restrictions the host enforces, which depend on instructions and any remaining write paths.
- MUST match the reviewer-origin return to the actual attempt, reviewed material and required coverage. On a private route, verify the connection while the return channel still establishes it. On a posted route, verify the reviewer's own post on the target, including its locator. A private reply can leave required publication pending.
- MUST return limitations or failure to the caller if the selected route cannot perform the assignment. The governing workflow determines whether the checkpoint is satisfied and whether another request is due.

## Child Lifecycle

Two attempts can share a role, round, revision and observed status. A result may establish what the reviewer reported without identifying the exact child to close. Apply the governing workflow's cleanup and retention procedure where present.

**Guidelines:**

- MUST return the observed lifecycle and any pending effects separately from the review outcome. Preserve only identifiers permitted on the chosen surface. Verify the binding to the exact instance before acting on a handle. Where child identity remains ambiguous, leave the candidates untouched.
- MUST inspect actual return, posting and lifecycle evidence after an interruption before retrying. Keep an unverified required post pending, retain consumed attempts and rounds, and preserve the child's history.
- MUST report observed automatic termination or verified closure accurately. Apply the governing workflow or host's cleanup procedure, including its permission and human-handoff requirements. For a standalone review with no such policy, return the observed status, unresolved identity or pending effects with the result. A completed or stopped reviewer remains ineligible for a fresh round.
