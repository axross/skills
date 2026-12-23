# Rendering fetched data

## Subscribe

Subscribe directly with the shared definition. Gate incomplete requests at the screen so the definition stays reusable. Prefer local overrides only for actual differences.

## Decide in order

Request activity and availability can disagree. Use the first matching case.

1. With defined usable data show rows or, for zero rows, the empty state. Keep them through refresh and refresh failure. Optionally show refresh alongside.
2. For pending and actively fetching enter the first-load branch. Show a first-load spinner only here and only if the design calls for one.
3. Show initial failure with a fresh read action if retryable.
4. If paused, show waiting.
5. Otherwise show the prerequisite or idle state until enabled.

Prefer aggregate read or write activity for global indicators so one operation cannot hide another.

## Subscribe narrowly

For reads and writes never collect remaining fields through a rest binding or depend on the whole result for reactive work. Both can cause unrelated updates. Depend on individual fields or functions. Prefer subscribing to just the derived slice needed. Keep its selector stable by hoisting or memoizing to avoid recomputation. Never validate or throw there since selection follows caching and cannot reliably signal read failure. Hidden surfaces may detach.

## Suspending

Start parallel reads as a group before suspending so the first cannot block the others. Never choose an unconditional suspending read for gated work. Verify the chosen boundary supports the handoff before relying on it. Prefer starting an ordinary read above the boundary and suspending in a child when gating, placeholders or cancellation matter. Prefer deferring a user-driven identity change as a transition to keep visible content. Provide an error reset so recovery remains possible. With usable data, expect refresh failures to leave it visible unless explicitly propagated.

Grade pending alone driving a spinner behind gates or offline, empty decisions from flags, whole-result dependencies and serial suspension presented as parallel Major. Unstable selectors and rest bindings are Minor, raising rest to Major for visible rerenders.
