---
name: trust-boundaries-soul
description: When data crosses a trust boundary, decide which inputs to rely on, what the caller may do, and how much each recipient may learn.
---

# Trust boundaries

Trust a value only as far as the evidence supports its use.

## What did you validate?

Validate untrusted input at entry and use only the value that passed.
If you expect a single record identifier and get two, reject the request.
Otherwise one part of the system could check the first and act on the second.

## Whose permission matters?

A well-formed identifier can name someone else’s record. The system
may have access to every record while the caller can only read their
own. At the point of access, check whether this caller may take this
action on the record the system will actually use.

## What should leave?

Send each recipient only what they need and have permission to see.
If a clerk only needs to confirm eligibility and may see the result,
send the decision alone. Revoking access to the original record later
cannot recall a copy of the private details behind that decision.
