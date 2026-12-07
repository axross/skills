# Source Maps and Debug Symbols

Apply this reference when wiring source-map upload, uploading native debug symbols, handling the build-time auth token, or investigating a stack trace that arrives minified.

Verified against `@sentry/nextjs` 10.69.0, `@sentry/react-native` 8.20.0, and `@sentry/cli` 3.6.2, checked against [Sentry's source-maps guide](https://docs.sentry.io/platforms/javascript/guides/nextjs/sourcemaps/) on **2026-08-02**.

## How a Frame Gets Resolved

These workflows apply when a profile permits frames and their symbolication. An identifier-only event has no frame to resolve. A production stack trace names minified files and column offsets. Sentry resolves it by matching the event against uploaded artifacts, and there are two mechanisms for that match.

**Debug IDs** are the default and the one to prefer: the bundler plugin or CLI injects an identifier into both the built file and its source map, and Sentry matches on that identifier alone. Nothing about the release has to line up for it to work.

**Release and dist** is the fallback, used when debug IDs are unavailable. Sentry looks up the frame's deployed path among artifacts uploaded for the event's release and, when used, distribution. Configure artifact names to match the paths reported by the deployed app. Sentry's own troubleshooting names a mismatch here as the most common cause of unresolved frames.

The failure mode is characteristic and quiet: events arrive, they group, they alert — and every frame is minified. Nobody notices until an incident.

**Guidelines:**

- SHOULD use Debug IDs when the SDK and build toolchain support them.
- MUST, where release/dist matching is in use, produce the release and any configured distribution from one source shared by the application and the upload.
- MUST NOT ship source maps to end users; upload them and delete them from the build output.
- SHOULD verify an approved frame resolves after changing its build, upload or release wiring.

## Uploading, Per Build Type

Three build shapes upload differently, and a project can have more than one.

**A web build** can use the bundler plugin or a separate CLI step. Check the wizard-generated configuration against your matching model and the point at which the deployment assigns a release. If it requires a release before one exists, use the CLI workflow below. Choose one uploader for the build.

**A native mobile build** uploads during the platform build itself: a build phase on iOS, a build-tool plugin on Android. Both are wired by the SDK's setup and run without further intervention, which means a broken wiring is invisible until a report arrives minified. Development builds do not need any of this — the development server resolves source directly.

**An over-the-air update** ships new JavaScript without a new native build, so it needs its own upload step. Skipping it leaves every post-update report unresolved while the store build's maps remain perfectly valid and perfectly useless.

**Guidelines:**

- MUST upload maps for each production JavaScript artifact whose frames the project intends to resolve, including each applicable over-the-air update.
- MUST exclude source maps from public output after a successful upload. Configure cleanup explicitly and check the publish directory.
- MUST NOT treat a passing build as evidence that upload succeeded; the upload step can fail without failing the build in several documented configurations.
- SHOULD run the SDK's setup tool for the initial wiring and read what it changed, rather than hand-assembling build phases.

## Web CLI workflow with Debug IDs

Pin `@sentry/cli` in the project's build dependencies and install from the lockfile. Configure the production build to emit external source maps in a private staging directory. Disable any duplicate plugin upload or injection. For an npm project whose build writes to `dist/`, run these steps in the same job with the build-time token, organization and project set in its environment:

```sh
set -eu
npm ci
npm run build
./node_modules/.bin/sentry-cli sourcemaps inject dist/
./node_modules/.bin/sentry-cli sourcemaps upload --strict dist/
find dist/ -type f -name '*.map' -delete
```

Publish the cleaned directory from that job. On upload failure, stop before cleanup and publication and retry the upload from the same injected output. Perform any signing, integrity hashing or precompression on the injected JavaScript so clients receive the bytes that correspond to the uploaded maps. Ensure the public assets contain no inline or precompressed maps.

## Native Debug Symbols

JavaScript source maps resolve JavaScript frames. A native crash — a signal on iOS, a JNI or NDK fault on Android — needs debug symbols instead, uploaded separately.

On iOS this is an additional build phase that uploads debug files. On Android it is the build-tool plugin, which also handles obfuscation mappings. The Android plugin carries a documented conflict worth knowing before it bites: its automatic dependency installation pulls a version of the native SDK that collides with the one the React Native SDK already bundles, so it is disabled in that arrangement.

**Guidelines:**

- MUST upload the matching debug symbols when the project expects symbolication of permitted native frames.
- MUST disable the Android build plugin's automatic dependency installation when the React Native SDK is present, so the bundled native SDK version wins.
- MUST upload obfuscation mappings when approved Android stacks need deobfuscation.
- SHOULD confirm symbol upload separately from source-map upload; they fail independently.

## The Build-Time Token

The auth token authenticates uploads. It carries scopes against the Sentry organization, it belongs to the build, and it never belongs to the application.

Where it lives depends on the pipeline, but the rules do not vary:

| Context                | Where the token comes from        |
| ---------------------- | --------------------------------- |
| Local production build | An ignored local environment file |
| Continuous integration | The pipeline's secret storage     |
| A hosted build service | That service's secret storage     |

The failure to avoid is giving it a public environment prefix. That prefix means "inline this value into the bundle at build time" — so the token is not merely exposed, it is compiled into the artifact and shipped.

Whether the token may enter the repository at all, and what an example environment file may carry in its place, is **owned by an application-security capability** under its secret-handling topic. It states that for every secret a project holds; what follows is only what Sentry's own token adds.

**Guidelines:**

- MUST supply the auth token from build-time secret storage, and never through a variable carrying the bundler's public prefix.
- MUST scope the token to what upload actually needs rather than reusing a broad organization token.
- SHOULD document in the project's own environment example that the token is build-time only, and why, since the distinction is invisible from the variable name.
- SHOULD keep organization and project slugs as plain configuration rather than secrets; masking them only makes build logs harder to read.

## Upload Environment Variables

A handful of environment variables change upload behaviour, and each exists for a specific situation rather than as a general switch.

- **Disabling automatic upload** suits a pipeline that uploads separately, or a local build that should not touch Sentry at all.
- **Tolerating upload failure** lets a build succeed when Sentry is unreachable, leaving the upload to be repeated later. It converts a hard failure into a silent gap, so it is a deliberate trade.
- **Setting the project root** matters in a monorepo, where the paths baked into a map otherwise do not match what the SDK reports.
- **Overriding the distribution value** matters in build systems that supply their own build number rather than the one in the project file.

**Guidelines:**

- MUST NOT enable failure tolerance as a default; it hides exactly the failure this whole wiring exists to prevent.
- MUST retry a missing upload before releasing a build whose frames are expected to resolve.
- SHOULD set the project root explicitly in a monorepo rather than debugging path mismatches later.
- SHOULD record beside any of these variables why it is set, since each one reads as an optimization and behaves as a risk.
