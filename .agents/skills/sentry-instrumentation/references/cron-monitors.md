# Cron Monitors

Apply this reference when instrumenting a scheduled job so Sentry notices it failing, stalling, or not running at all.

Verified against `@sentry/nextjs` 10.69.0 and [Sentry's crons documentation](https://docs.sentry.io/platforms/javascript/guides/nextjs/crons/) on **2026-12-04**. Sentry documents SDK check-in setup for 7.51.1+. `withMonitor` requires 7.76.0+, and failure and recovery thresholds require 8.7.0+.

## Reporting a Job's Outcome

A scheduled monitor marks a run missed when its expected start check-in never arrives within the configured margin. A run that starts and exceeds the maximum runtime times out.

`Sentry.withMonitor(monitorSlug, runJob)` sends the start and reports `ok` when the callback returns or its promise resolves, and `error` when it throws or rejects. Return the job's promise for asynchronous work.

**Guidelines:**

- MUST send check-ins only when the collection contract permits monitoring that job. Error reporting has a separate grant. Report both start and outcome for a selected job.
- SHOULD use `withMonitor` when one callback exposes the job's outcome and its check-in calls cannot throw. Use manual check-ins if reporting can throw, the job returns a caught failure as a normal result, completion happens in another process, or the installed SDK offers only `captureCheckIn`.
- MUST pair manual check-ins. Save the ID returned by `Sentry.captureCheckIn({ monitorSlug, status: "in_progress" })`. At completion, call `Sentry.captureCheckIn({ monitorSlug, checkInId, status })` with the same slug and ID and a status of `"ok"` or `"error"` matching the job's actual outcome.
- MUST guard each manual report separately. Attempt the start, then run the job exactly once even if reporting threw. If the start returned an ID, attempt the matching completion in its own error handler. Return the job's original result or propagate its original error even if completion reporting throws.

## Describing the Schedule

Sentry needs the expected schedule to detect a missed run. Create the monitor in Sentry ahead of time, or pass its configuration as the third argument to `withMonitor` or the second argument to the initial `captureCheckIn`. Sentry creates or updates the monitor when it receives that check-in.

Set `schedule` to the job's crontab expression or interval. The monitor measures `checkinMargin` from the scheduled start and `maxRuntime` from the actual start, both in minutes.

**Guidelines:**

- MUST set the timezone explicitly rather than relying on a default.
- MUST set the maximum runtime above the job's realistic worst case, not its typical case, or a slow run alerts as a stuck one.
- SHOULD set `failureIssueThreshold` above one for a known-flaky dependency and `recoveryThreshold` to the number of consecutive successes needed to resolve the issue.
- MUST account for the per-monitor check-in rate limit when instrumenting a frequently-running job.

## The Hosting-Platform Shortcut

On Vercel, `@sentry/nextjs` 10.69.0 reads schedules from `vercel.json`. The `webpack.automaticVercelMonitors` option wraps Pages Router API routes on Webpack. The `_experimental.vercelCronsMonitoring` option supports Webpack or Turbopack and either router in the Node.js server runtime. [Vercel Cron Jobs setup](https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/pages-router/#vercel-cron-jobs-optional)

The span-based option matches the configured cron path to the request span's `next.route` exactly after stripping a trailing `/route` from that attribute. A schedule for `/api/jobs/daily` misses a span whose route is `/api/jobs/[name]`. Use automatic monitoring only when the collection contract permits check-ins for every job the option matches. If a matched job is outside that grant, leave the option off and instrument permitted jobs directly. For Edge handlers, unmatched paths, or spans that may be excluded or sampled out, select direct check-ins as the job’s only producer so sampled runs are counted once. [Route extraction](https://github.com/getsentry/sentry-javascript/blob/10.69.0/packages/nextjs/src/server/handleOnSpanStart.ts), [cron path matching](https://github.com/getsentry/sentry-javascript/blob/10.69.0/packages/nextjs/src/server/vercelCronsMonitoring.ts)

**Guidelines:**

- MUST check the installed SDK's automatic-monitor option against the application's bundler and router before relying on it.
- MUST verify monitors actually exist in Sentry after enabling it, rather than treating the option as evidence.
- SHOULD declare monitors in code where the shortcut does not apply, so the schedule lives beside the job.
