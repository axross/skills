# Route titles

## Data-dependent titles

Prefer fixed values unless route data matters. Resolve route inputs first. Memoize shared page and title reads per request to avoid duplication. Return fallback titles for missing records and let the page signal absence. Never introduce request reads into otherwise static title generation because this changes rendering.

## Shared layout

Set the root base for absolute links so shared destinations resolve. Prefer a root title pattern to avoid repeating the site name.

## Theme

Prefer a theme color per supported scheme for consistent surrounding chrome.

## Review

Missing bases for shared or canonical links are Major. Repeated page and title reads are Minor.
