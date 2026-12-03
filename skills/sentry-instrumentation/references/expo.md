# Expo

Apply this reference when wiring Sentry into an Expo-managed application, instrumenting its router, uploading source maps for an over-the-air update, or reading the update context attached to its events.

Verified against `@sentry/react-native` 8.20.0, checked against [Sentry's Expo setup guide](https://docs.sentry.io/platforms/react-native/guides/expo/) on **2026-08-02**. Everything in the React Native reference applies here as well; this file covers what a managed Expo application adds.

## Build Wiring for JavaScript Symbolication

For a managed app that sends JavaScript frames for symbolication, the config plugin wires native build steps and the Metro wrapper prepares the bundle and maps for upload. An upload during the build grants no permission to start the SDK on a device.

**Example:**

```js
// metro.config.js
const { getSentryExpoConfig } = require("@sentry/react-native/metro");

const config = getSentryExpoConfig(__dirname);
// project customization layered on top of the wrapper, not instead of it
```

**Guidelines:**

- MUST configure both the Expo plugin and the matching Metro wrapper when using the SDK’s automated native-build source-map upload.
- MUST layer project bundler customization on top of the wrapper's returned config rather than starting from the platform default.
- MUST regenerate native projects after adding the plugin; the native side is unconfigured until then.
- SHOULD verify a release build produces a resolved frame when the profile includes symbolicated JavaScript stacks.

## Runtime Initialization

Use the Expo framework's observability wiring guidance for entry-module order and consent checks in generated native projects. For Sentry, the build plugin, the JavaScript initialization call and the root wrapper each have different effects.

**Guidelines:**

- MUST limit `Sentry.init` and `Sentry.wrap` independently to the effects the project permits. A build-time source-map upload does not require wrapping the runtime root.

## Router Instrumentation

The SDK ships an integration for Expo's router that reads the router's navigation reference itself, so no manual reference wiring is needed. It produces a transaction per navigation, and options control time-to-display measurement, prefetch spans, and the handling of empty back-navigations.

Imperative navigation is not covered by the integration alone — a separate wrapper around the router object instruments the imperative methods.

Some capabilities depend on a development build rather than the general-purpose client application, so an option that works locally can be unavailable in the client app.

**Guidelines:**

- MUST leave router instrumentation inactive when route context or its automatic spans are excluded. For permitted navigation tracing, use the integration matching Expo Router.
- MUST gate the imperative router wrapper on the same permissions as declarative navigation instrumentation.
- MUST gate any option unavailable in the general-purpose client application on a runtime check, rather than assuming a development build.
- SHOULD confirm transaction names arrive as route patterns, and strip sensitive route parameters per the content rules in [data-collection.md](./data-collection.md).

## Update Context

An Expo Updates integration can enrich events with the update identifier, channel and runtime version. These fields can appear without an explicit capture at the call site.

Two devices on the same store version can run different updates. Approved update identifiers can distinguish those bundles, as described in [identity-and-releases.md](./identity-and-releases.md).

The SDK can also emit a warning when an update fails to load and the app falls back to its embedded bundle. This is a separate event class even if the app continues to work.

**Guidelines:**

- MUST exclude unapproved update tags, context and fallback events on each sending path. Leave the integration off if its enrichment cannot be constrained.
- MUST use an update-specific distribution when release-based lookup would otherwise reuse an artifact path across updates under one release. With Debug IDs, the update identity remains useful as event context.
- SHOULD alert on an approved emergency-fallback event; a silent reversion to the embedded bundle is invisible otherwise.
- SHOULD use an approved update channel as the environment source, so preview and production updates separate without extra configuration.

## Source Maps for an Update

An over-the-air update ships new JavaScript without a new native build, so the native build's upload does not cover it. It needs its own upload step, run as part of publishing the update.

Skipping it is a quiet failure: the store build's maps remain valid and resolve nothing, so reports from every updated device arrive minified while the integration appears healthy.

**Guidelines:**

- MUST upload maps for each over-the-air update whose JavaScript frames are to be symbolicated.
- MUST upload the maps for the exact update bundle. With release-based lookup, use the same release and optional distribution as the running update.
- SHOULD make the upload part of the publish command rather than a separate step someone can forget.

## Build Pipeline and Tokens

The build service runs the plugin's upload, which needs the auth token from its own secret storage. Locally the same token comes from an ignored environment file. The token rules are the general ones: build-time only, never behind the public environment prefix, never committed.

The build service can also be connected to Sentry directly, which associates deployments with releases without additional configuration.

**Guidelines:**

- MUST supply the auth token through the build service's secret storage for hosted builds, and an ignored local environment file otherwise.
- MUST NOT give the token the public environment prefix, which would inline it into the shipped bundle.
- SHOULD document in the project's environment example that the token is build-time only and why, since the distinction is invisible from its name.

## Limits of the General-Purpose Client

The general-purpose Expo client application cannot run custom native code, so native crash reporting, native performance measurement, and some display-timing instrumentation are unavailable there. An integration that appears to do nothing in that client may be correctly configured and simply out of reach.

**Guidelines:**

- MUST verify Sentry behaviour in a development or release build rather than the general-purpose client, which cannot exercise the native side.
- MUST NOT conclude an integration is broken from its behaviour in that client alone.
- SHOULD gate options documented as unsupported there on a runtime check, so a single codebase runs in both.
