# Event payloads

## Shape

Check shape at the wrapper and stay within transport limits. Oversized
values may truncate silently. Prefer roughly twenty properties or fewer.
A much wider payload may hide several facts under one name.

## Taxonomy

Keep unbounded values out of names and preferably out of keys too.
Prefer a property value for a variable attribute. Fix approaching limits at
the source because received values can disappear from indexes or selectors.

## Profiles

Keep occurrence details on events. A profile change replaces the current
value and affects future events. Write origins such as first plan and signup source once.
Replace current attributes, increment totals, distinguish ordered list
additions from unique ones. Remove a list item to preserve its siblings or clear the entire attribute. Respect update
limits and prefer bounding list size. Never hardcode build or environment
constants as person attributes.

## Accounts and money

Distinguish membership from the account involved in one event. Prefer
account attributes on the account and personal attributes on the person
so accounts remain countable. Use dedicated revenue fields and specify the
transaction type every time. A numeric total alone can hide a refund or
disappear from revenue reports.

## Retries and queues

Give every retryable event a stable deduplication key. Preserve the identity
used for deduplication and check its time window. Flush permitted pending
events before page unload, process exit or the end of a serverless invocation.
Prefer client defaults to widening the loss window and reserve bulk batching
for high-throughput servers within transport limits. Check actual offline
retention before relying on loss or eventual delivery.

## Automatic fields

Disable IP collection at source when derived location is forbidden.
Avoid repeating automatic fields such as language or platform because
the two copies can drift.
