# Experiment events

## Exposure

Assignment chooses a variant. Only exposure shows the user encountered it.
Record exposure at the actual encounter and use it for analysis. Where
built-in events exist, use them.
Never fire it on assignment or duplicate either built-in event. Counting
everyone assigned dilutes the effect across people who never saw the change.

## Variant

Prefer segmenting product events by the flag's assigned variant on the
profile. Copying it onto every event invites drift. Retire flags and their
properties when the experiment ends so stale dimensions do not accumulate.

## Event substitution

Never replace built-in exposure with a custom event for convenience.
That breaks the shared definition.

## Interpretation

Never infer the result from instrumentation alone. Prefer leaving design and
analysis to the experiment owner because significance needs separate evidence.
