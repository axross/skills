---
name: loop-engineering
description: Driving or resuming a code or documentation change from plan approval to a mergeable pull request, including implementing an approved plan, addressing findings and recovering a lost review request. Standalone read-only questions, investigations and reviews stay outside change delivery. Follow a more specific project loop where present. Project policy selects gates, multiagent orchestration staffs them, and development and code review practices judge the work. Covers grants, verification, review limits, waiting for CI, readiness and later release of local resources.
user-invocable: false
---

# Loop Engineering

Drive a change by asking what the next action commits someone to and what evidence warrants it. A plan lets the human choose the outcome before edits. Verification tests the result. Independent review challenges the choices. Publishing makes the work and its remaining risks visible to others. Each answers a different question.

Detailed recipes for reasoning age as models improve. Keep the decisions a stronger model still cannot infer, especially who may accept a risk and how far that decision carries. Use the project's gates and local mechanisms, with the defaults here where it is silent. A more specific project change loop takes over entirely so two drivers never compete. Standalone read-only work stays outside delivery.

**Keep responsibility explicit.** The driver advances the change until an explicit transfer. A contributor returns the assigned result. Launching a separately owned change or receiving an update transfers neither ownership nor authority.

**Act on current evidence.** Advance eligible work in the same turn, including after a result arrives. A blocker holds only actions that need the missing prerequisite. Stop at completion, a bound or when no independent action remains. Preserve enough evidence to resume without guessing or repeating an effect.

## Entry and authority

See [phase-progression.md](./references/phase-progression.md) for:

- identifying the driver, tracker, phase and approval in the first update, including added scope
- deciding which gates remain under injected instructions and which operations need grants at intake, on resume and before acting

See [resuming-and-handoff.md](./references/resuming-and-handoff.md) for:

- continuing interrupted work, transferring control or testing a human reservation before acting
- distinguishing a continuation from approval at a recorded decision

## Plan and execution

See [plan-document.md](./references/plan-document.md) for:

- planning verification, external evidence and visual choices before edits
- checking approval against stored content, including amendments to another plan

See [plan-review.md](./references/plan-review.md) for:

- independent review before relying on conclusions, presenting a plan or choosing each design round

See [implementation-package.md](./references/implementation-package.md) for:

- qualifying implementation and each review separately before assignment or direct work
- verifying integrated changes and writer self-review before delivery, and classifying any result

See [writer-ownership-and-recovery.md](./references/writer-ownership-and-recovery.md) for:

- coordinating overlapping writes and claiming shared targets before mutation
- auditing partial effects, changed scope, lost responses and the two execution retries

## Review and delivery

See [review-workflow.md](./references/review-workflow.md) for:

- choosing a fresh reviewer at each stage, counting requests before sending and closing review children

See [pre-push-review.md](./references/pre-push-review.md) for:

- private review of verified work before first push, dismissal authority, private records and deferral at the limit

See [delivery.md](./references/delivery.md) for:

- opening a linked draft with verbatim criteria, including evidence that depends on draft creation

See [post-push-review.md](./references/post-push-review.md) for:

- review after opening, explicit coverage gaps, changed decisions, conflicts and the Ready gate

See [finding-response.md](./references/finding-response.md) for:

- deciding what to fix or dismiss and what still needs a reply or resolution

See [review-limits.md](./references/review-limits.md) for:

- the human decision without convergence after three rounds per plan deliverable, three before push or four after opening

## Waiting and handoff

See [waiting.md](./references/waiting.md) for:

- awaiting people, workers, reviews and checks, including consent and when to end a watch

See [run-state-and-reporting.md](./references/run-state-and-reporting.md) for:

- recording decisions, resources and actual coverage as work proceeds and reporting a phase or completion

See [release.md](./references/release.md) for:

- releasing recorded resources after a human message or fresh session establishes merge or closure
