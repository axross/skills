# Wire Values

## Shared Constraints

Derive variants from the base and define shared constraints once to
prevent drift. Recheck variants when the base gains fields and revisit
checks whose inputs a projection removes. Keep construction outside hot
paths. Parse collections once as a whole to avoid repeated work.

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
Prefer an opaque value for untouched data. Strip extras unless justified.
Reject unexpected keys when useful for detecting drift. Document any
preserved extras at the schema and validate their shape. Never accept
unchecked extras on untrusted input or spread permissive output into writes.

Check keys and values of maps. Distinguish exhaustive from partial key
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

Prefer built-ins and check unchanged values without conversion.
Attach input only when safe. Checks can repeat, so keep them pure. Return failure without
throwing. Report independent errors together when the caller needs them all,
with cross-field issues attached to the correctable field. Prefer specific
codes. Skip dependent comparisons on invalid inputs and stop before wasted
work. Never make security checks conditional on a skip predicate.

Preprocess only when needed before validation. Limit transformations to
reshaping data. Prefer deterministic, total conversions. Signal issues and
stop on failure without throwing or returning data. Never do I/O in
a transform. Keep external state and context in domain code, which owns
permission, quota and uniqueness. Perform lookups there after validation.
