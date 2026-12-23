# Freshness

## Defaults

Choose shared freshness defaults deliberately, overriding only genuine differences. Never lower global retry counts for tests because production screens would also change. Immediate expiry can refresh on every mount. Prefer normalizing values that defeat equality checks when unchanged results cause rerenders.

## Reuse window

Set freshness from change frequency and the cost of a stale view. Never freeze data a write can change. Prefer permanent freezing only for process constants. For indefinite freshness with manual updates retain invalidation. Prefer keeping unused entries at least as long as freshness lasts so they survive a return visit.

## Refresh events

Prefer refreshing stale views on mount, focus or reconnection and extending freshness before suppressing events. Never disable an event globally for one noisy view. Connect device events before relying on them or refresh can silently fail.

## Periodic refresh

Provide a stop condition such as unmount or completion. Prefer deriving the interval from progress and stopping on completion. Avoid background polling unless currency elsewhere matters because it consumes power. Polling can continue independently of freshness. Never assume timers deduplicate across observers or stop on fresh data.

Grade omitted freshness on slow-changing data Minor. Freezing mutable views, retention below freshness, globally disabling a trigger for one view, missing poll termination or relying on unwired events are Major.
