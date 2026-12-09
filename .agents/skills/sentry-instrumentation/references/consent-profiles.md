# Worked Consent Profiles

Apply these examples when translating a project's collection contract into Sentry behavior. Both projects require opt-in. They differ in what a grant permits. The fields below describe the serialized result, including enrichment after application hooks. [Sentry envelope specification](https://develop.sentry.dev/sdk/data-model/envelopes/), [JavaScript 10.69.0 envelope creation](https://github.com/getsentry/sentry-javascript/blob/10.69.0/packages/core/src/utils/envelope.ts), [React Native 8.20.0 native options](https://github.com/getsentry/sentry-react-native/blob/8.20.0/packages/core/src/js/options.ts).

## Consent at Startup and Withdrawal

Check the installed SDK and native dependencies before relying on any switch. Both projects store the decision separately from telemetry. On migration they discard legacy or unclassified Sentry caches before any sender, including a native worker, may start. A grant has a local generation so an old retry cannot send under a later grant. Each sender checks the current decision and generation before starting a send.

| State or transition                     | Strict JavaScript reporting                                                                                              | Broader Android reporting                                                                                                                                                                                                                                   |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Unknown or denied, including cold start | Start neither SDK. Keep capture, cache writes and delivery off.                                                          | Same, including native startup providers, crash handlers and workers that can run before JavaScript.                                                                                                                                                        |
| First grant                             | Start only the constrained JS reporting path. Drop offline failures. Never write a Sentry queue or crash report to disk. | Enable the selected JS and Java paths for new observations. Permit sanitized events in the app-private offline queue for up to 24 hours within this grant.                                                                                                  |
| Cold start with persisted grant         | Read the grant before JS reporting starts. Native stays off. Discard any leftover reports before enabling sends.         | Native may start before JS only if native code can validate the current grant before installing handlers or recovering reports. Otherwise defer native startup. Resume only unexpired reports from this grant, including a cached crash on the next launch. |
| Withdrawal, including while offline     | Close the capture and send gates, persist denial, cancel pending work and clear in-memory events.                        | Close both runtimes' gates, persist denial, stop hooks, retries and workers, discard native crash files and queued envelopes, then clear scopes and pending health counts. Never flush on withdrawal.                                                       |
| Restart after withdrawal, then re-grant | Verify denial before any sender starts. A fresh grant admits only subsequent events.                                     | Enforce denial before native startup. Finish interrupted cleanup before a new grant can start either path. Discard expired, old-generation and unclassified cache entries, including leftovers from an earlier app version.                                 |

In both examples, serialize changes to consent with capture, retry and dispatch. Cancel in-flight requests where possible. A request already handed to the network may still arrive, and withdrawal cannot recall bytes already transmitted. The app's error boundary owns its fallback UI throughout, including during shutdown and reinitialization.

**Guidelines:**

- MUST check every startup route in the built app, including generated native configuration. A JS gate cannot undo an earlier native initialization.
- MUST repeat the [consumer verification procedure](./verification.md) for affected JavaScript and native paths after upgrading either SDK.

## Strict Profile — Count One JavaScript Failure

