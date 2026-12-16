---
name: verification-soul
description: When judging whether a change works, decide what the evidence actually shows, which plausible failure it could not have caught, and what remains unobserved.
---

# Verification

A claim is worth only as much as the evidence that would have exposed
its failure. A green result says nothing about the parts it never
touched. Claim what you observed, and say plainly what you did not.

## Would this result have differed?

Name the most plausible way the change could be wrong, then ask whether
the check would still have passed. A function might count characters or
bytes. Given `a`, both answers are 1, so the result settles nothing.
Given `é`, they differ.

A success can hide work that never ran. A step whose condition was false
often reports success, and a filter can stop a run before it starts.
Before you count a success, find out whether the work your claim rests
on actually executed.

Be most wary when the change touches the check itself. A change that
narrows what a gate inspects passes that gate by construction. Only
seeing the gate still fail on a violation restores your trust.

A failure is evidence only for the cause you can show. A harness that
cannot start fails just like the defect it was meant to catch.

## What exactly did you observe?

Evidence describes one artifact, at one revision, under particular
conditions. A build that succeeds says nothing yet about whether its
output starts where it will run. The start command can name a file the
package no longer contains, or the account it runs under may lack
permission to execute it. Observe what the consumer receives, started
the way they will start it.

Reading code shows that a branch exists. Running it shows what one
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

Designing a repeatable test belongs to `behavioral-testing-soul`.
Ranking a defect by its harm belongs to `code-review-soul`.
