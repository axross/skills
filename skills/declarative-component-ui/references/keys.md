# Display identity

## Comparable values

Use ordered arrays of JSON values, ignoring object field order. Convert domain values to primitives without losing distinctions. An instant can serialize like text, so tag its ISO value when both lookups exist. Serialize map entries as pairs, sorted by key only when order is irrelevant, since plain serialization can collapse different maps to the same empty object.

## Audience

When multiple tenants can coexist, root every key in kind and ID pairs covering every independent account, session, server and region dimension. A trailing tenant filter cannot reach all of one tenant's views at sign-out. Evict by that root. Prefer omitting it for one tenant and adding it with the second.

## Resources

Alternate resource kind and ID down the hierarchy so a prefix reaches descendants. End a list path at its kind to avoid colliding with an item. Prefer stable primitive IDs. Put filters, sorting and page inputs in one trailing object to avoid positional ambiguity.

Exclude reserved action prefix characters throughout controlled non-action names. Share a collision-free encoder for uncontrolled strings across reads and writes. Exclude every reserved prefix character from its output. Encode once for identity only. With the default `#`, escape every `%` to `%25` before escaping each `#` to `%23`, keeping literal `%23` distinct.

## Inputs

Include every input changing the result, including locale. Exclude unused values and rotating credentials. Read authentication at execution since renewal alone changes no display.

## Reuse

Derive every read, write, filter and invalidation key from the operation definition. Never retype it at use sites where drift fails silently. Prefer a shared key type when a common root should be enforced.

Grade missing result inputs Critical. Missing tenant roots, rotating credentials, hand-written keys, item IDs on lists and raw or lossy domain values are Major. Positional filters are Minor.
