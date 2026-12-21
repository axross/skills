# Product Event Tracking

Use when writing or reviewing product and usage events (feature use, funnel steps, conversions), wrappers, identity calls and gates. Substitute the project’s analytics calls for `trackEvent(...)`, `identifyUser(...)` and `resetUser(...)`.

These decisions concern code across vendors. Business metric selection, reading funnels and retention curves, and experiment statistics lie outside this scope. Consult vendor guidance for SDK options, ingestion limits and product configuration. For example, Amplitude determines its initialization options, identity and session APIs, autocapture defaults and cost model.

Use [metrics](./metrics.md) for system health such as request rate, latency and saturation.

## The Emit Boundary

One import boundary keeps a vendor change local. It also gives every feature the same normalization, shared context, consent checks and failure isolation.

Here `track` returns a `Promise<void>` but may throw before returning it. Catch immediate throws and attach a rejection handler before giving control back to the feature.

```typescript
// analytics.ts — the only module that imports the vendor SDK.
type Send = (
  name: string,
  properties: Record<string, unknown>,
) => Promise<void>;

export function createTrackEvent(send: Send) {
  return function trackEvent<Name extends keyof Events>(
    name: Name,
    properties: Events[Name],
  ): void {
    if (!analyticsEnabled) return;
    try {
      const delivery = send(
        toWireName(name),
        toWireKeys({ ...baseContext(), ...properties }),
      );
      void delivery.catch(() => {});
    } catch {
      // Drop this event if preparation or the send itself throws.
    }
  };
}

export const trackEvent = createTrackEvent((name, properties) =>
  analytics.track(name, properties),
);
```

- MUST import the analytics SDK in exactly one module, and call it from feature code only through that module's own functions.
- MUST NOT expose a vendor type in a feature module's signature, so replacing the vendor never reaches a call site.
- MUST give the wrapper a test double — a `__mocks__` companion or an injectable no-op — so no test reaches a real client.
- SHOULD make the wrapper responsible for name and key normalisation, shared context, consent and environment gating, and failure isolation, rather than distributing those across call sites.
- SHOULD keep initialization beside the wrapper and start it when the project’s consent and environment gates allow it.
- SHOULD put a fan-out to a second sink — an event that is also a breadcrumb, or a log line that is also an event — inside the wrapper, applying the destination’s own collection contract, so one call site cannot drift out of step with the other sink.

## The Typed Event Schema

A typo in an event name can create a second, uncharted event. Map names to payload shapes to catch mistakes at build time and keep a checked-in inventory of what the application measures.

```typescript
interface Events {
  "checkout completed": { order_id: string; item_count: number };
  "checkout failed": { reason: FailureReason };
  "post shared": { analytics_post_key: string; destination: ShareDestination };
  "splash screen hidden": Record<string, never>; // no payload — callers cannot invent one
}
```

- MUST constrain event names and their properties with a type, so an unknown name or a malformed payload is a compile-time error rather than a runtime one.
- MUST type a payload-free event so a caller cannot attach ad-hoc properties to it.
- SHOULD prefer a closed union over a bare `string` for any property with a known value set, since the union is what makes a chart's breakdown finite.
- SHOULD commit a generated schema to source control like any other artefact when the schema is generated from a tracking plan, so a reviewer sees what changed.
- SHOULD keep one schema per application, shared through a package when several surfaces of a monorepo emit into the same stream.
- MAY validate payloads at runtime only in development builds. A production throw would break the caller.

## Naming Events

Charts, funnels, alerts and exports rely on exact event names. Case-sensitive tools separate `Checkout Completed`, `checkout completed` and `Completed Checkout`. A product noun and a past-tense verb from the user’s perspective survive a redesign.

**Good examples:**

> `checkout completed`, `post shared`, `subscription cancelled`

**Bad examples:**

> `Tap Presets Button` — names the control, so a redesign orphans the history.

> `checkout completed with apple pay` — the payment method belongs in a property.

> `Message Sent` — did the user send or receive it?

- SHOULD name an event as object plus past-tense verb from the user's perspective, unless the project has a different convention written down.
- MUST apply one written convention — casing, word order, and tense — across every event the project emits, since analytics tools distinguish names that differ only in case.
- MUST NOT name events after UI controls. Buttons change.
- MUST NOT interpolate values into names. Put values in properties for filtering and grouping.
- SHOULD name the actor unambiguously, so no reader has to ask who performed the action.
- SHOULD convert the call-site form to the wire form at the wrapper boundary and nowhere else, so call sites stay idiomatic while the emitted schema stays uniform.
- SHOULD treat three events differing by one word as one event with a property, because the split version breaks every funnel that should have counted them together.

