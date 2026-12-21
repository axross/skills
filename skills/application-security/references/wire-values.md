# Wire Values

## Shared Constraints

Derive variants from the base and define shared constraints once to
prevent drift. Recheck variants when the base gains fields and revisit
checks whose inputs a projection removes. Keep construction outside hot
paths. Measure before optimizing. Remove redundant parses first and parse
collections once as a whole. Account for every extra key a faster parser
would admit. Never trade untrusted field filtering for speed.
Prefer tagged dispatch where available.

## Formats

Use a built-in format check where one exists. Choose strict UUIDs or
more permissive GUID shapes from producer evidence. Prefer checking real data
before tightening. Require HTTP(S) for links and fetches. Name repeated custom patterns.
Enforce a length bound before regex or costly checks, anchor patterns
and avoid nested quantifiers.

Check ISO date, time, duration and timestamp text. Decide explicitly which
offsets and local times the producer permits. Prefer ISO strings on the
wire and convert at entry to avoid ambiguous serialization.

Require finite numbers and safe integers for whole values. Use big integers
for counters or identifiers beyond safe precision. Prefer explicit width
for fixed-width consumers and beware floating-point divisibility tests.
Enforce closed sets as enums. Derive subsets and runtime lists from them
to prevent inconsistent acceptance.

## Objects and Collections

Model the fields actually consumed. Arbitrary JSON gives no such guarantee.
Prefer opaque storage for untouched data. Mark omission explicitly even
for opaque fields. A key present with `undefined` differs from absence.
Strip extras unless justified.
Reject unexpected keys when useful for detecting drift. Document why the schema
preserves extras and validate their shape. Never accept
unchecked extras on untrusted input or spread permissive output into writes.

Parse a collection once as a whole. Check keys and values of maps. Distinguish exhaustive from partial key
sets and prefer explicit fields for small known sets. Model fixed-length
tuples explicitly. Bound array lengths, recursion depth and upload sizes.
Reject possible cycles before parsing. Check MIME independently of extension.

## Variants

Use a literal discriminator per branch whenever a shared field identifies
the kind. Never invent one the producer omits. Prefer adding one when you
control a format distinguished only by optional fields. Model varying
completeness of one concept with optional fields on one object.

Require exactly one match only where overlap violates the contract. Examine
unexpected overlap for missing distinctions before loosening the check.
Avoid combining conflicting transforms because their results may not merge.

## Custom Checks and Transformations

Prefer built-ins and pure checks for unchanged values. Checks can repeat,
so keep them side-effect free. Signal failure without throwing. Attach input
only when safe. Report independent errors together when needed, targeting
the field to correct. Prefer specific codes. Skip dependent comparisons on
invalid inputs and abort wasted work. Never gate security checks on a skip
predicate.

Audit all callers before composing async checks. Even nested async checks
or conversions require async parsing everywhere, tests included.

Preprocess when validation requires it. Limit transformations to reshaping
data. Prefer total, deterministic conversions. On failure signal an issue
without throwing or returning data. Never do I/O in transforms. Keep state
and context in domain code, including permission, quota, uniqueness and
post-validation lookups.
