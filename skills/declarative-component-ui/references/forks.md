# Screen organization

## Ownership

Keep screens with their domains. Never import another domain’s internals behind its public surface because replacing the owner would break callers.

## Shared controls

Keep reusable primitives free of domain vocabulary and app configuration. Separate them from app-wide infrastructure to preserve portability.

## Platform variants

Provide a base implementation for resolvers that lack platform selection or fail explicitly when unsupported. Never render nothing by accident. Prefer commenting the difference at the variant and checking resolution in tests where the platform resolver may be absent.

## Initialization

Keep order-sensitive initialization together before the router mounts so screens cannot see half-ready state. Limit startup to initialization, excluding component definitions, route declarations and business logic.
