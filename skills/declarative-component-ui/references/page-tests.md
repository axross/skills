# Rendered route checks

## Composition

Cover asynchronous server components that need a request renderer end to end, never by directly mounting in unit tests. Cover composed routes end to end whenever rendered outcomes matter. Prefer separate unit checks for plain logic, universal presentation and client components to isolate failures.

## State targets

Provide stable test hooks for every end-to-end target including every pending fallback. Give loading, failure, empty and loaded branches distinct hooks so a wait cannot falsely pass on empty. Match project naming and scope. Otherwise prefer adding `-loading` to the loaded hook for its fallback.

## Evidence

For rendering, bundling, environment or caching changes run end-to-end checks against a local production build before merge since development can hide differences. Prefer preview verification for invalidation. Wait for readiness signals and stub live external services at the network boundary for predictable results.

Direct unit rendering of request-dependent asynchronous components, missing or shared fallback hooks and development-only verification of caching, prerendering or inlining environment values into UI output are Major.
