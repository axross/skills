# Logic Extraction

Apply this reference when deciding where component logic belongs, including data access, pure transformations, synchronization with an external system, single-use children and platform forks.

## Keep Data Access Out of the Component

A component that reaches into the data layer directly scatters caching, validation, error handling, and logging across every call site that renders it. The same component then cannot be rendered in a test, a story, or a second screen without dragging that machinery along.

**Guidelines:**

- MUST NOT import a database client, an ORM, or a raw HTTP client into a component file; data access goes through the host project's data layer.
- MUST NOT let a data-access module import components, routing, or view libraries — the dependency runs one way.
- MUST return a parsed domain model from the data layer, not a raw row or an unvalidated response body, so the component never performs schema-shaped defensive checks.
- SHOULD keep a component's knowledge of loading and failure to _which branch to render_, delegating what a failure means to a helper (see [component-states.md](./component-states.md)).

## Effects

An effect is for synchronizing a component with something **outside React** — a subscription, a timer, a listener, an imperative browser or native API. Almost every other use has a simpler form that runs at the right time instead of one render too late.

The three that recur, and what each should have been:

| The effect…                          | Should be                                    |
| ------------------------------------ | -------------------------------------------- |
| computes a value from props or state | that value derived during render             |
| responds to something the user did   | logic in the event handler that did it       |
| fetches data                         | a call into the project's server-state layer |

**Guidelines:**

- MUST NOT use an effect to compute a value derivable from props or state during render; an effect writes the value a render too late, so the first paint shows a stale one.
- MUST NOT use an effect to react to a user action a handler can own — the handler knows which action fired, whereas an effect only sees that a value changed and cannot tell why.
- MUST NOT fetch in an effect where the host project has a server-state layer; route it there instead (see [state.md](./state.md)).
- MUST return a cleanup from any effect that subscribes, opens, times, or listens, and MUST make that cleanup undo exactly what the effect set up.

## Helpers, Hooks, and Module-Scope Functions

Whether the logic needs React and who uses it determine where it belongs.

| Example                                                           | Where it belongs                             | Reason                                                                  |
| ----------------------------------------------------------------- | -------------------------------------------- | ----------------------------------------------------------------------- |
| Two screens map a job-list failure to copy and retryability       | A helper module                              | Both can call and test the same pure function without React.            |
| Two components subscribe to job updates                           | A feature hook such as `useJobUpdates`       | Both need the same synchronization and cleanup.                         |
| One component formats a job label                                 | A module-scope function beside the component | Its only caller and the pure function can stay together.                |
| One component's subscription setup and cleanup exceed a few lines | A named hook such as `useJobUpdates`         | The component can name the synchronization even when it has one caller. |

Naming the literals an extraction surfaces is owned by the project's code-maintainability practices, and is not restated here.

**Guidelines:**

- MUST extract pure logic reused by two or more components into a helper module owned by the feature, or the shared location when features cross.
- MUST extract shared logic that uses React state or effects into a feature-owned hook named `use<Subject><Behavior>` once a second component needs it.
- SHOULD extract an effect into a named hook once its setup and cleanup exceed a few lines, even for a single caller.
- SHOULD keep a single-use pure function at module scope in the component's own file, below the component, rather than creating a helper module for one caller.
- MUST NOT wrap a pure function in a hook merely to place it; a hook that calls no React API is a helper with extra ceremony.
- SHOULD move a module-scope function into a helper module the moment a second file needs it.

## Route-Local and Single-Use Sub-Components

A presentational fragment used once — a glyph, a section wrapper, a row body — stays **unexported** in the file that uses it. Exporting it invites a second consumer to depend on a shape that was never designed for reuse, and moving it to its own file adds a hop for no benefit. A child with a props contract and state, effects, hook calls, or tests of its own is a component in its own right, and [Exclusive Children](./composition.md#exclusive-children) places it in a sibling file under its owner or, where a declared tier admits it, in that tier.

**Guidelines:**

- MUST leave a single-use sub-component unexported in its only caller's file, unless it is an exclusive child, which [composition.md](./composition.md#exclusive-children) places in a sibling file or, where a declared tier admits it, in that tier.
- MUST move it into the component directory as a named export the moment a second file needs it, applying the cohesion rules in [composition.md](./composition.md).
- SHOULD define an unexported sub-component below the component that uses it, so the file's primary export reads first.
- MUST keep a route or page module thin — screen options and composition of the owning feature's components — rather than accumulating feature logic there.

## Platform-Forked Files

When one component needs a genuinely different implementation per platform, fork the **file**, not the component's contract. The base file owns the prop contract; each platform file imports that contract rather than restating it, so the platforms cannot drift apart in their signatures.

**Example:**

```
linear-progress.tsx          # base: prop contract + universal fallback
linear-progress.ios.tsx      # imports the contract via ComponentProps<typeof …>
linear-progress.android.tsx
```

**Guidelines:**

- MUST let the base file define the prop contract, and derive each platform file's props from it rather than re-declaring them.
- MUST keep the exported component name identical across every fork, so call sites are platform-agnostic.
- MUST NOT fork a file for a difference a variant prop or a conditional style can express; forking is for a genuinely different implementation.
- SHOULD give the base file a safe universal rendering when the host bundler may resolve it on an unforked platform.
