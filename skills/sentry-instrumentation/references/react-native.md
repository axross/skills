# React Native

Apply this reference when wiring Sentry into a React Native application, uploading its symbols, instrumenting navigation, or diagnosing a documented platform failure.

Verified against `@sentry/react-native` 8.20.0, checked against [Sentry's React Native documentation](https://docs.sentry.io/platforms/react-native/) on **2026-08-02**. An Expo-managed application has additional required wiring covered in [expo.md](./expo.md); everything here applies there too.

## One Package, Three Crash Classes

The React Native package bundles the JavaScript, iOS and Android SDKs. The native SDKs can report crashes and platform-specific failures such as watchdog terminations, hangs and application-not-responding events. A project selecting JavaScript failures alone gives up that coverage. A JavaScript consent check runs too late to govern a native SDK already started by the host.

**Guidelines:**

- MUST check native launch code, generated configuration and cached-report handling on each release platform against the startup rule in [the selected collection profile](./consent-profiles.md). Keep native initialization off when native collection is excluded or a required grant has yet to be established.
- MUST select the allowed native failure classes independently. The [8.20.0 options](https://github.com/getsentry/sentry-react-native/blob/8.20.0/packages/core/src/js/options.ts) distinguish native crash handling from native transport, device context and offline caching. Disabling the crash handler alone leaves other collection paths to check.
- SHOULD confirm which platform-termination classes the installed SDK version reports, since coverage has expanded across majors.

## Setup: Wizard or Manual

The SDK ships a setup tool that installs the package, wires the bundler, adds the native build steps, and writes the configuration. It is the recommended route and it is worth reading its diff rather than accepting it blindly — it edits native build files, and knowing what it changed is what makes the next upgrade tractable.

Manual setup is documented for projects the tool cannot handle: an unusual native project layout, a monorepo, multiple schemes or build variants. It is the same steps performed by hand, and the one most often missed is the bundler wrapper.

**Guidelines:**

- MUST review what the setup tool changed before committing it, particularly in native build files.
- MUST complete the manual setup for the capabilities the project selected. Review added startup hooks separately from build-time uploads.
- SHOULD keep a properties file per scheme or variant where the project has more than one, rather than assuming a single configuration applies.

## The Bundler Wrapper

For a profile that includes JavaScript frames and their symbolication, the SDK’s Metro wrapper prepares the bundle and maps for upload. An identifier-only event has no frame to resolve.

Its absence is invisible until an incident. The build succeeds, the application runs, events arrive, and every frame is minified.

**Guidelines:**

- MUST apply the SDK’s bundler wrapper when using its Metro source-map pipeline, then layer project customization on the returned config.
- MUST NOT replace the wrapper with the platform's default configuration factory while keeping the rest of the Sentry wiring; the two are not interchangeable.
- SHOULD verify a resolved JavaScript frame from a release build after changing a symbolication pipeline, per the rules in [source-maps-and-tokens.md](./source-maps-and-tokens.md).

## Native Symbols and the Build-Tool Conflict

When the profile includes symbolicated native stacks, upload the symbols separately from JavaScript source maps using an iOS build phase or the Android build-tool plugin.

The Android plugin carries a documented conflict. Its automatic dependency installation pulls a version of the native SDK that collides with the one the React Native SDK already bundles, producing a version mismatch. Disabling that automatic installation is the documented resolution, leaving the React Native SDK to manage its own native dependency.

Two further Android build settings interfere with uploads: an on-demand configuration mode that skips the upload task on some builds, and code shrinking, whose obfuscation mappings must be uploaded or every stack trace arrives unreadable.

**Guidelines:**

- MUST disable the Android build plugin's automatic dependency installation when the React Native SDK is present.
- MUST upload obfuscation mappings for permitted Android stacks that require deobfuscation.
- SHOULD keep on-demand configuration off where it causes uploads to be skipped, rather than discovering the gap during an incident.
- MUST use distinct distributions for release-based lookup when both platforms upload the same artifact path under one release. With Debug IDs, choose distributions for event attribution as described in [identity-and-releases.md](./identity-and-releases.md).

## Automatic Instrumentation

Wrapping the root component installs the SDK's own instrumentation. What it provides is largely mobile-specific and not obtainable another way:

- **Application start**, cold and warm, measured from native process initialization rather than from first render
- **Slow and frozen frames**, which is how jank appears in telemetry at all
- **Event-loop stalls**, distinguishing a blocked JavaScript thread from a slow native one
- **Time to initial and full display**, per navigation
- **Requests**, as spans under the operation that made them
- **User interaction**, as spans and breadcrumbs

**Guidelines:**

- MUST use the SDK root wrapper only when its capture, interaction and performance effects fit the current consent state. Otherwise render the application root directly.
- SHOULD filter development-server requests out of span creation, or a development build produces an unbounded stream of spans.
- SHOULD verify interaction breadcrumbs carry legible names in a release build, per the rules in [delivery-and-footprint.md](./delivery-and-footprint.md) on name preservation.

## Navigation Instrumentation

Navigation instrumentation is what produces a transaction per screen and a route name on every event. The SDK ships an integration per navigation library, and the correct one depends on which library the application uses.

Route parameters are the hazard here: the integration captures them automatically, and a route parameterized on something sensitive sends it with every transaction. Newer SDK versions redact more by default, but the application still owns what its own routes carry.

**Guidelines:**

- MUST enable the matching navigation integration only when the profile permits its route context and transactions.
- MUST omit unapproved route parameters before capture or transmission, according to the policy. Server-side scrubbing happens after transmission.
- SHOULD confirm transaction names arrive as route patterns rather than concrete paths after wiring.

## Documented Failure Modes

The SDK's troubleshooting documentation is unusually load-bearing for this platform, and the recurring themes are worth knowing before they cost a day:

- **Unresolved frames** almost always trace to a missing bundler wrapper, missing uploads, or mismatched artifact identity. Check the Debug ID, or the release and optional distribution when using release-based lookup.
- **Native toolchain conflicts** arise where another tool wraps the same build phase, or where a build system supplies its own build number rather than the one in the project file.
- **Environment resolution** fails where a version-managed runtime is not on the path the native build sees.
- **Unhandled promise rejections** may go uncaught depending on the platform version; the SDK warns when its handler did not attach.

**Guidelines:**

- MUST consult the SDK's troubleshooting documentation for the installed version before treating a symptom as novel; most are documented with a known fix.
- MUST check for another tool wrapping the same native build phase when uploads stop working after adding an unrelated dependency.
- SHOULD act on the SDK's own startup warnings rather than filtering them out of the log.
