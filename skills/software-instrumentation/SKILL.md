---
name: software-instrumentation
description: Adding or reviewing logs, metrics, traces, errors or product events. Choose and verify telemetry across providers including Amplitude and Sentry. Security limits disclosure. Consult vendor docs for SDKs, releases and administration, framework docs for hooks and analysts for metric selection, funnel interpretation and experiment statistics. Covers log levels (`error` only without a dedicated tracker), label cardinality, error boundaries, breadcrumbs, consent, sampling, event naming, duplicates, identity, reset on logout and sessions.
user-invocable: false
---

# Software Instrumentation

Match cues. Recipes age.

Agree on scope. Releases, features, hooks grant nothing. Denied/unreadable opt-in bars remote capture, enqueue, send. Recover independently.

## Signals

See [logging.md](./references/logging.md) for:

- logger setup, progress/skips, levels, context, incidents without trackers

See [metrics.md](./references/metrics.md) for:

- health, rates/alerts, units, labels, emission

See [error-handling.md](./references/error-handling.md) for:

- catches, propagation, recovery, invalid optional/required state, causes, messages, boundaries, reporting owner/failure, export loss

See [error-tracking.md](./references/error-tracking.md) for:

- incidents, contracts, wrappers, destinations, serialization, PII, breadcrumbs, sampling, traces, service/module timing

See [product-event-tracking.md](./references/product-event-tracking.md) for:

- actions/outcomes, wrappers, schemas, names, fields, placement, consent, identity, sessions, tests, migration

## Analytics

Dedupe retries to count once. Clicks show intent.

See [a-audit.md](./references/a-audit.md) for:

- event audits, generated code

See [a-auto.md](./references/a-auto.md) for:

- autocapture, filters, plugins

See [a-web.md](./references/a-web.md) for:

- web sends, cookies, loaders, routes, attribution, vitals

See [a-volume.md](./references/a-volume.md) for:

- volume, bias, sampling, unlinked devices

See [a-repair.md](./references/a-repair.md) for:

- history repairs, removal

See [a-verify.md](./references/a-verify.md) for:

- delivery, domains, wrapper tests, releases

See [a-fields.md](./references/a-fields.md) for:

- payloads, profiles/groups, revenue, retries, batching/flush

See [a-flags.md](./references/a-flags.md) for:

- experiment assignment/exposure, variants

See [a-identity.md](./references/a-identity.md) for:

- sign-in/logout, device resets, sessions

See [a-start.md](./references/a-start.md) for:

- startup, environments, shared projects

See [a-consent.md](./references/a-consent.md) for:

- storage, consent, advertising IDs, IP, deletion

See [a-mobile.md](./references/a-mobile.md) for:

- mobile storage, sessions, restarts, screens

See [a-wrapper.md](./references/a-wrapper.md) for:

- client isolation, normalization, failures

See [a-server.md](./references/a-server.md) for:

- server identity, retries

See [a-replay.md](./references/a-replay.md) for:

- replay IDs, gaps, triggers

See [a-plan.md](./references/a-plan.md) for:

- plans, schemas, CI coverage

## Diagnostics

Recheck consent. Fields can come late.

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

- users, collection, content, scrubbing

See [d-delivery.md](./references/d-delivery.md) for:

- loss, offline queues, names

See [d-updates.md](./references/d-updates.md) for:

- mobile updates, routes

See [d-flags.md](./references/d-flags.md) for:

- flag evaluations, changes

See [d-build.md](./references/d-build.md) for:

- DSN, environment, build IDs

See [d-logs.md](./references/d-logs.md) for:

- logs, metrics, bridges

See [d-server.md](./references/d-server.md) for:

- web servers, runtimes

See [d-profile.md](./references/d-profile.md) for:

- profiling

See [d-mobile.md](./references/d-mobile.md) for:

- native/managed apps

See [d-ui.md](./references/d-ui.md) for:

- web startup, UI, routes, workers, shared pages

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

- changes, tests
