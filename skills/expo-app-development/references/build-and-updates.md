# Build, Release, and Updates

Apply this reference when setting up or changing how the app is built and distributed, defining build profiles, or shipping an over-the-air update.

**This reference is pipeline-neutral.** An Expo app can be built by a hosted build service or by a self-hosted native pipeline, and both are legitimate. What the _app_ must declare is the same either way; the pipeline is an adapter around it. Rules below that belong to one adapter say so.

## What the App Declares Regardless of Pipeline

Independent of who runs the build, the app itself must carry: its identity keys, a version, the platform-specific build numbers or their auto-increment policy, its permission and privacy declarations, its plugin set, and — where it ships over-the-air updates — an update URL and a runtime-version policy.

These live in the app config because they describe the app. A pipeline that injects them at build time instead makes the app un-buildable outside that pipeline, which is the failure mode that turns a pipeline migration into a rewrite.

**Guidelines:**

- MUST keep the app's identity, version, and declarations in the app config rather than injected by the pipeline.
- MUST keep the app buildable locally, so a pipeline outage or a migration is not a blocker.
- SHOULD compute a per-build value — a preview version name, a commit hash — in the dynamic config from an environment variable the pipeline sets, rather than having the pipeline rewrite files.

## Build Profiles

A profile names a build's audience and shape: whether it includes the development client, how it is distributed, which update channel it subscribes to, and how its build number increments. Profiles inherit, so shared settings are declared once.

The distinction to keep sharp is between a build for developers, a build for testers, and a build for the store. They differ in distribution and in what they connect to, and collapsing any two of them ships a development affordance to users or points a store build at a preview channel.

**Guidelines:**

- MUST define a distinct profile per audience — development, internal testing, and store release — rather than reusing one.
- MUST put shared settings in a base profile and extend it, so profiles cannot drift apart silently.
- MUST include the development client only in development profiles.
- SHOULD pin the build environment — the toolchain versions the pipeline uses — so a build is reproducible.
- SHOULD name a profile's channel explicitly rather than relying on a default, since the default binds a build to whichever channel shares its name.

## Over-the-Air Updates

An over-the-air update replaces the **JavaScript bundle and its bundled assets**, including images Metro packages for use in a screen. If the project filters update assets, [verify that the export includes the changed image](https://docs.expo.dev/eas-update/asset-selection/#verifying-that-an-update-includes-all-required-app-assets). Metro also resolves images that the filter excludes. For an installed build configured to receive updates, check [runtime compatibility and delivery targeting](#runtime-versions-and-channels).

Native dependencies, config-plugin output, permissions, entitlements, launcher icons, native splash artwork, identity keys, and the SDK are part of the binary. Changing any of them requires a new build and, for store distribution, a store release.

**Guidelines:**

- MUST verify that a change is bundle-only before shipping it as an update; anything native requires a new binary.
- MUST NOT ship an update that requires a native capability the target binaries do not already have.
- SHOULD treat an update as a release: it reaches users directly, so it gets the same verification a store build gets.
- SHOULD keep a rollback path — the previous update republished — rather than relying on a fix-forward that is itself unverified.

## Runtime Versions and Channels

The update’s platform and runtime version must match the installed build, and the update service must target that build.

The **runtime version** identifies the native capabilities the bundle can use. Reusing a runtime version after those capabilities change can deliver an incompatible bundle. Changing it unnecessarily excludes builds that could still run the update.

On EAS Update, the build’s **channel** points to a branch. For example, if the production channel points to the release branch, publish the image update to that branch to reach eligible production builds. [How Expo matches updates and builds](https://docs.expo.dev/eas-update/how-it-works/)

**Guidelines:**

- MUST set a runtime-version policy deliberately, and change it whenever the native binary's capabilities change.
- MUST confirm that the intended EAS Update channel maps to the branch containing the update.
- MUST NOT publish to a production channel from a working branch; treat channel targeting with the care of a deployment target.
- SHOULD verify an update against a build from the same runtime version before publishing it to users.
- SHOULD align the update’s release tagging with the error tracker when update identity is an allowed report field.

## Continuous Integration

The pipeline is the place where the checks that gate a release actually run. Whatever the adapter, the shape is the same: verification on every change, a build on the branches that produce artifacts, and publication as a separate deliberate step.

**Guidelines:**

- MUST run the app's format, lint, type-check, and test gates on every change, independent of the build.
- MUST keep publication — a store submission or an update push — a separate step from building, so an artifact can be built without being released.
- SHOULD supply pipeline secrets through the pipeline's own secret storage, never through committed files or prefixed variables.
