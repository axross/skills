# Unexpected volume

## Estimate

Prefer estimating events per user before a change multiplies traffic.
One high-frequency path can dominate total volume.

## Hidden counts

Hiding changes visibility only. To stop ingestion, block events and accept
their loss. Include automatic interactions in estimates since they can
outnumber all explicit events.

## Device churn

Set the approved analytics ID at authentication. Never substitute a private record ID. Unlinked devices
can count separately until then. Expect totals to fall after linking and
never infer user loss from that drop. Never churn identity through launch
resets or accidental loss of device storage.

## Runaway releases

Check per-user counts before release and prefer alerts that catch spikes
within hours. Look for renders on scroll, identifiers in names and retry
storms. Give every retryable server event a stable deduplication key or
each attempt can count.

## Sampling

Prefer fixing over-emission first. Sampling discards evidence and leaves
the duplicate source in place.
