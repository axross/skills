# Error Handling

Recover or rethrow where the outcome is known. In these examples, `reportIfPermitted(...)` checks failure class and current consent, builds only destination-approved fields and contains reporter failures under the [collection contract](./error-tracking.md#collection-contract).

## Deciding What a Caught Error Means

Classify parse failures where the input contract is defined. If it treats a missing or malformed optional selector as “off,” quietly leave the probe off. Corrupt required settings need the application fallback and a fixed reason like `settings_invalid` for investigation. Use an authorized channel or, if none qualifies, return the typed reason to the responsible caller.

```mermaid
flowchart TD
  A[Caught an error] --> B{A known control-flow signal?}
  B -->|Yes| C[Rethrow untouched for the framework]
  B -->|No| D{Does this boundary own reporting for a qualifying failure?}
  D -->|Yes| E{Does the contract permit this report here and now?}
  E -->|Yes| R[Report allowed fields once]
  D -->|No| F{Does the caller need to handle the error?}
  E -->|No| F
  R --> F
  F -->|Yes| G[Rethrow]
  F -->|No| H[Recover here]
```

## Placement of try-catch

A request handler owns request recovery. The reporter starts a separate optional submission and owns its failures. Mixing them can turn a failed report into a failed request.

- MUST place `try`/`catch` at the **root call site** — the outermost function that initiates an operation (a request handler, a top-level command, a UI event handler, an entry-point function).
- MUST NOT swallow errors silently in nested helpers. Let them reach the root call site for a decision.
- MUST rethrow a caught error when the `catch` exists only for a side effect such as logging — catching without rethrowing hides the error from the root call site.

Here the lookup throws for a missing record or a storage outage. Both use the handler’s not-found fallback. Only the outage qualifies for investigation.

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
    if (isFrameworkControlFlow(error)) throw error;
    if (error instanceof StorageUnavailableError) {
      reportIfPermitted("storage_unavailable");
    }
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

## Wrapping Errors for a Destination

A fixed message can leak input via `cause`. A `JSON.parse` `SyntaxError` can quote the source, so build a required settings diagnostic from `settings_invalid` alone. Both an ORM wrapper and its driver error may contain SQL and bound parameters. Classify the failed write using known project types.

```typescript
function classifyWriteFailure(error: unknown) {
  if (
    error instanceof OrmQueryError &&
    error.cause instanceof DriverError &&
    error.cause.code === "23505"
  ) {
    return "unique_constraint";
  }
  return "write_failed";
}
```

Pass only the returned reason to the reporting owner. A local diagnostic may keep an internal timer’s `Error("deadline_exceeded")` with no nested cause if the verified serializer retains only that permitted message locally and no unapproved forwarding path exists. Send only `deadline_exceeded` under a reason-only remote contract.

- MAY retain a cause for an authorized destination when its provenance and actual serialization, including nested causes, establish that every exposed field and value is permitted there.
- MUST omit an unsafe or unverified cause from diagnostics. Map recognized failure classes to fixed reasons and use an allowed generic class or omit the detail for everything else. A raw message, stack or stringified exception can expose the same input.
- MUST NOT catch a known control-flow signal (for example a framework's not-found or redirect sentinel) and report it as a failure — re-throw it untouched so the framework can act on it.

## Reporting to the Error Tracker

A catch and a boundary may see the same incident. Choose one owner to call the project reporter once for an eligible failure before recovery exits.

- MUST check eligibility before invoking any SDK capture, including for a non-thrown unexpected state such as an unreachable parser branch.
- MUST make an eligible report before an early return or redirect.
- MUST preserve the application's recovery or rethrow when reporting is disabled or unavailable.

## When Telemetry Itself Fails

Drop unsanitizable events. Reporting a sanitizer exception through the same pipeline can recurse, even through a console call bridged to logs or breadcrumbs.

If reading consent fails, keep remote capture, enqueue and forwarding disabled and continue normal application recovery. An independently authorized local sink may record `consent_unreadable` if its transports cannot forward it. Without that route, return a typed result such as `{ forwarding: "disabled", reason: "consent_unreadable" } as const` to the policy owner. Keep the policy contents and read exception out of both paths.

- MUST contain synchronous throws and asynchronous failures from optional reporting at the reporting boundary. Keep the application operation outside that handler so its return value, recovery or original error reaches its caller.
- MUST discard unsafe records and release references to them. Never retry the original event or forward the payload, partial output or caught exception to another sink.
- MAY report a fixed reason such as `sanitize_failed` to an independent sink if the current collection policy permits that destination, field and retention. Rate-limit or deduplicate before submission using a bounded set of reasons. Check the sink's transports and console bridges for a path back into the failing pipeline.
- MUST stop when no such sink is available or its own submission throws or rejects. Observe that rejection locally and end the attempt there.
- MUST surface a failed privacy operation, such as withdrawing consent or purging a queue, to the owner of that transition. Keep affected collection and delivery disabled until the required state is confirmed.

## Requested Diagnostic Measurements

Stopping collection says nothing about sample read or write failures during export. Tell the developer who requested the measurement whether it is usable.

- MUST release exporter-owned records on success, partial export and failure, for example by clearing the recording buffer in a `finally` block after export settles.
- MUST tell the measurement consumer when export is incomplete or unavailable. Label partial samples explicitly. An empty buffer after failure cannot establish a measured zero. A complete measurement whose value is zero is valid.

## Top-Level Error Boundary

Keep fallback UI independent of consent. An optional tracker wrapper can capture render exceptions before application code runs.

- MUST keep the application's top-level error boundary mounted with reporting enabled, denied, withdrawn or unconfigured.
- MUST render the usual fallback for a handled render failure. Report once from the boundary's error handler only if the failure qualifies.
- MAY add scope-specific boundaries for areas that need customized recovery.
- SHOULD NOT report from a normal not-found view.

## Error Messages

Dashboard readers may see only the headline. A minified or buried stack makes the message responsible for conveying the diagnosis.

- SHOULD write error messages that name the exact function or condition that failed, so a reported issue is actionable without opening the stack trace.
- SHOULD include a stable operation or entity identifier in a report only when the collection contract permits that field and value.
- MUST NOT put secrets, tokens, or raw user content into an error message — a tracker can transmit the message verbatim (see [error-tracking.md](./error-tracking.md)).

```typescript
// GOOD — the message alone explains the failure
throw new Error("retrieveResource() was called but the access token is null.");

// LESS GOOD — requires the stack trace to understand
throw new Error("Token is missing.");
```
