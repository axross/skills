# Screen organization

## Ownership

Keep screens with their domains. Never import another domain’s internals behind its public surface because replacing the owner would break callers.

## Shared controls

Separate reusable primitives from app infrastructure. Keep domain vocabulary and app configuration out of primitives to preserve portability. Prefer starting in the consuming domain. Never share in anticipation of reuse. Keep helpers, hooks and formatters local until a second domain imports them. Promote a component only when a second feature needs exactly the same thing or a third needs it at all. Earlier sharing can bind other features to the first caller’s assumptions.

A design system overrides that wait for UI alone. Require contributor or convention documentation, agent instructions or a project skill naming its location, domain-neutral admission criteria and owner (person, team or role). A folder or lint rule alone leaves ownership unclear.

Place new or moved eligible controls and primitives with their own file and export there even for one consumer. Exclude private fragments. Keep entity and policy wrappers in their domain. Never import domain or route-local code into the tier because that couples all consumers to one feature.

## Platform variants

Provide a base implementation for resolvers that lack platform selection or fail explicitly when unsupported. Never render nothing by accident. Prefer commenting the difference at the variant and checking resolution in tests where the platform resolver may be absent.

## Initialization

Keep order-sensitive initialization together before the router mounts so screens cannot see half-ready state. Limit startup to initialization, excluding component definitions, route declarations and business logic.
