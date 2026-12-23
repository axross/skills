# Layout integrations

## Failures

Never mistake redirects or missing outcomes for errors because ordinary navigation buries failures. A failing reporter must never break recovery.

## Navigation

Never let observers throw into transitions because tracking must not block navigation.

## External scripts

Choose loading explicitly. Never inline third-party scripts in the root layout because they block rendering. Prefer analytics after interaction becomes possible and optional work when idle. Reserve earlier loading for prerequisites and respect consent.

## Review

Failure views without a reporting path are Major. Reporting navigation as failure or blocking layout with raw third-party scripts is Minor.
