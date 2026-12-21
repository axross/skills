# Functional Requirements Craft

Apply this reference when drafting or reviewing the **Functional requirements** section of a spec — the comprehensive, user-perspective requirement list that follows Goals and Non-goals. Sourced from RFC and product-spec practice: the [Rust RFC template](https://github.com/rust-lang/rfcs/blob/master/0000-template.md) (guide-level before reference-level explanation), [SVPG's "Revisiting the Product Spec"](https://www.svpg.com/revisiting-the-product-spec/), [Intercom's job stories](https://www.intercom.com/blog/using-job-stories-design-features-ui-ux/), the [EARS requirement notation](https://alistairmavin.com/ears/), and [ISO/IEC/IEEE 29148](https://www.iso.org/standard/72089.html).

## When to Include the Section

Two questions decide inclusion. What changes for the user? Does a design decision need a home? Even behavior-preserving work can require System design for intricate mechanics. A self-evident refactor, config move or dependency bump with neither a behavior change nor a design need gains nothing from repeating what already works.

**Guidelines:**

- MUST include the section when the work changes or adds user-observable behavior, **or** when it warrants a nested UI design or System design subsection, so a warranted subsection always has its container.
- MUST omit the section — with a one-line stated reason — only when the change has no observable behavior delta **and** warrants neither subsection (e.g., "omitted: refactor, public behavior unchanged, no design subsection warranted").
- MUST, when the section is present only to host a subsection (no user-observable behavior change — e.g. a mechanics-only refactor that triggers a System design subsection per [system-design-framing.md](./system-design-framing.md)), state that absence in one line rather than inventing behavior to describe.
- MUST NOT restate existing unchanged behavior as requirements; state only what this work makes true.

## What Should Be, Not What To Do

“A reader who reaches the end of an article sees up to three related articles” specifies an experience and its upper bound. “Add a RelatedArticles component” could be completed even if the reader sees four articles.

**Guidelines:**

- MUST phrase each requirement as an observable "what should be" statement from the user's perspective, not a "what to do" task, per [Beneficiary Framing](../SKILL.md#beneficiary-framing).
- MUST keep each requirement atomic and concretely checkable, per [problem-and-scope.md › Concrete, Checkable Language](./problem-and-scope.md#concrete-checkable-language).

## Guide-Level Before Reference-Level

Teach the experience before specifying its limits. The Rust RFC template puts guide-level explanation before formal reference detail because a reader who understands the normal case can see what a tie-break or boundary rule changes.

**Guidelines:**

- SHOULD order the list guide-level first — the behaviors a user would describe — followed by reference-level precision (exact thresholds, orderings, tie-breaks, boundary rules).
- SHOULD write each requirement as the user would experience it before adding formal qualifiers.

## Coverage: Primary Flow and the States Around It

Walk the experience through absence, failure and boundary cases. SVPG calls for accuracy across the whole experience. A missing fallback also leaves a gap in the [acceptance criteria](./acceptance-criteria.md) that trace back here.

**Guidelines:**

- MUST cover the primary flow and the relevant empty, error, and edge states the work introduces or alters.
- SHOULD name the fallback behavior explicitly whenever a data-dependent feature can be data-less (e.g., a search with no matches shows an empty result list).
- SHOULD state exclusions that matter to correctness (e.g., “search results exclude drafts”) as their own requirements rather than leaving them implied.
