# Reuse rendered output

## Scope

Verify output caching is active. Prefer the smallest component enclosing expensive work. Layouts and pages can cache independently, so cover both for a whole route. Never combine shared caching and publicly callable actions in one module or function because results can cross callers.

## Lifetime

Set a lifetime explicitly for every new cache so reviewers can see how long stale output may appear. Prefer named built-in profiles when suitable, otherwise a named custom profile over repeated settings. Choose by tolerated staleness ahead of computation cost.

## Audience

Never read cookies, headers or search inputs inside a shared render. Resolve outside and pass safe values such as a theme explicitly. Never pass pending request data into reuse because it can stall rendering. A draft flag may be read where preview rerenders per request without storing output. Prefer shared rendering for public variants. Prefer reserving per-viewer storage for a documented exception when explicit arguments cannot work. Keep personalized output out of shared caches to prevent disclosure.

## Identity

Account for build, renderer, serialized inputs and any captures. Define cached computations at module scope to avoid capturing unrelated values. Pass narrow arguments such as an article ID. Never key cached output by per-user or per-request values such as sessions, timestamps or nonces because reuse disappears. Use serializable inputs, checking support for dates and collections. Exclude class instances, functions, symbols and URL objects. Opaque children or slots may pass through only if unread by the cached body.

## After a write

Choose by what must appear and what the caller can invalidate. For immediate visibility, expire affected entries and wait for fresh output on next read. Background refresh with stale content is acceptable only where delay is allowed. Prefer shared dependency tags to cover every route. Specify expiry or a freshness profile explicitly. Path refresh can miss other views of the same data. Keep paths under trusted server control and never derive them from caller inputs, targeting one URL, matching pages or a whole layout subtree deliberately. Distinguish refreshing an open view now from marking it for the next visit. A router refresh from an action or client may keep underlying cached values.

## Timing

Invalidate every affected tag or path after success and before the write returns. Publishing changes detail, list and feed. Prefer entity and collection tags defined beside the reads so writers target the same entries.

## Review

Critical defects include request inputs inside shared output, combining caching with public actions and caller-controlled invalidation paths. Missing lifetimes, capturing enclosing component inputs, omitted invalidation and stale or router-only refresh where writers need immediate results are Major. Never depend on a hit for correctness because entries can disappear.
