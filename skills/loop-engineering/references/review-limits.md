# Review limits

## When to stop

Separate budgets prevent a difficult plan from consuming all review of the implementation. Start with three rounds per plan deliverable, three for pre-push review and four for post-push review. Apply stricter local limits. [Count requests](./review-workflow.md#counting-review-rounds) separately from execution retries.

Re-review each correction batch within budget. Check convergence after addressing and verification even in the last round. Stop on convergence without prompting. Only at the private pre-push limit, verified Minor or Nit fixes recorded in an otherwise terminal ledger can await the whole-change posted review without another private round.

## Without convergence

At a verified limit stop autonomous review and addressing and [end the watch](./waiting.md). More review costs time and possibly money. Let the human weigh that cost against explicit risks.

Use the [human decision channel](./waiting.md#human-decisions). Give the stage, used and authorized rounds, reviewed and current material, findings with IDs, severity and citations, gaps, risks, unreviewed corrections, proposed dispositions and reasons. Explain remaining blockers and recommend a choice with reasons while allowing another answer.

- **Extend** by up to two fresh rounds for this stage. Include missing obtainable permissions for the route, costs, publication and any renewed watch consent. Respect refusals. Ask again at the new limit if necessary.
- **End further review for the named transition** on this exact revision with explicit acceptance of listed risks. State what that would permit and what remains blocked.

## What acceptance buys

For an intermediate deliverable name the next use only. For a plan offer approval for implementation on that revision. Preserve separate visual selections.

Before push offer draft delivery with explicit acceptance of unreviewed fixes and named deferrals. Preserve dismissal authority and the [deferral handoff](./pre-push-review.md#deferred-handoff).

After opening offer Ready with explicit acceptance of listed unreviewed fixes and individual proposed human dismissals. Acceptance can replace only further assessment of those fixes. Require [completed posted review](./post-push-review.md#review-completion-evidence) of the underlying change. Outstanding findings still need actual dispositions.

Wait for a matching human decision and apply it once when prerequisites hold. Preserve the verdict, gaps and every other gate. Changed material invalidates acceptance except for [verified base integration](./post-push-review.md#mergeability-and-conflict-remediation) requiring no new round.
