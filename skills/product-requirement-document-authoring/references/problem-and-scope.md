# Summary, Todo, and Background Framing

Apply this reference when drafting or reviewing the document sections that state what is needed and why — **Summary**, **Todo**, **Background** with its **Assumptions** subsection, **Goals and Non-goals**, and the trailing **Open questions** section — before any UI, system-design, or implementation detail. **Todo** has no counterpart in the sources below and is this skill's own addition; every other section is sourced from PRD-, RFC-, and requirements-writing practice: [Perforce's PRD guide](https://www.perforce.com/blog/alm/how-write-product-requirements-document-prd), [ProductPlan's problem-statement guide](https://www.productplan.com/learn/guide-to-writing-an-effective-problem-statement), [Intercom's "start with a problem statement"](https://www.intercom.com/blog/how-to-write-problem-statements/), [Product Talk on product outcomes](https://www.producttalk.org/product-outcomes/), [Google's design-docs practice](https://www.industrialempathy.com/posts/design-docs-at-google/), the [Rust RFC template](https://github.com/rust-lang/rfcs/blob/master/0000-template.md), the [RFC Style Guide (RFC 7322)](https://www.rfc-editor.org/rfc/rfc7322), and [GitHub's native mermaid rendering](https://github.blog/developer-skills/github/include-diagrams-markdown-files-mermaid/).

## Summary

Assume a newcomer stops after one paragraph. Can they explain the work and its purpose? This combines the Rust RFC length limit, the IETF standalone abstract and the context Google design docs give a new reader.

**Guidelines:**

- MUST open the document with a single-paragraph Summary explaining the work and its goal.
- MUST make the Summary readable standalone: no forward references to later sections, no undefined shorthand, no reliance on an external issue thread.
- MUST keep motivation depth and circumstance detail out of the Summary; they belong in Background.

## Todo

Give readers an actionable list of what will change or be created. Requirements describe the finished behavior, criteria show what proves it and verification explains how to check it. Keeping Todo fixed after approval preserves the agreed scope as work progresses.

**Guidelines:**

- MUST place Todo immediately after Summary and write its items as ordinary Markdown bullets, not task-list checkboxes.
- MUST describe each item at the deliverable or change-surface level, per [Beneficiary Framing](../SKILL.md#beneficiary-framing).
- MUST keep Todo distinct from Functional requirements, Acceptance criteria, and Verification strategy: do not repeat finished behavior or verification steps there.
- MUST treat Todo as a static part of the approved plan, not update its items to report implementation progress.

## Background

State the circumstances neutrally so another solution can still meet the same need. Bullets make causes easy to scan and links keep the evidence available without burying the problem. Where the renderer supports it, a diagram can reveal a failing data flow, tangled dependency or before/after shape at a glance. GitHub renders Mermaid in issues and Markdown.

**Guidelines:**

- MUST state the circumstances and the problem before any solution, UI, or system-design detail, and keep "how" out of this section.
- SHOULD write Background as a concise bullet list rather than paragraphs.
- SHOULD add a diagram when it clarifies the circumstances better than prose — and skip it when it would only decorate.
- SHOULD ground the problem in the underlying need it serves rather than a literal feature request, so the requirement stays stable if the chosen solution changes.
- SHOULD link out to supporting research or prior discussion rather than inlining it.

## Goals and Non-goals

Each goal names an achievable outcome against which readers can judge the finished work. A non-goal excludes a plausible addition, so a later request for it prompts a scope decision. Disclaimers and inverted goals draw no useful boundary.

Keep the boundary in one place. Readers can distinguish roles by the opening verb in a list or by the column header when comparing pairs. Repeated labels and nested groups obscure that distinction.

**Guidelines:**

- MUST write Goals and Non-goals as one top-level section, with no Goals or Non-goals subheadings or grouped sublists.
- MUST use one flat list as the section's standard form; the two-column table below is its only permitted alternative.
- MUST NOT prefix items with fixed labels such as `Goal:` or `Non-goal:`.
- MUST begin each goal in the flat list with an affirmative imperative verb such as "Do", "Ensure", or "Build" — framing it as a change in behavior or capability rather than only an artifact — and each non-goal with a negative or avoidance verb such as "Do not" or "Avoid", so every item's role is evident from its opening words.
- MUST phrase every non-goal, under either form, as a deliberate exclusion of something that could plausibly have been included, not as a goal merely negated.
- MAY use a two-column Goals and Non-goals table in place of the flat list, only when the items correspond directly and the table makes that comparison easier to read; its column headers then carry the role marking the opening verbs carry in the list, so the verb rule above does not apply to its cells.
- SHOULD route a later request that falls outside the stated non-goals through explicit scope evaluation rather than silently absorbing it into the current change.

## Assumptions vs. Open Questions

An assumption is a belief the plan depends on. Put it where the reader first encounters the problem so they can see what to revisit if it proves false. Ask blocking questions before finalizing the plan and keep non-blocking ones at the end.

**Guidelines:**

- MUST state assumptions and constraints the plan relies on in the Assumptions subsection under Background, distinct from open questions.
- MUST NOT embed an unresolved product, platform, privacy, compatibility, or scope decision silently as an assumption; surface it as an explicit question to the human instead, since a wrong silent assumption is more expensive to unwind than an asked question.
- SHOULD flag an assumption the reader is likely to disagree with rather than build around it unstated.

## Open Questions and Risks

As in the RFC tradition’s “Unresolved questions”, non-blocking questions can remain TBD. End with a record that people and agents can recover later. Separate non-blocking unknowns from known hazards so readers can act on the mitigations.

**Guidelines:**

- MUST end the document with an Open questions section; "None" is a valid entry and still worth stating.
- MUST record only non-blocking items here; a question that blocks confident planning is asked before the plan is finalized, never parked.
- SHOULD record a known hazard as a risk with its mitigation (e.g., "Risk: X may happen — mitigated by Y"), distinct from genuine unknowns.

## Right-Sizing Scope

Spend detail where a wrong decision would cost most. Cross-team, irreversible or high-impact changes need alternatives and non-goals spelled out. A small reversible change may take a line per section. Shape Up’s appetite-first approach fixes the time or resource budget and shapes scope to fit it.

**Guidelines:**

- MUST right-size each section to the change: a one-line copy fix needs a sentence per required section, not a multi-paragraph spec; a cross-cutting feature needs more.
- SHOULD add detail only as decisions stabilize rather than speculatively covering capabilities not yet needed.
- SHOULD scale formality to the change's risk and reversibility, not to a fixed section template.

## Concrete, Checkable Language

Two reviewers can agree that a page should feel fast and disagree about whether it does. Research on requirements smells links subjective terms to poor testability and greater downstream defect risk. Give each claim one clear meaning so a failed check identifies what to fix.

**Guidelines:**

- MUST replace vague quality adjectives ("user-friendly", "fast", "intuitive", "clean", "seamless") with concrete, checkable statements.
- MUST keep each requirement to one thing with only one reasonable interpretation (atomic: one requirement, one interpretation).
- MUST name the exact copy, threshold, attribute, or state transition expected instead of describing a quality in the abstract.
