# Observability Wiring

Apply this reference when wiring an error tracker into Expo startup, the root layout, router or build. The project's collection contract determines which failures, fields and signals it permits in each consent state. A software instrumentation capability owns that decision. The installed vendor's instrumentation capability owns SDK options, native controls, envelope checks and worked policy examples.

## The Plugin and the Bundler Wrapper

A config plugin can change the native app that launches before JavaScript. Metro configuration and build-time symbol uploads serve a separate purpose: mapping stack frames back to source. An identifier-only report has no frame to resolve.

**Guidelines:**

- MUST inspect generated native configuration on each target after applying a tracker plugin. Verify any native initialization, crash handlers and cached-report delivery against the launch policy, including cold start with unknown or denied consent.
- MUST rebuild the native app after changing plugin configuration. For projects using Continuous Native Generation, apply the change through [Expo Prebuild](https://docs.expo.dev/workflow/continuous-native-generation/).
- SHOULD use the vendor's Metro wrapper when resolved JavaScript frames are part of the contract. Apply project Metro customizations to the wrapped configuration, upload the matching build or update artifacts, and verify an allowed synthetic failure resolves to the expected file and line.

## Initialization and the Root Layout

For permitted startup capture, an Expo Router custom entry can import a tracker bootstrap module before importing the router entry. Static imports evaluate before statements in the importing module's body. If consent must be read asynchronously, mount the app normally and defer the tracker until the decision is known. See [Expo Router installation](https://docs.expo.dev/router/installation/).

**Guidelines:**

- MUST apply the startup policy at both native launch and JavaScript initialization. Disable automatic native startup if it cannot check the grant before JavaScript runs. Start the permitted native integration explicitly after consent is confirmed, provided it can enforce the policy from that point onward.
- MUST use a tracker root wrapper or router integration only when all its automatic capture and navigation or interaction signals are permitted. Omit it when it cannot honor a withdrawal, including while the root layout stays mounted.
- SHOULD exercise the mounted root layout with the vendor's consent-transition checks. The application's error-handling policy owns fallback behavior.

## Release and Environment Tagging

A store version can identify several over-the-air JavaScript updates. If reports may carry release information, choose build and update values that answer the project's diagnostic question.

**Guidelines:**

- MUST restrict automatic release, environment, build and update enrichment to the fields and values allowed by the contract.
- SHOULD distinguish the environment and the actual update serving an allowed report when those fields are permitted.

## Tokens Stay at Build Time

The plugin's upload of symbols and source maps authenticates with a token that belongs to the **build**, not to the app. It is supplied through the build pipeline's secret storage and read by the plugin during the build; it must never be given the public environment prefix, which would inline it into the shipped bundle.

The tracker's own ingest key is a different thing — designed to be public, shipped in the app, and safe to prefix.

**Guidelines:**

- MUST supply the upload token through the build pipeline's secret storage, never through a prefixed environment variable.
- SHOULD confirm from the tracker's documentation which of its keys are public before prefixing one.

Whether a secret of any kind may enter the repository, and what an example environment file may carry in its place, is **owned by an application-security capability** under its secret-handling topic. It states that for every secret a project holds, not only this one.

## Development Gating

A development-build switch can enable a deliberate integration test. The same consent decisions apply to the test as to a production launch.

**Guidelines:**

- MUST disable routine development reporting and apply the consent contract when a test enables the integration.
- SHOULD exercise the production-like native build as well when startup, cached reports, symbolication or upload paths differ.
