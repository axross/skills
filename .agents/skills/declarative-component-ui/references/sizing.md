# Responsive sizing

Scale type and rhythm continuously. Change structure in steps according to allocated space so a narrow panel on a large screen can stay compact.

## Fluid tokens

Interpolate type and rhythm spacing with a clamped slope between the original small-screen value and large-screen ceiling to preserve the design at both ends. Keep hairlines, borders, focus widths and offsets fixed for precise rendering. Keep fixed panel and column constraints constant and line-height ratios constant since they already scale with text.

For stronger large-screen hierarchy increase the heading slope relative to body text instead of adding a breakpoint. Prefer a character-relative column cap such as 80 characters so reading width tracks font size.

Use `clamp()` with floor, linear interpolation and ceiling to keep growth bounded.

## Units

Use logical viewport units for fluid tokens to match writing direction. Never resolve root tokens against containers since the component context is missing there. Measure component-relative lengths in container units. Use modern dynamic or small or large viewport units for full-screen sizing to account for mobile chrome. Prefer stretch to fill an axis and fall back to full percentages when necessary. Confirm definite parent block size before percentage height because indefinite sizing may resolve automatically.

For example, use `vi` or `vb` in fluid tokens, `cqi`, `cqb` or `cqw` within containers and `dvh`, `dvi`, `svh` or `lvh` for full viewport sizing. Fall back from `stretch` to `100%` where necessary.

## Tiering

Drive structural tiers from the surface's own container width. Declare one tier property at the container root and have descendants query its style so only one place knows the threshold. Name a specific ancestor unless nearest containment is unambiguous. Use one comparison form project-wide to keep breakpoints comparable. Prefer a small shared set of named tiers to give compact and wide consistent meanings.

## Breakpoints

Reserve breakpoints for structural changes such as a stack becoming a grid. Express amounts with fluid or proportional sizing to avoid unnecessary jumps. Declare one shared set across platforms separate from theme values and use it everywhere. Never hard-code or add local thresholds. Prefer documenting each transition so authors can choose consistently.

## Measuring native layout

Prefer intrinsic wrapping, flexibility and gaps when equivalent to avoid an extra render. When dimensions are needed measure allocated space on layout and preserve the caller's layout notification. Provide a defined first layout while unknown. Feed measurements into a dynamic style or compose a measured entry with a registered theme style. Apply caller styles afterward to preserve overrides. Never substitute screen breakpoints for component width unless the component always spans the screen. Prefer reserving device metrics for screen decisions since a panel can be narrower.
