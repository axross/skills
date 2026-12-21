# Web route ownership

## Composition

Keep route entries thin. Compose and configure domain components at the route and keep their substance in the domain so moving a URL leaves dependencies intact. Follow existing placement conventions. Group domain components by responsibility in their domain. Never import another domain’s internals. Promote shared code for cross-domain reuse rather than coupling consumers to private organization.

## Review

Adding components, helpers or queries under routes against established domain placement is Minor, or Major if it duplicates an existing domain module.
