# Mobile event continuity

## Cold restart

Pending events and identity can persist independently. A memory queue loses
events despite a stable device. A memory identity can rotate while old events
still arrive.

On a fresh install without migration, use the same enabled storage on both
launches and automatic device identity. Start offline, record the initialized
device ID and emit one unique marker. Wait for writes and verify the marker
and ID in their respective stores. Kill the process. Relaunch offline with
the same project and app data. Compare device IDs. Reconnect, flush and check
the test stream for that original marker. Never emit it again. Send a distinct
control after restart to rule out failed delivery if the marker is missing.

## Storage availability

Verify persistence after changing native dependencies. A working development
build can silently fall back to memory when release packaging removes storage.

## Screen views

Never copy a web tracking plan unchanged. Emit screen views explicitly where
mobile has no automatic capture or navigation disappears from the journey.

## Session events

Decide explicitly whether to emit them and record the decision in the
cross-platform taxonomy. Prefer alignment across platforms or document
web-only session metrics. Silent differences bias comparisons.
