# Logging

Use when adding or reviewing log output. Logs are one of three observability signals. Assume a **structured logger** emitting JSON or key-value pairs (Pino, Winston, Bunyan, zap, slog, structlog or a React Native logger). Without one, remove transient `console` diagnostics before commit to avoid accidental disclosure. Apply the [collection contract](./error-tracking.md) to select failures for tracking.

## When to Log

An investigator needs to know which operation stalled and how far it got. Bracket risky work so a missing completion stands out. Trivial records hide that gap.

- SHOULD log the start and end of any operation that is slow, depends on an external system, or can fail (database queries, HTTP fetches, sign-in requests, file or media processing).
- SHOULD log unexpected-but-recoverable conditions through an authorized channel, such as corrupt required state. An optional diagnostic selector whose invalid value means “off” takes that default quietly.
- SHOULD NOT log trivial or extremely frequent operations (individual UI renders, synchronous computations, per-iteration work inside a hot loop).

## Log Levels

Choose a level by purpose and production visibility. Operators filter by severity during incidents. A routine step at `info` can hide an actionable skip.

| Level   | Use for                                                                                                                                                | Production visibility                                |
| ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------- |
| `debug` | Verbose, high-frequency, step-by-step tracing of an operation's internals — valuable while developing or reproducing, too noisy for production output. | Suppressed from console. Still useful as breadcrumbs |
| `info`  | Notable normal-progress milestones — the completion of a cross-boundary or user-significant operation. Exclude internal steps.                         | Shown                                                |
| `warn`  | Recoverable unexpected conditions — execution continues but something is worth investigating.                                                          | Shown                                                |
| `error` | Reserved — see the rule below.                                                                                                                         | —                                                    |

Choose a level for a record the project permits. An actionable skip and a report of an incident serve different purposes.

```mermaid
flowchart TD
  A{What are you recording?} -->|Recoverable skip worth investigating| W[logger.warn]
  A -->|Notable progress milestone| I[logger.info]
  A -->|Routine diagnostic step| D[logger.debug]
  A -->|Unexpected failure for incident reporting| T{Does the project have a dedicated error tracker?}
  T -->|Yes| C[Apply the tracker collection contract]
  T -->|No| E[Use logger.error only if the sink and data are permitted]
```

- SHOULD use `logger.info()` for normal-progress milestones that stay valuable in production.
- SHOULD use `logger.warn()` for recoverable unexpected conditions where execution continues.
- SHOULD use `logger.debug()` for routine per-step lifecycle tracing, and prefer `debug` over `info` when unsure — a trace that turns out to matter is cheap to promote, whereas surplus production `info` is exactly the noise levels exist to filter.
- MUST NOT use `logger.error()` for errors **when the project has a dedicated error tracker** — a denied or unavailable capture leaves the original [recovery or rethrow](./error-handling.md) in place. Without a dedicated tracker, use `logger.error()` for an unexpected failure only when the project authorizes that sink and its fields.

## Logger Setup

Share severity and transports at the root. Child loggers identify the emitting module. For a transport that also creates breadcrumbs or turns a level into a product event, follow [fan-out placement](./product-event-tracking.md). Forward only signals and fields permitted at that destination under current consent.

- MUST derive loggers from the project's shared **root logger** instead of constructing a new logger instance in each module.
- MUST create one **child logger per module** tagged with the emitting `module` (or namespace) so each line can be filtered by origin.

  ```typescript
  import { rootLogger } from "the project's shared logger module";

  const logger = rootLogger.child({ module: "data-fetch" });
  ```

- SHOULD choose a `module` identifier that conveys the module's concern at a glance and is unique per module.
- MAY adopt a short, scannable convention for the identifier (for example an emoji per module) when the team finds it useful.

## Structured Log Format

Keep the **message string** readable and put identifiers in a separate **context object** so operators can query fields without parsing text.

```typescript
// No context needed
logger.info("Started fetching records.");

// With context — an allowed operation name and timing
logger.info({ operation: "read_record" }, "Started fetching record.");
logger.info(
  { operation: "read_record", durationMs: performance.now() - startedAt },
  "Completed fetching record.",
);
```

- SHOULD attach permitted identifiers as structured fields. Raw URLs, filenames and record IDs can reveal private content.
- SHOULD include elapsed time on completion logs when latency matters. Follow the project's established field name and unit. When the project has no timing convention, use `durationMs` for milliseconds.
- MUST exclude sensitive user data, including passwords, tokens and PII. Allow only fields and values authorized for the local sink and gate each forwarding transport under its own contract (see [error-tracking.md](./error-tracking.md)).
- SHOULD follow the logger’s argument order, `(context, message)` or `(message, context)`, consistently across the project.

## Message Conventions

Consistent past tense and gerunds let readers scan a stream for starts, completions and skips.

| Moment                             | Prefix                               | Example                                   |
| ---------------------------------- | ------------------------------------ | ----------------------------------------- |
| Beginning of an operation          | `"Started ..."`                      | `"Started fetching records."`             |
| Successful completion              | `"Completed ..."` / `"Finished ..."` | `"Completed fetching external metadata."` |
| Recoverable skip / partial failure | descriptive past tense               | `"Skipped a record due to parse error."`  |

```typescript
// CORRECT — bracket the operation
logger.info("Started fetching external metadata.");
// ... operation ...
logger.info({ durationMs }, "Completed fetching external metadata.");

// CORRECT — warn on a recoverable skip
logger.warn({ reason: "record_invalid" }, "Skipped an invalid stored record.");

// WRONG — vague, not scannable
logger.info("done");
logger.info("error fetching record");
```

- SHOULD bracket a logged operation with a matching "Started ..." / "Completed ..." pair so a stalled operation is visible as a start with no completion.
- MUST end every log message with a period (`.`) for grammatical consistency.
