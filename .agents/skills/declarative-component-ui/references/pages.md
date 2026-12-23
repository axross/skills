# Paging

## Page sequence

Keep pages and their inputs together under one identity. Specify the starting input and how to find the next. Signal exhaustion with a distinct absent value so zero or an empty cursor still works. Prefer limiting long sequences and provide backward traversal with a limit to recover discarded pages.

## Load more

Bind appends to scrolling or a button, never every render. Automatically append only with a next page and no fetch underway to prevent gaps and duplicates. Prefer distinct footer and refresh indicators because they affect different rows.

## Rendering and refresh

Flatten at render and identify rows by record, never by position since insertion shifts indices. Preserve equally long page and input arrays on direct updates. Prefer bounding long histories because refreshing from the first retained page sequentially avoids stale cursors but costs one read per page.

## Numbered pages

Give each page or cursor its own key. Prefer the previous page as a temporary placeholder within the same audience to avoid flashing. Disable forward navigation while showing it because the next result is unknown. Prefer one growing sequence for append interactions and separate pages for direct jumps.

Grade unguarded automatic appends, losing valid falsy cursors, positional row keys and dropping or misaligning page inputs Major. Missing previous-page placeholders or unbounded long sequences are Minor, raising the latter to Major for expensive sequential refresh on slow or metered connections.
