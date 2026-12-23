# Scoped web styles

Use the component's existing mechanism or the project's primary one for new components. Scope rules so they can travel without affecting unrelated controls.

## Scope and precedence

Before adopting or changing this structure, check layers and scopes against supported browsers and record the choice. Put fallbacks outside dropped blocks. Choose another structure if support is insufficient because an entire component can lose styling.

Keep all component rules in the components layer since unlayered rules outrank layered ones. Scope them to the component class with zero specificity at the root so a single caller class can win. Never nest scopes. Sibling scopes can serve distinct roots such as loading and loaded controls. Use a consistent local name for scoped styles. Never target inside another component. Supply a caller class or shared token instead.

Use `@layer components` with `@scope` around the component class and `:where(:scope)` for the root so a caller class wins within the layer regardless of class order.

## Keyframes

Keep keyframes in the scope using them and prefix collision-prone names by component to avoid silent replacement. Extract a shared component instead of copying keyframes so reduced-motion treatment cannot drift.

Place `@keyframes` inside that component scope.

## Style context

Define context-dependent custom properties on the scoped root. Resolve to project tokens, permitted ratios, multipliers or fixed element dimensions, or approved geometry named for its purpose and confined to this component. This prevents local names hiding off-scale values.

Vary constituents such as brightness rather than rewriting an entire filter so other adjustments survive. Give cross-component properties distinct names and change both sides together. Prefer style queries for tiers or schemes shared among descendants and a root data attribute for a discrete local variant.

## Container sizing

Establish inline-size containment on the tier owner. Name it for queries targeting a particular ancestor and use container-relative units for its dimensions to avoid measuring another box. Never impose containment on an axis sized by the element's own contents since that removes the dependency.

Use `container: <name> / inline-size` and `cqi` or `cqw` for measurements against it.

## External controls

Use documented state attributes instead of duplicating library state. Avoid declarations that cannot beat inline styles. Override priority with important only for an otherwise unbeatable third-party inline declaration and annotate exactly which one and why. Never use it to settle local ordering since it obscures precedence.

The restricted override is `!important`.

## Scroll animation

Recheck browser interoperability and gate scroll timelines by a feature query testing scroll timeline support where required. Supply an intentional usable resting state. For animation on an ancestor of the scroller, name the timeline on the scroller and expose it to the ancestor through timeline scope. Verify the actual scroll relationship before anonymous use to prevent accidental viewport tracking. Prefer component prefixes to avoid collisions.

Use `@supports (animation-timeline: scroll())` for timeline uses under that support gap. Pair `scroll-timeline` with `timeline-scope` for ancestor consumers.

## Properties and units

Use logical properties for mirroring and inherited current color for vector strokes and fills tracking text. Prefer stretch over percentages to fill a parent and modern viewport units for moving browser chrome. Line or character units may track rhythm or column width. Where support calls for guarding a layout change, require a declaration feature test and usable base state so controls remain available.

Use `currentColor` for those SVG fills and strokes. Units such as `lh` and `ch` follow line and character measures.