## Properties

Use only approved analytics keys, never database IDs. Properties explain a count but can expose PII, create unbounded groups or disappear in serialization. Event properties describe one occurrence. User properties describe a person and apply to all their subsequent events.

- MUST attach a value as an event property when it describes the occurrence, and as a user property when it describes the person and should apply to their later events.
- MUST NOT expect user-property changes to affect past events. Updates apply forward only.
- MUST NOT put secrets, credentials, raw user content, free-text input, or unnecessary PII into a property, including PII arriving through a route parameter, a query string, or a search term.
- SHOULD inject the context every event carries — app version, platform, locale, build channel — once in the wrapper rather than at each call site.
- SHOULD use enums, booleans, and numbers over stringly-typed values, so a breakdown produces a finite set.
- SHOULD keep property values bounded in cardinality for anything meant to be grouped by, and treat an unbounded value as a candidate for a log line instead.
- SHOULD send flat payloads and reject what the transport cannot serialise loudly, because an encoder that quietly nulls an unsupported value ships an event whose property is permanently empty.

## Where the Call Goes

A click records intent and can open a funnel. Only a successful write establishes completion. Attempts may fail, repeat or end in abandonment.

Counting creations, renames or deletions alone needs no failure counterpart, even at conversion. A missing completion cannot distinguish abandonment from failure. Diagnosis requires analyzable evidence from failure events, outcome or reason properties, or another signal proven equivalent. Having a tracker alone proves nothing about coverage.

Even for success-only measurement, apply [error handling](./error-handling.md) and [tracking](./error-tracking.md) to unexpected failures. Measure required outcomes separately. Expected rejection, cancellation and abandonment need not indicate faults.

**Example:**

```typescript
// this checkout measurement requires failure diagnosis.
try {
  const order = await submitOrder(cart);
  trackEvent("checkout completed", {
    order_id: order.analyticsKey,
    item_count: cart.length,
  });
} catch (error) {
  trackEvent("checkout failed", { reason: classify(error) });
  throw error;
}
```

- MUST emit any completed fact only after success and any intent where it occurs. Never count an attempt as completion.
- MUST establish the purpose from the project tracking plan, event catalogue or requirements before deciding on failure outcomes. Clarify an unspecified purpose. Never assume success-only measurement.
- MUST record outcomes with reason classes when requirements distinguish abandonment from failure. A funnel step alone imposes no such requirement.
- MUST verify that an alternative signal used for required outcome diagnosis provides the needed flow association, reason distinctions, analysis population and time window, and collection coverage.
- MUST distinguish measured expected rejection, cancellation, and abandonment from unexpected failure rather than treating every non-completion as an error.
- MUST NOT emit an event from a render body or from an effect that re-runs on a dependency change.
- SHOULD emit views from one router subscription instead of each screen. React Strict Mode can double-invoke mount effects in development. A `useRef` guard signals misplaced emission and leaves that problem intact.
- SHOULD carry an idempotency key on events that can be replayed by a retry, a background job, or an offline queue flush.
- SHOULD emit server-side events without blocking the response, through the framework's post-response hook (`after()` in Next.js, a platform `waitUntil`) rather than by awaiting the send inline.
- SHOULD place an event on the server when it asserts money, entitlement, or persisted state, and on the client when it captures intent or abandonment the server never sees.

## Identity

Identifiers determine how many people appear in a funnel or retention report. A shared `"null"` or `"anonymous"` placeholder collapses distinct users into one profile.

- MUST identify the user at sign-in, sign-up, and session restore, and MUST NOT send an identifier before one genuinely exists.
- MUST NOT send a placeholder identifier such as `null`, `none`, `anonymous`, `undefined`, or `0`.
- MUST send an immutable, backend-issued non-PII analytics ID. Never expose internal IDs, email or usernames. Without an approved ID, leave association off.
- MUST reset identity on logout and on account switch, or the next user's activity is attributed to the previous one.
- SHOULD set the user properties an event depends on before emitting that event, since a later update does not reach it.
- SHOULD let anonymous activity flow un-identified and rely on the tool's own merge at sign-in, rather than inventing a pseudonymous id the tool cannot reconcile.
- SHOULD pass identity explicitly per request in server-side code, where there is no ambient current user.

## Sessions

Session metrics depend on an inactivity window. Defaults vary by platform and the SDK window may differ from the vendor’s ingestion window. Check which boundary the report uses.

- SHOULD confirm the session timeout the installed SDK applies rather than assuming a default, and record the chosen value in configuration where the project depends on it.
- SHOULD verify whether session start and end events are emitted at all on each platform, since some SDKs leave them off by default and their absence is silent.
- SHOULD take control of the session identifier explicitly when the product's notion of a session differs from an inactivity window.
- SHOULD account for the foreground and background transitions on mobile and tab restore on web when reasoning about where a session boundary lands.

