# Who owns the value?

## Shared results and edits

An external owner can change a value behind the screen's back. Represent its data as a keyed read, even once, and changes as writes. Shared database rows can need this even offline. Persistence alone changes nothing about who owns a theme.

Keep exactly one fetched copy in the cache. Never mirror it in a store or fetch into component state. For edits keep only local input, derive the view during render or submit a write. A copied record misses refreshes. Prefer computing other derived values at render too.

Prefer component state for app-owned values used by one subtree, such as a draft, and the project store for unrelated consumers.

## Effects

Ask who will read the result by key. Keep timers, launch gates, hydration and platform listeners in lifecycle logic even if asynchronous. A token renewal alone supplies no shared result. Still define cached reads and external writes separately even with a similar effect.

## Shared local state

Retain the store for session identity, preferences and temporary cross-screen state. Prefer replacing fetch-only slices with keyed reads. Pass store values as inputs or read them at execution, never duplicate them in the cache where they age independently.

In review, grade fetched data copied or loaded into a store or component despite available keyed reads, including effect fetches and editable copies, Major. An effect without a cached reader warrants no missing-read finding.
