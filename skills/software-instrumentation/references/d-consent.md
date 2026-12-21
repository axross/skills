# Two opt-in contracts

## Startup and withdrawal

Check installed controls and native dependencies first. Both examples keep consent separate from telemetry. Before starting any sender or worker on migration, discard legacy and unclassified caches.

Serialize grant changes with capture, retry and dispatch. Assign a local generation to each grant. Every sender must check current permission and generation before each send so re-grant cannot revive a retry.

Check every startup path in the built app, including generated native configuration. JavaScript (JS) cannot undo earlier native collection.

On unknown, unreadable or denied consent, including cold start, start neither reporter. Block capture, cache writes and delivery including native startup providers, handlers and workers.

On first grant admit only new observations. Strict enables constrained JS online only, drops offline failures and never persists queues or crashes. Broader enables selected JS and Java paths with a private sanitized queue for at most 24 hours within this grant.

On restart read persisted consent first. Strict keeps native off and discards leftovers before sending. Broader defers native startup unless native code validates consent before handlers or recovery. Resume only current, unexpired reports including next-launch crashes.

Withdraw even offline by closing capture and send gates across runtimes, persisting denial and cancelling pending work. Stop hooks, retries and workers. Delete queued items and native crash files, then clear memory, scopes and pending health counts. Never flush on withdrawal.

Cancel in-flight requests where possible. Already dispatched bytes may arrive and cannot be recalled. Keep the application's fallback usable through shutdown and restart.

After withdrawal enforce denial before any startup. Finish interrupted cleanup before re-grant, discarding expired, old-generation, previous-version and unclassified leftovers. Admit only subsequent events.

Repeat [verification](./d-verify.md) for affected JS and native paths after either reporter changes version.

## Strict online count

Apply startup and withdrawal first.

Only the draft reader maps its own typed `DraftSchemaError` to `draft_schema_invalid`. Pass only that ID to reporting after consent. Keep normal recovery for other failures. Never pass arbitrary messages, errors, component stacks or caller context.

Build one event from constants. Require a fresh UUIDv4 as 32 lowercase hex digits matching outer and inner IDs, numeric Unix occurrence time, platform javascript, message `draft_schema_invalid`, level error, feature drafts and operation load. Allow only the event type header besides the ID.

Reject every extra header, item, key or unexpected type or value at the last controllable send boundary. Check the approved direct endpoint's transport separately for added identifiers and trace headers.

Keep all native reporting and transport off, including independent startup, caches and device enrichment. Disable global capture, root instrumentation, routing, trails, sessions, build enrichment, tracing and propagation, health reports, logs, metrics, replay, attachments, profiling and every other addition.

Keep reporting off unless the sender can enforce that exact result even after enrichment. This count loses stacks, build and user attribution, navigation history, native crashes, offline occurrences and drop counts.

## Broader Android diagnosis

Apply the same startup and withdrawal rules first, including worker recovery.

Map only the draft reader’s own JS `DraftSchemaError` to `draft_schema_invalid`. Add only uncaught app-owned Java `DraftStorageException` mapped to `draft_storage_failed`. Exclude other exceptions, native binary crashes, hangs and OS terminations. Classify and sanitize before queuing. Disable a path that writes a raw dump first.

Allow one item. Errors and timings require matching fresh UUIDv4 IDs in 32 lowercase hex digits, numeric Unix occurrence or end time and exact build manifest release, distribution and environment. Optional headers are UTC ISO 8601 send time and exact encoded byte length besides item type and applicable ID.

JS errors require platform javascript, message `draft_schema_invalid`, level error, feature drafts and operation load. Exclude exceptions and frames.

Java errors require platform java, fatal severity, feature drafts, operation load and one fixed `DraftStorageException` with value `draft_storage_failed`. Limit frames to shipped modules, methods, source basenames and integer lines. Only for obfuscation allow one `proguard` mapping image with its matching UUID.

Time one local JS navigation root per approved visit after grant, `DraftList` or `DraftEditor` only, with platform `javascript`, type `transaction` and operation `navigation`. Use numeric Unix start no later than end, fresh lowercase hex trace and span IDs of 32 and 16 characters respectively and empty children. No route parameters. Propagate no trace headers on any application request.

Health reports allow only numeric Unix time and discarded error counts for queue overflow as positive integers.

Exclude everything else including automatic trails, sessions, device and user data, raw messages, bodies, replay and screenshots. Compare screen latency and native locations by build. Journeys, full stacks, crash-free rates, cross-service timing and other discard reasons remain unknown.

Constrain JS and native encoders, storage and health paths independently. Disable unsupported classes or items and record the gaps.

Verify enabled native failures against the corresponding build and mapping for deobfuscation. [Test selected signals and consent transitions](./d-verify.md).
