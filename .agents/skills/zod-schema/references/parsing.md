# Parsing

Apply this reference when choosing a parse method, placing a parse call, converting a validation failure into a domain error, or deciding what a failed parse should record.

Verified against `zod@4.4.3` — <https://zod.dev/basics>.

## Throwing or Returning

The boundary contract determines how the caller recovers. `.safeParse()` returns a discriminated union when the caller needs to branch. A form can show a correction, while an invalid required dictionary response needs investigation even if the application can recover. Use `.parse()` when the enclosing boundary handles the thrown `ZodError`.

An optional diagnostic selector can define both absence and malformed input to mean “off”. For example, `z.literal("trace").safeParse(selector).success` enables a probe only for the supported selector. For every other value, leave the probe off without logging, warning or capturing an exception. A required setting or stored record has a different contract.

**Guidelines:**

- MUST handle an expected failure according to the boundary contract. Use a quiet fallback only when the contract defines it.
- MUST use `.safeParse()` in place of catching and swallowing a `.parse()` exception.
- MUST use the `success` discriminant to distinguish `data` from `error` in a `.safeParse()` result.
- SHOULD prefer `.safeParse()` for an uncontrolled producer or when a raw exception could escape the boundary's reporting policy.

## Asynchronous Parsing

`.parseAsync()` and `.safeParseAsync()` are **required** — not merely available — for any schema containing an async refinement or transform. A synchronous parse against such a schema fails at runtime, and the failure names the async check rather than the call site, so it reads as a schema problem rather than a call problem.

The obligation is transitive: composing a schema with an async check into a larger object makes the larger schema async too, and every existing synchronous parse of that larger schema breaks. See [refinements.md](./refinements.md) for why keeping the lookup out of the schema is usually the better structure.

A **promise is never the thing parsed**. `z.promise()` is deprecated, and the replacement is to await the value and parse what it resolved to. A schema wrapping a promise buys nothing — the shape worth validating is the resolved value's, awaiting first keeps the parse synchronous, and a rejection is then an ordinary error at the `await` rather than a validation failure with no stack.

```ts
const body: unknown = await response.json();
const parsed = BlogPost.parse(body);
```

**Guidelines:**

- MUST use the async parse methods for any schema containing an async check, at every call site including tests.
- MUST audit existing parse call sites before composing an async schema into a shared one.
- MUST await a promise and parse its resolved value rather than reaching for the deprecated `z.promise()`.

## The Result Is a Clone

A successful parse returns a **deep clone**, not the input. Two consequences follow:

- **Identity is not preserved.** A reference comparison between the input and the output fails, and any object identity the caller was relying on — a cache key, a `Map` entry, a React dependency — is broken.
- **The cost is proportional to the payload.** Parsing a large object copies it. On a hot path over a large document, that copy can dominate the validation itself.

Neither is a reason to avoid parsing; both are reasons to parse once, at the boundary, rather than repeatedly (see [validation-boundary.md](./validation-boundary.md)).

**Guidelines:**

- MUST NOT rely on reference identity between a parse's input and its output.
- SHOULD account for the clone when parsing a large payload in a hot path, rather than assuming validation is the only cost.

## Keeping the Library Out of Domain Signatures

A `ZodError` escaping into a domain function's signature couples every caller to the validation library. The function's contract becomes "this may throw something from Zod", which the caller cannot handle meaningfully and which changes if the library is ever replaced.

At the dictionary boundary, a caller needs to distinguish an invalid response from a successful lookup. A record key can contain the private lookup term. Even with `reportInput` disabled, copying an issue path or attaching the original exception can disclose that term.

```ts
const DictionaryResponse = z.object({
  entries: z.record(z.string(), z.object({ definition: z.string() })),
});

function decodeDictionary(body: unknown) {
  const result = DictionaryResponse.safeParse(body);
  if (result.success) return { ok: true, data: result.data } as const;

  const path = result.error.issues[0]?.path;
  return {
    ok: false,
    operation: "dictionary.decode",
    reason: "invalid_response",
    field: path?.[0] === "entries" ? "entries" : "response",
  } as const;
}
```

With `{ entries: { "private-example": { definition: 42 } } }`, the field label is `entries`. The decoder inspects only the first issue's first segment. Unknown paths use `response`, and extra issues add no fields or bytes to the outcome. The caller can recover and use this classification in its authorized investigation channel.

**Guidelines:**

- MUST convert unexpected validation failures to a domain error or typed outcome at the boundary. Preserve the caller's recovery path.
- MUST map paths and reasons to a finite schema-owned vocabulary and bound the number of details. Omit unknown paths or use a fixed fallback.
- SHOULD keep the schema, parse and remapping in the same boundary module.

## Where a Parse Belongs

| Placement                                             | Correct?                               |
| ----------------------------------------------------- | -------------------------------------- |
| A repository or data-access function, on the response | Yes — the boundary                     |
| A store converter's read and write halves             | Yes — the boundary                     |
| A route handler, on the request body or parameters    | Yes — the boundary                     |
| A query or mutation function, on the fetched payload  | Yes — the boundary                     |
| A test helper, on a fixture read from a real service  | Yes — the boundary                     |
| A component, on props                                 | No — the compiler already checked them |
| A render path, on data parsed at its boundary         | No — repeated cost, no added guarantee |
| An internal function, on its own arguments            | No — asserting the compiler is broken  |

**Guidelines:**

- MUST place the parse in the module that owns the boundary, not in the consumer that first reads the value.
- MUST NOT parse component props or internal function arguments.
- SHOULD parse in a test helper that reads from a real service, so a contract drift fails the test rather than producing a confusing assertion failure.

## What a Failure Records

For an invalid required response, return the decoder's bounded failure to its caller. If the application also reports that failure, its instrumentation practices own cause retention, destination verification and recovery when consent cannot be read.

**Guidelines:**

- MUST keep an optional probe quiet when its selector defaults to off. Preserve a typed failure for the caller when required data is corrupt.
- MUST project Zod issues to the approved operation, schema-owned field labels and fixed reason codes before reporting. Exclude lookup terms, raw keys, values, input-derived messages and full issue objects.
