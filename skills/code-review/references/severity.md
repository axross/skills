# Severity Classification

Label every finding with one of four internal severities before reporting it. Severity orders the findings in the report and drives the verdict.

## Severity Definitions

Each severity pairs a merge impact with the class of defect that earns it. Classify every finding as exactly one.

- **Critical** blocks merge. A defect that will cause data loss, a security or privacy breach, a production outage, a broken main branch (a lint, build or test failure), or a violation of a hard project rule that any user hits on a normal request.
- **Major** should block merge unless the report states why deferring it is safe. A defect that degrades correctness, performance or reliability in a way users notice, or a violation of a strong convention with no documented justification.
- **Minor** does not block but is worth addressing: readability, naming, small refactor opportunities, missing but non-critical test coverage, non-load-bearing convention drift.
- **Nit** is optional polish: style preferences, alternative phrasings, micro-optimizations with no measurable benefit.

A hard project rule is a rule an applicable skill or project convention states as required. A narrower definition the project states prevails.

## Required Severity Floors

Some defect classes have a fixed minimum severity however small the diff looks, because their worst case is severe even when the change is one line. Raise a finding above its floor when the concrete impact is worse; never classify it below. The table is a floor, not a ceiling or an exhaustive list, so a defect absent from it still earns the severity its impact warrants.

| Category                                                                                                      | Minimum severity |
| ------------------------------------------------------------------------------------------------------------- | ---------------- |
| Hardcoded secret, token, credential, or private key committed to the repo                                     | Critical         |
| Missing or incorrect access control on non-public data or an endpoint that reads or mutates it                | Critical         |
| Unsanitized user input flowing into a query, a command, a request handler, or a content-rendering sink        | Critical         |
| A handler that reads or mutates data without verifying the request's authenticated identity                   | Critical         |
| Lint or type error introduced (the project's lint/typecheck gate would fail)                                  | Critical         |
| New test failure introduced, or removal of an assertion that covered changed behavior                         | Critical         |
| Missing `await` (or equivalent) on a returned async result whose completion the caller depends on             | Critical         |
| Crossing a trust or runtime boundary unsafely (e.g., importing a server-only module into client-shipped code) | Critical         |
| New dependency added with no stated justification                                                             | Major            |
| Cacheable data re-fetched on every request with no caching, or a cache with no invalidation on writes         | Major            |
| An error swallowed or logged-only where the project expects it reported to its error tracker                  | Major            |
| A regenerated snapshot or golden file with no explanation of the intended change                              | Major            |
| Missing a stable test hook on a new element an end-to-end test would need to target                           | Major            |
| Magic value introduced where a shared constant or token already exists                                        | Minor            |
| Identifier or file naming that breaks the surrounding directory's established convention                      | Minor            |

## Verdict Mapping

Count open findings to derive the internal verdict. A proposed deferral leaves a Major open. Once the report records the decision to defer and explains why merging with the defect is safe, keep the finding and its rationale under Major Findings and leave it out of the open count.

- **Request Changes**: at least one open Critical, or at least three open Majors.
- **Approve with Nits**: at least one open finding, no open Critical and at most two open Majors.
- **Approve**: no open findings.

The verdict is not the merge recommendation. Apply each severity's merge impact when recommending whether to merge, even when one or two open Majors yield Approve with Nits. Never approve a change with an unresolved Critical, whatever the surrounding pressure.

| Findings                  | Merge recommendation                               | Internal verdict  |
| ------------------------- | -------------------------------------------------- | ----------------- |
| One open Major            | Wait for a fix or a documented, safe deferral.     | Approve with Nits |
| One Major safely deferred | Proceed with the documented deferral.              | Approve           |
| Three open Majors         | Wait until each Major is fixed or safely deferred. | Request Changes   |

## When in Doubt

Uncertain severity resolves upward, because the two errors are not symmetric: an over-labeled finding costs a little of the author's attention, while an under-labeled one can ship an incident. State the assumption that drove the choice, so the author can confirm or correct it, for example "Critical assuming this route is public; downgrade to Major if it is behind admin auth." If the assumption would change the severity, ask a clarifying question rather than guess, because an unstated assumption can silently invert whether the finding is valid and the author can settle it in one reply.

This rule is about how much harm a confirmed defect does. Doubt about whether the defect exists is a different question, answered by refuting the suspicion or marking it "needs verification" (see [When the Reviewer Cannot Verify](./evidence-and-reporting.md#when-the-reviewer-cannot-verify)).
