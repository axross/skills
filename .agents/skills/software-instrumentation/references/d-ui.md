# Browser and component diagnostics

## Startup

For permitted startup reporting, load a dedicated initializer first, before observed modules evaluate. Start only when policy permits.

Never initialize on import while opt-in is unknown or denied. Consent after first render forfeits earlier failures.

Prefer isolating initialization to make order clear.

## Render failures

Gate reporting independently of fallback. Allow automatic boundaries or root handlers only when all captured errors and context fit.

Keep a boundary rendering usable recovery regardless of reporting. Handlers alone cannot restore the screen.

Prefer separate boundaries for independently failing subtrees to preserve other content.

Include approved component stacks from custom boundaries by default to locate failures.

## Components

Time only suspect subtrees. Never instrument every component because each render adds volume.

Prefer name annotations when operators read trails.

Remove timing by default once the question is answered.

## Routes

Require permission and check compatibility with actual router and instrumentation versions.

Verify received transaction names are parameterized. Concrete paths can leak content.

Recheck after major router upgrades by default to catch silent breakage.

## Shared pages, workers and tests

Scope extensions and embedded applications to owned code. Never install global capture on shared pages because host failures would enter reports.

Mock reporting in application unit tests. Block external writes for isolated serialization tests.

Prefer documented worker isolation because workers have separate globals.
