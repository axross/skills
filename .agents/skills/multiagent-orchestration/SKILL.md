---
name: multiagent-orchestration
description: Assigning investigations, implementation and selected reviews at change-loop checkpoints, or on standalone tasks when no change-loop capability is installed. Use for the driver, reader, writer and reviewer delegation matrix, bounded subagent briefs, material fidelity, context separation and recovering partial handoffs. The task or change workflow determines approvals, checkpoints, review routes and delivery evidence. Work coordination owns an ongoing role over work that separate sessions own. Host guidance supplies roles, tools and permission conditions. Covers writer coordination, retry safety, and reporting each delegated role's model and effort.
user-invocable: false
---

# Multiagent Orchestration

Choose who can act, supply required material and authority, and check actual results. Derive steps here because walkthroughs age as models improve. Separate contexts protect judgment. Coordinate writes to avoid lost work and verify uncertain effects before retry to prevent duplicates.

With a change loop installed, apply the delegation matrix only at its checkpoints. Elsewhere, including standalone investigations and reviews, use host actor and read routing. Without a loop, apply the matrix directly to standalone tasks under host tool conditions.

A finished review can leave a session open. Interpret capitalized requirements per [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Scope and Authority

The caller supplies the task and any governing workflow. Use the governing change loop's checkpoints, budgets, evidence and recovery rules. Standalone read-only investigations stay outside delivery. For standalone work follow the requested outcome and applicable project and conduct practices.

Keep authority with its owner. An assignment can outlive the conditions that made it safe.

- Apply actual host instruction priority and tool conditions to each proposal. A visible tool, configured role or ability to act grants no permission.
- Distinguish a bounded contribution, separate ownership and explicit transfer. Preserve human decisions and each grant's original scope across actors. The outcome owner decides when to advance.
- Qualify each loop assignment at its selected checkpoint. Preserve the selected review route, pending requests and valid current results to avoid repeating work.

## Selecting an Actor

See [subagent-delegation.md](./references/subagent-delegation.md) when:

- choosing who takes exact lookups, broad reads, implementation, reviews or edits shorter than their brief
- delegating without asking unless a rule still requires a human decision
- qualifying implementation or review for current purpose, access, context and authority
- separating planning, writing and review contexts or checking recipient capabilities before effects

See [review-sessions.md](./references/review-sessions.md) when:

- briefing a standalone reviewer or a fresh review child for private return or an identified post on the delivery target
- matching a result to an attempt or reporting the child's observed lifecycle and cleanup

## Assignments and Results

See [implementation-package.md](./references/implementation-package.md) when:

- handing off source, revision, uncommitted work, authority or verbatim, visual or prose material
- distinguishing a contribution, separate ownership or takeover, including one-shot contact and human decisions
- returning any result, accepting writing, delivering or relying on an investigation conclusion, plan or design, receiving findings or checking posted review under its workflow

See [coordination-and-recovery.md](./references/coordination-and-recovery.md) when:

- coordinating writers, separate workspaces, pending permissions or assignment changes
- integrating partial or complete work, checking unknown effects or recovering within budget

See [role-reporting.md](./references/role-reporting.md) when:

- reporting each delegated role's model and effort at completion
