# Route tree

## Matching

Register routes under the routing root and provide a destination for / so cold launch works. Define each branch navigator in its layout, never inside a screen. Check recognized patterns because misspelled forms may become literal paths. Prefer sharing screens across groups only for genuinely shared stacks, with the layout reading the active branch.

## Moves

Delete obsolete registrations when moving or renaming a route because unused paths still resolve. Prefer names aligned with screen domains for traceability.

## Discovery

Where every child becomes a route, keep only layouts and mountable route entries there. Move even local subcomponents and all helpers, models, constants and tests to their domain so they never become destinations.

## Direct entry

Declare a fallback destination on each group layout reachable directly below its index so Back has somewhere to go. Check that the installed router recognizes it and recheck on upgrade because obsolete options may silently do nothing. Prefer verifying Back from a cold nested link since internal navigation can mask a missing fallback.

## Route checks

Enable generated route checks for more than a handful of routes where supported. Include the result in checking or paths can silently widen to arbitrary strings. Prefer regenerating after additions or renames before trusting diagnostics or their absence.
