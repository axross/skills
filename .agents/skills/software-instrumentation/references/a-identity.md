# Identity and sessions

## Device and person

A device ID lasts within its storage scope. A service can link earlier
anonymous activity and several devices through an authenticated account.
Never set the user ID for an anonymous visitor, even to a generated UUID,
device ID or session token. A false merge may be irreversible. Use only
the backend’s immutable non-PII analytics ID at authentication. Never send internal record IDs. Leave association off without an approved ID.
Prefer automatic device identity. Override it only when migrating from
another SDK with a recorded reason. Ensure both IDs meet ingestion requirements to avoid rejection.

## Account transitions

Identify on sign-up, sign-in and authenticated restore, preferably before
the first related event. On logout or account switch clear the user and
rotate the device ID before the next person's activity. Otherwise even a
cleared account can leave device history attached. Never reset for navigation,
backgrounding or token refresh. Those resets inflate counts. Treat later
identity mapping as backfill and never assume profile attributes follow.

## Counting sessions

Count inactivity windows. Neither a login nor a visit defines one. An event
after a gap longer than the timeout starts another. Prefer retaining an
existing 30-minute default unless the product documents why metrics should
change. Prefer supplying a session ID only for an external definition.
When supplying a start-time ID, use epoch milliseconds.

Decide and record whether to emit start and end events separately from
tracking sessions. Platform defaults can disagree. Never emit both automatic
and manual pairs because duplicates corrupt duration.

## Shared audiences

Use the same canonical backend-issued analytics ID across platforms. Prefer linking at
authentication on each because unlinked devices can count as separate people.
