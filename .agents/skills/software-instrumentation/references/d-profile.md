# Profiling

## Browser coverage

Verify required profiling permissions on the served document before diagnosing missing profiles. Intermediaries can strip headers.

Treat supported browsers as a sample and avoid population-wide conclusions.

## Native coverage

Confirm engine support before expecting native profiles.

Prefer release builds because development settings can differ.

## Sampling and lifetime

Check actual lifecycle and sampling controls before selecting rates.

Prefer profiling alongside traces for open-ended latency questions and explicit start and stop for a suspect operation.

Sample well below full rate on real traffic because per-session cost is high.

Use production samples for aggregates by default. Local profiling supplies finer detail.
