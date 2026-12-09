---
name: multiagent-orchestration
description: Assigning investigations, implementation and selected reviews to qualified agents, choosing direct execution, and integrating their results. Use for the driver, reader, writer and reviewer delegation matrix, bounded subagent briefs, material fidelity, context separation and recovering partial handoffs. The task or change workflow determines approvals, checkpoints, review routes and delivery evidence. Host guidance supplies roles, tools and permission conditions. Covers writer coordination, retry safety, and reporting each delegated role's model and effort.
user-invocable: false
---

# Multiagent Orchestration

Choose who can do the work, give that actor the material and authority the assignment requires, and check the result against what actually happened. This applies to a read-only investigation, a writing assignment, or a selected review. An assignment can stand alone or contribute to a larger change.

The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "MAY", and "OPTIONAL" in this document are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Scope and Authority

The caller supplies the task and any governing workflow. For changes governed by Loop Engineering, use its checkpoints, budgets, evidence, and recovery rules. A standalone read-only investigation stays outside change delivery. In standalone use the requested outcome and applicable project and conduct practices determine what is required.

**Guidelines:**

- MUST apply the actual host instruction hierarchy and tool-use conditions to each proposed assignment. A visible tool, a configured role, or the ability to execute supplies no operation grant.
- MUST distinguish a bounded contribution, a separately owned outcome, and an explicit transfer of responsibility. Preserve the human's decisions and the original scope of each authorization across actor boundaries.
- MUST apply orchestration once at the checkpoint the governing workflow selects. Preserve an existing review selection, pending request, or valid current result. Assigning work alone introduces no plan-approval, review, branch, pull-request, or publication gate.

## Selecting an Actor

See [subagent-delegation.md](./references/subagent-delegation.md) for:

- applying the delegation matrix to exact lookups, large-input investigations, implementation, reviews and edits whose brief would be longer than the diff
- qualifying each implementation or review assignment under current purpose, access, context, and authority
- separating planning, implementation, and reviewer context and checking the recipient's capabilities before effects

See [review-sessions.md](./references/review-sessions.md) for:

- briefing a fresh reviewer when the selected route creates a child, for a private return or an identified post on a delivery target
- connecting the result to the attempt and returning the child's observed lifecycle to the caller

## Assignments and Results

See [implementation-package.md](./references/implementation-package.md) for:

- handing off source, revision, uncommitted work, applicable authority, and verbatim, visual, or prose material
- distinguishing a contribution from an independently owned change or transfer, including one-shot communication and required decisions
- accepting a writing result, delivering or relying on a substantive investigation, plan or design, receiving internal findings, or checking a posted review under its governing workflow

See [coordination-and-recovery.md](./references/coordination-and-recovery.md) for:

- coordinating writers, separated workspaces, pending permissions, and changes to active assignments
- integrating partial or complete work, inspecting unknown effects, and recovering within the applicable budget

See [role-reporting.md](./references/role-reporting.md) for:

- recording the execution arrangement and reporting the model and effort of each delegated role
