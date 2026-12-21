---
name: product-requirement-document-authoring
description: Drafting or reviewing product requirements, from a beneficiary’s problem and scope boundary to a verifiable acceptance criterion. Use for a single requirement or criterion as well as a full PRD, feature spec, RFC, design doc, delivery plan, or tracking issue. Triggers include "refine this issue", "is this requirement testable", and "how do I verify this is done". Project UI, architecture, and testing conventions govern markup, module placement, and test mechanics.
user-invocable: false
---

# Product Requirement Document Authoring

Turn a request into an outcome someone can check. To draft or review one decision, choose its reference below. For a complete PRD or tracking-issue plan, start with the [plan document template](#plan-document-template).

Design describes UI hierarchy, interaction states, accessibility and responsive intent or system data flow and shared-state ownership. Verification names coverage and checks. Follow project conventions for UI component structure, styling and markup, architectural wiring and module placement, and test names, structure, fixtures and locators. Even without conventions, leave those choices open so the spec survives a change of implementation.

Read requirement keywords as in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Beneficiary Framing

Describe every section from its beneficiary’s perspective, including Todo and the design sections. A reader sees the related articles at the end of an article. A developer using a lint rule sees which imports it rejects. Either outcome can be checked after a file moves or a component changes name.

**Guidelines:**

- MUST name the beneficiary and describe every section in terms of the change that beneficiary observes.
- MUST NOT name a file, line number, function, component, internal algorithm, or other implementation vehicle. System design can identify the module or service that owns shared state.
- MUST allow two exceptions. An acceptance criterion may name a path or identifier when that path or identifier is itself part of the required outcome. A System design snippet or diagram may illustrate a mechanism, such as a signature or transition table.
- MUST NOT use either exception to prescribe an incidental implementation detail.
- MUST keep the outcome at least as checkable when removing an implementation detail.

See [beneficiary-framing.md](./references/beneficiary-framing.md) for:

- deciding whether a path or identifier is itself an acceptance criterion, before using that exception
- deciding whether a System design snippet or diagram illustrates a mechanism, before using that exception
- explaining why the beneficiary rule applies or how to keep an outcome concrete when an implementation detail is removed

## Summary, Todo, and Background Framing

Define the need first so a proposed solution cannot silently set scope.

See [problem-and-scope.md](./references/problem-and-scope.md) for:

- Background, Assumptions, Goals and Non-goals
- standalone Summary, static Todo and final Open questions, risks and mitigations
- sizing the spec or replacing vague claims with checks

## Functional Requirements Craft

A task can finish while the user still lacks the promised behavior.

See [functional-requirements.md](./references/functional-requirements.md) for:

- observable behavior changes, primary flow and relevant empty, error and edge states
- inclusion, even for unchanged behavior needing UI or System design

## UI Design Section Framing

The default view hides failure and recovery.

See [ui-design-framing.md](./references/ui-design-framing.md) for:

- adding, removing or materially altering a visible surface
- hierarchy, interaction states, accessibility, responsive intent and copy
- recording choices and linking wireframes, mockups or prototypes

## System Design Section Framing

Show where decisions bind others so readers can weigh the cost of reversing them.

See [system-design-framing.md](./references/system-design-framing.md) for:

- a module, service or team boundary crossing, a costly reversal or intricate mechanics a diagram or snippet clarifies
- data flow, shared-state ownership and alternatives
- measurable performance, scale, security or reliability constraints even without System design

## Acceptance Criteria Craft

Test the promised property so harmless edits still pass.

See [acceptance-criteria.md](./references/acceptance-criteria.md) for:

- criteria a reviewer can judge from the diff or running product
- relevant states and properties adjacent surfaces must retain
- checklist size and tracing criteria to requirements or scope

## Verification Strategy Craft

Repeatable checks let another reviewer confirm the result.

See [verification-strategy.md](./references/verification-strategy.md) for:

- ordered steps, bug reproduction, coverage changes and gates
- mapping criteria to external verification methods and evidence destinations

## Plan Document Template

Explain omissions so a gap is visible.

See [template.md](./references/template.md) for:

- starting a complete PRD or tracking-issue plan
- checking order, nesting and conditional omissions
