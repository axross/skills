# Writing and recovery

## Writing coordination

Two writers can each deliver a valid patch and together lose a change. Allow one writer per overlapping scope. Establish actual workspace, permitted paths, background writers, isolation and integration rules before mutation or takeover. Preserve unrelated work. Use multiagent coordination where available, otherwise establish exclusive control of the assigned changes directly.

## Shared runtime targets

A second install can silently change the build under test. Where a claim mechanism exists, claim shared devices, apps and ports before mutation, including launch, stop, installation, removal and settings restoration. Release the claim at exercise end.

If another session holds the claim, leave the target untouched. Never break that claim or watch for it to clear, even if the owner looks finished. Report the hold and stop that exercise or ask the human. A claim is cooperative and proves no isolation. Without a mechanism disclose sharing, minimize the exercise and qualify observations for possible interference.

## Append-only recovery

A reset can erase the only evidence of partial success. Preserve history and correct forward without destructive reset, amend, squashing distinct stages or force push. Compare reported results with actual changes, revisions, processes and external effects.

Inspect targeted diffs for unexpected or protected edits, including build, dependency, lockfile, CI, security and review policy changes. Also audit mismatched receipts, outsized work, failed or skipped checks and thin or uncertain evidence. Leave decision-dependent work uncommitted. Preserve independent valid work.

When [approval changes](./plan-document.md#plan-revision-identity), collect partial state, reread the approved revision and audit possible reuse against it. Start fresh assignments with that evidence. A superseded result cannot certify new requirements.

## Retry budget

A lost response can mean a successful write. Reconcile pending, partial and unknown effects before retrying only confirmed missing, still authorized work. If a trigger timed out and the matching post exists, collect the pending review. If its existence remains unknown, hold the retry.

Allow an initial execution and two retries per approved revision and phase. Count transient tool failures, stalls, lost responses and vanished executors. New scope, a new review round and a distinct fix task each have their own budget. [Review requests](./review-workflow.md#counting-review-rounds) count separately, so a retry cannot restore an exhausted review round.

After exhaustion the driver recovers from observed state without another delegated attempt. Report any remaining blocker. An attempt budget limits exposure to repeated failure and grants no permission to spawn, poll or repeat a side effect.
