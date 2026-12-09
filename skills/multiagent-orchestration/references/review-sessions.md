# Independent Review Sessions

Use these arrangements when the project or change workflow calls for an independently posted review. Apply the selected route once at the requesting workflow’s checkpoint. Follow an explicit project route first. Where the route is unspecified, use the matching host and delivery example if available, otherwise qualify an equivalent fresh context. An unavailable explicitly selected route remains unmet.

## Host Examples

These examples travel with the skill so an installing project needs no copy of its author's host runbooks. The table specializes the default arrangement for a GitHub Pull Request (PR); independent review is requested after PR creation. These examples do not require other projects to adopt GitHub or a PR delivery model. An explicit route such as `@claude review` takes precedence. Current host contracts determine which launch, publication and closure operations actually exist and are permitted.

For projects using that delivery mechanism, the examples are:

| Authoring host | GitHub PR example                                                                                                                                                              | Completion and cleanup                                                                                                                                                                                               |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Codex          | Request Codex code review by posting a dedicated PR comment containing `@codex review`, or use the repository's configured equivalent Codex code-review trigger.               | Verify the published reviewer result against the request and material. A reaction or service status alone is insufficient. There is no caller-created child session to close for this hosted trigger.                |
| Claude Code    | Start a fresh review child session, such as a non-fork subagent with the required PR read/publication tools. Ask that child to inspect and post its review directly to the PR. | Verify the child's posted result, then end the review child session using its supported lifecycle operation. Automatic one-shot termination counts when observed; an idle resumable session is not proof of closure. |
| Amp            | Start a fresh review child thread for the PR. Give it material locators rather than inheriting the implementation conversation, and ask it to post directly to the PR.         | Verify the posted result, then close/archive that review thread through the supported thread lifecycle operation, preserving its history.                                                                            |

**Example child assignment:**

> Review delivery target [locator] from source/workspace [identity], material revisions [identities], under the applicable review policy [locator]. Inspect the actual change, surrounding code, acceptance-criteria projection and required artifacts [locators]; verify author claims against those materials. Do not edit the implementation or delegate. Publish your review directly through the target's permitted review mechanism using the adopted report format, including a no-findings result when appropriate. Report the published result locator, reviewed material, host-enforced restrictions and any limitations or instruction-only constraints, then finish.

Verified against [Codex's GitHub review documentation](https://developers.openai.com/codex/integrations/github/), [Claude Code's subagent documentation](https://code.claude.com/docs/en/sub-agents), and Amp's [agent-to-agent](https://ampcode.com/docs/orbs/agent-to-agent) and [thread lifecycle](https://ampcode.com/docs/threads) documentation on 2026-11-05. Claude Code forks inherit the parent conversation and do not provide the fresh context this default requires. Amp handoffs can carry selected author context; a handoff label alone likewise establishes no independence. Example documentation is not evidence of a successful live review in the current host.

**Guidelines:**

- MUST check the current host's permitted tool contracts and, where needed, official documentation rather than assume an example's tool is installed or a nested publication route is available.
- MUST use available, permitted tool restrictions for a review child while retaining required material access and direct publication through the target's review mechanism. Distinguish host-enforced restrictions from instruction-only constraints; a prompt prohibition alone does not establish enforced read-only access.
- MUST keep a missing review or required result-publication capability visible as an unmet independent-review gate; returning a private review cannot substitute for the required published result.

## Review Session and Thread Cleanup

A review child is a temporary resource for one review round. Close it after its result is posted and verified, rather than keeping it until merge or reusing its context for another round. This cleanup is distinct from releasing a merged or closed change's branch and working copy.

Review validity and cleanup outcome are separate facts. A failed close does not invalidate an already verified posted review, but the failure still requires action and a concrete human handoff.

**Guidelines:**

- MUST retain each created review session/thread's checkable identity, round, posted-result locator and closure status in the existing permitted run record; distinguish a durable identity from a transient worker handle. On recovery, inspect actual posting and closure state before retrying or requesting another assessment.
- MUST close each review child the run created after verifying its posted result, using an available supported end/close/archive operation and preserving review history and posted evidence. Verify closure rather than infer it from the reviewer's final message; record observed automatic termination where the host provides it.
- MUST ask the human for missing cleanup permission when a permission boundary prevents closure, then attempt cleanup if that permission is granted and the operation is permitted. Carry forward existing permission and actual denial evidence rather than repeat an unchanged request or bypass a prohibition.
- MUST tell the human when cleanup cannot be completed for another reason, or permission remains unavailable, identify the exact session/thread and reason, and ask them to close it with concrete host-specific steps. Resolve the operation from current host documentation; do not invent a command or merely say "clean up manually".
- MAY complete the overall change despite failed review-child cleanup once all applicable permission-request, cleanup-attempt and concrete human-handoff obligations above are fulfilled and all other gates are satisfied; report the remaining resource and actual outcome without claiming successful closure.
- MUST preserve incomplete review/publication evidence when a run fails or stops before a result is posted, release its review child when safe through a permitted route, and apply the same failure handoff if closure is impossible. Closing a child supplies no missing review result, and lost publication responses require outcome inspection before retrying.
