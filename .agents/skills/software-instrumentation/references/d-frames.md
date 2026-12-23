# Unresolved stacks

## Frame matching

Resolve frames only when permitted. Identifier-only events have none. Prefer testing an approved frame after build, upload or release changes because receipt alone proves little.

Prefer exact artifact IDs when available. Otherwise ensure deployed paths and release and variant IDs agree with the corresponding artifacts from one authoritative source.

## Per artifact

Check each intended production script artifact independently, including every update. A successful build cannot establish coverage.

## Native frames

Require matching native symbols and obfuscation mappings for approved resolution. Check separately from script maps because either can fail alone.
