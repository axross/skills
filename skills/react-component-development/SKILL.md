---
name: react-component-development
description: Building or reviewing a React component on web or mobile native, including rendering loading, error, empty and loaded states or deciding whether logic belongs in a helper or a hook. For styling (CSS Modules, Unistyles, tokens), use React component styling. For server state, follow project conventions or TanStack Query. Framework behavior follows host conventions, and UI design owns interaction design, latency treatment and error copy. Covers composition, spread props, compound components, variant props, skeletons, retry, data-testid, testID, useEffect, where state lives, language preference and locale initialization, memoization, and lists that re-render or scroll badly (virtualize, FlatList).
user-invocable: false
---

# React Component Development

Use this capability whenever you write, review, or refactor a React component. It owns **how a component is built**: the files it occupies, the props contract it publishes, the logic it refuses to hold, where its state lives, what it re-renders, what it shows before its data arrives, how a test reaches into it, and when a list of them earns virtualization.

It does **not** own how a component looks. Design tokens, colour, typography, spacing, themes, container and media queries, adaptive rules, and the stylesheet's internal structure belong to a React component styling capability. The one place the two touch is the styling **prop** — a component's `className` or `style` is part of its props contract — so [styling-props.md](./references/styling-props.md) states that contract in full and marks itself as a deliberate twin of the styling capability's equivalent section.

The following boundaries keep this skill portable:

