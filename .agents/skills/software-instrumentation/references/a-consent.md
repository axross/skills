# Permission to identify visitors

## Before startup

If consent must precede cookies, defer startup until consent. Suppressing
events alone can still leave an identifier on the device.

## Returning visitors

Choose the model against project policy and prefer one decision point.
If a consent manager owns the grant, wire that decision explicitly.
Recheck on return because the stored grant may itself be unavailable.

## Persistence

When removing identity storage, state that each visit starts with a new
device ID and returning anonymous people cannot be counted reliably.
Prefer explicit categories for identity and campaign cookies in notices.

## Separate populations

If policy permits a separate non-identifying stream, put it in a separate
project from consented traffic. Never reuse user or device IDs between
them. A shared key makes the separation reversible.

## Derived location

Disable IP collection at source if location inference is forbidden.
Prefer stripping prohibited fields again at a trusted intermediary because
deletion after receipt comes too late.

## Platform identifiers

Prefer a vendor-scoped identifier such as IDFV or App Set ID when needed.
Never collect IDFA or Android Advertising ID for analytics or use any
advertising identifier as a user ID. These can link unrelated contexts.

## Deletion

Stop emissions for the user before deletion or the next event recreates
the profile. Delete stored records. Hiding or blocking leaves them intact.
Prefer excluding bots and internal traffic to avoid distorted counts.
Confirm retention and access limits with the data owner before relying on
them to protect identity history.
