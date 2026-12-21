# Checking displayed results

## Checks without tooling

Check even without automation. Include every result-changing input in identity and reuse the defined key. Reject missing returns, caches rebuilt in render, rest bindings reading all fields and dependencies on unstable result objects. They hide failures or cause incorrect reuse and unnecessary renders. Check manually when tools miss these cases. Missing identity inputs or results and render-time cache construction are Critical. Retyped keys and whole-result dependencies are Major. Rest bindings are Minor, Major with visible churn. Prefer retaining subscription checks unless the project deliberately controls which fields trigger renders.

## Inspect a stale display

Prefer inspecting actual keys, states and observers before inferring from code. Duplicate entries suggest unstable identity or missing tenant scope. No observers can mean mismatched keys. A pause suggests missing connectivity events. Repeated refresh suggests remounts coupled with immediate expiry.
