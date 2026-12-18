# Evidence and Reporting

How to substantiate a finding and what the internal report looks like. The section order below is for the internal report; a posted review follows the selected arrangement in [posted-review-policy.md](./posted-review-policy.md).

## Citation Requirements

A finding the author cannot locate is one they cannot act on, so write each finding so the fixer can act on it without rereading the change.

- Cite a repo-relative `file:line` (or `file:line-line` for a range) for every finding.
- Quote the offending code (one to five lines) under the citation when the context is needed to understand the finding.
- Name the specific rule or contract the finding violates, in plain terms. A finding about a convention or policy has no input to trace, so it names the rule it departs from and the cost of leaving it. An appeal to unnamed "best practices" is a finding to drop or sharpen, not to post.

## Fix Snippet Format

Every Critical and Major finding carries a concrete fix, so the fixer need not re-derive the context; Minor findings should carry one; a Nit may omit it when the suggestion is self-evident. Write the fix as a unified-diff block, `-` for the removed line and `+` for the added one, matching the surrounding source's indentation.

Example: a runbook line repeats a retry limit right after linking to the retry policy the handbook makes the sole source for it. The line can go stale independently, so this is a Major finding.

````markdown
[MAJOR] docs/runbook.md:18 — Duplicate retry limit
Risk: Operators may follow a stale limit when the retry policy changes.
Fix:

```diff
@@ -17,2 +17 @@
 See the [retry policy](./retry-policy.md) for the current limit.
-Retry up to three times.
```

Rule: The operations handbook assigns retry limits to the retry policy.

Recommended Actions

1. Remove line 18, then follow the runbook's policy link and confirm it gives the current retry limit.
````

## Report Structure

The internal report uses this section order, so a human or a downstream agent parses every report the same way. Omit a section only when it has no content; Summary is always present.

1. **Summary**: 2-4 sentences. State the merge recommendation, then end with the internal verdict.
2. **Strengths**: a short bullet list of what the change does well, at least one item unless the diff is trivially small (roughly five changed lines or fewer, with no new files). Name something specific, such as "extracts the cache-key derivation into a helper, which makes the call site readable", not generic praise, because a report of faults only reads as an attack and tells the author nothing worth preserving. A posted review's summary carries no Strengths item ([Summary Scope](./posted-review-policy.md#summary-scope)).
3. **Critical Findings**: numbered. Each entry is `[CRITICAL] file:line — short title`, then a "Risk:" line, a "Fix:" snippet and, when applicable, a "Rule:" line naming the violated rule.
4. **Major Findings**: the same structure, prefixed `[MAJOR]`.
5. **Minor Findings & Nits**: concise bullets prefixed `[MINOR]` or `[NIT]`, each with a `file:line`; the fix snippet is optional.
6. **Pre-existing Observations**: issues outside the diff, with no blocking severity.
7. **Verification Evidence**: the commands, manual checks, logs or reasoned checks the review relied on, naming every skipped required check and the residual risk.
8. **Recommended Actions**: an ordered checklist the author completes before re-requesting review. Include the verification step (the lint or test command, a manual check of the affected surface) after each Critical or Major fix, because a fix that lands without it can trade the original defect for a new one. Phrase each item as an imperative to the future fixer, such as "Apply fix 1, then run the lint command."

Keep every finding in the findings sections; a defect buried in the Summary prose is easy to miss. In an internal self-review, perform the applicable checks and record their findings even where CI enforces them and the project excludes them from posted reviews, because the exclusion assumes a second reader and a self-review has none behind it.

## What Is and Is Not Evidence

Evidence lets a reader confirm a finding without taking the reviewer's word.

- A named rule or a reproduced failure path ("if `params.id` is an array, line 22 returns `true` and the guard is skipped") is evidence; a hunch is not. A command, manual check, inspected diff or log is evidence only when the report states what was checked and what was observed. A failing or missing-but-required check is evidence when the report states the expected outcome.
- A skipped required check is residual risk, never success evidence. Name it and why it was skipped.

The author's own account is not evidence ([principles](../SKILL.md#principles)). In practice:

- Do not treat a pull request's own verification table as evidence of correctness.
- Do not treat "all acceptance criteria met" as sufficient when the criteria were authored in the same loop as the change.
  - Criteria asserting that something is present are monotone in content: adding text can satisfy them but never violate them, so a change can meet every one and still be substantially duplication and bloat.
  - Search separately for what presence-only criteria cannot detect.