- **Server-state libraries are out of scope.** How queries, mutations, cache keys, and invalidation are organized follows the host project's own server-state conventions, or a TanStack Query development capability where the project uses that library. This skill stops at the boundary: a component consumes server state, it does not fetch.
- **Framework specifics are out of scope.** React Server Components, `"use client"`, Suspense streaming, framework caching directives, navigator wiring, and native-module concerns follow the host project's own framework conventions; safe-area styling belongs to the styling capability above.
- **Semantics and keyboard behaviour follow the design.** The high-fidelity UI design capability specifies the role and accessible name of each control, which artwork is decorative, and how focus moves. [Composition](./references/composition.md#icon-components) shows how to apply the specified role and name to the control and hide decorative artwork from assistive technology. [Testability](./references/testability.md) covers the implications for test hooks.

**The host project's existing convention always wins.** Every rule here names a default for a project that has not decided yet. Where the surrounding codebase, its linter, or its formatter already answers a question — barrel files, export syntax, `readonly` style, the styling mechanism, the virtualization library — match what is there and do not migrate the codebase toward this skill as a side effect of an unrelated change.

The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "MAY", and "OPTIONAL" in this document are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Composition

See [composition.md](./references/composition.md) for:

- naming a component file and deciding when a component earns its own directory
- grouping sub-components with their parent by cohesion
- choosing named versus default exports, and whether to add a barrel file
- building a compound component from flat, name-prefixed parts wired through a private context
- separating primitive components from domain-specific ones, and promoting a repeated pattern
- placing a domain-neutral UI component in a design-system tier the project declares, whatever its consumer count, and keeping a feature-specific wrapper with its feature
- letting a child used only by its owner, with a responsibility of its own, live in a sibling file
- choosing a component or callback for a control’s icon slot and a closed glyph selector for a drawing renderer

## Props Contract

See [props.md](./references/props.md) for:

- basing a props type on the rendered element and declaring an explicit return type
- destructuring props exactly one level deep and spreading the rest onto the root element
- ordering the spread so a consumer can still override what the component set
- naming handler props and their local handlers
- documenting a published terminal outcome's meaning, timing and multiplicity without prescribing callback-only APIs
- passing a whole model rather than flattened scalar fields
- expressing variants as closed string unions instead of boolean props
- supporting a controlled and an uncontrolled value from one component
- using `data-*` attributes as variant carriers, entity selectors, and third-party state hooks on web
- accepting and forwarding a ref

## Styling Props

See [styling-props.md](./references/styling-props.md) for:

- the contract every styled component owes its consumer: accept the styling prop, never drop it, merge it last, apart from the state-owned guard entry that follows it and contributes `pointerEvents` only while its state holds
- keeping a mounted but hidden pane from receiving touch input on mobile native, whatever `pointerEvents` a caller passes as a style key or a prop, by destructuring the prop and folding it into the style array
- composing class names on web, and which merge helper the host's styling mechanism implies
- merging styles on mobile native, and the array form a style runtime depends on
- deciding what a consumer may override versus what belongs behind a variant prop

## Logic Extraction

See [logic-extraction.md](./references/logic-extraction.md) for:

- keeping data fetching and persistence out of a component body
- reserving effects for synchronizing with something outside React, and what each misuse should have been instead
- choosing a helper for shared pure computation, a hook for reused logic that uses React state or effects, or a module-scope function for one caller's pure logic
- extracting a single component's effect into a named hook when its setup and cleanup exceed a few lines
- leaving a single-use presentational fragment unexported beside its only caller, and when an exclusive child may sit in a sibling file instead
- splitting a component across platform-forked files without duplicating its prop contract

## State Handling

See [state.md](./references/state.md) for:

- deciding where state lives, from its smallest owning component outward
- separating keep-mounted interaction sessions from mount lifetime, including stale exit completion after reopen
- sharing state through context by default, and what a context provider should expose
- using the host project's store library when it has one, and exposing narrow selector hooks
- resolving app-wide language preferences, with saved-preference precedence and protection from late initialization
- recognizing state that belongs to a server-state layer rather than to the component

## Memoization

See [memoization.md](./references/memoization.md) for:

- establishing whether the project auto-memoizes at build time before adding any by hand
- the narrow set of cases where `memo`, `useCallback`, and `useMemo` pay for themselves
- where a `memo` wrap goes, and why a comparator needs a closed props type before it can be checked
- why an unstable callback or object identity defeats a memoized child
- keeping a dependency list complete, and why an incomplete one returns stale values
- the nested-component-definition mistake that remounts a subtree regardless of memoization

## Loading, Empty, and Error Surfaces

See [component-states.md](./references/component-states.md) for:

- factoring the shared shape behind empty, error, and placeholder screens into one surface component
- wrapping that surface per feature so each keeps its own action control
- rendering a mapped failure and deciding whether to offer retry
- selecting pending, error, empty, and loaded branches under a shared root and identifying the active branch

## Testable Components

See [testability.md](./references/testability.md) for:

- placing a stable test hook on every element a test needs to reach
- naming hooks scope-relative by default, and when a flat runner forces globally unique ones
- naming distinct test hooks for state branches and their state-specific controls
- propagating a caller-supplied hook through the props spread, including to a loading fallback
- choosing the mocking seam so the component's real logic still runs under test
- letting accessibility props serve as locators where no test hook fits

## List Virtualization

See [virtualization.md](./references/virtualization.md) for:

- the item count at which a web list earns virtualization, and why that call goes to the human
- choosing a web virtualization library, and preferring one the project already installs
- deciding between a scroll container, a flat list, and a sectioned list on mobile native
- never nesting a virtualized list inside another scrolling container of the same orientation
- shaping a list component so the wrapper owns the container and the row stays separately testable
- memoizing rows, separators, and headers, and supplying an explicit key extractor

## Verifying a Component Change

A component change is verified by rendering it, not by the type-checker — which sees none of the branches, platforms, or pass-throughs these rules turn on. This section names the checks a component change earns; how the result is then reported — which of them ran, which were skipped, and what risk a skip leaves — belongs to a **software development capability** under its verification topic, which owns it for every kind of change.

**Guidelines:**

- MUST render every branch the component declares — loading, error, empty, and loaded — rather than only the one the happy path produces.
- MUST exercise both platforms when the change touches a platform-forked file; a fork that compiles proves nothing about the sibling.
- MUST confirm a caller-supplied test hook and styling prop actually reach the rendered root, since a dropped rest object type-checks and fails silently.
- SHOULD render a list at a realistic item count when the change touches list rendering, not with three fixture rows.
