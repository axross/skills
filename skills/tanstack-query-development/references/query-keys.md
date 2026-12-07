# Query Keys

Apply this reference when shaping a key, adding an input to a query, or reviewing whether a cache entry can collide with another. The key is the cache's identity; almost every cache defect is a key defect.

## The Shape of a Key

A key is an array, hashed deterministically. Object property order inside a key does not matter; **array position does**.

```ts
// Identical — object property order does not matter.
["todos", { status, page }];
["todos", { page, status }];

// Different — array position does.
["todos", status, page];
["todos", page, status];
```

The default hash uses JSON serialization. A valid `Date` serializes to its ISO string, so these keys share a cache entry:

```ts
const iso = "2026-01-01T00:00:00.000Z";
JSON.stringify(["items", new Date(iso)]); // '["items","2026-01-01T00:00:00.000Z"]'
JSON.stringify(["items", iso]); // '["items","2026-01-01T00:00:00.000Z"]'
```

Use `date.toISOString()` when the instant identifies the data. If the query can also look up arbitrary text, distinguish the two lookups with keys such as `["items", "instant", iso]` and `["items", "text", iso]`.

A plain `Map` stores its entries outside its enumerable object properties. Its entries disappear during serialization:

```ts
const open = new Map([["state", "open"]]);
const closed = new Map([["state", "closed"]]);
JSON.stringify(["items", open]); // '["items",{}]'
JSON.stringify(["items", closed]); // '["items",{}]'
```

For unordered `Map<string, string>` filters, sort the entry pairs by key and serialize the pairs to a single string. Equal filters then share a key regardless of insertion order, and changing a value changes the key. If entry order affects the result, serialize the pairs in their original order.

```ts
const entries = [...open].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
const queryKey = ["items", { filters: JSON.stringify(entries) }];
```

**Guidelines:**

- MUST make every key an array at the top level, containing only JSON-serializable values.
- MUST treat array position as significant and object property order as insignificant when reasoning about whether two keys match.
- MUST convert domain values such as `Date`, `Map`, `Set`, and class instances to primitives that preserve the distinctions the query uses.

## The Tenancy Root

When more than one account, session, server, or region can exist at a time, **the tenant identifier is the root of the key**, as a `[kind, id]` pair — not a filter object trailing the resource.

```ts
const userPath = (userId: string) =>
  ["users", encodeKeySegment(userId)] as const;
const collectionsPath = (userId: string) =>
  [...userPath(userId), "collections"] as const;
```

The same user prefix reaches the list, its detail queries and their nested records.

Putting the tenant in a trailing filter — `["collections", { userId }]` — still separates entries correctly, so nothing looks broken. What it loses is **reach**: no prefix selects one tenant's entries, so signing out cannot evict them in one call, and a per-tenant invalidation has to enumerate every resource kind.

A single-tenant application does not need the root, and adding one there is noise. The test is whether two tenants' data can be resident at the same time.

**Guidelines:**

- MUST place the tenant identifier at the root of the key as a `[kind, id]` pair whenever more than one tenant's data can be resident at once.
- MUST include every dimension of tenancy the deployment actually has — the account, and the server or region where those vary independently.
- MUST NOT express tenancy as a trailing filter object when a tenancy root applies; it forfeits prefix reach.
- SHOULD omit a tenancy root in a genuinely single-tenant application, and add it as part of the change that introduces a second tenant.
- MUST make the sign-out eviction in [cache-invalidation.md](./cache-invalidation.md) target that root prefix.

## The Resource Path

Beneath the tenancy root, a key mirrors the resource's path: alternating kind and identifier segments, nesting the way a URL does. A **list** ends at the kind and omits the identifier, which is what keeps a list and a single item from colliding.

Exclude the mutation prefix character (`#` by default) everywhere in controlled non-action values such as resource names. For uncontrolled strings such as user-generated IDs, share one encoder across query and mutation factories. Its output must exclude every reserved prefix character and preserve distinct inputs. With `#`, escape every `%` first so a literal `%23` stays distinct from an encoded `#`.