Apply the [shared startup and withdrawal rules](#consent-at-startup-and-withdrawal) for strict JavaScript reporting before enabling this sender.

The app answers “how often does loading the saved draft fail validation?” Only its own typed `DraftSchemaError` caught by the draft reader maps to `draft_schema_invalid`. The reporter accepts the identifier after consent. It never receives the thrown object, an arbitrary message, a component stack or a caller-supplied context object. Other failures still follow the app's normal recovery path.

The complete allowed envelope has three records. Use a fresh UUIDv4 in 32 lowercase hexadecimal characters, matching in both records. The timestamp is the numeric Unix time of the occurrence. [Sentry event payload specification](https://develop.sentry.dev/sdk/foundations/envelopes/event-payloads/).

```jsonl
{"event_id":"0123456789ab4def8123456789abcdef"}
{"type":"event"}
{"event_id":"0123456789ab4def8123456789abcdef","timestamp":1750000000,"platform":"javascript","message":"draft_schema_invalid","level":"error","tags":{"feature":"drafts"},"extra":{"operation":"load"}}
```

Every literal other than the ID and timestamp is fixed. No other header, item, key or value is permitted. In particular, reject envelope `trace`, SDK metadata, user and device context, exceptions, release, distribution, environment, Expo update fields and debug images. Use an approved direct ingestion endpoint with its public project key. Check its transport separately for added identifiers or trace headers.

The native SDK and native transport stay off on every launch. In React Native 8.20.0, disabling native crash handling alone leaves the native transport, device info and offline cache in scope. Check the wider native switch and any independent native initialization. [React Native 8.20.0 options](https://github.com/getsentry/sentry-react-native/blob/8.20.0/packages/core/src/js/options.ts). Do not install global JS capture, Sentry root wrapping, router/navigation integrations, breadcrumb or session tracking, or automatic release enrichment. Disable tracing **and** outgoing propagation, client reports, logs, metrics, replay, attachments, profiling and other unlisted signals. Default SDKs can add fields after `beforeSend`. Select a sender that can produce the exact envelope or leave reporting off. This profile can count online occurrences. It loses stack traces, build attribution, affected-user counts, navigation history, native crashes, offline failures and SDK drop counts.

**Guidelines:**

- MUST map the permitted class at its owning call site and construct the event from allowed constants. Reject unknown types, keys, extra items and unexpected values at the last controllable send boundary.

## Broader Profile — Diagnose Draft Failures and Screen Latency

Apply the [shared startup and withdrawal rules](#consent-at-startup-and-withdrawal) for broader Android reporting, including when a worker may recover a cached report and when it must discard it.

An Android app also wants to identify which release produced a native failure and whether opening the draft screen is slow. Its draft reader maps an app-owned `DraftSchemaError` to `draft_schema_invalid`. On Android, the only reportable native failure is an uncaught app-owned Java `DraftStorageException`, mapped to `draft_storage_failed`. Other JS exceptions, Java exceptions, NDK crashes, ANRs and OS terminations are excluded. Classify and sanitize before writing any report to the queue. If the native crash path writes an unrestricted dump first, leave that path off.

This example allows one item per envelope. Envelope headers allow a fresh `event_id` (UUIDv4 in 32 lowercase hexadecimal characters) for events and transactions, and an optional UTC ISO 8601 `sent_at`. Item headers allow `type` as listed below and optional `length` equal to the encoded payload byte count. Error and transaction payloads carry the matching `event_id`, a numeric Unix `timestamp`, and `release`, `dist` and `environment` equal to the current build manifest values (for example, `drafts@2.1.0`, `42`, `staging`). Only the following additions are allowed:

| Item            | Payload and permitted values                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| JS `event`      | `platform=javascript`, `message=draft_schema_invalid`, `level=error`, `tags.feature=drafts`, `extra.operation=load`. No JS exception or frames.                                                                                                                                                                                                                                                                                                                                  |
| Java `event`    | `platform=java`, `level=fatal`, `tags.feature=drafts`, `extra.operation=load`. One entry in `exception.values` with fixed `type=DraftStorageException`, `value=draft_storage_failed`. Its `stacktrace.frames` contain only build-owned `module`, `function`, `filename` from the shipped classes, methods and source basenames, and integer `lineno`. For an obfuscated build, allow one entry in `debug_meta.images` with `type=proguard` and `uuid` equal to its mapping UUID. |
| `transaction`   | One local root screen timing. `platform=javascript`, `type=transaction`, `transaction=DraftList` or `DraftEditor`, numeric Unix `start_timestamp` at or before the end timestamp, `contexts.trace.op=navigation`, fresh lowercase hexadecimal `trace_id` (32 characters) and `span_id` (16) in that trace context, and empty `spans`. No route parameters or child spans.                                                                                                        |
| `client_report` | Only numeric Unix `timestamp` and `discarded_events`. Each entry has `category=error`, `reason=queue_overflow` and a positive integer `quantity`. These counts are the only SDK health signal.                                                                                                                                                                                                                                                                                   |

Record timings only for the two named routes after grant. Propagate no headers on application requests. All unlisted fields, values and item types are excluded, including automatic breadcrumbs, session tracking, device or user context, raw exception text, request bodies, replay and screenshots. The Java mapping example uses the [Sentry Java debug image format](https://github.com/getsentry/sentry-java/blob/main/sentry/src/main/java/io/sentry/protocol/DebugImage.java). The app can compare route timings and native failure locations by build. It loses user journeys, full stacks, crash-free session rates, cross-service latency and counts for other discard reasons.

**Guidelines:**

- MUST constrain JS and native encoders, cache writers and health reporting independently. Leave any unsupported class or item type off and record the resulting gap.
- MUST verify the enabled native failure against the matching build and mapping when deobfuscation is intended. Use the [consumer verification procedure](./verification.md) for the selected signals and consent transitions.
