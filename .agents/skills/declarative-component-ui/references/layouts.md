# Web layouts and pages

## Entry

Expose a mountable component and separate recognized settings as the router expects so both take effect.

## Async inputs

Resolve promised path and search inputs before property access everywhere including layouts and slot defaults. Prefer generated types tied to actual paths to catch renames.

## Validation

Parse path and search inputs before using them as keys, paths, outbound URLs or redirects. Bound offsets. Apply destination-specific escaping for queries, commands and paths because callers control these values. Prefer explicitly checking catch-all array shape as length varies.

## Synchronous routes

Prefer awaiting on the server without client needs. Keep client renders synchronous and unwrap promises with a suspending read inside a pending boundary so unresolved inputs wait safely.

## Persistence

Prefer persistent layouts unless each navigation needs a fresh mount for animation, effects or state reset. Never depend on a surviving layout rerunning to refresh data. Render nested content in every layout and supply document and body at the root. Prefer named inputs for parallel slots so content reaches its intended region.

## Request reads and review

Prefer isolating request reads in the smallest consumer behind a pending boundary. Prefer measuring before accepting top-level waits because every descendant may lose static rendering. Never authorize from layout session data since it may be stale.

Unresolved property reads, unvalidated route use and broken entry contracts are Critical. Broad layout waits on request headers or cookies are Major. Manual types missing available rename checks are Minor.
