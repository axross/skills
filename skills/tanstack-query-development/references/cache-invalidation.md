# Cache Invalidation

Apply this reference when a write should make other data refetch, when choosing between invalidating and writing directly, or when reviewing a list that stays stale after a mutation.

## Invalidating the Collection List

A successful create changes the list for the user who owns the new collection. The [factory callback](./mutations.md#where-a-callback-belongs) invalidates the same key the [list component subscribes to](./consuming-queries.md#calling-the-factory):

```ts
export function getCollectionCreateMutationOptions(scope: CollectionListScope) {
  return mutationOptions({
    mutationKey: [...collectionsPath(scope.userId), "#create"],
    mutationFn: (input: CollectionInput): Promise<Collection> =>
      createCollection(scope, input),
    onSuccess: (_data, _variables, _onMutateResult, context) =>
      context.client.invalidateQueries({
        queryKey: getCollectionListQueryOptions(scope).queryKey,
        exact: true,
      }),
  });
}
```

[`invalidateQueries`](https://tanstack.com/query/latest/docs/framework/react/reference/classes/QueryClient#invalidatequeries) flags matching entries as stale and retains their data. By default it refetches active matches (at least one enabled observer) in the background. Inactive entries keep their data for the next eligible read. A query with only disabled observers or with a `staleTime: "static"` observer skips this refetch.

**Guidelines:**

- MUST invalidate or directly update the queries a write affects, in the mutation's success path.
- MUST target the key from the affected query's factory rather than retyping the array.
- SHOULD list the affected queries deliberately when reviewing a new mutation; the omission is invisible until a user reports stale data.

## Choosing the Scope

In the create example, `exact: true` selects only the unfiltered list. When a write changes known filtered or sorted lists too, invalidate each affected list factory key exactly. The [update mutation](./mutations.md#defining-a-write) combines exact matches for the list and the edited detail.

Dropping `exact` matches a prefix. With this [resource path](./query-keys.md#the-resource-path), the unfiltered list key also prefixes every filtered list, item, and nested record **for that user**. Use that prefix when all those entries are affected. For a variable set of affected lists where the prefix also matches unrelated details, narrow the filter with a `predicate`.

**Guidelines:**

- MUST choose the narrowest scope that still covers everything the write actually affected.
- SHOULD use `exact: true` where nested entries are genuinely unaffected, rather than accepting the prefix's reach by default.
- SHOULD reach for `predicate` only when the key shape cannot express the condition; a key that needs a predicate for a routine case is usually shaped wrong — see [query-keys.md](./query-keys.md).
- MUST NOT invalidate at the tenancy root as a shortcut for identifying what changed. It marks unrelated resources stale and refetches their eligible active queries.

## Holding the Mutation Until the Refetch Lands

The create factory returns the invalidation promise from `onSuccess`. The mutation stays `pending` while the mounted list refetches. The promise can settle without fresh data if no eligible query refetches, the refetch starts paused, or it fails with the default error handling. A form that may close as soon as the write succeeds can start invalidation in a block-bodied callback and leave the promise unreturned.

**Guidelines:**

- MUST return the invalidation promise where the triggering UI should stay pending until the refetch lands.
- SHOULD combine multiple invalidations with `Promise.all` rather than awaiting them in sequence.
- MUST NOT return the promise where the write should settle immediately and the refetch can land afterwards — a background sync, say; the choice is deliberate either way.

## Writing the Response In

A rename can return the complete collection while changing a name shown in the list. Use the response for the [detail entry for that user and slug](./mutations.md#defining-a-write), then refresh the list:

```ts
onSuccess: (data, _variables, _onMutateResult, { client }) => {
  client.setQueryData(detail.queryKey, data);
  return client.invalidateQueries({
    queryKey: getCollectionListQueryOptions(scope).queryKey,
    exact: true,
  });
},
```

This callback assumes one unfiltered list. If the rename changes filtered or sorted views too, [include those lists in the invalidation](#choosing-the-scope).

This is an optimization with a correctness cost: it trusts the response to be exactly what a fresh read would return. Where the server derives fields, applies defaults, or the record is shaped by another query's projection, the written value and the fetched one diverge silently.

Invalidation is the default. A direct write earns its place on a latency-critical path where the shapes are known to match.

Updates must be immutable — see [seeding-the-cache.md](./seeding-the-cache.md).

**Guidelines:**

- SHOULD prefer invalidation for correctness, and reserve a direct write for a latency-critical path where the response shape provably matches the query's.
- MUST update immutably, returning a new object rather than mutating what was read.
- SHOULD do both where it helps — write for immediacy, then invalidate so the authoritative value follows.

## Invalidate, Refetch, Reset, Remove

Four `QueryClient` methods overlap enough to be picked wrongly. Each is specified in the [`QueryClient` reference](https://tanstack.com/query/latest/docs/reference/QueryClient); what no page there states is which one a given situation calls for.

| Call                | Effect                                                       | Reach for it when                             |
| ------------------- | ------------------------------------------------------------ | --------------------------------------------- |
| `invalidateQueries` | marks stale, retains data, refetches eligible active matches | the default after a write                     |
| `refetchQueries`    | refetches eligible matches regardless of staleness           | a deliberate refresh, like pull-to-refresh    |
| `resetQueries`      | returns entries to their initial state, discarding data      | a form or wizard restarting from scratch      |
| `removeQueries`     | deletes entries outright, with no refetch                    | data that must not persist — a session ending |

`removeQueries` is the one with a privacy dimension: it is the only one that leaves nothing behind.

**Sign-out.** Clearing the session does not clear the cache. Entries stay resident until `gcTime` elapses — five minutes by default — so another account's data remains in memory after the user has signed out. With a tenancy root, one call removes exactly that tenant's entries; without one, `queryClient.clear()` is the blunt equivalent for a single-tenant app.

```ts
queryClient.removeQueries({ queryKey: userPath(userId) });
```

**Guidelines:**

- MUST remove a session's cache entries when it ends, rather than relying on garbage collection to expire them.
- MUST use `removeQueries` or `clear()` for that, not `invalidateQueries` — invalidation leaves the data resident and may refetch it.
- SHOULD target the tenancy prefix where the application has one, so a sign-out on a multi-account app does not evict another account's data.
- SHOULD use `refetchQueries` rather than `invalidateQueries` for an explicit user-initiated refresh, since it does not depend on staleness.

**Review checks:**

- A mutation that neither invalidates nor updates the queries it affects — **Major**, rising to **Critical** where the stale surface drives a further action.
- A hand-written key array in an invalidation — **Major**; it silently stops matching when the factory changes.
- Invalidation at the tenancy root after a single-record write — **Major**; it also invalidates unrelated resources.
- A dropped `return` on an invalidation whose UI depends on staying pending — **Minor**; the surface flickers through stale data.
- `setQueryData` from a response whose shape differs from the query's — **Major**; the divergence is silent until something reads the missing field.
- No cache eviction on sign-out — **Major**; another account's data stays readable in memory.
- `invalidateQueries` used to clear data at sign-out — **Major**; it can refetch with a token that is already gone.
