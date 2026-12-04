# Asynchronous Tests

Apply this reference when a case awaits work, asserts on a rejection, tests a callback-based API, or times out for a reason that is not the code being slow.

Verified against `jest` 30.4.2 — [Jest — Testing Asynchronous Code](https://github.com/jestjs/jest/blob/v30.4.2/docs/TestingAsyncCode.md).

## The Four Forms

Jest waits for a case when the case tells it to, in one of four ways:

```ts
// Return the promise.
test("resolves", () => expect(fetchData()).resolves.toBe("ok"));

// Await it.
test("resolves", async () => {
  await expect(fetchData()).resolves.toBe("ok");
});

// Await the value directly.
test("resolves", async () => {
  expect(await fetchData()).toBe("ok");
});

// Take the `done` callback — the last resort.
test("resolves", (done) => {
  fetchData((error, data) => {
    if (error) return done(error);
    try {
      expect(data).toBe("ok");
      done();
    } catch (assertion) {
      done(assertion);
    }
  });
});
```

On fulfillment, the two async tests compare the value with `"ok"`. If the promise rejects, `.resolves` reports an unexpected rejection. In `expect(await fetchData()).toBe("ok")`, the rejection skips the matcher and rejects the async test function's own promise. Jest waits for that promise and fails the test with the original reason.

For a callback API, Jest waits for `done`. Forward the API error or the thrown assertion error to `done(error)` so Jest reports the cause. Call `done()` after the assertion succeeds.

**Guidelines:**

- MUST reserve `done` for a callback API that returns nothing awaitable.
- MUST wrap assertions inside a `done` callback in `try`/`catch` and pass the error to `done`.
- MUST NOT combine `done` with a returned promise; Jest rejects the case outright, because the combination leaks.
- SHOULD prefer `await expect(p).resolves` over `expect(await p)` for the failure message it produces.
- SHOULD promisify a callback API once in a helper rather than writing the `done` dance in every case.

## The Silent Pass

If the test omits both `return` and `await`, Jest can finish it before the matcher settles. A later matcher failure can surface as an unhandled rejection.

```ts
// Jest can finish this test before the matcher settles.
test("resolves", () => {
  expect(fetchData()).resolves.toBe("ok");
});
```

**Guidelines:**

- MUST return or await every promise a case creates, including one produced by `.resolves` or `.rejects`.
- MUST enable `eslint-plugin-jest`'s recommended config. Its `valid-expect` rule flags the unawaited matcher above.
- SHOULD treat a suspiciously fast async case as a missing `await` before believing it.

## Asserting a Rejection

An awaited or returned `.rejects` fails if the promise fulfills. If the promise rejects, the matcher checks the reason. In a `try`/`catch` test, fulfillment skips the assertion inside `catch`, so the assertion count must detect that path.

```ts
test("rejects with a not-found error", async () => {
  await expect(load("missing")).rejects.toThrow("not found");
});

// The catch shape needs the guard, or a resolution passes silently.
test("rejects", async () => {
  expect.assertions(1);
  try {
    await load("missing");
  } catch (error) {
    expect(error).toBeInstanceOf(NotFoundError);
  }
});
```

**Guidelines:**

- MUST use `.rejects` rather than `try`/`catch` where the assertion is about the rejection value alone.
- MUST add `expect.assertions(n)` to any rejection test written with `try`/`catch`.
- MUST assert something specific about the rejection — a type, a message, a code — rather than only that it rejected.

## Timeouts

The default is 5000 ms per case and per hook. A case's third argument overrides it for that case; `jest.setTimeout` overrides it for the file; `testTimeout` overrides it for the project.

A timeout is a symptom, not a diagnosis. The common causes are a promise that never settles, a fake-timer clock that was never advanced, and a real network call that should have been faked — none of which a longer timeout fixes.

**Guidelines:**

- MUST diagnose a timeout before raising it; a raised timeout on a never-settling promise converts a fast failure into a slow one.
- MUST set a longer timeout at the narrowest scope that needs it — the case, then the file, then the project.
- SHOULD move a genuinely slow suite into its own project with its own `testTimeout` rather than raising the default for everything.
- SHOULD check whether fake timers are active when an awaited timer never fires; see [fake-timers.md](./fake-timers.md).

### Timeout Is Not Cancellation

Source-checked against Jest 30.4.2: [Circus rejects its waiting promise on timeout](https://github.com/jestjs/jest/blob/v30.4.2/packages/jest-circus/src/utils.ts#L196-L311), but does not cancel the promise returned by the test body. [Execution then proceeds to `afterEach`](https://github.com/jestjs/jest/blob/v30.4.2/packages/jest-circus/src/run.ts#L234-L238). A body waiting on a deferred operation can resume after cleanup, write shared state and overlap the next case. Moving cleanup into a hook does not join that continuing body.

**Guidelines:**

- MUST distinguish the runner's timeout from cancellation and settlement of test-owned async work; arrange cancellation and bounded settlement, or supported execution isolation/termination, before reusing mutable test resources.
- MUST NOT treat `afterEach`, timer restoration or clearing timers as proof that a timed-out async body has stopped.
- SHOULD give test-owned operations a cancellable lifetime and settle them before the runner deadline; apply [bounded timer teardown](./fake-timers.md#bounded-teardown) for scheduled work, without assuming it stops unrelated promises.

## Unhandled Rejections

In Jest 30.4.2, `waitForUnhandledRejections` defaults to `false`. Enabling it gives the event loop an extra turn to handle rejection events, which can improve attribution at a cost to fast suites. [Jest defaults](https://github.com/jestjs/jest/blob/v30.4.2/packages/jest-config/src/Defaults.ts#L94) and [configuration reference](https://github.com/jestjs/jest/blob/v30.4.2/docs/Configuration.md#L2577-L2583).

**Guidelines:**

- MUST verify the current default against the installed Jest's documentation before relying on unhandled-rejection behavior; this option is new and its default is not what its name suggests.
- SHOULD enable `waitForUnhandledRejections` when chasing a rejection reported against the wrong case, and measure the cost before leaving it on.
