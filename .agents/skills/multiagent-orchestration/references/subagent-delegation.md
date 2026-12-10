# Selecting and Qualifying Actors

Use applicable host guidance and actual tool conditions to choose the route. When host guidance is absent, apply the defaults here, consulting official host documentation where needed. Qualify the assignment before applying the delegation matrix.

## Checkpoint Qualification

The same host may permit a reader, prohibit implementation delegation and still provide an eligible reviewer. A configured role establishes neither permission nor access to the required material.

**Guidelines:**

- MUST identify the checkpoint or standalone task, purpose, proposed route, eligibility conditions, actor, material access, return channel and required authorization. For a review, check author independence, freshness and access to the current policy and stable target.
- MUST NOT require a universal actor ranking, role name, model, tool, separate checkout, live conversation or resumable child as a portable default.
- MUST qualify implementation delegation, plan review and pre-push review separately when Loop Engineering selects them. Direct or delegated implementation reaches the same review checkpoints. For post-push review, qualify the route the workflow selected. If an explicitly selected route is unavailable or fails, report the unmet checkpoint to its owner.
- MUST record the determination and its grounds, including the failed condition, whether a selected review actually ran, its target, policy, required-material coverage, result and limitations. Requalify after relevant changes to purpose, material, policy or capability. Retain earlier evidence, authority limits and consumed budgets.
- MUST respect a prohibited purpose. Do not repeat an unchanged permission request, contrive parallel tasks or substitute another mechanism to evade a restriction. If a required fresh reviewer cannot run, disclose the cause and unreviewed scope. The author cannot provide that review.

## Delegation Matrix

The driver applies this division to work already qualified for delegation. A reader, writer or reviewer executes its own bounded assignment and returns it to the caller. Receiving a contribution assignment is no reason to delegate that same work again. An actor taking ownership of a separate change or explicitly taking over an existing one acts as its driver. For a standalone assignment, perform only the roles and operations the task needs.

| Actor    | Assignment when applicable                                                                                                                                                                                                                                                              |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Driver   | Own intake, plan authorship, questions to the human, obtaining approval, finding triage, [integration](./coordination-and-recovery.md#integration-boundary), the push and pull request, and reporting. Make exact lookups and edits whose brief would be longer than the diff directly. |
| Reader   | Reduce a large input to a small conclusion and precise source locators. Suitable inputs include a wide search, CI failure log, long pull request thread or history.                                                                                                                     |
| Writer   | Take eligible implementation, after approval when the workflow requires it. Run the checks, self-review, and commit locally by default. Return the result to the driver for integration and publication.                                                                                |
| Reviewer | Carry out the selected assessment in a fresh instance each round. A post-push reviewer or selected service posts its own review.                                                                                                                                                        |

**Guidelines:**

- MUST assign qualified work according to the matrix and applicable host guidance. The portable default for implementation is the eligible writer. The driver implements directly when delegation is unavailable or disallowed, or the brief would be longer than the diff, if direct work is permitted. Preserve required checks and review in every case.
- MUST bound briefs and handbacks by shape and necessary evidence. Give a reader a question, constraints, source identity and a read-only assignment. Have it read as far as settling that question requires, with no arbitrary read, token or tool-call cap. Return the conclusion and precise locators, quoting only where exact wording is necessary, or identify what remains unresolved.
- MUST use direct reads for an exact lookup or bounded extract and an eligible read-only route for a large-input reduction. Use the active host's search or investigator guidance for broad discovery and bounded investigation. If no reader qualifies, use a permitted direct route for the question.
- MUST supply a writer with settled requirements and necessary discussion at the required fidelity, excluding unrelated conversation and accumulated planning history. The writer returns the [execution result](./implementation-package.md#execution-result) to the driver.
- MUST preserve the selected review route and context boundary. For review of a substantive investigation, plan or design, follow applicable conduct review practices: by default use a separate eligible subagent, or an equivalent fresh non-author context under host guidance. A newly requested assessment uses a fresh reviewer and excludes earlier findings. An unchanged valid assessment can be reused under its governing criteria.

## Compatibility Preflight

The sender may see a local diff or image unavailable in the recipient's workspace. A configured actor may lack a command, read channel or way to deliver the result.

**Guidelines:**

- MUST check the recipient's actual access to the assignment's reads, writes, commands, communications, return channel, and workspace. Verify source, revision, actual uncommitted changes, and all required material at its declared fidelity before editing. Follow [Material Fidelity](./implementation-package.md#material-fidelity) for direct transfer and actor-local acquisition.
- MUST return a [non-complete result](./implementation-package.md#execution-result) before effects when a required precondition fails. Distinguish missing capability or material, prohibited purpose, a missing grant, execution failure and an uncertain effect.
