# Adapting to environment

Separate input, preferences, output and direction from available component space so a surface can move between layouts.

## Media conditions

Declare each condition once at its highest applicable scope. Reserve viewport queries for environmental facts such as scheme, forced colors, pointer, hover, motion or print. Use container tiers for component layout because window width cannot tell how much space a parent supplied.

## Reduced motion

Provide a reduced branch for every animation and transition on both platforms, including loops, full-surface effects and every duplicate. Use the project's preference source and lifecycle. A startup snapshot alone cannot track later changes. Follow design for retained feedback. Without that guidance, show required targets immediately, make loops readable at rest and eliminate decorative movement.

Keep required targets outside keyframes and completion callbacks so bypassing interpolation cannot lose state. Loops have no final target. On native cancel every loop before assigning its specified static value. On web pair a component-scoped animation override with an explicit static style, such as full opacity for a pulsing label. Omit or explicitly reset owned decorative transforms and disable their return transitions, preserving layout and caller transforms on separate surfaces where necessary.

On web use `prefers-reduced-motion` and on native bypass spring and timing drivers altogether. On reused views clear owned animation values explicitly when omission would leave old motion in effect.

## Hover

Gate every web hover style on both hover capability and fine precision of the primary pointer. Any-device hover admits phones with paired mice and hover alone can admit touch with a stylus, causing sticky feedback. Give each interactive surface a visible alternative such as focus or press. Never communicate information only on hover. Prefer equivalent pressed feedback on native devices.

Use `@media (hover: hover) and (pointer: fine)` for `:hover`. Never substitute `any-hover`.

## Target size

Follow interaction design for sizing and dense grids. Size for touch whenever any pointer is coarse so touchscreen laptops qualify. Prefer a 24 by 24 CSS pixel web baseline and aim for 44 by 44 with coarse input for ordinary controls. Use platform recommendations in native units. Keep specification minima literal so scale changes cannot weaken them.

Verify both axes of the actual receiving shape after rounding and clipping. For [AA](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) fit an axis-aligned 24 by 24 CSS pixel square regardless of precision or verify a complete exception, including clearance from actual neighbors for spacing. [AAA](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html) uses 44 by 44 with separate exceptions and no spacing exception. Neither alone proves overall conformance. Prefer expanding the hit area when the visual must stay small and space permits.

Gate increased sizing with `@media (any-pointer: coarse)` so secondary coarse input counts too.

## Hit expansion

Offset web padding with exactly equal negative margin to preserve visual position. Prefer native press-area extension for independent controls with sufficient pitch and parent room. Verify effective reach under parent clipping and sibling priority. Extending press detection cannot repartition a custom pan gesture.

Use the project radius on the expanded region so feedback matches the design. Never overlap targets because invisible collisions cause wrong selections. Increase pitch or expand the editing view if a dense grid lacks room.

## Print

Prefer releasing scroll clipping for complete output and hiding scroll cues, fades and decorative overlays to save ink. Restrict these changes to print media to protect screen layouts.

Use `@media print` for this branch.

## Writing direction

Use logical web margins, padding, sizes, insets and borders, and align text to start or end so layouts mirror. Never mix physical and logical directions on one element. Use native start and end spacing even for safe areas. Physical properties are allowed without a logical equivalent or for intrinsically oriented graphics.

For example, use `margin-inline`, `padding-block`, `inline-size`, `inset-inline-start` and `text-align` with `start` or `end`.
