# Verifying diagnostic changes

## Observation points

Use synthetic data in a production-like build. Inventory runtimes, versions, capture paths, stores and transports. On each path exercise an allowed failure when enabled and a rejected one. Compare startup, storage, wire data and ingestion with policy. Calibrate each observation with a producible signal. On every path inspect final bytes and distinguish attempts, retention, dispatch and ingestion. Report any unobserved stage or uncalibrated sender as unverified.

### Mobile controls

For both [examples](./d-consent.md) observe from before launch through reconnect and relaunch. If native reporting is absent, calibrate with a separate build containing it. Distinguish omitted code from dormant handlers.

First probe native and script initialization, registration and capture with counters or breakpoints. Inspect private queues, crash files, outboxes and health counts before and after triggers.

Record final requests for both transports including retries, direct sends and relays. Decompress and decode all headers and items including binary attachments by length. Inspect ordinary requests at controlled first-party and external receivers for `sentry-trace`, relevant `baggage` and enabled `traceparent`.

Establish isolated positive controls for script and real native events, offline writes and retries, header propagation, enabled timings and health reports. A script mock cannot test native delivery. Reset data and restore policy before judging absence.

Trigger `DraftSchemaError`, then a rejected class with distinct synthetic messages. Seed different markers in route parameters, query, trail, user scope and extra fields. Compare every decoded key and value including automatic IDs, headers and build context. Reject unknowns even without markers. Challenge validation with an extra item, unknown header and forbidden value under an approved key.

Record intended project receipt separately. Match error and timing IDs to outbound bytes. For broader coverage exercise allowed and rejected native crashes, both named screens and an unlisted one, and queue overflow. Inspect timing and discard records. Match induced count, category and reason to isolated outcome totals where visible. Otherwise report transport acceptance separately. Check dashboards only for intended queries.

Distinguish no attempt, no retention, no request and confirmed ingestion. Report unobserved stages and uncalibrated senders as unverified.

Check final bytes on every relevant path. A wrapper, sanitizer, network block or server scrub cannot prove wire contents.

## Consent transitions

Run in order per example. Keep local times, IDs and queue contents to distinguish repeats without adding fields. Recheck ordinary request headers in each state.

Cold start with unknown consent. Repeat the full check with persisted denial on a second cold start. On each launch try both allowed and forbidden script and native failures, navigation and ordinary requests. Require zero starts, capture attempts, saved reports, sends and trace headers.

Grant live then cold start granted. Repeat triggers. Expect only selected handlers and new permitted items, strict script-only even in release, broader native only after validating consent or receiving authorized startup from script.

Independently throw from a child under the application boundary under persisted denial and immediately after withdrawal. Check identical visible fallback and recovery with no capture, storage or send.

Granted, go offline, trigger an allowed failure and restart offline. Expect no strict persistence or later delivery. Check only unexpired same-grant broader records survive. Reconnect granted to prove delivery and repeat beyond expiry to prove disposal.

Repeat offline, withdraw with pending data, kill, restart and reconnect. Check both outboxes, native crashes and health counts for deletion after withdrawal and again before startup drain. Require zero retries. Repeat with cached native crashes, previous-version and unclassified records.

Hold a send at dispatch and withdraw. Require no new dispatch or retry. Record arrival of already sent requests separately. Re-grant and confirm only a new permitted ID dispatches.

Observe next-launch startup and crash recovery even if consent changes before upload.

## Attribution

Confirm production-like routing and receipt from every enabled sender. Find each outbound error ID in the intended project and compare allowed release, variant and environment to the build.

Resolve intended stacks in that build. Match deliberate script failures to original file and line. Compare deployed, mapped and reported artifact IDs or deployed decoded digest with recorded upload digest and frame path with artifact name. Strict requires its sole message without frames or build metadata.

Prefer removing probes before release or making them unreachable in production.

## Application unit tests

Replace the reporting adapter to prevent live calls. Exercise recovery with reporting enabled and disabled.

Pass roots through unchanged to preserve rendering.

Prefer also removing the destination as a backup.

Assert the reporting decision for swallowed errors with reporting enabled and disabled, including denied consent.

Prefer asserting allowed representation including absence of raw error text for identifier-only grants.

Avoid duplicating boundary assertions on normal propagation.

## Isolated serialization

Exercise the real adapter, sanitizer and installed serializer on synthetic data. For strict reporting grant and trigger the reader's `DraftSchemaError` with forbidden marker text. Locate `draft_schema_invalid` without adding fields.

Block external writes before initialization through teardown. Choose a valid test destination enabling emission without targeting a live project.

Intercept final serialized bodies in memory with a supported transport or request executor after serialization. Preserve transport filters. Declare and check compatibility of additional test dependencies.

Flush and require an identifiable permitted control before absence claims. Missing control or timeout fails.

Decode every body, header and complete item respecting binary lengths. Fail on extras, unknown fields or forbidden values even under approved keys.

Even after setup or assertion failure flush, close and restore globals and active state. Keep interception until closed and inspect teardown emissions too.

Identify tested runtime and sender. Browser bytes prove neither native delivery nor receipt.

## Limits

Report plainly which checks remain unexercised. Native crash and symbol evidence needs release devices, terminations need real OS actions, replay needs viewing, browser profiling needs served headers and updates need the published update installed on device.

Exercise enabled native crashes and symbol resolution on release builds. For excluded crashes check no report saved or sent.

Prefer watching actual replay after masking changes because assertions miss visual leaks.