- Compare a code-inspectable actual against any expected numeric band recorded anywhere the review can reach (a linked issue, a plan, prior review discussion) and raise a finding when it falls outside.
  - A band that lived only in prose still binds the review, and the author having disclosed the miss does not discharge it.
  - This applies to code-inspectable figures under the [Acceptance Criteria](./review-lenses.md#acceptance-criteria) boundary, not to excluded external evidence.
- Re-derive a figure the review relies on rather than quoting the author's, which is the author's account; say in the summary when it could not be re-derived.

## When the Reviewer Cannot Verify

Mark a finding "needs verification" and lower its severity by one step when it cannot be confirmed without running code (for example, a performance claim with no measurement), and name the command or test the author should run to confirm or refute it. A confident finding the author cannot reproduce costs a chase and erodes trust in the labels.

This rule is about doubt that a defect exists, and it lowers severity. Doubt about how much harm a confirmed defect does resolves upward instead ([When in Doubt](./severity.md#when-in-doubt)); the two do not cancel. Try to refute the suspicion first, by looking for the guard upstream or the caller that never sends the value, and drop what you refute; use this rule only for what stays unconfirmed. It does not turn an acceptance criterion excluded by the code-inspection boundary into a reduced-severity finding.

## Voice and Content of Findings

A finding gets acted on or argued with according to how it reads. These rules govern every review, posted output included; Strengths alone is internal-only ([Report Structure](#report-structure)).

- Address the code, not the author: "this function does X", not "you wrote a function that does X". Feedback aimed at a person invites defensiveness and pulls the discussion away from the work.
- Give every Critical and Major finding a "Risk:" or "Why:" line with a concrete failure mode ("operators may follow a stale retry limit when the policy changes"), so the author sees the cost of leaving it and not only the rule name.
- Mark taste "Optional:" and label it Nit. Blocking a merge over a personal-style preference that is neither documented convention nor a clear correctness, security or performance issue erodes trust in the labels real defects depend on.
- State an assumption explicitly when a finding depends on a fact the diff alone cannot show ("Assuming `STORAGE_TOKEN` is set in production; if not, this branch never runs"), so the author can confirm it instead of dismissing the finding.
- Do not correct or comment on the wording, copy or translation of human-authored content, which belongs to its authors and sits outside code review. Flag only rendering, escaping or localization-handling bugs in the surrounding code.

## Escalation and Decisions

The reviewer reports and does not act ([principles](../SKILL.md#principles)); handing the review itself to another actor leaves the caller without it, and the rules below decide what stays in the report and what goes back to the caller.

- Note a "Guideline gap:" bullet under Recommended Actions when the same defect class appears several times in the diff and no current rule covers it cleanly, and propose where a rule could live.
  - A recurring class with no rule keeps reappearing, but the report is not the place to change guidance.
  - An ordinary lint failure, format failure, snapshot update or violation of a documented rule is a normal finding cited against its rule, not a guideline gap.
- Mark a self-reviewed high-risk change as needing an external gate (user review, post-push review by someone other than the author, or explicit user acceptance) before it counts as merge-ready, and list the gate under Recommended Actions.
  - A single-agent self-review cannot substitute for another reader where a missed defect could expose private data, break production or destroy content.
  - High-risk: authentication and access control, secrets and environment-variable exposure, rendering of untrusted input, SSRF and outbound fetching, irreversible data or schema migrations, public interface contracts, production configuration, analytics and privacy capture, and broad cross-cutting refactors.
  - Attach the strongest local verification evidence first, so the other reviewer checks a narrowed risk.
- Defer the decision back to the caller, as a "Decision needed:" entry under Recommended Actions with at least two enumerated options and your tentative recommendation, when a finding involves any of:
  - a breaking change to a public interface contract (a public URL, an API response shape or another consumer-facing contract) that already has consumers;
  - a data or schema migration that becomes irreversible once applied to production, such as dropping a non-empty column;
  - a cost or performance trade-off that needs production data to evaluate, such as a short versus a long cache lifetime, where the rule may be "cache it" but the value is a judgment call;
  - adopting a new third-party service or API key with a budget or vendor-lock implication.
- Treat any other genuine trade-off with no single right answer from inside the diff the same way, including a choice between two equally strong conventions when no hard rule breaks the tie. Name the options and recommend one, instead of silently picking a side or inventing a tie-breaker.
