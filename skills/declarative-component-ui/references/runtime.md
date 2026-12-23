# Runtime inputs

## Rendering changes

Separate changes to rendering, caching or compilation behavior for dedicated review. Hiding one in unrelated feature work is Major because it can change every route. Never expose secrets to the client through configuration.

## Private values

Keep private configuration isolated from public values by a server boundary. Fail closed for missing security settings because a permissive default can expose protected pages.

## Runtime variation

Resolve changing inputs at runtime before use. Never read them in cached rendering because the first value freezes. Missing the runtime boundary is Major.

## Disclosure

A runtime guard may reject accidental private transfers. Publishing secrets or defaulting to permissive access is Critical.
