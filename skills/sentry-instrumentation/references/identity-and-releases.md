# Identity and Releases

Apply this reference when configuring a DSN, deciding what `environment`, `release`, or `dist` should be, wiring release creation into a pipeline, or investigating why an event cannot be traced to the build that produced it.

Verified against `@sentry/react` and `@sentry/nextjs` 10.69.0, `@sentry/react-native` 8.20.0, and `@sentry/cli` 3.6.2, checked against [Sentry's releases documentation](https://docs.sentry.io/platforms/javascript/guides/react/configuration/releases/) on **2026-08-02**.

## The DSN Is Public, the Token Is Not

Two credentials are involved and they are not alike. The **DSN** identifies the project events are sent to. It is designed to ship inside the application, it is visible to anyone who opens the network tab, and it carries no read access — so it belongs behind the bundler's public environment prefix like any other client-visible value. The **auth token** authenticates uploads and API calls, carries real scopes, and belongs only to the build. Confusing the two in either direction causes a distinct failure: a DSN treated as a secret ends up unavailable at runtime, and a token treated as public ends up in the shipped bundle.

A leaked DSN is not harmless, though — it lets a third party send events into the project and burn quota. That is a quota and noise problem, not a disclosure one, and the answer is Sentry-side rate limiting rather than hiding the value.

**Guidelines:**

- MUST expose the DSN through the bundler's public environment prefix, and read it in exactly one configuration module.
- MUST NOT give an auth token a public prefix under any circumstance; the build-time token rules live with source maps.
- MUST treat an absent DSN as "reporting disabled", never as a fatal configuration error.
- SHOULD respond to DSN abuse with Sentry-side rate limits rather than by rotating the value on every incident.

## Environment

`environment` is what keeps production signal separable from everything else. A profile that excludes this field gives up filtering its failures by deployment tier. Check the serialized event for SDK-supplied defaults, including when the application leaves the option unset.

Derive it from something the build already knows rather than hard-coding it: a hosting platform's environment name, an over-the-air update channel, or the build profile that produced the binary. A derived value stays correct when a new preview environment appears; a hard-coded one does not.

**Guidelines:**

- MUST send `environment` only when its key and value are permitted. For an enabled environment field, set it explicitly.
- MUST derive an enabled environment field from an approved build value such as its deployment tier.
- SHOULD keep development events out of the project entirely by disabling sending rather than by tagging them and filtering later.

## Release

The event's `release` identifies the deployed version for regression tracking and release health. If the platform assigns that identifier during deployment, supply it to SDK initialization through deployment configuration. Artifacts matched by Debug ID can already have been uploaded before this value exists.

Release-based source-map lookup also uses the event's release to select uploaded artifacts. Choose this mode when the uploader and the application can both consume the same identifier.

**Guidelines:**

- MUST omit automatic release and distribution enrichment when those fields are excluded. When release is permitted, derive it from an authoritative build or deployment identifier.
- MUST pass the same release to the upload when using release-based lookup.
- SHOULD prefer an identifier that maps back to source without a lookup — a commit SHA, or a deployment identifier that resolves to one.
- MUST select session tracking separately from release attribution. Disable automatic sessions when excluded and expect no crash-free session rate from that profile.

## Dist

`dist` distinguishes multiple binaries or bundles shipped under one release. It matters wherever one release identifier can correspond to more than one artifact:

- an application shipping over-the-air updates, where two devices on the same store version can run different JavaScript
- a mobile release built for more than one platform, where each platform's bundle has its own source map
- any pipeline producing multiple build variants from one version

With Debug IDs, each bundle and its map carry their own matching identifier. Set `dist` on events when the profile allows that identifier and operators need to distinguish variants within a release.

**Guidelines:**

- MUST distinguish variants with `dist` when release-based lookup would otherwise select the same artifact name under the same release.
- MUST pass the same optional `dist` to initialization and upload when using release-based lookup.
- SHOULD derive it from the artifact's own identity — an update identifier, a build number, or a platform name — rather than an incrementing counter maintained by hand.

## Creating and Finalizing a Release

Beyond tagging events, a release can be registered with Sentry so it carries commits, an author list, and a deploy record. When a project selects release registration, it chooses one mechanism:

| Mechanism                          | Fits                                                                                    |
| ---------------------------------- | --------------------------------------------------------------------------------------- |
| The build plugin's release options | A web build that already runs the plugin for source maps                                |
| The command-line client            | A pipeline that needs release, commit association, and deploy marking as separate steps |
| A continuous-integration action    | A workflow that creates the release outside the application build                       |

Commit association is what turns "this release regressed" into "these commits are candidates", so it is worth the extra step wherever the pipeline can reach the repository history.

**Guidelines:**

- MUST create each release through exactly one mechanism; two of them running produces duplicate or conflicting release records.
- SHOULD associate commits with the release wherever the pipeline has repository history available.
- SHOULD finalize a release only once its artifacts are uploaded, so a release is never briefly present without its source maps.
- MUST supply the auth token these mechanisms need from build-time secret storage, per the rules in [source-maps-and-tokens.md](./source-maps-and-tokens.md).
