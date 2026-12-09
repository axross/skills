# Coordinating Writers and Recovering Assignments

Coordinate actual workspaces, processes and shared runtime targets before concurrent work or transfer. The host supplies its workspace, isolation, interrupt and wait mechanisms. The governing task supplies the permitted writes, required evidence and any retry limit.

## Writing Coordination

Two agents with different filenames can still compete through a formatter, generator, Git operation, test, port or installed app. A different session may share a checkout, while a separate checkout may lack the uncommitted files an assignment names.

**Guidelines:**

- MUST establish actual workspace identity before writes. Name protected changes, permitted effects, conflict coordination and commit delivery. Prevent overlapping writes unless explicit isolation and integration make them safe. Account for write-capable background processes before transferring responsibility or accepting completion.
- MUST use the project's arrangements for shared runtime targets and resources. Shared claims and behavioral write ownership require cooperation. A separate checkout requires explicit material transfer, retrieval, integration and verification. A message naming files does not transfer them.
- MUST triage an executor's permission request by its effect. Apply current host permission policy to approved-scope work already assigned. Deny out-of-scope or destructive requests and seek a safe alternative. Return product, security, privacy or platform decisions to the human. Leave write responsibility with the executor while required authorization is pending.

## Changed Instructions and Retries

A clarification can stay within the assignment. A material change to the target, scope, criteria, design, or sensitive behavior can invalidate work already in progress. A missing response leaves the effect uncertain until inspected.

**Guidelines:**

- MUST pause affected work, convey the changed instruction and recover the actual partial state. Use a permitted interruption mechanism where available. If interruption cannot be confirmed, keep competing writes stopped and record possible continuing effects.
- MUST issue a fresh assignment to a fresh delegated context after a plan revision and any required reapproval. Supply the revision reason, prior results, still-valid and possibly obsolete changes. A driver implementing directly rereads the revised plan and audits reusable work against it. A clarification leaving the plan unchanged may continue in the existing assignment.
- MUST checkpoint only work valid independently of an unresolved decision, identifying decision-dependent changes left uncommitted. Preserve history and partial evidence. Avoid destructive resets, amending away stages, squashing distinct stages or force-pushing as a recovery shortcut.
- MUST check actual files, commits, processes and external effects before retrying, especially after a lost response, unexplained stall, tool or runtime failure, or disappearance. Verify the outcome of a potentially non-idempotent operation before repeating it. Retain `outcome-unknown` if inspection cannot settle it.
- MUST record attempts against the governing task or workflow's budget. Count transient tool or API failures, runtime failures, unexplained stalls, lost responses and unexpected executor disappearance. Apply any separate limit on requesting another review. Retrieving an existing pending result does not request a new assessment. A retry budget grants no permission to poll or spawn.
- MUST reuse an executor only while its context remains valid and the host permits it. Give a replacement the complete assignment, previous attempt and failure, actual partial changes, processes and confirmed stop state. After retry exhaustion the responsible actor recovers from established state without launching an extra delegated attempt.

## Integration Boundary

A complete contribution closes that assignment. The integrating actor still owns the combined result, including changes made while integrating it. A callback from an independently owned change reaches its recipient without assigning integration responsibility to the launcher.

**Guidelines:**

- MUST compare the result with the actual workspace, commits, changes, current task or approved revision, checks, outstanding processes and delivery evidence. Inspect retrieved material including uncommitted files, deletions, omitted files and unexpected paths before integration.
- MUST compare self-review identity, applicable policy, outcome, findings and limitations with the material actually delivered. Rerun the final check on the integrated diff in the destination. When integration changes the diff, the driver also self-reviews that integrated material. Treat missing, stale or mismatched evidence as a gap.
- MUST apply the governing workflow’s additional inspection criteria before accepting a contribution. For a standalone assignment, inspect the relevant diff when the returned evidence leaves a mismatch unexplained. Preserve partial work and return genuine conflicts of judgment to the human.
- MUST route substantive investigation, plan and design outputs and posted reviews through the applicable [review result](./implementation-package.md#review-result) boundary before dependent use. Resume the governing workflow at its pending checkpoint with actual integrated evidence.
