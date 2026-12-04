---
name: tanstack-query-development
description: Writing or reviewing React code that reads or writes server state through TanStack Query v5, from subscribing to a cached list to refreshing it after a mutation. For component composition, props and local state use a React component development capability, and for framework routing and rendering use the matching app-framework capability. Triggers on "useQuery", "useMutation", "queryOptions", "queryKey", "staleTime", "invalidateQueries", "setQueryData", "optimistic update", "infinite scroll", "QueryClient", a stale list after a write, a colliding cache entry, or a refetch that fires too often or never.
user-invocable: false
---

# TanStack Query Development

Use this capability to define, consume, and review queries and mutations in the React adapter on web and React Native. **The host project's existing convention wins.** Follow its choices for factory layout, key structure, retries, and error reporting. The guidance here supplies defaults where the project has none.

The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "MAY", and "OPTIONAL" in this document are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Baseline and Scope

**TanStack Query v5 is the baseline**, verified against **5.101.4** on **2026-08-02** against the [React adapter's documentation](https://tanstack.com/query/latest/docs/framework/react/overview). React 18 and TypeScript 5.4 are the minimums. Types ship as **patch** releases rather than majors, so a project should pin the patch version and expect type changes between them.

**Version-sensitive claims name their version.** Behaviour has moved inside v5 — the mutation callback signatures gained an `onMutateResult` and a `context` argument, and `staleTime: 'static'`, `subscribed`, and `environmentManager` are all recent additions. Treat an unversioned claim about this library, here or anywhere else, as suspect and check it against the installed version's documentation.

## Boundaries

This skill stops where another capability owns the subject:

- **A component's own mechanics** — composition, props contracts, extracted hooks, state placement, memoization, loading and error surfaces, list virtualization, test-hook naming — belong to a React component development capability. This skill states only what a component owes a query it consumes.
- **CSS, design tokens, and themes** belong to a React component styling capability.
- **Framework routing, rendering, directives, route handlers, and on-device storage mechanisms** belong to the matching app-framework capability. Where one of those forbids hand-rolling a cache or requires a request to be cancelled on teardown, this skill supplies the mechanism and names that capability as owner of the trigger.
- **Log levels, capture semantics, breadcrumbs, and PII boundaries** belong to a software instrumentation capability. This skill owns only where a failure is caught, surfaced, and **declared** — see the `meta` channel in [error-handling.md](./references/error-handling.md) — not what a logger or error tracker does with it afterwards.
- **Assertion design, fixture quality, and coverage judgment** belong to unit-testing and quality-assurance capabilities. [testing.md](./references/testing.md) owns only what is specific to testing this library.

## Consuming a Query

See [consuming-queries.md](./references/consuming-queries.md) for:

- subscribing a component to an existing list with `useQuery` and the query factory
- keeping cached data visible during a refetch and choosing a first-load, waiting, or error state when there is no data
- narrowing subscriptions with `select`, avoiding rest destructuring, and choosing hook dependencies
- using Suspense when a component can delegate loading and errors to boundaries

## Server-State Boundary

See [server-state-boundary.md](./references/server-state-boundary.md) for:

- deciding whether a piece of data belongs to this layer, a store library, or a component
- recognizing a lifecycle or effect hook that looks like a query but is not one
- what remains in a global store once server state moves out of it

## Option Factories

See [option-factories.md](./references/option-factories.md) for:

- placing a query or mutation definition under its feature, and naming the file and the function
- returning one of the three option helpers, and why a bespoke wrapper hook is not an alternative
- keeping a factory a pure builder that calls no hook and starts no fetch
- deciding what a factory accepts as input, and what it reads at call time instead

## Query Keys

See [query-keys.md](./references/query-keys.md) for:

- putting the tenant at the root of a key when more than one can exist at a time
- shaping list and item paths, and encoding IDs that can contain the mutation action prefix
- placing filters, sorting, and pagination in the key
- deciding which inputs belong in the key and which deliberately stay out
- deriving every cache read and invalidation from the factory rather than retyping the array
- registering a project-wide key type

## Query Functions

See [query-functions.md](./references/query-functions.md) for:

- the promise contract, and the one return value that is treated as a failure
- making a transport that does not throw on an error response behave like one
- what the function receives, and reading a store or singleton without a hook
- threading the abort signal, cancelling manually, and where the teardown trigger is owned
- streaming a response that arrives in chunks

## Cache Lifetime

See [cache-lifetime.md](./references/cache-lifetime.md) for:

- the defaults that surprise a first-time reader, and which of them to change deliberately
- choosing a staleness window, including the two values that stop refetching entirely
- how long an unused entry survives, and how that interacts with staleness
- the three automatic refetch triggers and turning one down
- polling on a timer, adapting the interval, and stopping it
- what belongs on the shared client versus on one factory

## Fetch Orchestration

See [fetch-orchestration.md](./references/fetch-orchestration.md) for:

- gating a query on a condition, and the type-safe alternative to a boolean gate
- one query waiting on another, and why that is a cost rather than a pattern
- running a set of queries whose size changes between renders
- recognizing a request waterfall and the three ways to flatten one
- warming the cache ahead of a render, and which warming call returns data or throws

## Seeding the Cache

See [seeding-the-cache.md](./references/seeding-the-cache.md) for:

- choosing between data that is written to the cache and data that only stands in for it
- telling the cache how old the seed already is
- building a seed out of a list query a detail view is opening from
- writing a value directly when it is already in hand

## Paginated and Infinite Queries

See [paginated-and-infinite-queries.md](./references/paginated-and-infinite-queries.md) for:

- defining a page-walking query, and the property order its type inference depends on
- deciding there is no next page, and capping how many are retained
- driving "load more" from a list without racing the fetch already in flight
- flattening pages for rendering, and what a refetch costs once several are loaded
- keeping the previous page visible while a page-numbered query moves

## Mutations

See [mutations.md](./references/mutations.md) for:

- defining a write with a prefixed mutation key and typed variables
- choosing between `mutate` and `mutateAsync` when triggering the write
- reviewing a successful write for factory-owned cache updates and screen-owned navigation or feedback
- the callback signatures and the property order inference depends on
- clearing a finished mutation's state, and serializing writes that must not interleave

## Cache Invalidation

See [cache-invalidation.md](./references/cache-invalidation.md) for:

- refreshing a list after a successful write with the affected query factory's key
- matching one exact list, several filtered lists, or an entire resource prefix
- keeping a mutation pending while active queries refetch
- writing a response straight into the cache instead of refetching it
- choosing among invalidate, refetch, reset, and remove
- clearing a session's entries when it ends

## Optimistic Updates

See [optimistic-updates.md](./references/optimistic-updates.md) for:

- showing a pending write without touching the cache
- writing to the cache ahead of the server, and rolling back when it fails
- stopping an in-flight refetch from overwriting the optimistic value
- reaching a pending mutation from a component that did not fire it
- choosing between the two approaches

## Error Handling

See [error-handling.md](./references/error-handling.md) for:

- making a failure reach the query at all, and the callbacks v5 removed
- choosing one error channel per query and what each one suits
- resetting an error boundary so a failed query can be retried
- deciding what a mutation swallows and what it lets through
- keeping user-facing copy out of the data layer
- declaring a failure's reporting policy on the query itself
- setting a retry policy, and what must never be retried

## The Query Client

See [query-client.md](./references/query-client.md) for:

- creating exactly one client, and the two correct ways to hold it
- what belongs in the client's defaults versus on an individual factory
- reaching the client from inside a factory versus from inside a component
- setting defaults for a family of keys

## TypeScript

See [typescript.md](./references/typescript.md) for:

- where inference comes from, and the one function that has to be typed for it to work
- narrowing a result to get at its data
- typing the error, and narrowing a domain subclass at the call site
- registering project-wide types for errors, metadata, and keys
- the cache-read helper that infers and the one that does not

## Testing

See [testing.md](./references/testing.md) for:

- giving each test its own client, and the `retry: false` that keeps an error path from timing out
- what to mock, and the layer that must never be mocked
- asserting on an asynchronous result, and covering each state branch
- testing an option factory on its own
- exercising a page-walking query, and rendering a route that owns one

## Tooling and Versions

See [tooling-and-versions.md](./references/tooling-and-versions.md) for:

- the eight lint rules, each as a rule a reader can follow without the linter
- when `@tanstack/eslint-plugin-query` is worth installing, and why `mutation-property-order` stays a review check
- inspecting the cache while diagnosing, on web and elsewhere
- what changed on the way to v5, for a codebase arriving from v4
- reading documentation at the version actually installed

## React Native

See [react-native.md](./references/react-native.md) for:

- wiring focus and connectivity to `focusManager` and `onlineManager` on React Native
- refetching when a screen regains focus, and unsubscribing one that loses it
- fetching on a device whose network drops more often than a browser's

## Server Rendering

See [server-rendering.md](./references/server-rendering.md) for:

- scoping the query client per request when the host renders on a server or uses React Server Components
- the defaults that change when rendering starts on a server
- moving cache entries across the boundary, and what is excluded or redacted
- fetching in a server component and consuming the result in a client one
- where this skill stops and the app-framework capability takes over

## Offline Persistence

See [offline-persistence.md](./references/offline-persistence.md) for:

- choosing a network mode when reads or writes must continue offline
- writes that queue while offline and resume in order
- persisting the cache, restoring it, and rendering while a restore is in flight
- why persistence here is not the hand-rolled cache an app-framework capability forbids
- invalidating a persisted cache on release, and keeping one tenant's data out of another's session
