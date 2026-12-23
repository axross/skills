# Tracing

## Sampling

After permission choose and explain a rate against traffic and quota. Full sampling may suit light traffic but exhaust a busy service's budget.

Never change rates incidentally. Lower volume can hide failures.

Prefer route-specific sampling when one endpoint needs a different rate.

Disable span and transaction production if excluded. Check each integration because sampling zero can still instrument requests.

## Propagation

Before adding web origins confirm receivers accept trace headers under cross-origin policy to prevent failed requests.

Never extend propagation to uncontrolled third parties. Headers can disclose identifiers and break requests.

Limit even mobile propagation to approved destinations. Disable manual and automatic injection if none qualify. Exercise ordinary requests and inspect outgoing headers even without transactions.

Check trace headers including `sentry-trace`, relevant `baggage` entries and enabled `traceparent` against policy. Preserve unrelated headers.

## Spans

Choose callback duration for scoped work, explicit completion across callbacks and detached timing for parallel work outside the current operation.

Name spans by operation for aggregation across call sites.

Attach permitted explanatory attributes such as batch size, count or cache outcome.

Never put user content in span names or attributes because it reaches shared aggregates.

Prefer work users await over every internal step to limit costs and review noise.

## Volume

Check what each category explains before dropping it. Remove routine noise such as polling, health checks and static assets instead of paying to sample them.

Prefer visible declarative exclusions by transaction name or span name or attribute over fragile filter code.

## Delivery

Keep default delivery unless buffering loses spans during specific long operations. Streaming can deliver completed spans before the root finishes.

Verify resulting structure before wider adoption because presentation can change.
