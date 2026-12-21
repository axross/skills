# The Validation Boundary

## The One-Parse Boundary

Locate the crossing before choosing a consumer. Treat incoming data as
`unknown`, never `any` or an asserted shape. A type brand cannot survive
serialization as evidence. Put the schema and parse in the boundary module.
Derive the checked contract from the schema so a second declaration cannot drift.

JSON shape checks cannot decode text. Decode first and validate the result.
Parse a response in its repository, query or mutation function, parameters
and bodies in the handler, and stored data in its converter. Also check
`JSON.parse` results, deep links, queue messages, environment values and
model completions on arrival. Await promises and parse the resolved value.
Prefer a separate outgoing schema for sent requests and written documents.

Never reparse checked values, component props, internal function arguments
or internally produced, statically checked data, even in a render or item
loop or after narrowing on a checked discriminator. Prefer removing a check with no identifiable untrusted source.
Parse a collection once as a whole. A parser may copy the entire input.
Never rely on identity surviving, and account for copying on large hot paths.

## Combining Validators

Justify a second validator by a concrete missing capability such as parsing
a specialized format. Convert at one point to one error and type contract.
Treat the other validator's result as unknown unless its checks establish
the needed shape. Prefer a shared interface for interchangeable validators.

## Asynchronous Parsing

Audit all existing callers before composing asynchronous checks. Use
asynchronous parsing everywhere, including tests, when even a nested check
or transformation is asynchronous. Otherwise synchronous callers can fail
before returning a validation result.

## Throwing or Returning

Use an explicit result when the caller branches. Test its success tag
before choosing data or error. Never catch and swallow a thrown parse.
Throw only into a boundary that handles it. Prefer results for uncontrolled
producers or where exceptions could escape reporting policy.

Keep documented quiet probes quiet. If only `trace` enables a selector,
all other values including absence leave it off without a log, warning or
capture when the contract says so. Unexpected failures need a domain error
or typed outcome at entry that preserves recovery. Prefer remapping in the same boundary module.
Return a bounded failure to the responsible caller for corrupt required
state even when recovery succeeds. Preserve a fixed classification for
authorized investigation or, without that channel, the responsible caller.

## What a Failure Records

Report only approved operation and reason codes and a bounded count of
schema labels. Exclude keys, lookup terms, identifiers, values, messages,
flattened errors and full issues. Map the first dictionary issue's first
segment to `entries` only for that known key, else use `response` or omit it. Deeper keys may be private.

Prefer stable API errors and codes over localized text. Keep nesting for
forms needing it. Prefer fixed, actionable field corrections and use the
translation layer in localized products. Reserve verbose formatting for
local synthetic test failures.

## Testing the Boundary

Test authored choices, leaving built-in checks to the library. Use observed
payloads when available. Never rely primarily on schema-generated fixtures,
which assume the contract is right. Prefer variants of one observed input,
with generated cases for additional consumer coverage. Validate real-service
fixtures in the helper. Preserve production checks, transforms and output
identity by deriving shared fixtures from the production schema or parsing
through it. Prefer a separate fixture vocabulary only for an injected
recognizer, retaining shared constraints and domain identity.

Feed raw invalid data as unknown and assert rejection by the success tag
or expected throw. Prefer a path or code over localized text. Pair every
relaxation with a neighboring case that must still fail.
