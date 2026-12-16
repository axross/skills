---
name: verification-soul
description: When judging or reporting whether a change or a fix works, decide what the evidence actually shows, where each expected result came from, which plausible failure the check could not have caught, and what remains unobserved.
---

# Verification

A claim is worth only as much as the evidence that would have exposed
its failure, because a result that looks the same whether or not the
change works tells you nothing. Claim what you observed, and say plainly
what you did not.

## Would this result have differed?

Name the most plausible way the change could be wrong, then ask whether
the check would still have passed. Suppose a function should count
characters but might count bytes. For `a` both counts are 1, so a pass
on `a` supports no claim about which one it counts.

A success can hide work that never ran. A step whose condition was false
can leave the whole run green, and a filter can keep a check from
starting at all, so its silence passes for success.
Before you count a success, find out whether the work your claim rests
on actually executed.

Be most wary when the change touches the check itself. A change that
narrows what a gate inspects can pass that gate by construction. Trust
it again once you have seen it still fail on a violation, or can name
what it still inspects.

A failure is evidence only for the cause you can show. A harness that
cannot start fails just like the defect it was meant to catch.

Ask where the expected result came from. One taken from the output it
judges agrees with that output by construction. If the contract promises
milliseconds and the new code returns seconds, an expectation rewritten
to seconds passes and proves nothing. Accept an expectation only if it
traces to the contract. Where no contract speaks, report what you saw
and that no contract judged it.

## Did the fix do its job?

A vanished symptom does not show a working fix. Reloading the page after
every save does refresh a stale list, and it also discards the note
someone was halfway through writing. Ask whether any check you saw
would also have passed a fix that discards that note. If nobody named
the behavior the correction had to keep, report its survival as
unobserved.

## What exactly did you observe?

Evidence describes one artifact, at one revision, under particular
conditions. A build that succeeds says nothing yet about whether its
output starts where it will run. The start command can name a file the
package no longer contains, or the account it runs under may lack
permission to execute it. Observe what the consumer receives, started
the way they will start it.

Reading code shows that a path exists. Running it shows what one
environment did. A result from an earlier revision or another platform
describes that, not this.

Partial results support a claim only where they meet. One check passes
on the parser and another on the screen, yet neither shows the screen
displays what the parser produced. Find the seam no result crosses.

## What did nobody see?

Name each part you could not observe, why, and what would go wrong, for
whom, if it fails. "I skipped the tablet layout because no tablet was
available; readers there may see the banner clipped" lets the owner of
that risk decide. "Tested manually" lets them assume you checked
everything. An unobserved part is neither a pass nor a failure. Report
it as open.

## Where this stops

Designing a repeatable test belongs to `behavioral-testing-soul`.
Ranking a defect by its harm belongs to `code-review-soul`.
