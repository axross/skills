# Web navigation

## Internal links

Use real router links for internal destinations to preserve client transitions, accessibility and middle click. Never nest anchors. Reserve plain anchors for external addresses, downloads, phone and email. Prefer checked literals with typed routes to catch renames.

## Programmatic navigation

Use the active router for events such as successful writes. Obtain it at render and request a fresh view from the handler. Preserve unaffected local state and scroll, remembering that cached reads may remain unchanged. Prefer redirecting at the server when possible to save a render and going back to dismiss without growing history.

## Prefetch

Prefer defaults except for expensive, rarely visited destinations or costly intermediaries where disabling individual links saves work. Count intermediary costs per prefetched link. Avoid disabling all prefetch for request count alone because shared layouts can reduce transferred bytes.

## Pending

Prefer local feedback for navigation that may exceed the project’s response budget so a link never looks dead. Read status inside the corresponding link since outside consumers miss it.

## Search inputs

Enclose every client-side URL search parameter read in its own pending boundary or a static page can switch entirely to client rendering. Prefer the smallest client leaf and server inputs for display-only values.

## History

Prefer typed routes in new apps to catch broken links. Prefer history updates observed by the router for filters or sorts that must avoid navigation. Never change routes through raw history since that bypasses loading.

## Shareable modals

For internal navigation intercept the destination into a parallel overlay slot with an empty default. Keep the direct route a complete page for sharing, refresh and crawling. Dismiss with Back so the underlying URL returns.

Using the wrong router is Critical. Ordinary internal anchors and uncontained client-side URL search parameter reads are Major. Hiding an overlay while retaining its address is Minor.
