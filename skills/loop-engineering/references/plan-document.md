# Plan and approval

## Commit to an outcome

A useful plan lets someone reject an incorrect implementation even if it follows the proposed method. Use project requirements-authoring practices for structure where present. In any format, set out the observable goal and beneficiary, fixed Todo, background and assumptions, scope and exclusions, applicable behavior and design, alternatives, risks, constraints, acceptance criteria, verification and open questions. Include boundary cases and explain omissions. Keep progress and supporting evidence beside the plan so updates cannot rewrite intent.

Investigate facts. Use [human decisions](./waiting.md#human-decisions) for unresolved tradeoffs. Resolve consequential choices with the human before approval, including ambiguity about compatibility, privacy or edge cases. For each manual handoff name its source, scope, completion condition and authority for the next action. An unexamined assumption can strand a change with no one responsible for finishing it.

## Verification outside the tree

Prefer an in-tree check others can repeat. When only external evidence can establish an outcome, append `(verified out of tree: <where the evidence will be published>)` to that criterion. Agree the executor, route and destination before edits. A conditional route can allow a simulator where available and a person on a device otherwise. Changing the designation, executor or route beyond approved conditions requires a revision. Designation binds the contributor and leaves review scope to review policy.

## Visual choices

Layout objections become expensive after visual polish. Use available wireframe and high-fidelity design practices for the artifacts. In their absence preserve the same decision sequence. Settle hierarchy and regions at low fidelity before the concrete high-fidelity design. Offer two to four distinct, viewable options per round. Obtain [independent review](./plan-review.md) and then a separate human selection for each before the next. Preserve the chosen visuals at original fidelity with the plan and link them from delivery. Implementation waits for both plan approval and the final selection.

## Plan Revision Identity

Bind actual human approval to an immutable identity of the reviewed canonical content. Record the source and decision evidence. Follow the project's boundaries and decoding rules. Otherwise compare exact stored plan bytes excluding status and archives. Timestamps change with bookkeeping and lossy reads can hide differences. Establish faithful access before comparing or rewriting. Uncertain transport proves neither drift nor disappearance.

Present the reviewed plan and wait for human approval before implementation. On mismatch stop affected execution, preserve work and invalidate stale approval and dependent results. A clarification can explain an unchanged decision. A change to scope, criteria, exclusions, design or sensitive behavior needs [fresh review](./plan-review.md), reapproval, new assignments and refreshed [delivery criteria](./delivery.md).

## Plan amendment

Approving one plan can approve its amendment to another only when the human can determine the exact result. Reproduce the existing identity from storage before drafting, quote every replacement verbatim and specify the resulting identity before approval. Otherwise obtain separate approval against the amended plan itself. Read back after writing and stop on any mismatch with the approved result.
