# React

Apply this reference when wiring Sentry into a React application that is not built on a meta-framework — a single-page application served from a bundler.

Verified against `@sentry/react` 10.69.0, checked against [Sentry's React guide](https://docs.sentry.io/platforms/javascript/guides/react/) on **2026-08-02**.

Where the application is built on Next.js, that framework's own reference owns initialization, and this file's error-boundary and component-tracking rules still apply.

## Initializing Before the Application

To observe a permitted startup failure, the SDK must initialize before the instrumented modules evaluate. An opt-in application deliberately gives up faults that precede the grant. The conventional arrangement is a dedicated initialization module imported first from the entry point, so its side effect runs ahead of everything else.

A root effect runs after module evaluation and the first render. If the application grants consent there, earlier startup failures are outside its reporting window.

**Guidelines:**

- MUST initialize at the point the policy permits. For permitted startup capture, use a dedicated module imported first from the entry point.
- MUST leave import-time Sentry initialization inactive if consent is unknown or denied and the policy requires opt-in.
- SHOULD keep that module free of anything but initialization, so its import order is obviously load-bearing.

## Catching Render Errors

React does not surface a render error to a global handler — an uncaught one unmounts the tree silently unless a boundary catches it. Sentry provides a boundary component and a higher-order wrapper around it, both of which report what they catch and can render a fallback, optionally offering feedback.

Modern React additionally accepts error handlers when the root is created, covering uncaught errors, errors a boundary caught, and recoverable errors. These are complementary to a boundary rather than a replacement: the handlers report, and a boundary is still what renders something usable in place of the broken subtree.

A project that has its own boundary component does not need to adopt Sentry's — it can report permitted failures from its own boundary. The React-specific capture call is appropriate when the component stack is allowed.

**Guidelines:**

- MUST gate reporting independently of the application's fallback UI. Use a Sentry boundary or a root error hook only when its automatic error and context capture fits the profile.
- MUST keep a boundary that renders a usable fallback regardless of reporting; a reported error the user cannot recover from is still a broken screen.
- SHOULD place boundaries around subtrees that can fail independently rather than only at the root, so one failure does not blank the application.
- SHOULD pass the component stack when reporting from a custom boundary and stacks are permitted; without it the report loses the React context that makes it legible.

## Component Attribution

Two related capabilities attach component identity to telemetry. One records render timing for a wrapped component or subtree. The other replaces minified element names with component names in breadcrumbs and spans, and depends on build-time annotation covered in [delivery-and-footprint.md](./delivery-and-footprint.md).

Render-timing instrumentation is worth adding around a specific suspected subtree and not worth adding everywhere; it produces a span per render.

**Guidelines:**

- MUST NOT wrap every component in render-timing instrumentation; scope it to a subtree under investigation.
- SHOULD enable component-name annotation where breadcrumbs are actually read during triage, per the rules in [delivery-and-footprint.md](./delivery-and-footprint.md).
- SHOULD remove render-timing instrumentation once the question it was added to answer has been answered.

## Routing and Bundler Integrations

Two surfaces here are deliberately not enumerated in this skill, because both are version-specific enough that a written-down API name is a liability.

**Routing integration** is what produces parameterized transaction names — one transaction for a route pattern rather than one per concrete URL. The SDK ships several integrations. The correct export depends on the router and its major version.

**Source-map upload** is done by a bundler plugin, and the SDK ships one per bundler, plus a command-line path for toolchains without a plugin.

For both, the rule is the shape rather than the symbol.

**Guidelines:**

- MUST install routing instrumentation only when the profile permits it. Look up the integration for the installed router and SDK versions.
- MUST confirm transaction names arrive parameterized after wiring routing; an unparameterized name is the symptom of the wrong integration or the wrong wiring style, and it also leaks path content.
- MUST use the appropriate bundler upload path when JavaScript frames are to be symbolicated, per the rules in [source-maps-and-tokens.md](./source-maps-and-tokens.md).
- SHOULD re-check the routing integration after a router major upgrade; it is a routine casualty of one.

## Non-Standard Environments

Three situations change the rules, and each has a documented path:

- **A shared page** — a browser extension, an embedded widget, an application rendered into someone else's document — where a default client would capture errors the host page caused. The SDK's guidance is to avoid installing global handlers and scope capture to your own code.
- **A worker**, which has its own global scope and needs its own arrangement.
- **An automated test suite**, where a component test can observe a reporting call and an isolated SDK test can inspect the serialized browser request.

**Guidelines:**

- MUST NOT install a default global client in a shared page or extension; scope capture to the code you own.
- MUST mock the wrapper in application unit tests and block external writes when exercising the installed SDK in an [isolated transport test](./verification.md#inspect-serialized-envelopes-with-the-installed-sdk).
- SHOULD consult the SDK's documented path for workers rather than initializing a second client ad hoc.
