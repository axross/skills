# Native and script reporting

## Launch and failures

Inspect native launch code, generated settings and cache recovery for each release platform. Keep native startup off when excluded or awaiting consent. Script guards can run too late.

Select native failure classes independently. Check transport, device context and offline storage even with crash handlers off.

Check actual termination coverage by default. Script capture alone misses native crashes, hangs and watchdog kills.

## Startup changes

Review generated native changes before committing. Check startup hooks separately because artifact uploads grant no runtime permission.

## Script frames

After changing frame resolution, prefer verifying an approved release frame. Identifier-only reports have none.

## Native frames

Check native symbol and mapping coverage independently of script frames. Distinguish platforms sharing release and path to prevent false matches.

## Automatic instrumentation

Allow root instrumentation only when every capture, interaction and timing effect fits. Otherwise render directly. Check cold and warm starts, slow or frozen frames, script stalls, initial and full display, requests and interaction trails.

Prefer excluding development traffic from spans to limit noise.

Check interaction names in release builds by default because minification can obscure them.

## Navigation

Enable matching navigation tracking only for approved route context and transactions.

Exclude forbidden parameters before capture or transmission as required. Server cleanup is too late.

Prefer verifying received names are patterns to avoid concrete paths.

## Missing signals

Check version-matched troubleshooting before assuming a new symptom. Look for mismatched artifacts or missing rejection handlers.

Act on startup warnings by default because they can reveal silent gaps.
