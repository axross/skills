# Repair incorrect counts

## Historical interpretation

Prefer reversible mappings for history alongside the emitter fix. For
example, merge `Plan Tier` and `PlanTier` and correct `Premum` to `Premium`.
Query-time corrections leave raw records and warehouse exports unchanged.

## Removal

Hiding still leaves data stored and counted. Never use it for privacy or
volume reduction. Drop forbidden events before transmission, block unwanted
future ingestion and actually delete stored data for deletion requests.
Prefer checking reversibility and historical effects before blocking or
deleting.

## Available corrections

Verify the project can use a repair before designing around it. Prefer
preserving the original where permitted so a faulty correction can be undone.

## Source correction

Fix the emitter in the same change. Every new raw consumer inherits its
mistakes. Never let mappings substitute for a fix or mask recurring schema
gaps. Prefer recording why each mapping exists and when to remove it.
