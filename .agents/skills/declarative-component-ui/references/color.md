# Color and gamut

Pick colors by purpose so the same surface survives inverted lightness across appearances.

## Internal ramps

Define all thirteen named primitive constants per scheme for both light and dark inside the theme. Map constants to roles there so values cannot drift from comments. Components use only semantic roles or component aliases, never ramp indices. Generic paths combine color, group, scheme and slot, such as color.component.accent.rest.

Use the [Radix scale](https://www.radix-ui.com/colors/docs/palette-composition/understanding-the-scale) with an added extreme page background at zero, preferably pure white in light and black in dark. In order from zero use background.plain, background.app, background.subtle, component.rest, component.hovered, component.selected, border.subtle, border.interactive (including focus), border.hovered, solid.rest, solid.hovered, text.low and text.high. The component group covers generic control backgrounds. Take text steps 11 and 12 over step 2 of the same scale as the reference contrast pairing and verify other pairs against design targets.

Use `--color-<group>-<scheme>-<slot>` on web and the same grouping under native theme colors to keep role names predictable.

## Schemes

Define neutral for chrome and one accent for brand. Prefer destructive for irreversible or rejecting actions. Never introduce another brand or local hue. Preserve the scheme throughout an interaction to keep identity stable. Add text.onSolid per scheme since neither background text nor white necessarily works on solid fills.

## Domain colors and aliases

Name domain roles by category or data meaning, keeping keys stable across appearances. A card suit has no destructive action semantics even if the hue matches. Follow design for meaning and override points. Only introduce optional component aliases for stable overrides. Resolve them through semantic roles in theme definitions, never through primitives or literals. Keep domain values and alias mappings for both appearances there. Neither namespace needs generic ramps. A list card's fill may resolve to plain in light and subtle in dark without changing the caller.

## Alpha

Give each generic scheme a parallel thirteen-step alpha ramp, adding an Alpha slot suffix. Prefer these roles for planned translucency because a flat match depends on the ground. Never write literal translucent colors in components. A genuinely local web derivation may use relative color from a role. Use opaque backing when the ground must be controlled.

Resolve layers from the base up including filters, blending, paint alpha and group opacity, which also fades contents. Retain alpha until opaque. State compositing model and working space in calculations since authored syntax cannot establish renderer arithmetic. Independently composite emitted contextual colors over every intended ground without using the generating solver as oracle. Document match tolerance because exact matches may be impossible.

Separately verify readable content and required control information under design contrast practices or check resolved pairs against WCAG [text](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [nontext](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html) criteria and report unverifiable pairs.

Use `-alpha` on web. [Reference alpha colors](https://www.radix-ui.com/themes/docs/theme/color#alpha-colors) can reproduce solids on the reference ground alone. Group opacity fades the whole layer, unlike an individual paint's alpha.

## Choosing roles

Select by purpose, never a match in one appearance. Move rest through hover to selection within one tier and scheme. Repair an incorrect role or theme mapping when a consumer merely reassigns roles by appearance. Allow consumer appearance branches only for filtered or external imagery that cannot adapt and system primitives such as scheme declaration, selection and scrollbars defined once at root. Revisit any other case before branching to prevent duplicate maintenance.

## Wide gamut on web

Author in a wide format such as OKLCH or Display P3. Keep one project color space with consistent conversion across fallbacks to avoid hue shifts. Recheck [OKLCH](https://web-platform-dx.github.io/web-features-explorer/features/oklab/) and [color function](https://web-platform-dx.github.io/web-features-explorer/features/color-function/) support together. Make one decision for both while their profiles coincide. Supply sRGB exactly where a supported browser can reach the surface but cannot parse the format.

For custom properties gate every required enhancement with a syntax feature query because unsupported tokens can survive parsing. For direct properties you may put sRGB first followed by the richer color. Never substitute display gamut queries. Reserve those for deliberately different colors since browsers can map a single color to display capabilities. Prefer relative derivation from a role for contextual variants, preserving unrelated channels to avoid needless global tokens.

For `oklch()` and `color(display-p3 …)` test the protected declaration in `@supports`. Reserve `@media (color-gamut: p3)` for display enhancement.

## Native color

Author native themes in sRGB without assuming web functions or gamut queries. Prefer a recorded app-wide opt-in for wider color, never local component changes. Declare wider values deliberately and recheck contrast. Do not silently change shared values on another platform. Keep token shape identical to preserve usage across differing display capabilities.
