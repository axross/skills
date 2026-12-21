# State ownership

Choose the shortest lifetime and narrowest subscription that reflect who needs a value.

## Placement

Take the first fit for client state. Start in the smallest component serving itself and its children. Lift only for a real sibling need. For rare changes shared within a subtree, provide context at its root. For app-wide sharing use the existing store library with feature ownership, otherwise app-root context. Never add a parallel store or introduce a library where local state and context suffice as the default. Keep server copies in the server-state layer. Never store derivable values because copies drift.

## Local state

Keep drafts, expansion and open flags in the control owner. Prefer placing each beside its update handler so its transitions are visible. Never extend lifetime into a shared store to avoid passing one input.

### Sessions across openings

Define what starts, replaces and ends each interaction independently of mount lifetime. Associate deferred completion with its own session. If A closes, B opens and starts closing, A's late exit must neither clear B's draft nor finish B or report its result. A closing flag alone cannot distinguish them.

Define whether superseded outcomes are reported or discarded and how competing submit, dismiss and repeated close requests avoid duplicate or contradictory outcomes. Prefer verifying rapid reopen and both submit and dismiss orders through caller-visible results, including old completion with the new session both open and closing.

## Shared context

Default to context. Check automatic memoization first. In manual mode cache provider values by their contents to spare readers unnecessary renders. Fix unstable arguments at the caller by stabilizing functions and objects or arrays.

For a field inherently fresh each render, such as a newly collected remainder of inputs, first weigh splitting the stable part and stabilizing at source. Exempt an irreducibly fresh value from caching. Comment at construction why reuse can never hit and why each remedy fails in the current design.

Expose a reader that throws a named error outside the provider instead of exposing raw context to avoid silent missing values. Prefer separate providers for service resources and view state to isolate lifetimes. Split large contexts by markedly different update frequencies where practical to spare stable consumers.

## Existing stores

Keep stores small and feature-local by default. State why a global store needs its reach. Export the store and named narrow selectors. Never subscribe to the entire store for one field because unrelated updates then render it. Outside rendering, including events, read imperatively without subscribing. Prefer keeping actions on the store for a single consumer interface and documenting their effects on terminal states to expose possible transitions.

## Language initialization

Have one application state owner apply project persistence policy and supply the resolved language to translations and every other dependent consumer. A listener alone cannot decide startup precedence. Default to the device only without explicit preference. Saved choice wins over device, and neither late result may overwrite a newer selection. Prefer testing device mismatch and a selection during initialization with each source finishing late.

## Server data

Consume server-owned values through the project's server-state layer. Never fetch into component state since local copies lose freshness coordination. You may keep a form draft locally and submit it through a mutation. Leave server cache organization and error policy to the application.
