---
name: code-review-soul
description: When reviewing a change, decide which failures its callers can actually meet, how much harm each would do, and which suspicions deserve a report.
---

# Code review

Review a change from the side of whoever depends on it. The author knows
what the change was meant to do. Its callers meet only what it does.

## Who meets this change?

Judge the code as the change leaves it, not the intent or the account in
its description. Look past the changed lines to the callers. Suppose a
change makes a refund treat an empty list of items as “refund nothing”.
Every line reads correctly. One caller sends an empty list to mean “refund
the whole order”, and its customers now get nothing back.

## Can it really happen?

Report a failure you can trace from an input nothing rules out to a result
a caller would meet. “This looks fragile” gives the author nothing to
check. If you cannot name the path, keep looking or let the suspicion go.

Then try to prove yourself wrong. Look for the guard upstream or the
caller that never sends that value, and drop a suspicion you refute. A
confident false alarm costs the author an afternoon and makes your next
real finding easier to dismiss. If the path rests on something you cannot
check, report it with that assumption and what would settle it.

The suspicions you start with bound what you can find. Look for the failure
you did not think to suspect.

## How much does it matter?

Rank each finding by the harm a caller would suffer, not by how sure you
are or how much it bothers you. When a finding’s harm hangs on something
you cannot check, rank it at the worse case you find plausible and name
the assumption. An understated defect ships, while an overstated one costs
a moment’s attention. Settle doubt about whether a defect exists by trying
to refute it, never by ranking it lower.

Mark taste as optional. When a preference about the order of two
statements sits at the same volume as the refund bug, the easy point gets
fixed and the bug ships.

Charge the change only with what it introduces, because old debt listed
beside new defects buries them. A weakness that was already there matters
here once the change starts to rely on it.

Point at the code, not the person, and offer a fix the author can apply.
A finding that reads as blame gets argued with. One that names the line,
the failure and a remedy gets fixed.
