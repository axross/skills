# Selecting Review Workflows

Select the invocation route for each review checkpoint without changing what that checkpoint means. Pre-flight is the advisory checkpoint before initial delivery. Mandatory independent review follows creation of the project's delivery target. Project delivery practices choose that target and its publication mechanism. A different reviewer or tool changes neither stage's input, finding authority, limits, nor completion conditions.

## Select Each Checkpoint's Route

An installing project can choose a route in ordinary prose in `AGENTS.md`, another applicable instruction file, project operations, or an applicable skill. No special configuration file or schema is needed. Resolve instructions through their actual source, scope and priority; a skill does not automatically outrank project instructions or vice versa.

**Example:**

> For every Pull Request (PR) in this repository, request independent review by posting a comment containing `@claude review`.

In that repository, the sentence selects the independent-review trigger on every authoring host. Keep the existing pre-flight checkpoint, then request `@claude review` after creating the PR, follow the configured review service's completion contract, address findings and obtain fresh review after fixes. Do not also request the host's default reviewer.

**Guidelines:**

- MUST identify applicable review instructions separately for pre-flight and independent review, and record the selected route and its grounds in existing run state.
- MUST follow an explicitly selected route, including one named by a single sentence or an applicable skill; use this checkpoint’s defaults only for what applicable instructions leave unspecified.
- MUST preserve [pre-flight's existing contract](./pre-flight-review.md) and the mandatory [independent-review contract](./independent-review.md). Pre-flight never satisfies the independent-review gate, which follows delivery-target creation; conflicting timing instructions require resolution, not silently moving or skipping a stage.
- MUST keep pre-flight's existing default and checkpoint qualification when its route is unspecified; the independent-review defaults below neither replace nor disable it.
- MUST NOT silently replace an explicitly selected unavailable or failed route with a host default. Record the unmet checkpoint and seek resolution through the applicable blocker and human-decision practices.

## Default Independent Review Arrangement

The default is a reviewer other than the implementation author, working in a fresh context without the author's conversation or accumulated implementation reasoning, and publishing its own result through the delivery target's review mechanism. A child session or thread can provide this separation even on shared infrastructure or under a shared publishing account. Those arrangements do not establish environment or account independence; a project requiring either retains that stronger condition.

Here, an **external review** means the mandatory independent review outside the author's context. A local pre-flight result remains advisory even when its reader also used a fresh context.

Reviewing the actual delivery target can expose author explanations and self-assessment. Their presence does not make them correctness evidence: the reviewer needs the actual material and applicable requirements to judge those claims. Context independence does not require hiding authorship or revision history.

**Guidelines:**

- MUST use a context-independent reviewer through the active host's available, permitted means when no explicit route is selected. When Multiagent Orchestration is installed, use its independent-review arrangements for the matching host and delivery target. Otherwise qualify a fresh-context route under the host's permitted means.
- MUST qualify required material access, review purpose, publication capability and authorization before relying on a reviewer route. Shared infrastructure or account identity alone does not disqualify it unless applicable policy requires separation; a new name or model alone does not qualify it.
- MUST give a created reviewer a neutral review assignment identifying the source/workspace, delivery target, material revisions and required artifacts and policy. Have it inspect the actual target and acceptance-criteria projection; exclude the author's conversation, accumulated implementation reasoning, implementation receipt and pre-flight ledger. Reuse neither the implementation author nor a prior round's review context.
- MUST preserve access to required policy, artifacts and surrounding code, and ground the review in that material and applicable requirements. Treat author explanations, claimed verdicts and self-assessed acceptance-criterion statuses as unverified claims, not evidence of correctness.
- MUST have the reviewer publish the review directly through the delivery target's review mechanism and return its result locator. A private child reply or the parent's reposted summary is not the posted reviewer-origin result required for completion.

## Review Session and Thread Cleanup

A verified posted review and the state of its temporary context have separate outcomes.

**Guidelines:**

- MUST record the identity and closure state of a created review context. When Multiagent Orchestration is installed, apply its session cleanup procedure. Otherwise close the context after posting and verification, preserve its history and verify closure.
- MUST inspect posting and closure before retrying an interrupted review. Release a failed context when safe and preserve incomplete evidence. Seek missing cleanup permission. If closure remains unavailable, hand off the exact resource, reason and host-specific cleanup steps to the human. A verified review remains valid after that handoff.
