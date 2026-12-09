---
name: amplitude-instrumentation
description: Wiring or reviewing an Amplitude integration — the vendor layer, covering SDK init, identity and sessions, autocapture, tracking plans, consent, replay, ingestion, event verification, and cost. Triggers on `@amplitude/analytics-browser`, `@amplitude/unified`, `amplitude.init`, `amplitude.track`, `setUserId`, `autocapture`, `defaultTracking`, `Ampli`, `insert_id`, `MTU`, `serverZone`, `identityStorage`, session replay `sampleRate`, or an Amplitude API key. For vendor-neutral event naming or what-to-track questions, use a software-instrumentation capability instead.
user-invocable: false
---

# Amplitude Instrumentation

Use this skill to configure Amplitude SDKs, trace events, and check what reaches the project. For event naming, selection, and call-site placement, use the product-event-tracking guidance in a software-instrumentation capability. Funnel and experiment analysis, charts, dashboards, alerts, RBAC, SSO, and billing administration are outside this skill's scope.

**Version and platform.** Each reference gives its upstream source and verification date. Check the installed SDK version's documentation before relying on an option or default. An obsolete key can be silently ignored. The references cover [Browser SDK 2](https://amplitude.com/docs/sdks/analytics/browser/browser-sdk-2) and the [React Native SDK](https://amplitude.com/docs/sdks/analytics/react-native/react-native-sdk) directly. For iOS, Android, Flutter, Unity, Unreal, or Node, look up the platform's API names. Amplitude's agent tooling is optional.

The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "MAY", and "OPTIONAL" in this document are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## SDK and Wrapper

See [sdk-and-wrapper.md](./references/sdk-and-wrapper.md) for:

- Choosing an SDK, loader, or second named client
- Reviewing wrapper normalization or optional submission failures
- Migrating `defaultTracking` or checking where the installed Browser SDK accepts `fetchRemoteConfig`

## Initialization and Projects

See [initialization-and-projects.md](./references/initialization-and-projects.md) for:

- Setting init timing, project keys, region, or environment boundaries
- Sharing a project or resolving identity across platforms

## Identity and Sessions

See [identity-and-sessions.md](./references/identity-and-sessions.md) for:

- Tracing anonymous-to-signed-in identity, logout, or device resets
- Configuring session timeouts or checking which session events a platform emits

## Events and Properties

See [events-and-properties.md](./references/events-and-properties.md) for:

- Inspecting a `track` payload for truncation, property scope, or taxonomy limits
- Choosing `Identify` operators, groups, revenue events, batching, or retry deduplication

## Autocapture and Plugins

See [autocapture-and-plugins.md](./references/autocapture-and-plugins.md) for:

- Deciding whether enabled capture records the intended browser interaction or a purchase needs an explicit event
- Auditing platform defaults, remote settings, masking, or plugin enrichment, delivery, and filtering

## Tracking Plan and Ampli

See [tracking-plan-and-ampli.md](./references/tracking-plan-and-ampli.md) for:

- Defining or publishing a tracking plan, or investigating an Observe violation
- Choosing Ampli or a wrapper and checking plan coverage in CI

## Data Repair

See [data-repair.md](./references/data-repair.md) for:

- Correcting historical data or deciding whether to hide, block, delete, or drop data
- Checking plan restrictions and fixing the emitter behind a repair

## Privacy and Consent

See [privacy-and-consent.md](./references/privacy-and-consent.md) for:

- Setting consent behavior before init, including cookies, opt-out, and identity storage
- Separating consent streams or handling advertising IDs, IP derivation, deletion, and re-ingestion

## Session Replay

See [session-replay.md](./references/session-replay.md) for:

- Installing replay, setting sample rates, or investigating a missing recording
- Reviewing targeted capture, masking, exposed attributes, or replay consent

## Experiment Interface

See [experiment-interface.md](./references/experiment-interface.md) for:

- Instrumenting experiment assignment or exposure and the flag user property
- Choosing local or remote evaluation or assessing experiment event charges

## Server and APIs

See [server-and-apis.md](./references/server-and-apis.md) for:

- Submitting server-side events with per-request identity, regional endpoints, and API credentials
- Choosing HTTP V2 or batch upload, handling limits, and retrying with `insert_id`

## Cost and Limits

See [cost-and-limits.md](./references/cost-and-limits.md) for:

- Estimating MTU or event volume, including hidden and autocaptured events
- Investigating unlinked devices, unexpected volume, or the effects of sampling

## Delivery and Verification

See [delivery-and-verification.md](./references/delivery-and-verification.md) for:

- Checking a browser event in the Ingestion Debugger and User Lookup, or testing the wrapper and release build
- Diagnosing blocked traffic, proxy or CSP gaps, or identity across domains

## Browser

See [browser.md](./references/browser.md) for:

- Inspecting a browser track promise, choosing npm or the loader, or checking browser cookies
- Verifying attribution at init, SPA route changes, or web vitals

## React Native

See [react-native.md](./references/react-native.md) for:

- Installing the React Native SDK, choosing storage, or debugging autolinking
- Checking session and capture defaults, Expo Go compatibility, or native changes in an OTA release

## Agent Tooling

See [agent-tooling.md](./references/agent-tooling.md) for:

- Using Amplitude MCP permissions or existing definitions when changing instrumentation
- Reviewing scaffolded code, published skills, or `.amplitude/` configuration and handling customer data
