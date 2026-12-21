# Metrics

Use for writing or reviewing metric emission. Alongside logs and traces, metrics show aggregates over time by a few labels, such as request rate, latency, error rate, queue depth and saturation. Substitute the project API (StatsD, OpenTelemetry metrics, a vendor SDK or tracker metrics) for `metrics.count(...)` and `metrics.distribution(...)`.

For feature use, funnel steps and conversions, follow [product events](./product-event-tracking.md). Their naming, identity and consent rules differ.

## What Earns a Metric

A dashboard showing the fraction of writes that fail can use a counter named `writes_total` with an `outcome` label limited to `success` and `failure`. Divide failed writes by all writes over the same interval.

To find out how far the 09:14 request got, use its permitted [log milestones](./logging.md). To decide whether the failure warrants an incident report, apply the [collection contract](./error-tracking.md#collection-contract). Neither question needs a request ID on the counter.

- SHOULD emit a metric for a health signal a dashboard or an alert watches continuously — request rate, latency, error rate, saturation.
- SHOULD prefer a counter or a duration over a log line for anything counted or aggregated, because rolling a metric up is cheap and re-deriving it from logs is not.
- SHOULD NOT emit a metric without a named dashboard panel or alert threshold. Unwatched series waste storage and attention.
- MUST NOT use a metric to record which individual user did what — that is a product event or a log line, and it is the fastest way to exhaust a cardinality budget.

## Types and Units

A counter misrepresents a falling value. A total duration cannot tell you how slow the slowest requests were.

| Instrument   | Records                          | Typical question                        |
| ------------ | -------------------------------- | --------------------------------------- |
| Counter      | A monotonically increasing total | How many, how often, at what rate       |
| Gauge        | A value that rises and falls     | How many right now — depth, size, usage |
| Distribution | A population of observations     | p50, p95, p99 — latency, payload size   |

- MUST choose a counter for a total that only increases, a gauge for a value that can decrease, and a distribution for anything a percentile is wanted from.
- MUST state the unit in the metric name or its declared unit field — `_seconds`, `_bytes`, `_total` — so nobody has to guess at a chart's axis.
- SHOULD record durations as distributions. Averaging application averages loses the weight of each group.
- SHOULD keep one unit per metric name across every emitter, since a series mixing milliseconds and seconds is silently wrong rather than visibly broken.

## Labels and Cardinality

Label cardinalities multiply. One apparently harmless identifier can create millions of series and overwhelm the backend.

> A route template — `/orders/:id` — is one series per route. A full URL — `/orders/8f21c…` — is one series per order, forever.

- MUST keep each label bounded and low-cardinality, e.g. route template, status class, region or enum.
- MUST NOT use a user id, session id, request id, full URL, email address, free-text value, or raw error message as a label.
- SHOULD decide a label's value set before emitting it, and treat an unbounded set as a signal that the data belongs in a log line or a trace instead.
- SHOULD keep the label set small and stable, because adding a label multiplies every existing series rather than adding one.

## Emitting Metrics Safely

Users wait for the operation. Metric emission must never block, throw into the caller or cause a request failure.

```typescript
// One wrapper — the vendor client is imported here and nowhere else.
export function recordDuration(
  name: MetricName,
  seconds: number,
  labels: Labels,
) {
  if (!metricsEnabled) return; // gated — no backend configured, or disabled for this environment
  try {
    metrics.distribution(name, seconds, labels);
  } catch {
    // A metrics backend outage must not surface as a request failure.
  }
}
```

- MUST emit metrics through one project wrapper rather than calling the vendor client from feature code, so the client is imported in exactly one module.
- MUST NOT let metric failures break user-facing work or throw into the caller.
- MUST gate emission behind a runtime flag so metrics stay inert where no backend is configured — local development, tests, and preview environments.
- SHOULD treat a metric name and its label keys as a stable contract, because renaming one breaks every dashboard panel and alert rule built on it.
- SHOULD emit from the narrowest place that knows the outcome — the boundary that just completed the work — rather than from a wrapper several layers away that has to infer it.
