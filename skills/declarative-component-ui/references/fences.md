# Rendering isolation

## Boundaries

Distinguish exclusion from a runtime, entry into one, public invocation and output caching. Confusing them can expose private data.

## Private imports

Fence secret, database and internal service modules at their entry so client imports fail early. A fence provides no permission to expose results.

## Public references

Expose only needed actions. Prefer passing a callable reference from the server parent and isolate directly imported actions. Never combine public exposure with shared output caching because results can cross callers.

## Reads

Never expose a read repository to clients. Audit every exposed operation for intended access and independent authorization because callers can bypass controls. Prefer isolating actions from private reads.

## Output

Verify caching is enabled. Prefer ordinary shared output with explicit safe inputs resolved outside. Never read request values inside it because visitors may receive another’s view. Document exceptions such as private reuse where explicit inputs cannot work.

## Browser dependencies

Prefer fencing browser-only modules when server imports would fail obscurely. Exclusion alone cannot establish an interactive entry.

Exposed read collections, unguarded public calls, mixed exposure and caching or request inputs in shared output are Critical. Missing isolation on secret or database modules is Major.
