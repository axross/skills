# Feature flags

## Evaluations

Record only approved names and values when evaluation tracking is permitted. Missing observations leave correlations unknown.

Check even boolean values and names for sensitive cohort disclosure.

Never encode identifiers or segment membership in names.

## Coverage

Allow automatic reporting only if every evaluation fits, including library reads. Otherwise report approved reads explicitly or omit tracking.

Record manual evaluations at read time. Definitions cannot show exposure.

Prefer wrapping custom reads once to avoid gaps.

## Changes

Prefer recording changes alongside reads so a failure can be compared with a rollout time.

Document any change webhook and its configuration location because application code may show no evidence of it.
