# Auditing Test Cases

For a case, table row, or assertion under review, ask four questions. What does the caller rely on? Which plausible mistake would make this check fail? If it went away, which remaining check would fail for the same mistake? What would each failure tell the maintainer? Two tests that execute the same line can answer those questions differently.

**Guidelines:**

- SHOULD prioritize faults by their impact and likelihood, using past regressions, changed decisions, and inputs near the limits of the contract to guide the audit.
- SHOULD partition inputs by the specification. Keep representative values within each equivalence class and the boundary values that distinguish nearby rules. Preserve a known regression input when another row has not been shown to detect it.
- MUST evaluate a proposed removal against the suite that will remain. Name the surviving detector for a still-relevant fault, or record the loss of evidence. A check that is also being removed cannot protect the final suite.
- SHOULD retain overlapping checks when they demonstrably localize a failure or give materially earlier feedback. Compare their failure messages or the stages where they run and weigh that benefit against setup, runtime, and maintenance.

## Worked Audit

Suppose delivery costs five credits below a subtotal of 100 whole credits and is free from 100 onward. A previous change from `>=` to `>` charged customers at exactly 100. The suite includes direct shipping-quote tests and checkout tests that exercise several other services.

| Decision    | Candidate and reason                                                                                                                                                                                                                           |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Keep        | Keep the quote for exactly 100 and assert a zero fee. The 99 and 101 cases both pass with the old comparison. A failure in the quote test identifies the pricing rule before the checkout tests run.                                           |
| Consolidate | Put the below-threshold and above-threshold cases into named rows at 99 and 101. Keep the subtotal, expected fee, and row name in the failure output. These rows would catch an unconditional free or paid result.                             |
| Trim        | In the 100-credit case, keep the fee assertion. Drop the assertion on a private trace ID whose value has no bearing on the quote.                                                                                                              |
| Move        | A quote unit test stubs the cart and passes in 100. To check whether checkout sends the discounted subtotal, exercise the real cart-to-quote integration with an original subtotal of 101 and a discount of 2. Assert a five-credit fee there. |
| Delete      | Remove two duplicate 100-credit quote tests built with different fixture helpers once the direct 100-credit case exercises the same pricing rule. Neither fixture adds a different pricing input or a clearer failure.                         |

With both duplicates absent, temporarily restore the old strict comparison. The retained 100-credit case should fail with an unexpected fee, even though the adjacent rows pass. Restore the correct comparison and run the retained suite again. A green run only on the correct implementation would tell you little about the lost regression.

**Guidelines:**

- SHOULD use a known historical fault or a small targeted mutation when a high-impact or uncertain removal depends on another check detecting the same mistake. Confirm the intended retained assertion fails for that reason with the entire proposed removal set applied, and passes after restoring the code.
- SHOULD investigate a surviving mutation before adding tests. It may expose a gap, or the change may preserve the observable behavior. In a study of five applications, mutant detection correlated with real-fault detection independently of coverage. The result supports using a representative mutation as evidence about a particular fault. A score alone cannot establish which real faults a suite will catch. [Just et al., “Are Mutants a Valid Substitute for Real Faults in Software Testing?”](https://homes.cs.washington.edu/~mernst/pubs/mutation-effectiveness-fse2014-abstract.html)
