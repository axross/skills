# React Native

Apply this reference when wiring Amplitude into a React Native or Expo app. Two of the three inspected repositories are React Native apps, and between them they demonstrate most of what this file warns about. The platform differs from web in ways that are easy to miss precisely because the JavaScript API looks identical.

Verified against [Amplitude's React Native SDK documentation](https://amplitude.com/docs/sdks/analytics/react-native/react-native-sdk) on **2026-08-02**.

## Event Queue and Identity Persistence

On native builds, the SDK uses AsyncStorage by default for two purposes. `storageProvider` saves events awaiting upload so the next process can retry them. `cookieStorage` saves identity and session state, including the device ID, user ID, and session ID. The SDK reads the previous device ID from `cookieStorage` during initialization and selects the event queue provider independently. Either slot can be overridden on its own. [SDK initialization](https://github.com/amplitude/Amplitude-TypeScript/blob/835090a03f713b03d0e3aba3c6368ca304560c55/packages/analytics-react-native/src/config.ts#L243-L259)

The table assumes a fresh install with no legacy identity to migrate, an enabled custom provider, and working AsyncStorage for the default slot. Use the same configuration on both launches and let the SDK generate the device ID. A persistent provider must be able to read back the data it wrote before the process exited.

| Only override        | Unsent event after cold restart | Device ID after cold restart |
| -------------------- | ------------------------------- | ---------------------------- |
| Persistent queue     | Available for upload            | Same                         |
| Memory-only queue    | Lost                            | Same                         |
| Persistent identity  | Available for upload            | Same                         |
| Memory-only identity | Available for upload            | Newly generated              |

**Restart check:** Start offline with the chosen provider and record `getDeviceId()` after SDK initialization. Track one event with a unique marker. Before terminating, confirm that the queue contains the marker and identity storage contains the recorded ID, for example by reading both providers after their writes complete. Terminate the app process, then relaunch it offline with the same API key and app data. Compare the initialized device ID with the recorded value. Restore connectivity, flush, and check for the original marker in the test project's event stream. Emit the marker only on the first launch. Send a separately marked control event after restart to confirm delivery when the first marker is absent.

## Declaring AsyncStorage

AsyncStorage belongs in `dependencies`, not `devDependencies`. It is a runtime requirement of the SDK.

The honest caveat: React Native CLI autolinking scans **both** `dependencies` and `devDependencies`, so the wrong placement usually still links the native module and usually still works. That is what makes it a slow-burning defect rather than an outage — it is one `--omit=dev` install or one bundler-pruning change away from silent in-memory identity.

> **Found in `axross/porousel`**: `@react-native-async-storage/async-storage` is declared in `devDependencies`. Very likely working today in a normal EAS build; filed as `axross/porousel#4` as a correctness problem rather than a live outage.

**Guidelines:**

- MUST declare `@react-native-async-storage/async-storage` in `dependencies` when the app uses the Amplitude React Native SDK.
- SHOULD treat a `devDependencies` placement as a defect to fix even when the app currently works, because the failure it enables is silent and retroactive.
- MAY opt a native module out of autolinking through `react-native.config.js`, and MUST confirm the SDK still has a persistence backing when doing so.

## No Autocapture

The React Native SDK does not autocapture. No screen views, no sessions, no element interactions, no page views — every event is hand-written.

**Guidelines:**

- MUST instrument screen views explicitly in a React Native app; no navigation integration emits them for you.
- MUST NOT port a web instrumentation plan to React Native unchanged, since the web plan assumes autocaptured events that will never arrive.

## Session Events Default Off

`trackingSessionEvents` defaults to **`false`** on React Native, where the Browser SDK's autocapture `sessions` option defaults to **on**. One project fed by both platforms therefore gets session events from web and not from mobile unless someone notices.

**Guidelines:**

- MUST set `trackingSessionEvents` deliberately rather than inheriting it, and record the choice where the cross-platform taxonomy is documented.
- SHOULD align the session-event decision across platforms reporting into one project, or state in the tracking plan that session metrics are web-only.

## Over-the-Air Updates and Native Code

An over-the-air update ships JavaScript. If a version of the Amplitude SDK changed native code, a JS-only update **cannot** carry it — the JavaScript expects a native module the installed binary does not have.

Amplitude's own release history includes native changes at versions **1.3.0** and **1.6.0 and above**, which is exactly the range live projects are upgrading through.

**Guidelines:**

- MUST NOT ship an Amplitude SDK version bump over the air when that release changed native code; it needs a new native build.
- MUST check a release's native-change status before bumping the SDK in a project that relies on OTA updates.
- SHOULD pin the SDK version and bump it as a deliberate, natively-rebuilt change rather than through a floating range that an OTA update might pick up.

## Expo and Compatibility

Expo is supported, including Expo projects built for web. **Expo Go is not supported** — the SDK needs a development or production build.

Amplitude's stated support policy is narrow: _"Amplitude supports only the latest version of React-Native."_ Concretely, at the verification date, `@amplitude/analytics-react-native >= 1.4.0` requires React Native `>= 0.68`, and versions `1.0.0`–`1.3.6` require React Native `>= 0.61, <= 0.70`. The minimum iOS deployment target is **13.0**.

**Guidelines:**

- MUST NOT expect Amplitude to work under Expo Go; use a development build.
- MUST check the SDK's compatibility matrix against the project's React Native version before upgrading either, since the support policy covers only the latest React Native.
- SHOULD treat `migrateLegacyData` — default `true` — as relevant only when migrating from a maintenance-line SDK, and turn it off once the migration is complete.

## Configuration Defaults Worth Knowing

Every option and its default is in the [React Native SDK reference](https://amplitude.com/docs/sdks/analytics/react-native/react-native-sdk). Two of them differ from the Browser SDK's, and that divergence is the thing worth knowing rather than the values themselves: `trackingSessionEvents` defaults to **`false`** here while the browser autocaptures sessions by default, and `migrateLegacyData` defaults to **`true`**, which matters only when coming from a maintenance-line SDK and is dead weight otherwise.

**Guidelines:**

- SHOULD raise `logLevel` to a debug level only in development builds, and MUST NOT leave verbose SDK logging on in a release build.
