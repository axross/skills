# Browser rendering costs

## Client imports

Trace every runtime dependency of a new client entry to see what can ship. Stop at callable server references, which transfer only a handle. Prefer splitting mixed browser and shared code to avoid pulling both in.

## Server dependencies

Fence server modules at build time to prevent silent exposure. Fix imports reaching server code instead of masking resolution errors.

## Retention

Compare the affected route’s production client chunks with a baseline build before reporting a retention regression. Dynamic lookups or initialization effects can retain otherwise unused code.

## Deferred components

Prefer deferring heavy content below the fold, behind interaction or under a condition. Avoid splitting small pieces where an extra request costs more. Never omit primary or indexable content from the initial document because crawlers may miss it. Only opt out of server rendering at a client boundary. Reserve matching space while loading to prevent shifts.

## Automatic memoization

Check whether the compiler already memoizes before adding manual caching. Prefer removing old workarounds separately with measurements. Never rely on optimization to fix unstable context values or nested definitions because identity still changes.

## Review

A client dependency on server code or secrets is Critical. Hiding that with a resolution fallback or omitting indexable content from initial output is Major. Missing an above-fold fallback, measured unnecessary production client code on a changed route, or unmeasured manual memoization under automatic optimization is Minor.
