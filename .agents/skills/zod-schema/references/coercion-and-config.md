# Coercion and Configuration

Use this reference to choose a coercion, parse text as a number or boolean, or validate startup configuration.

Verified against `zod@4.4.3` — <https://zod.dev/api>.

## Coercion Runs JavaScript's Own Conversions

`z.coerce.string()`, `z.coerce.number()`, `z.coerce.boolean()`, and `z.coerce.bigint()` apply the corresponding JavaScript constructor before validating. In Zod 4 their input type is `unknown`, so the type system no longer constrains what may be handed to them.

| Expression                           | Result        | Why it matters                                  |
| ------------------------------------ | ------------- | ----------------------------------------------- |
| `z.coerce.number().parse("")`        | `0`           | An empty numeric input passes a `.min(0)` check |
| `z.coerce.boolean().parse("false")`  | `true`        | Any non-empty string is truthy                  |
| `z.coerce.boolean().parse("0")`      | `true`        | Same reason                                     |
| `z.coerce.string().parse(undefined)` | `"undefined"` | An absent value becomes a nine-character string |
| `z.coerce.bigint().parse("")`        | `0n`          | As with `number`                                |

**Guidelines:**

- MUST NOT use `z.coerce.boolean()` to read a boolean out of a string; use `z.stringbool()`.
- MUST guard against the empty string explicitly before `z.coerce.number()` or `z.coerce.bigint()`, since both convert it to zero and pass a lower-bound check.
- MUST NOT use `z.coerce.string()` on a value that may be absent, which produces the literal `"undefined"`.
- SHOULD use [`z.preprocess()`](./transforms-and-pipes.md#transform-preprocess-and-pipe) for a custom conversion before validation, or a codec when the value needs encoding too.

## Reading a Boolean Out of a String

`z.stringbool()` accepts recognized truthy and falsy strings and rejects unknown words. The `truthy`, `falsy`, and `case` options configure that vocabulary.

**Example:**

```ts
const FeatureFlag = z.stringbool();

FeatureFlag.parse("false"); // false
FeatureFlag.parse("no"); // false
FeatureFlag.parse("maybe"); // throws
```

**Guidelines:**

- MUST use `z.stringbool()` for any boolean arriving from an environment variable, a query string, a form field, or a header.
- SHOULD set the `truthy` and `falsy` sets explicitly when the producer uses vocabulary outside the defaults, rather than pre-converting the string.

## The Three String-Shaped Sources

`URLSearchParams.get()` returns `null` for a missing key and `""` for an empty value. An unchecked checkbox contributes no form entry, and an unset environment variable reads as `undefined`.

**Example:**

```ts
const Amount = z.string().trim().min(1).pipe(z.coerce.number());
const params = new URLSearchParams("amount=0");
const result = Amount.safeParse(params.get("amount"));
```

For this required parameter, `?amount=0` yields `result.data === 0` on success. A missing key fails the string check, empty or whitespace-only text fails the length check, and `?amount=abc` fails numeric validation. Choose the response to failure from the caller’s [parsing contract](./parsing.md#throwing-or-returning).

**Guidelines:**

- MUST model text from a URL query or route parameter, a form field, or the environment as a string first, then convert deliberately.
- MUST handle the absent case for each of these explicitly — an unchecked checkbox submits nothing, not `"false"`.
- SHOULD use a codec when the value must also be re-encoded back into the same medium, such as state round-tripped through a URL (see [codecs.md](./codecs.md)).

## Validating Configuration

Validate the settings required for the process to start before it serves requests. A missing or malformed variable discovered at startup is a clear error at a known moment; the same variable discovered as `undefined` three layers into a request handler is a null-dereference with no context.

One module validates startup settings and exports the typed result. If a required setting is invalid, stop startup with a fixed configuration error. Optional settings follow their own recovery contracts (see [parsing.md](./parsing.md)). Everything else imports that module rather than reading the raw environment.

Two further properties matter and are not about Zod:

- **The public and secret split.** Where a framework exposes variables to a client bundle by naming convention, a schema is a place to enforce that split — the secret group and the public group are separate schemas, and only the public one is referenced from client-reachable code.
- **The failure should happen at build time too**, so a missing variable fails a deployment rather than the first request against it.

**Guidelines:**

- MUST parse configuration once at startup in one module, and import that module rather than reading raw environment values elsewhere.
- MUST stop startup when a setting required for startup fails validation.
- MUST keep secret and public configuration in separate schemas, so a client-reachable module cannot import a secret by accident.
- MUST NOT log the parsed configuration object, or include it in an error report; it holds every secret the process has.
- SHOULD run the same validation during a build so a missing variable fails the deployment rather than the first request.
- SHOULD identify a failing setting with a schema-owned label approved for that destination.
