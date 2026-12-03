# Verifying the Integration

Apply this reference after wiring or changing anything in the Sentry integration, and when deciding what a test suite should assert about reporting.

Verified against `@sentry/react` and `@sentry/nextjs` 10.69.0 and `@sentry/react-native` 8.20.0, checked against [Sentry's JavaScript SDK documentation](https://docs.sentry.io/platforms/javascript/) on **2026-08-02**.

## Observe Collection, Storage and Delivery

Use a production-like build and synthetic data. List the runtimes, SDK versions, capture paths, stores and transports present in the project. For each relevant path, trigger a permitted failure when enabled and a rejected failure. Compare the observed startup, local state, serialized traffic and ingestion with the project's contract. Calibrate each observation point using a signal the test build can emit. On the web this may involve browser and server senders; on mobile it may involve a native sender that starts before JavaScript.

### Worked Mobile Checks

For the two [worked profiles](./consent-profiles.md), use the following triggers and observations. Start observing before process launch and continue through reconnect and relaunch. Exercise native controls in a separate test build that contains the native sender if the strict build excludes it. Record a build-time exclusion separately from an installed but dormant handler.

1. Observe native and JS initialization, handler registration and capture entry points with local counters, breakpoints or test probes. Inspect the app-private JS queue, native crash files, outbox and health counters before and after each trigger.
2. Record the final serialized requests on **both** JS and native transports, including retries, direct DSN requests and tunnels. Decompress the body and parse the envelope header, every item header and its complete payload using item lengths, including binary attachments. Inspect ordinary API requests at their receiver for `sentry-trace`, Sentry entries in `baggage`, and `traceparent` if the integration can emit it. Exercise first-party and external destinations under test control. [Sentry envelope format](https://develop.sentry.dev/sdk/data-model/envelopes/).
3. Establish a positive control for each observation point. In an isolated test run with synthetic inputs and capture enabled, observe a JS event, a native event through the real native sender, an offline cache write and retry, and a propagated header on a controlled API request. Calibrate probes for enabled transactions and health reports too. Reset the app data and switch back to the profile before judging absence. A JS transport mock cannot calibrate the native path.
4. Trigger the allowed `DraftSchemaError` carrying a unique synthetic message, then an unapproved class carrying a different marker. Put distinct canaries in a route parameter, request query, breadcrumb, user scope and extra field. Compare **every** decoded key and value with the [selected profile](./consent-profiles.md), including automatically generated IDs, SDK headers and build context. Reject unknown fields even when no canary matches. Exercise the validator with an extra item, an unknown header and a forbidden value under an otherwise allowed key.
5. Record receipt separately in the intended test project for permitted sends. For errors and transactions, match the received event ID to the outbound bytes. For the broader example also exercise the allowed native crash and a rejected native class, visit both named routes and one unlisted route, and cause an error queue overflow in the test build. Inspect the selected transaction and discard-count items. For the client report, compare the induced count, category and reason with the project’s outcome totals over the isolated test window when available. Record transport acceptance separately if those totals cannot be observed. Check dashboard results only for signals the project expects to query.

**Guidelines:**

- MUST distinguish no attempted SDK capture, no retained report, no outbound request and confirmed ingestion. Report an unobserved stage or uncalibrated sender as unverified.
- MUST check the final bytes on every relevant path. An observation in a wrapper, `beforeSend`, a disabled network or a server-side scrubbed event cannot establish the wire payload.

## Exercise Consent Transitions

Run the following sequence separately for each [worked profile](./consent-profiles.md). Keep a local record of test-run times, event IDs and queue contents so two occurrences with the same message identifier remain distinguishable without adding an unapproved field.

| Exercise                                                                      | Expected evidence                                                                                                                                                                                                                                                                                   |
| ----------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cold start with unknown consent, then repeat with persisted denial            | Exercise allowed and forbidden JS and native triggers, navigate and make an ordinary API request. Observe zero SDK starts, capture attempts, saved reports, telemetry requests or propagated trace headers.                                                                                         |
| Grant in the running app, then cold start with the grant persisted            | Exercise each trigger again. Only the profile's selected handlers start and new approved items appear. The strict path stays JS-only even in release. The broader native path starts only after native code can read the grant or JS grants startup.                                                |
| Deny or withdraw, then trigger a handled render failure                       | Mount a child that throws beneath the app's own error boundary. Verify the same fallback and recovery action a user normally sees, with zero Sentry capture calls, cache writes or sends. Exercise once with persisted denial and again immediately after withdrawal.                               |
| While granted, go offline, trigger an allowed failure, then restart offline   | Strict produces no disk entry and no later delivery. Broader retains only approved, unexpired same-grant records. In a control run, reconnect with the grant intact and observe their delivery. Repeat past its retention limit and check expiry.                                                   |
| Repeat offline, withdraw with data pending, kill and relaunch, then reconnect | Check both runtimes' outboxes, native crash files and pending health counts after withdrawal and before any startup drain. Verify deletion and zero retries. Repeat with a cached native crash and a previous-version or unclassified record.                                                       |
| Withdraw with a send in progress, then re-grant                               | Hold a request at the transport boundary. Verify no new dispatch or retry starts after withdrawal. Record whether a request already sent reaches its receiver. Re-grant, trigger a fresh allowed event and confirm only its ID is newly dispatched. Recheck ordinary request headers in each state. |

**Guidelines:**

- MUST observe startup and recovery on the next launch when testing a native crash path, including when the decision changes before the crash report could be uploaded.
- MUST verify the application's fallback separately from Sentry capture. A disabled reporting path still has a visible application outcome.

## Verify Build Attribution When Enabled

For an integration that sends JS frames, match a deliberate failing frame to its original file and line. With Debug IDs, compare the deployed chunk's ID, the uploaded bundle/map pair and the event's matching image in `debug_meta`. With release-based lookup, compare the deployed chunk's decoded-byte digest with the digest recorded at upload and the frame path with its uploaded artifact name.

**Guidelines:**

- MUST confirm routing and server receipt for each enabled sender from the production-like build. For an error event, find its outbound event ID in the intended Sentry project. Verify release, distribution and environment against the build when the contract includes them.
- MUST verify symbolication in a production-like build for the stack types intended to resolve. For the strict profile verify its one message and the absence of frames and build metadata.
- SHOULD remove the deliberate trigger before release, or keep it behind a control unreachable in production.

## Mock the Wrapper in Application Unit Tests

A caught error can leave a user-visible fallback as the only sign that anything went wrong. Exercise that recovery path with reporting enabled and disabled. The wrapper mock records the application's reporting decision and the arguments it passed.

**Guidelines:**

- MUST keep unit tests from reaching a real Sentry client, by replacing the project's wrapper module.
- MUST keep the wrapper mock's root-wrap export a pass-through, so wrapping does not change what a test renders.
- SHOULD leave the DSN unset in application unit tests as a second line of defence.
- MUST assert the contract’s decision for a caught-and-swallowed error in the active consent state.
- SHOULD assert the permitted representation, including absence of raw error text when only an identifier may reach the reporter.
- SHOULD NOT assert reporting on paths where an error propagates normally and a boundary handles it; that duplicates the boundary's own test.

## Inspect Serialized Envelopes With the Installed SDK

An SDK upgrade can add an item or enrich a header after the application's sanitizer runs. Exercise the application's reporting path with synthetic inputs, its actual sanitizer and the installed SDK. For the [strict profile](./consent-profiles.md), grant consent and trigger the draft reader's own `DraftSchemaError`. Identify the resulting event by its permitted `draft_schema_invalid` message in the isolated run. Put a distinctive forbidden value in the synthetic error text so a leak is observable without adding a test field to the event.

**Guidelines:**

- MUST block external writes before initialization and keep them blocked through teardown. Supply a syntactically valid test-only DSN that enables emission and selects no live project.
- MUST use a transport or request executor supported by the installed SDK to collect the final serialized request body in memory. Preserve the application's serializer and any transport-level filtering. If the transport receives an envelope object, intercept its request executor after serialization. Declare any extra test dependency explicitly and check its compatibility with the installed SDK.
- MUST flush pending work and confirm that a profile-permitted, identifiable event reached that boundary before accepting any absence assertion. A missing control or a flush timeout fails the check.
- MUST decode every captured body and compare its envelope header, every item header and complete payload with the selected profile. Respect item lengths for binary payloads. Fail on unexpected items, unknown fields and forbidden values, including values under allowed keys.
- MUST flush and close the test client and restore changed globals and active SDK state even when setup or an assertion fails. Keep interception in place until the client closes and include any teardown emissions in the inspection.
- MUST identify the runtime and sender exercised. For example, capturing a browser request body establishes what that browser sender serialized. Native delivery and server receipt need their own observations.

## What Local Checking Cannot Establish

Some things are unobservable outside a real build on a real device, and claiming them verified without one is the failure this section exists to prevent:

- **Native crash reporting** — a crash the process never survives cannot be produced in a development client.
- **Native symbol resolution** — depends on symbols uploaded by a release build.
- **Platform-termination reporting** — watchdog terminations and not-responding events need the operating system to do the killing.
- **Replay masking behaviour** — visual, and only assessable by watching a recording.
- **Browser profiling** — depends on a response header served by real infrastructure.
- **Over-the-air update resolution** — needs an actual published update installed on a device.

**Guidelines:**

- MUST state plainly which of these were not exercised when reporting on an integration change, rather than describing it as verified.
- MUST exercise native crashes and symbol resolution on a release build when the project enables those signals. For an excluded crash path, observe that the SDK neither saves nor sends a report.
- SHOULD watch an actual replay after any masking change, since no assertion covers it.
