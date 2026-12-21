# Web route ownership

## Composition

Keep route entries thin. Compose and configure domain components at the route and keep their substance in the domain so moving a URL leaves dependencies intact. Follow existing placement conventions. Group domain components by responsibility in their domain. Never import another domain’s internals. Promote shared code for cross-domain reuse rather than coupling consumers to private organization.

## Shared controls

Separate reusable primitives from app infrastructure. Keep domain vocabulary and app configuration out of primitives to preserve portability. Prefer starting in the consuming domain. Never share in anticipation of reuse. Wait for a second importing domain even for helpers, hooks and formatters.

A design system overrides that wait for UI alone. Require contributor or convention documentation, agent instructions or a project skill naming its location, domain-neutral admission criteria and owner (person, team or role). A folder or lint rule alone leaves ownership unclear.

Place new or moved eligible controls and primitives with their own file and export there even for one consumer. Exclude private fragments. Keep entity and policy wrappers in their domain. Never import domain or route-local code into the tier because that couples all consumers to one feature.

## Review

Adding components, helpers or queries under routes against established domain placement is Minor, or Major if it duplicates an existing domain module.
