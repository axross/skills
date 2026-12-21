# Reporting adapters

## Runtime isolation

Keep one default reporter at most per runtime to avoid replacement. Isolate additional clients for genuinely separate surfaces using supported mechanisms.

## Application paths

Route application reporting through one adapter to make the boundary testable.

Gate startup and each capture path on current permission, including direct hooks. Omit root instrumentation and trails when their effects exceed it.

Launch normally without a configured reporter. A destination grants no consent.

Prefer keeping application logic outside the adapter for easy substitution.

## Direct hooks

Allow direct access only for dedicated initialization or required framework hooks. Keep features behind the same adapter to avoid unguarded paths.

Prefer documenting exceptions explicitly so reviewers can locate them.

## Tests

Supply an adjacent manual adapter double for application tests. Use the real adapter in isolated serialization checks because mocks cannot show final bytes.

Pass wrapped roots through unchanged so tests render the same tree.

Prefer asserting intended reporting against the double so missing calls are visible.

## Runtime differences

Treat version-dependent claims as unconfirmed across versions. Check installed controls because platform support can differ.
