# Error Handling

Apply this reference when instrumenting or reviewing any code that might throw or receive an error. Error handling is an observability concern: an error that is swallowed, or reported without enough context, is an error nobody can see in production.

In the examples, `reportIfPermitted(...)` is an application function. It checks the current consent state and failure class before touching a tracker, constructs only the permitted fields and isolates reporting failures so recovery can proceed. See the [collection contract](./error-tracking.md#collection-contract).

## Deciding What a Caught Error Means

For an application operation, rethrow framework control-flow signals untouched. For an unexpected application failure, make the reporting decision before any early exit, then recover or propagate the original error as the application requires.

```mermaid
flowchart TD
  A[Caught an error] --> B{A known control-flow signal?}
  B -->|Yes| C[Rethrow untouched for the framework]
  B -->|No| D{Does the collection contract permit this report now?}
  D -->|Yes| E[Report allowed fields before an early exit]
  D -->|No| F{Does a caller or boundary need to handle it?}
  E --> F
  F -->|Yes| G[Rethrow]
  F -->|No| H[Recover here]
```

## Placement of try-catch

Handle each operation where its outcome is known. The request handler owns recovery for the request. A reporter it calls initiates a separate, optional submission and owns failures from that submission.

**Guidelines:**

- MUST place `try`/`catch` at the **root call site** — the outermost function that initiates an operation (a request handler, a top-level command, a UI event handler, an entry-point function).
- MUST NOT swallow errors silently in nested helpers; let them propagate up the call stack so the root call site can decide.
- MUST rethrow a caught error when the `catch` exists only for a side effect such as logging — catching without rethrowing hides the error from the root call site.

```typescript
// CORRECT — nested helper lets errors propagate
async function fetchRecord(id: string) {
  return await dataLayer.find({ id });
}

// CORRECT — root call site handles a data-layer failure
export async function handleRequest(id: string) {
  try {
    return await fetchRecord(id);
  } catch (error) {
    reportIfPermitted(error);
    return notFound();
  }
}

// WRONG — nested helper swallows the error
async function fetchRecord(id: string) {
  try {
    return await dataLayer.find({ id });
  } catch (error) {
    console.error(error); // error is lost after this line
  }
}
```

## Preserving the Original Error

A rethrow that discards the caught error erases the stack trace and cause that made the failure diagnosable, replacing a specific fault with a generic one.

**Guidelines:**

- MUST preserve the original error when wrapping it — attach it as the cause (`throw new Error("...", { cause: error })`) rather than throwing a fresh error that drops the original.
- SHOULD NOT stringify an error into a message and throw a new one; the structured error object carries stack and cause that a string does not.
- MUST NOT catch a known control-flow signal (for example a framework's not-found or redirect sentinel) and report it as a failure — re-throw it untouched so the framework can act on it.

## Reporting to the Error Tracker

For an eligible failure, call the project reporting function before the recovery path exits. A failure can reach both a catch and a boundary. Choose one reporting owner so an eligible incident yields one report.

**Guidelines:**

- MUST check eligibility before invoking any SDK capture, including for a non-thrown unexpected state such as an unreachable parser branch.
- MUST make an eligible report before an early return or redirect.
- MUST preserve the application's recovery or rethrow when reporting is disabled or unavailable.

## When Telemetry Itself Fails

If an event cannot be sanitized, drop it. Capturing the sanitizer exception through the same reporter can invoke the sanitizer again. Even a console call can re-enter that pipeline through a log or breadcrumb integration.

**Guidelines:**

- MUST contain synchronous throws and asynchronous failures from optional reporting at the reporting boundary. Keep the application operation outside that handler so its return value, recovery or original error reaches its caller.
- MUST discard unsafe records and release references to them. Never retry the original event or forward the payload, partial output or caught exception to another sink.
- MAY report a fixed reason such as `sanitize_failed` to an independent sink if the current collection policy permits that destination, field and retention. Rate-limit or deduplicate before submission using a bounded set of reasons. Check the sink's transports and console bridges for a path back into the failing pipeline.
- MUST stop when no such sink is available or its own submission throws or rejects. Observe that rejection locally and end the attempt there.
- MUST surface a failed privacy operation, such as withdrawing consent or purging a queue, to the owner of that transition. Keep affected collection and delivery disabled until the required state is confirmed.

## Requested Diagnostic Measurements

A developer who requests a recording needs to know whether the resulting measurement is usable. Stopping the recorder only establishes that it has finished collecting. An exporter can still fail while reading or writing the samples.

**Guidelines:**

- MUST release exporter-owned records on success, partial export and failure, for example by clearing the recording buffer in a `finally` block after export settles.
- MUST tell the measurement consumer when export is incomplete or unavailable. Label partial samples explicitly. An empty buffer after failure cannot establish a measured zero. A complete measurement whose value is zero is valid.

## Top-Level Error Boundary

The application's boundary owns fallback UI for render failures in every consent state. A tracker wrapper is optional instrumentation and may itself capture exceptions before application code runs.

**Guidelines:**

- MUST keep the application's top-level error boundary mounted with reporting enabled, denied, withdrawn or unconfigured.
- MUST render the usual fallback for a handled render failure. Report once from the boundary's error handler only if the failure qualifies.
- MAY add scope-specific boundaries for areas that need customized recovery.
- SHOULD NOT report from a normal not-found view.

## Error Messages

A reported issue is usually read in a dashboard where the message is the headline and the stack trace is minified or several clicks away, so the message has to carry the diagnosis on its own.

**Guidelines:**

- SHOULD write error messages that name the exact function or condition that failed, so a reported issue is actionable without opening the stack trace.
- SHOULD include a stable operation or entity identifier in a report only when the collection contract permits that field and value.
- MUST NOT put secrets, tokens, or raw user content into an error message — a tracker can transmit the message verbatim (see [error-tracking.md](./error-tracking.md)).

```typescript
// GOOD — the message alone explains the failure
throw new Error("retrieveResource() was called but the access token is null.");

// LESS GOOD — requires the stack trace to understand
throw new Error("Token is missing.");
```
