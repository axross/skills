# Starting with existing data

## Preview or result

Only a genuine complete result can seed the shared entry. A preview can look successful while the real result is outstanding. Keep approximate, partial or synthesized placeholders local so other readers cannot mistake them for fetched data. Prefer signaling visible differences and disabling controls needing completeness. Never seed across tenants or sessions.

## Age

Carry the original timestamp whenever data predates initialization. Never extend freshness to avoid immediate refresh because later results inherit that window too. Prefer lazy initialization for expensive seeds.

## List to detail

Read the list by its own definition's key to avoid drift. Use a complete matching record as real data and a summary only as a placeholder. Prefer skipping a seed older than the detail permits and fetching normally.

## Direct replacement

Replace immutably in exactly the expected shape, preserving page structure so readers detect changes and can continue scrolling. Prefer invalidation when correctness outweighs latency.

Grade cross-tenant seeds Critical. Incomplete or artificial shared results, inflated freshness and in-place edits are Major. Missing source timestamps are Minor, Major when stale content remains visible.
