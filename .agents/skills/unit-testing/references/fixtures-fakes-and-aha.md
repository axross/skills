# Fixtures, Fakes, And AHA

AHA testing means "avoid hasty abstraction." Do not extract a setup helper just because two tests share a few lines. Extract when the helper makes the scenario easier to read by hiding incidental framework shape while preserving the meaningful input, action, and expected result.

**Good Local Helper:**

```ts
function createDeleteRepositoryWithData(data: Record["data"]) {
  let updateCalled = false;
  const repository = {
    find: async () => ({ items: [{ id: 1, slug: "hello", data }] }),
    update: async () => {
      updateCalled = true;
      return {};
    },
  };

  return { repository, wasUpdateCalled: () => updateCalled };
}
```

**Avoid Opaque Helper:**

```ts
const { repository } = setup({ mode: "bad-index-case-2" });
```

A factory that fills in a missing payment date erases the condition a decoder must handle when reading a malformed saved order. Pass the raw payload to the decoder so the test exercises its [rejection or migration](./schemas-and-types.md#guarantees-enforced-by-the-type-checker).

**Guidelines:**

- MUST keep ordinary valid fixtures representative of real inputs. Use deliberately malformed raw fixtures when testing rejection or recovery at a validation boundary.
- SHOULD keep fixture factories local to the spec file until at least two spec files need the same factory or the helper names a real shared test boundary.
- SHOULD create setup helpers when they reveal meaningful inputs, outputs, or side effects better than repeated inline setup.
- MUST NOT hide the condition under test behind generic helper options, nested conditionals, magic modes, or opaque fixture factories.
- SHOULD inline setup when the repeated code is short and the differences between scenarios are more important than the duplication.
- SHOULD name magic values with local constants when the value itself explains the condition, such as `fractionalIndex`, `invalidRelation`, or `missingSlug`.

## Framework And Boundary Fakes

Large framework- or library-owned objects (request contexts, ORM clients, SDK handles, data-layer clients) are wide boundaries. Fake the smallest contract the unit actually calls. A Go fake can implement its consumer's interface. A Python fake can implement the method the caller uses, with its accepted arguments and return shape.

**Good:**

```ts
interface FindOptions {
  collection: string;
  includeArchived?: boolean;
  locale?: "en-US" | "ja-JP";
  where?: {
    slug?: {
      equals?: string;
    };
  };
}

const searchedCollections: string[] = [];
const repository = {
  find: async (options: FindOptions) => {
    searchedCollections.push(options.collection);
    return { items: [{ id: 1, slug: "hello-world" }] };
  },
};

await listRecords(repository);
expect(searchedCollections).toContain("records");
```

**Guidelines:**

- MUST match the arguments and results the real boundary promises. Where the project checks types, let it check a narrow interface, protocol, or function signature for the fake.
- SHOULD avoid broad types such as TypeScript's `any`. If a wide external TypeScript API requires an assertion such as `as unknown as ExternalType`, isolate it at the point where the fake enters that API.
- SHOULD assert fake boundary options when those options are part of the unit's public behavior.
- MUST keep tests independent: each scenario creates its own mutable data, fakes, and captured side effects unless a shared immutable constant is sufficient.
- SHOULD avoid setup hooks for mutable fake state because they make each scenario's starting state less visible.

## Mocks And Spies

Mocks are useful for expensive, external, nondeterministic, or framework-owned boundaries. They are not a shortcut for changing the unit's internal path.

**Guidelines:**

- SHOULD use manual fakes for large boundary objects, filesystem/network boundaries, clocks, and loggers.
- SHOULD NOT mock neighboring pure helpers unless the test specifically covers how the unit handles that dependency's failure.
- MUST keep module replacements visible near the import or use they affect when the runner supports module mocking.
- SHOULD prefer checked mock signatures for non-trivial arguments or return values when the language and tools support them.
- SHOULD use the runner's cleanup, teardown, or scoped replacement mechanism to restore spies and replaced globals.
