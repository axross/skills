# First screen

## Before rendering

Put required pre-render setup in the entry, never a component effect. Follow app theme policy and installed styling guidance for explicit choices. Keep setup synchronous, fast and unable to throw since it precedes recovery UI. Prefer starting asynchronous work here and awaiting it at readiness to avoid blocking the first frame.

## Launch cover

Hold the splash at entry before automatic dismissal. Release exactly once after all prerequisites settle, including failure, so errors appear instead of a hang. Exclude work that can wait until after first paint and prefer bounding network waits to allow offline recovery.

## Readiness

Render nothing behind the splash until every first-screen dependency settles, including data readiness and required migrations. Partial trees mount too soon. Release in an effect keyed to combined readiness and render the tree or failure view. Prefer named conditions for diagnosis and startup recovery for failures. Report only with consent covering the failure class.

## Providers

Wrap consumers in their dependencies and create each provider value once outside rendering or in stable storage to avoid resetting caches or rerendering descendants. Prefer the gate inside providers it reads and above protected screens. Prefer local providers for branch needs to limit app-wide dependencies.

## Chrome

Set system bars and background in the root layout to prevent transition flicker. Enable edge-to-edge through configuration and account for every screen as bars may overlap content. Prefer matching the app surface to prevent a startup flash.
