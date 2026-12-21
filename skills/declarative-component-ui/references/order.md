# Style order

Apply a consistent semantic sequence across neighboring blocks and platforms so readers can find a responsibility and distinguish defaults from overrides.

## Declaration groups

Use this order on web and native, skipping unused groups. Never alphabetize since that scatters related decisions.

1. Position, offsets and stacking
2. Layout container, child alignment and gaps
3. Placement in parent, including flex and order
4. Size and constraints including aspect ratio
5. Margin and padding
6. Background and color
7. Borders and shape
8. Typography including wrapping and tabs
9. Overflow, clipping and line limits
10. Effects including transforms and blending
11. Transitions and animations
12. Interaction and reset including outline
13. Custom properties after all regular declarations
14. Nested conditions
15. Nested states and pseudo-selectors

A state unique to a tier may nest under that condition. Keep contextual placement, margin and size with callers and aspect ratio with the component to preserve root ownership.

## Composition order

Group each axis without interleaving. Apply base, size or shape, tone or intent, compound cases, transient state, animated styles, any folded caller touch input immediately before caller style, then caller style. Only a component-owned guard may follow, contributing disabled touch targeting only while hidden.

This makes ordinary static overrides readable. Animated values can outrank static ones and compete by update time. Separate conflicts from caller sizing and placement. Prefer declarative variants for closed axes over long conditional arrays, keeping this sequence for remaining entries.
