# Screen lifetime

## Session fallback

Validate saved identity on read. Clear invalid entries and fall back to signed out to prevent a launch crash.

## Launch data

Hold first-screen readiness until required migration finishes so queries never see an outdated schema.

## Departure and disconnection

Cancel the departing screen’s in-flight requests when it goes away so late results cannot overwrite another view. Prefer defining each offline outcome explicitly, such as eligible cached content, an empty view or an error, to avoid spinning forever.
