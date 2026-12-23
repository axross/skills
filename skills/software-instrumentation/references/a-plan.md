# Tracking plan

## Sources

Define events, properties, metadata, types and rules by source before generating a
wrapper. Use one written casing convention across all producers. Mixing
Title Case and kebab-case splits a series. Prefer keeping the convention
in the repository as well as the shared plan.

## Publication

Prefer branching the plan with its implementation. Publish the definition
when the code merges so new emissions match the plan.

## Violations

Check what violations the live project flags or rejects. A clean report
cannot see events suppressed by consent or filtered before arrival.
Never use it as proof of completeness. Prefer flagging until the plan
matches reality because rejection destroys data. Investigate inactive
events before deleting definitions. The path may be unreachable.

## Coverage

Prefer failing CI on planned events with no implementation.
A correct type does not prove any caller uses it.

## Schema ownership

Choose deliberately whether to use a shared plan and generator.
Prefer a handwritten typed wrapper for a small team and shared generation
for several teams. Always keep a closed event schema. Arbitrary names
and payloads let spelling drift silently.
