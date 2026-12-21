---
name: application-security
description: Writing secure-by-default code or reviewing a change for OWASP Top 10:2025 risks and trust boundaries, including schema validation, an unchecked fetch or JSON.parse result, or a query parameter displayed on a page. A tool-owned admin UI owns its request validation and CSRF. Frameworks supply hooks, validation libraries supply syntax and instrumentation chooses signals. Use for "is this safe", "harden", "security", "secure by default", injection, XSS, SSRF, secrets, access control, privacy, PII and dependency review.
user-invocable: false
---

# Application Security

Trace a value from its producer to every action and recipient. Build with controls that hold by construction, since a check left to each caller can disappear at the next call site. In review, flag the risks a change introduces before merge. Use the indicated Critical, Major or Minor severity, mapped to the project's vocabulary where defined.

Apply the same rules to equivalent surfaces even without neighboring guidance. Respect project review exclusions. Never flag inside a tool-owned admin route segment, whose owner handles validation and CSRF.

Choose by decision. For application controls and findings alone, skip Validation contracts. For schema design and parsing alone, use Validation contracts and skip the application references. For work spanning both, use the relevant topics from each. Framework conventions govern handler placement, server-state practices govern refetching, and component practices govern rendering mechanics.

## OWASP Top 10:2025 Coverage

In the [2025 categories](https://owasp.org/Top10/2025/), access and disclosure span A01 Broken Access Control (now including SSRF and also covering CSRF) and A02 Security Misconfiguration. Secrets span A02 and A04 Cryptographic Failures. Input and output controls address A05 Injection. A03 Software Supply Chain Failures extends beyond outdated components.

## Input Validation

Parse unknown data once on entry, before use, caching or logging. A cast leaves the runtime value unchanged. Pass only the parsed result inward. Each new crossing needs its own check, including a form reaching the server after client validation.

Bound work before expensive checks. Strip unexpected keys by default because a stray role can become a privilege change. A parse proves only shape. Verify claims separately, resolve paths and check containment, parameterize queries and check the caller's permission for the actual action and record at access time. A valid identifier can name another user's record.

See [input-validation.md](./references/input-validation.md) for:

- building or reviewing request, route and query checks (even for displayed text), handlers, server actions, data access, authored content sources and uploads
- judging failed parses, including a quiet optional selector and corrupt required state

## Validation contracts

Define failure behavior from what the caller can recover from. Silence is safe only for a documented quiet fallback. Preserve a typed failure for corrupt required data even if a fallback renders. A diagnostic can itself disclose input, so limit it to bounded, approved labels and fixed codes per recipient.

Choose by the contract you are changing. Each route covers its own checks. Skip overlapping guidance unless making a separate decision.

See [validation-boundary.md](./references/validation-boundary.md) for:

- locating a parse, combining validators, checking asynchronous calls and validation errors, mapping failures to callers and testing the boundary, including shared schema and fixture constraints, sensitive errors and result identity

See [security-posture.md](./references/security-posture.md) for:

- designing a schema against mass assignment, expensive or cyclic input, unsafe use after validation and leakage through failures or responses, including the difference between decoding, validation and projection

See [wire-values.md](./references/wire-values.md) for:

- defining formats, objects, collections, variants and custom checks, including asynchronous validation, transformations and performance

See [defaults.md](./references/defaults.md) for:

- choosing optionality, normalizing absence and distinguishing missing from malformed data

See [text-input.md](./references/text-input.md) for:

- converting strings, validating forms or checking startup configuration

See [stored-values.md](./references/stored-values.md) for:

- matching read and write contracts to actual stored shapes, including partial writes and drafts

See [model-output.md](./references/model-output.md) for:

- checking generated wire schemas for dialect, input shape and lost constraints under Required Keys
- constraining generated fields, repairing invalid output and disclosing agent-facing documents

## Injection and Output Encoding

A string can be inert as text and executable as markup. Validate incoming URLs for fetches or links as HTTP(S) only. A contact action built from a validated address or number has its own output policy.

See [injection-and-output-encoding.md](./references/injection-and-output-encoding.md) for:

- encoding text (including parsed query values), attributes and URLs at each sink, contact schemes and sanitizing required HTML
- checking renderers, pipeline changes, custom nodes and media for bypasses

## SSRF and Outbound Fetch

Check destinations before connecting and again at each redirect. A permitted name can resolve to an internal service.

See [ssrf-and-embeds.md](./references/ssrf-and-embeds.md) for:

- fetch triage, exact origins, resolved ranges, cloud metadata, DNS rebinding, redirects and timeouts
- new callers, image hosts, embeds and metadata routes

## CSRF on Mutation Endpoints

See [ssrf-and-embeds.md](./references/ssrf-and-embeds.md#csrf-on-mutation-endpoints) for:

- defending and reviewing mutations even without a fetch, since browsers can send cookies cross-site

## Access Control and Data Exposure

Allowlist only what each recipient needs and may see. Otherwise new fields can escape automatically.

See [privacy-and-exposure.md](./references/privacy-and-exposure.md) for:

- public responses, assets, metadata, analytics, identifiers, environment values, preview, unpublished, admin and localhost access
- checking serialized diagnostics, nested causes, automatic capture, forwarding and consent

## Secret and Environment-Variable Handling

Centralize secret reads because scattered access can turn deployment settings into public data.

See [secret-handling.md](./references/secret-handling.md) for:

- credentials in diffs, `process.env` access, client prefixes, bundles, logs, telemetry and `.env.example` placeholders

## Supply Chain

Judge code identity and actual privileges separately. Even pinned code can download and run something else.

See [supply-chain.md](./references/supply-chain.md) for:

- preferring platform APIs, admitting dependencies, inspecting lifecycle scripts and reviewing manifests, lockfiles, maintenance, compatibility, licenses and vulnerabilities
- trusted publisher tags, immutable CI action SHAs, credentials, writable outputs and downstream fetches
