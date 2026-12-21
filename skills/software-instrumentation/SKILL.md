---
name: software-instrumentation
description: Adding or reviewing logs, metrics, traces, errors or product events. Choose and verify telemetry across providers including Amplitude and Sentry. Security limits disclosure. Consult vendor docs for SDKs, releases and administration, framework docs for hooks and analysts for metric selection, funnel interpretation and experiment statistics. Covers log levels, label cardinality, error boundaries, breadcrumbs, consent, sampling, event naming, duplicates, identity, logout and sessions.
user-invocable: false
---

# Software Instrumentation

One failure may need many signals. Recipes age.

Agree on collection first. Releases, features and hooks grant no permission. Denied or unreadable opt-in bars remote capture, enqueue and send. Keep recovery independent.

## Signal choice

See [logging.md](./references/logging.md) for:

- logger setup, progress, skips, levels, context, incidents without trackers

See [metrics.md](./references/metrics.md) for:

- health, rates, alerts, units, labels, emission

See [error-handling.md](./references/error-handling.md) for:

- catches, propagation, recovery, invalid optional vs required state, causes, messages, boundaries, reporting owner, reporter failure, export loss

See [error-tracking.md](./references/error-tracking.md) for:

- incidents, contracts, wrappers, destinations, breadcrumbs, sampling and time across services or modules (traces)

See [product-event-tracking.md](./references/product-event-tracking.md) for:

- actions, outcomes, typed schemas, names, properties, placement, consent, identity, sessions, tests, migration

## Analytics integrations

Count once. Clicks show intent. Retries repeat facts.

See [a-audit.md](./references/a-audit.md) for:

- event audits

See [a-auto.md](./references/a-auto.md) for:

- autocapture, filters, plugins

See [a-web.md](./references/a-web.md) for:

- web sends, cookies, loaders, routes, attribution, vitals

See [a-volume.md](./references/a-volume.md) for:

- volume, bias, sampling

See [a-repair.md](./references/a-repair.md) for:

- historical repairs

See [a-verify.md](./references/a-verify.md) for:

- delivery, domain changes, release checks

See [a-fields.md](./references/a-fields.md) for:

- payloads, profiles, retries

See [a-flags.md](./references/a-flags.md) for:

- experiment assignment, exposure, variants

See [a-identity.md](./references/a-identity.md) for:

- sign-in, logout, device resets, sessions

See [a-start.md](./references/a-start.md) for:

- startup, environments

See [a-consent.md](./references/a-consent.md) for:

- storage, consent, deletion

See [a-mobile.md](./references/a-mobile.md) for:

- mobile storage, sessions, restarts, screens

See [a-wrapper.md](./references/a-wrapper.md) for:

- client isolation, normalization, failures

See [a-server.md](./references/a-server.md) for:

- server identity and retries

See [a-replay.md](./references/a-replay.md) for:

- replay IDs, gaps, triggers

See [a-plan.md](./references/a-plan.md) for:

- plans, schemas, CI coverage

## Diagnostic integrations

Check consent on final data. Context can arrive late.

See [d-access.md](./references/d-access.md) for:

- incident access

See [d-ai.md](./references/d-ai.md) for:

- model/agent spans, prompts

See [d-capture.md](./references/d-capture.md) for:

- reports, scopes, filters, grouping, flush

See [d-consent.md](./references/d-consent.md) for:

- opt-in, startup, withdrawal, policies

See [d-jobs.md](./references/d-jobs.md) for:

- scheduled jobs

See [d-data.md](./references/d-data.md) for:

- collection, content, scrubbing

See [d-delivery.md](./references/d-delivery.md) for:

- missing data, queues, names

See [d-updates.md](./references/d-updates.md) for:

- mobile updates, routes

See [d-flags.md](./references/d-flags.md) for:

- flag evaluations and changes

See [d-build.md](./references/d-build.md) for:

- DSN, environment, build IDs

See [d-logs.md](./references/d-logs.md) for:

- logs, metrics, bridges

See [d-server.md](./references/d-server.md) for:

- web servers, runtimes

See [d-profile.md](./references/d-profile.md) for:

- profiling

See [d-mobile.md](./references/d-mobile.md) for:

- native and managed apps

See [d-ui.md](./references/d-ui.md) for:

- browser startup, UI, routes

See [d-gates.md](./references/d-gates.md) for:

- adapters, hooks, tests

See [d-replay.md](./references/d-replay.md) for:

- session recordings

See [d-frames.md](./references/d-frames.md) for:

- stack mapping

See [d-traces.md](./references/d-traces.md) for:

- sampling, headers, spans

See [d-feedback.md](./references/d-feedback.md) for:

- user feedback

See [d-verify.md](./references/d-verify.md) for:

- diagnostic changes or tests
