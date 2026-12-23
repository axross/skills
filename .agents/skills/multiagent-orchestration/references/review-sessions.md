# Executing a Selected Review Assignment

The change workflow selects checkpoint, route and completion criteria. Apply the selected procedure. Hosted review can lack a caller-created child. For standalone review supply task material, policy and requested return channel and follow host lifecycle. The checkpoint briefs and cleanup below govern workflow reviews.

## Pre-Push Review Child

Give the reviewer the actual stable revision, uncommitted diff, source or workspace identity and required artifacts at declared fidelity. Require disclosure of encountered run state and exclude it from judgment. Return findings privately to the driver.

**Guidelines:**

- Never describe a reader with general shell access as read-only. A shell needed to read can also write. Identify host enforcement and instruction-only constraints.
- To avoid anchoring, supply in order the review directive, current project policy, approved plan and actual diff. Exclude the implementer's receipt and derived summaries. Disclose reading encountered run state rather than claiming it impossible.

## Post-Push Routes That Create a Review Child

A fresh session or thread can isolate judgment on shared infrastructure or accounts. Honor stronger project environment or account independence. A new name or model alone proves neither fresh context nor independence.

For example, an Amp override can require a fresh review child thread. Give the thread locators for the pull request, policy and material, and ask it to post directly. Amp handoffs can carry selected author context, so check what the thread receives. Verify its post on the pull request, then follow [Review Session and Thread Cleanup](#review-session-and-thread-cleanup). The Amp example was verified against its [agent-to-agent](https://ampcode.com/docs/orbs/agent-to-agent) and [thread lifecycle](https://ampcode.com/docs/threads) documentation on 2026-11-05.

**Guidelines:**

- Give a fresh non-author reviewer each round a neutral brief naming source or workspace, delivery target, material revisions, required artifacts and policy. Require inspection of the actual target change and acceptance-criteria projection. Exclude author conversation, accumulated implementation reasoning, implementation receipt and pre-push findings.
- MUST use available, permitted tool restrictions while retaining required material access and direct publication through the selected target's review mechanism. Report which restrictions the host enforces and which depend on instructions. For example, a [Claude Code tool deny-list](https://code.claude.com/docs/en/sub-agents#restrict-which-tools-a-subagent-can-use) that removes `Write` and `Edit` can leave a connector's file-update tool or a writable shell available. Identify any remaining write paths.
- Require the posted result locator from the reviewer. Verify publication on target and apply [cleanup](#review-session-and-thread-cleanup) after each child round even if posting fails.

### Fallback Child Assignment

When no override applies, use a code-review-capable subagent under the [review child requirements](#post-push-routes-that-create-a-review-child). For example, in [Claude Code](https://code.claude.com/docs/en/sub-agents) start a fresh non-fork subagent. A fork inherits the author's conversation. Give the child this assignment.

> Review pull request [URL] from source/workspace [identity], material revisions [identities], per the project's `REVIEW.md` (its review policy file). Inspect the actual change, surrounding code, acceptance-criteria projection and required artifacts [locators]. Verify author claims against those materials. Do not edit the implementation or delegate. Post your review directly to the pull request with inline comments as a COMMENT-type review, using the adopted report format, including a no-findings result when appropriate. Report the posted result locator, reviewed material, host-enforced restrictions and any limitations or instruction-only constraints, naming each item you did not check and whether you could reach it, then finish.

Check the pull request for the child's own COMMENT-type review and match it to the request and material. Then follow [Review Session and Thread Cleanup](#review-session-and-thread-cleanup).

## Review Session and Thread Cleanup

A private return can identify the assignment even if its handle cannot be recorded. A post can establish the reviewer's result. Cleanup needs evidence unique to the child because even role, round, commit and final status together can match two attempts.

For example, a message in Claude Code can resume a completed subagent, or one stopped by `TaskStop` once its run exits. As of 2026-12-03, Claude Code documents no history-preserving close operation for that individual subagent. See the [subagent lifecycle](https://code.claude.com/docs/en/sub-agents#resume-subagents).

**Guidelines:**

- Verify the reviewer's own result against attempt, material and required coverage. Check a private return's assignment link while available. Record verified outcome and limits under checkpoint retention rules. Missing required evidence keeps review pending.
- Respect disclosure rules per surface. Store permitted durable private handles in approved private locations. Use transient handles only while instance binding is verifiable. Record a permitted post locator with publication outcome. Address a child by it only if the host verifies exact identity. If no durable ID is permitted, omit it and record attempt, verified effects and uncertainty.
- After lost response or interruption inspect the actual target for any required post and check available return and lifecycle evidence before retry or another assessment. If identity stays ambiguous, leave candidates untouched and every identity-dependent operation or handoff pending. Preserve verified result and round and attempt counts.
- Even if a child fails or stops, keep publication-dependent review pending until the post is verified. Apply documented lifecycle at round end, preserving child history and posted evidence.
- Record observed automatic termination of that attempt's child as closure where available. Otherwise, if the host supports ending, closing or archiving that child type, verify the instance, perform the operation and check its outcome. A final message or idle state alone cannot establish closure.
- Carry forward existing permission and denial evidence. If permission blocks supported closure ask the human for missing permission, then attempt cleanup if granted and permitted.
- If supported closure fails or permission remains unavailable, hand off to the human via a permitted route with exact child identity, reason and concrete closure steps from current host docs. Keep handoff pending if permitted evidence cannot identify the child to the human. After handoff and all other gates the change may finish with cleanup failure reported.
- For a completed or stopped child with no documented end, close or archive operation for its type, record observed status and current host documentation locator. Never message, resume or reuse it for the rest of the run, even after recovery. This completes round cleanup without claiming closure or asking for human cleanup.
- If status or host capabilities are uncertain, name missing lifecycle evidence and leave cleanup unresolved. Private review may finish without public locator or durable child ID once its result and applicable lifecycle outcome or required handoff are verified and other gates met.