## Consent, Environment, and Keys

An analytics SDK may write storage or send user data to a third party before the first filter runs. Consent changes can invalidate an earlier decision.

- MUST gate on consent at initialization where the project's privacy model requires it, rather than initializing and suppressing sends.
- MUST re-evaluate consent when it changes mid-session, in both directions, rather than only at first load.
- MUST keep telemetry inert in development, tests and previews by configuration. Keep calls in place and uncommented.
- MUST NOT hardcode a fallback API key. Disable tracking without failing launch when the key is missing. A committed key prevents per-environment changes and rotation without a release.
- MUST keep a secret-tier token out of any variable a client bundle can read, whatever the public environment prefix is on the platform.
- SHOULD explicitly choose and implement dropping pre-consent events or, where permitted, queuing them for delivery on grant.

## Reliability and Cost

Budget for billing and indexing of every event and the per-project ceiling on distinct names. The caller needs the product result even when delivery is slow or fails.

- MUST let user-facing work continue while a send is pending and contain both immediate send failures and failures delivered asynchronously.
- MUST flush pending events before a process exits or an app backgrounds, or the last events of every session are lost.
- SHOULD aggregate a high-frequency interaction — scroll, keystroke, pointer move — into one summary event rather than emitting per occurrence.
- SHOULD rely on the SDK's batching and offline queue rather than building a second one, and know which storage backs that queue on each platform.
- SHOULD treat a per-project ceiling on distinct event or property names as a real constraint, since one buggy release emitting a generated name can exhaust it for everyone.
- SHOULD review any event emitted from a code path that can run per render or per frame, which is the usual source of a runaway bill.

## Verifying Instrumentation

Replace the wrapper in feature tests. Exact name and payload checks catch renames and missing checkout events.

```typescript
it("records the completed checkout with its item count", async () => {
  await submitCheckout({ items: [a, b] });
  expect(trackEvent).toHaveBeenCalledWith("checkout completed", {
    order_id: "order_1",
    item_count: 2,
  });
});
```

Test isolation with the real wrapper enabled, an injected transport and the SDK inert. Hold delivery pending to check what the feature receives before settlement. Fail on unhandled rejections and allow an event-loop turn after rejection.

```typescript
import assert from "node:assert/strict";
import { it, mock } from "node:test";
import { setImmediate } from "node:timers/promises";

it("lets the caller continue when the send throws", () => {
  const send = mock.fn(() => {
    throw new Error("transport unavailable");
  });
  const trackEvent = createTrackEvent(send);
  assert.equal(trackEvent("splash screen hidden", {}), undefined);
  assert.equal(send.mock.callCount(), 1);
});

it("returns before delivery settles and absorbs a later rejection", async () => {
  const delivery = Promise.withResolvers<void>();
  const send = mock.fn(() => delivery.promise);
  const trackEvent = createTrackEvent(send);
  assert.equal(trackEvent("splash screen hidden", {}), undefined);
  assert.equal(send.mock.callCount(), 1);
  delivery.reject(new Error("transport offline"));
  await setImmediate();
});
```

- MUST assert the exact event name and payload in a unit test for every event on a critical path, using the wrapper's test double.
- MUST keep the SDK inert in test runs, so a suite never emits into a real project.
- SHOULD assert the critical funnel's events in an end-to-end test, so a refactor that drops one fails the build rather than the dashboard.
- SHOULD confirm during development that the event _arrived_ with the identity, app version, and properties expected — through the tool's live inspector or debug mode — rather than confirming only that the call was made.
- SHOULD verify on a release build for anything whose behaviour differs from a development build, including consent gating, environment routing, and identity persistence.

## Changing and Retiring an Event

Renames can silently empty charts, funnels, alerts, cohorts and exports. Older mobile and desktop clients still send the previous shape until users update.

- MUST treat renaming an event or a property key as a breaking change, and name the downstream consumers it affects before making it.
- SHOULD migrate by emitting both names for a defined window, or by mapping the old name in the analytics tool, and remove the old one only after the reporting window has passed.
- SHOULD assume released clients keep emitting the previous shape for months, and keep the receiving side tolerant of both until they age out.
- MUST delete the call sites and the schema entry together when retiring an event, so the schema never lists an event nothing emits.
- SHOULD flag, when reviewing a change, a new user-facing action with no event, a UI-shaped event name, a property carrying PII, an event emitted from a render body, missing outcome evidence required by the measurement purpose, an identity call with no matching reset, and a vendor import outside the wrapper.
