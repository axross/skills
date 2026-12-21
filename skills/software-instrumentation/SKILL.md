---
name: software-instrumentation
description: Adding/checking telemetry (Amplitude, Sentry, lost events). Security limits disclosure. Vendors own SDKs/releases/admin, frameworks hooks, analysts KPIs/funnels/stats. Cover all relevant questions. One log root, module children, error only without a tracker. Warn on actionable skips. Log Started/Completed. Metrics use low-cardinality labels, one gated nonblocking nonthrowing wrapper. One analytics SDK module types events, normalizes names/keys, gates init on consent, resets on logout. Errors reach root. No secrets/PII in error context.
user-invocable: false
---

# Software Instrumentation

Pick signals/scope. Releases/features/hooks grant nothing. Denied/unreadable opt-in bars remote capture/queue/send. Recover separately. Reporter failure can break requests.

## Signals

See [logging.md](./references/logging.md) for:

- setup, progress/skips, info/warn/debug/error, structured context objects, no tracker

See [metrics.md](./references/metrics.md) for:

- health, rates/alerts, counter/gauge/distribution, units, labels, emission

See [recovery.md](./references/recovery.md) for:

- catch/boundary owner reports if allowed before recovery/rethrow, quiet optional defaults vs corruption, safe causes/messages, isolate report errors, drop unsafe data, flag export loss

See [tracker.md](./references/tracker.md) for:

- incidents, contracts, one wrapper, sinks, serialization, PII, breadcrumbs, sampling, service/module traces

See [events.md](./references/events.md) for:

- actions/outcomes, wrappers, schemas, names/fields, placement, consent, identity, sessions, tests, migration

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

- fix/remove history

See [a-verify.md](./references/a-verify.md) for:

- delivery, domains, wrapper tests, releases

See [a-fields.md](./references/a-fields.md) for:

- payloads, profiles/groups, revenue, retries, batch/flush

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

Recheck consent. Fields may lag.

See [d-access.md](./references/d-access.md) for:

- incident access

See [d-ai.md](./references/d-ai.md) for:

- model/agent spans, prompts

See [d-capture.md](./references/d-capture.md) for:

- reports, scopes, filters, grouping, flush

See [d-consent.md](./references/d-consent.md) for:

- opt-in, startup/withdrawal, policies

See [d-jobs.md](./references/d-jobs.md) for:

- scheduled jobs

See [d-data.md](./references/d-data.md) for:

- users, collection, content, scrubbing

See [d-delivery.md](./references/d-delivery.md) for:

- loss, offline queues, names

See [d-updates.md](./references/d-updates.md) for:

- mobile updates, routes

See [d-flags.md](./references/d-flags.md) for:

- flag reads/changes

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

- session replays

See [d-frames.md](./references/d-frames.md) for:

- stack mapping

See [d-traces.md](./references/d-traces.md) for:

- sampling, headers, spans

See [d-feedback.md](./references/d-feedback.md) for:

- user feedback

See [d-verify.md](./references/d-verify.md) for:

- changes, tests
