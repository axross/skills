# Post-push review and readiness

## Review completion evidence

The [selected reviewer](./review-workflow.md#post-push-review-route) or service posts its own result. Match the post to the request and reviewed material, including the criteria in the [draft](./delivery.md). Separate policy availability, observed input, execution and publication. A reaction, green job, private return or driver summary cannot stand in for a review.

Apply the adopted presentation and reporting scope. An identifiable completed review can satisfy unflagged items without affirmative checklists. This accepts the risk of silent omissions. It proves neither policy consumption nor contributor verification. Preserve unknown inputs as unknown. A known violation of the completion contract blocks the gate.

### Explicit omissions

An accepted reporting filter differs from a reviewer saying a required file went unread. Classify each reported gap by scope and what the route could supply.

- **Outside required scope.** Leave the review gate unaffected. Apply project review policy. By default execution-only observations such as measurements belong to contributor verification.
- **Required and reachable or unknown.** Request review once more for that item on the same route within grant and [round limit](./review-limits.md). Count the request. If omitted again, report a blocker to the human even with rounds left. Repetition supplies no new access.
- **Required and unreachable.** Block immediately. Only a human-adopted exclusion naming route, scope and reason can remove that requirement. Verify like [standing authority](./phase-progression.md#standing-authority) and cite its default-branch locator, so the change cannot exempt itself.

## Changed material

Address [findings](./finding-response.md) and unmet criteria on the same target. Reverify and request fresh review after each fix batch and substantive change to delivered decisions, even if only the issue or pull request text changed. An exclusion cannot waive that coverage. Report a blocker if the route cannot reach it.

Recording an existing authorized disposition, evidence link or verified thread state changes no decision. Such records and verification alone need no round. This prevents a review of the record from recursively requiring another review.

## Mergeability and conflict remediation

Use the project's integration method to restore mergeability. Repair independent mechanical conflicts within scope. Return competing intentions to the human and [revise the plan](./plan-document.md) if needed. Reverify all surfaces touched.

Any hand-edited resolution is new work and needs fresh review. A clean base merge or regeneration-only resolution needs verification alone and retains applicable post-push risk acceptance once verified. Honor adopted snapshot and race policy. Record actual coverage without claiming the reviewer saw a later head.

## Ready gate

Ready tells a maintainer they can merge. Require all applicable gates, including current approval, satisfied criteria, green required checks, complete evidence, verified assignments, required replies and conversation closure, and mergeability. Require a completed posted review with all findings fixed or explicitly dismissed by an authorized human and fresh coverage of changes subject to the [limit decision](./review-limits.md).

Keep unknown, stale or failed conditions open. Once every condition holds, publish Ready immediately unless reserved. The gate warrants this transition alone, without another grant. End the [watch](./waiting.md) and report the evidence. Leave merge to the human.

Later feedback reopens addressing. Restore draft when needed and reassess readiness because the earlier decision covered only the earlier material.