```ts
function encodeKeySegment(value: string) {
  return value.replaceAll("%", "%25").replaceAll("#", "%23");
}

const collectionPath = (userId: string, slug: string) =>
  [...collectionsPath(userId), encodeKeySegment(slug)] as const;

const item = collectionPath(userId, slug);
[...item, "records"]; // Nested list
[...item, "records", encodeKeySegment(recordId)]; // Nested item
[...collectionsPath(userId), { sort: "-createdAt" }]; // Filtered list
```

For example, `#create`, `##create`, `a#b` and `%23create` become `%23create`, `%23%23create`, `a%23b` and `%2523create`, respectively. The string IDs `"create"` and `"0"` pass through unchanged. Encode raw inputs once when constructing the key and pass their original values to the API.

Filters, sorting, and pagination go in a **single object** in the last position — never as loose positional segments, which are order-dependent and unreadable.

**Guidelines:**

- MUST shape the resource path as alternating kind and identifier segments, so a broader prefix invalidates everything nested beneath it.
- MUST end a list key at the resource kind, omitting the identifier.
- MUST express filters, sorting, and pagination as one trailing object rather than as separate positional segments.
- SHOULD keep identifier segments stable primitives — a slug, an id — and confine anything variable to the trailing object, since an unstable identifier explodes cache cardinality.

## What Goes In, and What Stays Out

Every input the `queryFn` reads that can **change what comes back** belongs in the key. An input that is missing merges two different reads into one entry, and the second caller silently gets the first one's data.

The converse matters just as much: a value the fetch needs but that does **not** identify the data stays out. An auth token is the canonical case — it authenticates the request, but a token refresh does not make the data different, and putting it in the key fragments the cache on every refresh.

**Guidelines:**

- MUST include every `queryFn` input that changes the result — an id, a filter field, a locale, a tenant — in the key.
- MUST NOT put a credential, token, or other rotating value in the key when it authenticates the request without identifying the data; read it at call time instead.
- MUST NOT include a value the `queryFn` never reads; it fragments the cache for nothing.

For the action segment appended to a mutation key, see [Defining a Write](./mutations.md#defining-a-write).

## Deriving the Key, Never Retyping It

The factory is the one place a key is written. Every cache read, write, and invalidation reads it back from there, which is what makes those calls type-safe and what stops a key from drifting out of sync with its factory.

```ts
queryClient.invalidateQueries({
  queryKey: getCollectionListQueryOptions(scope).queryKey,
});
queryClient.getQueryData(getCollectionListQueryOptions(scope).queryKey);
```

A project can also register a repository-wide key type, so every key is checked against one shape:

```ts
declare module "@tanstack/react-query" {
  interface Register {
    queryKey: ["users", string, ...ReadonlyArray<unknown>];
  }
}
```

**Guidelines:**

- MUST derive a key for `getQueryData`, `setQueryData`, `invalidateQueries`, or any filter from the factory rather than retyping the array.
- MUST NOT hand-write a key array at a call site; a typo produces a silent no-op, not an error.
- SHOULD register a project-wide `queryKey`/`mutationKey` type when the project wants every key to share a root shape.

**Review checks:**

- A `queryFn` input missing from the key — **Critical**; two different reads collide on one entry and the wrong data renders.
- Multi-tenant data with no tenancy root — **Major**; sign-out cannot evict in one call and a tenant switch can serve the previous tenant's entry.
- A token, session object, or other rotating credential in the key — **Major**; every refresh fragments the cache.
- A hand-written key array at a call site instead of the factory's — **Major**; it silently stops matching when the factory changes.
- A list key carrying the identifier of the item it lists — **Major**; the list and the item share one entry.
- Filters spread across positional segments rather than a trailing object — **Minor**.
- A raw domain value or a key encoding that loses a query-relevant distinction — **Major**; different reads can share one cache entry.
