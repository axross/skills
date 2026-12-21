# Result contract

## Absence

Require a defined result or an explicit failure. Use an explicit empty value such as null for successful absence. Missing returns and errors disguised as empty results make the wrong branch render.

## Rejected reads

Keep failed responses out of successful views. Prefer a domain error carrying enough information for the screen to distinguish failures.

## Context

Prefer keeping static reporting information outside identity. It changes no displayed data.

## Superseded results

Respect teardown requirements. Account for whether leaving a screen allows its result to populate a later visit or restores the previous view. Cancellation can restore prior data silently. Never depend on unsupported cancellation under suspension. Stop competing refreshes before writing speculative data or late arrivals can replace the preview.

## Progressive results

Prefer deriving streamed content from one shared result. Distinguish the first usable chunk from completion. Choose deliberately whether refresh clears and restarts, appends or replaces on completion so content is not lost by accident.

Grade absent returns, failed responses displayed as success and failures returned as empty Critical.
