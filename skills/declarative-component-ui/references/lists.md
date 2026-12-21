# List virtualization

Window data-driven collections only when bounded rendering justifies the extra measurement, scroll restoration, keyboard and accessibility work.

## Web threshold

Never virtualize any web list whose length the design fixes, even above 100 items, because its size is bounded. For data-driven lists render directly until they can exceed 100 rows overall without pagination or per page with pagination. Then ask the human before introducing virtualization. Give expected count, cost of leaving it and proposed library since dependencies and navigation behavior change. Prefer including per-row cost and paging or windowing the data first when supported since fewer records save more work.

Until the human decides, leave virtualization unintroduced. At exactly 100 rendered items the threshold has not been crossed.

### Web library

Reuse an installed virtualizer to avoid conflicting scroll behavior. Otherwise prefer evaluating a headless option such as TanStack Virtual first for markup flexibility. Weigh alternatives before admitting a dependency and check current documentation before coding because interfaces change. Keep rows independent for plain rendering in tests.

Apply project supply-chain and change practices before introducing a dependency.

## Mobile lists

Use a plain scroll container for design-bounded content and a flat virtualized list for unbounded data so recycling scales with actual need. For groups prefer suitable built-in sections. Only when unsuitable may you use typed header and item rows, retaining each item's group, stable header and item keys across reorderings, accessible headings before their items, designed sticky or scrolling behavior and independent item recycling.

For example, a team of contacts in one cell defeats per-contact recycling. Bold text alone loses heading navigation. Prefer deriving and caching sections in the list to avoid repeated grouping. Measure representative groups before claiming a speed advantage.

### Native implementation

Default to platform lists. For new lists use the project's installed third-party choice matching comparable lists. Leave existing platform lists alone unless migrating them is the task. Prefer proposing an alternative to the human only for measured underperformance on a specific list since recycling and restoration can change together.

## Nesting

Never put a virtualized list inside another scroller on the same axis. Unbounded measurement can defeat recycling and gestures compete. Restructure even on a runtime warning, never suppress it. Flatten, use header and footer slots or represent groups as sections. Opposite axes may nest.

## List structure

Let a wrapper own the container, content styling and grouping. Expose rows separately for isolated tests. Let the screen supply rendering so it controls navigation and presses. Extract keys explicitly from stable item IDs, optionally combined with index but never index alone since reorder can transfer row state.

Check automatic optimization first. In manual mode memoize rows, separators and section headers to limit scroll work. Never define a component inside the rendering callback because a fresh type remounts rows. Prefer forwarding underlying list inputs to allow scroll and refresh controls, and selecting empty alongside other view states so a blank list cannot hide a missing branch.
