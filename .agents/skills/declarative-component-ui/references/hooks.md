# Testability

Make states observable from outside. Test practices govern assertion choice, waits and locator fallback order.

## Test identifiers

Give every test target a stable hook, including roots, controls and asserted content. Omit hooks with no test use. Prefer kebab-case unless project casing dictates otherwise. A common separator makes multiword hooks predictable. Derive from stable nonsensitive identifiers, never user data, so copy changes and reordering do not break tests or expose personal information.

## Naming

Follow existing conventions. Default to role names relative to each component with caller-supplied root scope so two instances remain distinguishable. When a runner cannot narrow by container, require globally unique hooks prefixed by owning surface, such as job-list-error.

## State branches

Give each exclusive state and state-specific control a distinct hook so a test can distinguish loading, error, empty and loaded and prove retry absent for terminal failure. Prefer a stable root hook to prove mounting separately.

## Propagation

Forward caller hooks through every wrapper to the root without overwriting them, since a layout change must not detach tests. Declare the input explicitly when deriving another identifier and forward both. Prefer appending `-loading` to the loaded hook to relate skeleton and content.

## Test doubles

Fake only the ultimate data-access function or beneath it. Keep intermediate queries, reactive readers, selectors and domain errors real to exercise mapping, classification and branching. Give each test its own client or cache to avoid cross-test hits. Prefer seeding store preconditions directly to isolate the tested interaction. Avoid import-time effects such as opening connections so tests control startup.

Use this deeper boundary even where ordinary unit tests fake the nearest collaborator. Here the intervening logic is part of the promise.

## Accessibility

When a test target cannot carry a hook, prefer its accessible role and name. Never insert meaningless test data into accessibility attributes since people hear them. Add a dedicated hook instead.
