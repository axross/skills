# Nested navigators

## Tabs

Use the implementation recommended in the installed version’s documentation and recheck its interface after upgrades. Native tabs can supply system appearance and accessibility. If they crash or misbehave on a supported platform, a portable fallback is acceptable. Comment the specific reason at the layout. Prefer fixed tabs to keep the route tree stable.

## History and headers

Give each tab with pushes its own stack layout to preserve independent history. Let inner stacks own screen headers and disable the tabs header when they do, or two headers appear. Prefer grouping screens under their tab so ownership is visible.

## Root

A persistent app root must contain only app providers, the root navigator and shared system chrome. Never fetch screen data or store screen state there because it can outlive the screen. Wrap consumers in their dependencies, outermost first. Put required pre-render style or compatibility imports first, before other imports, and reuse completed initialization. Prefer a named component for conditional navigation so the gate is visible.

## Authentication

Guard the entire protected subtree declaratively at the navigator, including chrome. Redirecting inside a screen can briefly mount protected content or leave privileged tabs visible. Hold the splash or show a neutral surface while authentication resolves to avoid flashing signed-out routes. Prefer one shared source of status so navigators agree.

## Modal and sheet screens

Declare these screens as routes with presentation options in the layout so links, history and gestures work. Set relevant options such as sheet stops and keep the screen usable when another platform ignores them. Prefer going back to dismiss so parent state cannot diverge from history.
