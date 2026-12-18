# Pre-push review

## Checkpoint qualification

Private review catches defects while fixes are local. Run it after verified initial implementation and before first push unless project policy explicitly excludes it. Its absence is visible only through the driver's report. Record and disclose the actual outcome. Only a project-permitted gap with separate publication authority allows [draft delivery](./delivery.md) while this gate is unmet. That gap still blocks Ready.

## Review input

Use the [selected fresh reader](./review-workflow.md) on a stable target with no competing writer. Provide the directive, policy, approved plan and actual diff in order, including staged, unstaged and untracked changes and required artifacts. Exclude run state from the brief so prior judgments cannot steer the assessment. Check correctness against the criteria, maintainability, security and test coverage. Use Critical, Major, Minor and Nit unless stricter policy applies.

A changed plan abandons the round because the reviewer tested a superseded contract. Obtain new approval and fresh review. Keep the consumed round. After fixes, apply the [fresh review requirement and its narrow exception at the limit](./review-limits.md).

## Finding ledger

Keep the full [finding record](./finding-response.md) private. Every current finding needs a terminal disposition before draft delivery.

- **Fixed** requires the fixing commit and verification.
- **Dismissed** requires reasons. The driver may dismiss Minor or Nit. Only the human may dismiss Critical or Major, so the reviewed party cannot suppress serious concerns.
- **Deferred** requires a human decision at the [limit](./review-limits.md) to leave a named risk unfixed.

## Durable parks

Keep round and waiting state durable throughout. Only while awaiting Critical or Major dismissal or a limit decision, persist just open IDs, severities and citations alongside that state. Clear those entries before fresh review to avoid anchoring the reader. Lost ledger or missing recovery entries require a permitted new round. Silence cannot reconstruct findings.

## Deferred handoff

Deferral transfers a risk to the human. Persist a separate, accessible terminal handoff with each deferred finding's full record, risk, suggested remedy, evidence, round, reviewed material and human decision evidence. Keep it outside requirements and future review inputs.

If publication or persistence fails, retain the full private handoff and block completion. After loss report unavailable evidence and preserve only verified facts. Never invent missing substance or treat loss as authority for another round.
