# Offline continuity

## Waiting

Show a distinct paused state because no request is progressing. Keep local reads available offline and prefer local answers before network fallback.

## Pending edits

Preserve edit order in the displayed result because reversing two edits can restore an obsolete value. Queued work is still pending.

## Restoring a view

Gate rendering on restoration wherever false emptiness would flash. Ensure reads wait for restoration too, explicitly if the provider does not gate them. A late restoration can overwrite newer data.

## Compatibility

Never assume an older result still matches the view. Exclude incompatible shapes and identities before reuse to avoid displaying the wrong record.

## Session changes

Never carry one tenant's results into another session. Exclude ended sessions immediately. Prefer restoring only the current tenant's prefix where supported. Discard everything when tenant isolation is impossible.

## One copy

Never maintain a manual mirror of fetched values. It can drift independently of the displayed identity and refresh rules.

Grade indefinite pending spinners, restoration races without a provider gate and manual mirrors Major. No extra gate is required when reads already wait. False empty flashes where they matter are Minor. Cross-session exposure is Critical.
