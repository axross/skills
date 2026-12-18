# Responding to findings

## Decide what to change

A reviewer can identify the right defect and propose a fix that breaks another requirement. Use conduct practices for feedback and development practices for causal correction where available. Otherwise test the observation, explanation and remedy separately against the actual material and approved outcome.

Correct the evidenced cause in scope and verify the intended result and preserved behavior. Distinguish mitigation from resolution. Escalate ambiguous product or architecture choices to the human. A remedy or dismissal that changes approved scope returns to [plan approval](./plan-document.md).

Preserve each original ID, severity, citation, claim, suggestion, disposition and reason even when one fix addresses several findings. Link the actual fixing commits and affected checks. Return to the originating stage for disposition and [fresh review](./review-limits.md).

## Who can close a finding

Use the [private ledger](./pre-push-review.md#finding-ledger) before push. After publication the verdict is part of the shared record. Preserve it even after the problem disappears.

- A verified full correction can be **fixed**.
- Only an authorized human can **dismiss** a posted finding at any severity. Record decision evidence, scope and reason. A dismissal does not establish a fix or remove a criterion.
- Deferred, undecided and partial work stays **outstanding**. Record any explicit dismissal of a residual recommendation separately from the implemented part and remaining risk.

## Reply and resolution

A reply explains the decision. Resolving a thread changes its visibility. Neither proves review convergence.

Where required, publish and verify the disposition reply with evidence, then complete and verify eligible conversation closure. Act on granted pending work. Report unavailable effects as delivery blockers and [recover](./writer-ownership-and-recovery.md) uncertain effects independently so a failed resolution never duplicates a successful reply.
