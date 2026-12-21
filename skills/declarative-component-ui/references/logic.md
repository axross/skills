# Extracting logic

Separate rendering from data access, reusable decisions and external synchronization so a component can run with supplied inputs.

## Data access

Keep reads and persistence behind a data layer. Never import database, mapping or raw network clients into components, or UI, routes or components into data access. Return parsed domain models so views need no schema checks. Prefer limiting the component to branch selection and delegating failure meaning to a helper.

## Effects

Reserve effects for synchronization with an external system. Return cleanup that precisely reverses every subscription, opened resource, timer and listener to prevent leaks. Derive values from inputs and state during render to avoid a stale first frame. Respond to actions in their handlers because an effect cannot recover the cause of a change. Route fetching through the project's server-state layer when present, never an effect there.

## Reusable logic

Extract pure logic at two component callers into a feature helper, shared across features when needed. Prefer keeping a single-use pure function beside its component and extracting when a second module needs it. Never wrap pure computations in reactive machinery just to group them.

At a second component caller, extract shared stateful logic or effects into a named feature-owned reactive abstraction so setup and cleanup agree. Prefer naming and extracting even a single effect once setup and cleanup exceed a few lines, making the synchronization apparent.

## Local parts

Keep a single-use fragment private to its caller unless it qualifies as an exclusive child under composition. At a second consuming module expose a named part with its owning group so consumers share one implementation. Keep routes and pages to options and composition of feature components to prevent routing from absorbing domain logic.

## Platform differences

Reserve separate implementations for differences beyond a variant or conditional style. Derive each from one base input contract and keep one public name to prevent drift at call sites. Prefer a safe universal rendering if resolution can fall through on another platform.
