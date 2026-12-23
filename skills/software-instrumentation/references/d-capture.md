# Reporting failures

## Representation

Classify before calling the reporter. With identifier-only permission map approved classes to enumerated codes. Keep objects, text and stacks out of the call. For permitted full exceptions pass an `Error` instance, wrapping other throws at capture when stacks are allowed for grouping.

Limit context to that class's grant. For example, tag an approved exception with `/orders/:orderId` and keep the opaque request ID in event-local structured context.

Prefer retaining the returned event ID only for feedback or support.

Normally report a nonthrowing unexpected state only when it matches an allowed class and representation.

## Noise

Exclude redirect, not-found and other control-flow throws with framework predicates where available. Normal navigation obscures failures.

Narrow benign browser and platform message filters so no real failure matches.

Prefer module ownership metadata over script URL filters where available. Bundling can hide third-party origins.

Document each exclusion's reason to support safe removal.

## Processing

Keep processors cheap and defined for every input. Throws lose events, and every event pays the cost.

Prefer deriving searchable type or code tags centrally to avoid inconsistent copies.

## Context lifetime

Isolate shared server data per request or task. Global storage leaks across concurrent work.

Reserve searchable tags for bounded filters such as feature or plan. Never tag request IDs, user IDs, timestamps or other high-cardinality values. Use structured event detail or supported span, log or metric attributes within their own limits.

Prefer temporary scope for block-specific context so it expires with the block.

Set process facts once at startup by default to avoid repeated work.

## Activity trail

Apply event content restrictions to breadcrumb messages and fields. Navigation, requests, console and interactions can ship automatically with the next event.

Disable automatic trails and application logger forwarding to them when excluded. Independent log delivery needs its own decision.

Select manual breadcrumbs by their value in explaining the failure.

## Grouping

Confirm actual misgrouping before overriding the default. Check for a wrapper combining different causes or a variable message splitting one.

Exclude high-cardinality fingerprint values to avoid one issue per event.

Prefer restoring causes and stable messages over custom grouping.

## Shutdown

Flush pending items at shutdown only while sending them remains permitted. Apply withdrawal disposal before restart or another grant can drain a queue.

Bound the wait so delivery cannot hang shutdown.

Avoid flushing each capture in long-lived processes to preserve batching.
