# Server events

## Concurrent requests

Reuse one client per process and pass identity per event. Never set a global
user in a handler because another request can inherit it. Prefer including
a device ID only when the originating device is known. Inventing one
fragments history.

## Ordering

Prefer partitioning high-volume traffic by user or device to preserve order.
Never update a profile on every event. Limits can silently lose updates.

## Retry identity

Derive a stable key from the fact, such as `order-completed:${approvedAnalyticsOrderKey}`.
Never expose internal IDs or generate a fresh random key per attempt. Verify the receiver's scope,
including the project, device and time window. Never count on suppression
beyond that window. For a user ID alone, verify deduplication in that project
before retrying. A guarantee scoped to one device need not apply.

Keep the same key across backoff and batch splits. Retrying an unchanged
invalid request cannot repair the recorded fact.

## Which side knows

Prefer recording payments, subscriptions and provisioning on the server,
where browser blocking cannot hide them. Prefer client events for interaction
details invisible to the server. Never emit one fact on both sides unless a
shared key demonstrably makes it count once.
