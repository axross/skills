---
name: software-instrumentation
description: Adding or reviewing logs, metrics, traces, error handling, incident reports or product analytics. Decide what an application records and how to verify it, including portable Amplitude and Sentry concerns. Security owns disclosure limits. Consult installed vendor documentation for SDK options and release tooling, framework guidance for hook placement and product docs for administration. Covers log levels, label cardinality, error boundaries, breadcrumbs, consent, sampling, event naming, duplicates, identity, logout and sessions.
user-invocable: false
---

# Software Instrumentation

Choose signals by question. One failure can need several. Derive steps as models outgrow recipes.

Agree on collection first. Releases, features and hooks grant no permission. Denied or unreadable opt-in bars remote capture, enqueue and send. Keep recovery independent.

## Signal choice

See [logging.md](./references/logging.md) for:

- progress, skips, log levels, context or incidents without a tracker

See [metrics.md](./references/metrics.md) for:

- health, rates, alerts, units, labels and emission

See [error-handling.md](./references/error-handling.md) for:

- recovery, invalid optional vs required state, causes, messages, boundaries, reporting owner, reporter failure and export loss

See [error-tracking.md](./references/error-tracking.md) for:

- incidents, contracts, wrappers, destinations, breadcrumbs, sampling and time across services or modules (traces)

See [product-event-tracking.md](./references/product-event-tracking.md) for:

- actions, outcomes, typed schemas, names, properties, placement, consent, identity, sessions, tests and migration

## Analytics integrations

Count outcomes once. Clicks show intent and retries repeat facts.

See [a-audit.md](./references/a-audit.md) for:

- event audits

See [a-auto.md](./references/a-auto.md) for:

- automatic events and filtering

See [a-web.md](./references/a-web.md) for:

- web routes and attribution

See [a-volume.md](./references/a-volume.md) for:

- inflated counts or sampling

See [a-repair.md](./references/a-repair.md) for:

- historical corrections

See [a-verify.md](./references/a-verify.md) for:

- delivery, domain changes and release checks

See [a-fields.md](./references/a-fields.md) for:

- payloads, profiles and retries

See [a-flags.md](./references/a-flags.md) for:

- experiment exposure

See [a-identity.md](./references/a-identity.md) for:

- sign-in, logout and session counts

See [a-start.md](./references/a-start.md) for:

- first events and environments

See [a-consent.md](./references/a-consent.md) for:

- storage, consent and deletion

See [a-mobile.md](./references/a-mobile.md) for:

- mobile restarts and screens

See [a-wrapper.md](./references/a-wrapper.md) for:

- client isolation and failure

See [a-server.md](./references/a-server.md) for:

- server identity and retries

See [a-replay.md](./references/a-replay.md) for:

- recording identity

See [a-plan.md](./references/a-plan.md) for:

- schema and coverage

## Diagnostic integrations

Check final data against consent because context can arrive late.

See [d-access.md](./references/d-access.md) for:

- reading incidents

See [d-ai.md](./references/d-ai.md) for:

- model and agent spans

See [d-capture.md](./references/d-capture.md) for:

- reports, scopes, filters, grouping and flush

See [d-consent.md](./references/d-consent.md) for:

- opt-in, startup, withdrawal and policies

See [d-jobs.md](./references/d-jobs.md) for:

- scheduled work

See [d-data.md](./references/d-data.md) for:

- collection, content and scrubbing

See [d-delivery.md](./references/d-delivery.md) for:

- missing data, offline queues and names

See [d-updates.md](./references/d-updates.md) for:

- mobile updates and routes

See [d-flags.md](./references/d-flags.md) for:

- feature evaluations

See [d-build.md](./references/d-build.md) for:

- deployment identity

See [d-logs.md](./references/d-logs.md) for:

- logs, metrics and bridges

See [d-server.md](./references/d-server.md) for:

- multi-runtime web requests

See [d-profile.md](./references/d-profile.md) for:

- profiling

See [d-mobile.md](./references/d-mobile.md) for:

- native and managed apps

See [d-ui.md](./references/d-ui.md) for:

- browser startup and rendering

See [d-gates.md](./references/d-gates.md) for:

- adapters, hooks and tests

See [d-replay.md](./references/d-replay.md) for:

- session recordings

See [d-frames.md](./references/d-frames.md) for:

- unreadable stacks

See [d-traces.md](./references/d-traces.md) for:

- sampling, headers and spans

See [d-feedback.md](./references/d-feedback.md) for:

- user feedback

See [d-verify.md](./references/d-verify.md) for:

- diagnostic changes
