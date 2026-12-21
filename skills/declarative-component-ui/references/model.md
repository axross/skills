# Rendering changes

## Changes to reuse

Prefer changing the rendering and caching model separately after an upgrade so regressions have one cause.

## Prerendering

When rendering time grows with the data set, prefer checking for an unbounded set of generated pages first. Each added record can add another render.
