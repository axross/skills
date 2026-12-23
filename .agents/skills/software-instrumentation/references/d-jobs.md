# Scheduled jobs

## Real outcome

Report start and outcome only for approved jobs. Error capture needs separate permission. A missing start differs from a stalled run.

Prefer automatic reporting for one callback exposing the outcome with nonthrowing check-ins. Return asynchronous work's promise. Use manual reports if reporting can throw, a normal return carries failure, completion occurs elsewhere or automation is unavailable.

Pair manual start and completion by job and returned run ID with actual success or failure.

Guard each report separately. Attempt start, run exactly once even if reporting fails, then attempt completion if an ID exists. Preserve the original result or exception regardless of reporting failures.

## Schedule

Specify schedule or interval and explicit timezone so misses have a stable baseline. Measure grace from scheduled start and timeout from actual start.

Set timeout above realistic worst case to prevent false alarms.

Prefer multiple failures before alerting on flaky dependencies and set consecutive successes for recovery.

Account for check-in limits on frequent jobs to avoid apparent misses.

## Automatic coverage

Use automatic monitoring only if every matched job is permitted. Otherwise disable it and cover permitted jobs directly. For unmatched routes or potentially sampled or excluded spans use direct reporting alone to avoid gaps and duplicates.

Check actual runtime coverage and verify monitors exist. Configuration can silently miss a parameterized route.

Prefer keeping explicit schedules beside jobs when automation cannot cover them.
