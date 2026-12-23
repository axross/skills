# Screen edges

## Clearance

Before applying insets, determine the edges actually reached. With both header and tab bar, clear only horizontal edges. Add top without the header and bottom without the bar. Full screen owns all four. Never double clearance supplied by headers, tabs or sheets. In scrolling views inset content and let the container extend under chrome to avoid a dead strip. Prefer reassessing after navigator changes and testing devices both with and without cutouts or home indicators, since zero can mask errors.

## Edge to edge

Enable drawing under system bars through app configuration, never by changing bars imperatively. Audit every existing screen because content can now be covered. Prefer one root bar style to avoid flicker.

## Insets in styles

When the style runtime supplies insets, use it inside styles instead of a separate context. Take the maximum of inset and gutter because clearance can be zero. Use logical start and end horizontally for mirroring.

## Without runtime insets

Follow the established mechanism without introducing a second convention. For context reads, mount the provider above every consumer and still take the larger of inset and gutter to preserve spacing.

## Wrong edge

Check that each inset matches its edge. Treat using the right inset for top padding as a defect and inspect siblings for copied errors. Prefer landscape checks because zero horizontal insets in portrait can hide the problem.
