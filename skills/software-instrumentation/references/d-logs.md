# Forwarding logs and metrics

## Destinations

Check automatic console trails and logger transports. Forward only approved messages and fields into permitted trails, otherwise disable that bridge.

Require explicit opt-in for independently searchable remote logs. Record what they add over existing storage, such as investigating runs without errors.

Before duplicating every line, record the deliberate choice and each destination's purpose because volume doubles.

Prefer one existing logger transport for both to avoid scattered decisions.

## Messages

Use a template helper for permitted interpolations to preserve grouping and searchable values. For example, allow `Retry {outcome}.` with `scheduled` or `exhausted` only under a grant for both. Otherwise emit `Retry decision recorded.` without the outcome attribute if the decision itself is permitted.

Apply content restrictions to text and attributes because both leave the application.

Prefer explicit severity mapping to prevent level drift.

Reserve the two highest remote levels (error and fatal) for incidents worth waking someone by default.

## Console

Check existing automatic capture before adding a bridge to avoid duplicating dependency output too.

Prefer warnings and errors alone to limit noise.

Prefer structured logging where available for field control.

## Metrics

Count occurrences such as `orders_created` by tier, gauge current values and use distributions for spreads such as `api_latency`. Declare units in unit metadata so consumers read milliseconds correctly.

Respect attribute budgets and check actual overflow behavior instead of assuming truncation.

Prefer setting universal dimensions once for consistency.

Apply content rules to names and attributes.

## Filtering

Scrub sensitive custom attributes separately for logs and metrics. Error filters miss both.

Prefer dropping noisy low-value entries before storage to limit costs.

Ensure both filters handle every input without throwing to protect delivery and surrounding work.

Prefer bounded flushing of permitted buffered items before short-lived contexts disappear.
