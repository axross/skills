# Typed view inputs

## Shape

Prefer consuming domain data to response envelopes so transport changes stay outside the view. Read by the defined key. Never cast away mismatches at the screen since that hides incorrect data.

## Availability

Narrow or prove data defined before use unless the boundary already guarantees it. Check availability directly to keep usable results visible through refresh.

## Domain errors

Narrow by actual error type at the consumer so the message reflects the failure.

## Shared identities

Prefer enforcing an intended common tenant root in the key type so omissions are detected before rendering.

## Grouped reads

Prefer deriving grouped entries from shared definitions to preserve the selected value's type.

Grade assertions replacing availability checks and hand-written keys losing result type Major.
