# Build attribution

## Destination

Treat a missing reporting destination as disabled so the application can start.

## Environment

Only send an explicitly set, permitted environment key and value. Check serialized defaults even when omitted. Without the field, tier filtering is lost.

Derive it from approved build facts such as deployment tier to keep previews separate.

Prefer disabling development sends over downstream filtering to keep production evidence clean.

## Release

Suppress excluded release and distribution enrichment. Derive permitted versions from authoritative build or deployment IDs to trace regressions.

Prefer IDs resolving to source, such as commit hashes.

Decide session capture separately. Disable automatic sessions when excluded and report crash-free session rates as unavailable.

## Variants

Attach allowed variant identity when needed to distinguish platforms, updates or builds within a release. Disambiguate same-path release lookups.

Prefer artifact identity such as update ID or build number over manual counters to avoid drift.
