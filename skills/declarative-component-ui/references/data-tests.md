# Testing fetched views

## Isolation

Use a fresh view cache per test so another case cannot supply its result. Disable retries there and override explicit retries on failure cases so delays cannot mask the outcome.

## Keep display logic real

Provide the real cache. Stub only the underlying dependency, never inject state into read, write or cache operations since that skips identity and selection. Prefer per-test data and real domain errors to exercise type-based mapping.

## Outcomes

Wait for observable results. Prefer separate loading, failure, empty and populated checks. Hold loading with an unresolved operation by default so the assertion cannot race completion. Prefer visible outcomes over internal flags.

## Identity

Prefer directly checking nontrivial keys including tenant scope since missed inputs break distant views. Never just repeat a mocked return. Prefer exercising actual behavior through the screen or operation with its dependency stubbed.

## Pages and routes

Vary fixtures by page. Check the first page, append and verify accumulation, preferably as flattened visible rows to distinguish duplication. When a router mounts its own tree wrap the route inside its mapping with the provider so it actually reaches the screen.

Grade state injection, shared caches and retries left active in failure cases Major. Repeating mocks or missing loading, empty or failure tests on a four-state view is Minor.
