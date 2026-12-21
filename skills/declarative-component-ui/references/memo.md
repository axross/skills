# Memoization

A cache helps only if its inputs retain identity. A new function or object can defeat reuse even when its contents look identical.

## Check automatic optimization first

Determine whether the build memoizes automatically before adding any by hand. If enabled, require a measured gap and explain it in a comment. Flag existing manual work there as legacy rather than precedent, since it can mask missing dependencies. Prefer removing it in a separate verified change. Only if the regime remains genuinely unclear follow the surrounding file to avoid mixed conventions.

## What to memoize

For a slow view, first locate actual renders and prefer narrowing state ownership. Under manual optimization, memoize each repeated row in a long or virtualized list because cost grows with data size. Stabilize callbacks supplied to cached children, effect dependencies and virtualized rendering paths to avoid repeated work. Prefer caching collection derivations proportional to data size and literal objects or arrays passed to cached children. Never cache cheap scalar derivations where comparisons cost more.

## Where to apply it

Classify static input kinds once across the project. One computed instance makes that kind nonstatic everywhere. Stabilize arguments before wrapping. You may wrap at definition only for entirely static inputs. Otherwise wrap at the caller, including callbacks, objects, arrays, children, rendering slots and virtualized rows, because only callers know their actual arguments.

A custom comparison can replace every default check. Never compare an open contract by a boolean expression. Close the type at the caller and require a comparison record checked at compile time for every input including optional ones. List exclusions explicitly with comments identifying possible stale values and when they become visible. For example, ignoring a callback can leave a row invoking a previous selection after its dependencies change. Prefer computing the key list once outside the comparison to avoid repeated allocation. Expect separate records at multiple callers of a shared component since their contracts can differ.

## Correctness

Include every reactive read in the cache key. Never suppress completeness diagnostics for stability. Restructure or accept recomputation to avoid stale results. Prefer stable values at source over duplicate caches. Never define components during a parent render for use in its own tree since fresh types can remount descendants and erase state. A stable component lookup used elsewhere is fine.
