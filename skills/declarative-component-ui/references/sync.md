# Refreshing changed views

## After success

Invalidate or replace all affected results on success, using each read's defined key to reach the same display. Prefer listing affected views in review because omissions stay hidden until a return visit. Invalidation preserves content and marks it stale. Active eligible views can refresh now, inactive ones on their next eligible read.

## Reach

Choose the narrowest complete set. Target each affected list, including filtered and sorted variants, and changed details. Prefer exact matches when descendants are unaffected. Use a prefix when everything below changes and prefer predicates only when keys cannot express the set. Never use a tenant-wide shortcut because unrelated views would refresh.

## Pending controls

Return refresh work when the control must stay pending through refresh. Never hold settlement when the write should finish immediately. Prefer parallel refreshes to avoid added delay. Settlement alone cannot prove freshness if refresh was disabled, permanently frozen, otherwise ineligible, paused or failed.

## Replace or refresh

Prefer invalidation. Reserve direct replacement for urgent displays with proven equal shapes since derived fields or defaults can differ. Replace immutably so observers detect change. Prefer both where useful, replacing first then invalidating for authority. A rename can replace detail while still requiring list refresh.

## User actions

Prefer forcing an eligible read on explicit refresh regardless of age. Reset a restarted form to initial state. At session end remove all its entries immediately by tenant prefix where available, clearing all for a single tenant. Expiry leaves data accessible and invalidation can even fetch again.

Grade missed updates Major, Critical if stale data drives another action. Retyped keys, tenant-wide refresh for one record, incompatible replacement, missing eviction or invalidating to sign out are Major. Dropped pending work is Minor.
