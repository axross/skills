# Controls that write

## Identify the action

For every write append a single prefixed action to its resource path so observers can distinguish an item named create from creation. Use the project's prefix or `#` and prefer an imperative like `#create`. Omit the ID for creation and include it for existing records. Observe exact actions by their defined key. Change definitions and filters together to keep pending indicators working.

## Submit

Pass extracted input, never the event. Prefer observing write state unless the caller must sequence on the result. Catch awaited failures so they cannot escape the screen. Prefer clearing stale results and errors when editing resumes after failure.

## Screen lifetime

Run operation-wide refresh, rollback and reporting first for every submission, even after unmount. Keep navigation, notifications and form resets at the invoking screen so other callers do not inherit them. Never rely on those effects for required work since on repeated submissions they may run only for the last call or disappear on navigation. Prefer rendering simple errors from state without extra callbacks.

## Completion

Keep required work in the operation's completion path and return its pending work so settlement waits. Screen effects may finish later. Check whether the rollback value is available. Operation success follows preparation, but screen success, failure and cleanup may lack rollback data if preparation never finished.

## Concurrent edits

Prefer sequencing conflicting edits to avoid displaying the wrong final value. Leave independent actions parallel by default. Never retry a non-idempotent submission since it can duplicate the effect.

Grade escaped awaited failures, operation-owned navigation or notifications, screen-only invalidation and missing keys needed for observation Major. Retrying a non-idempotent submission is Critical.
