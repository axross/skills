# Verify event delivery

## Missing traffic

Check for missing traffic separately on each path. Browser restrictions,
a blocked replay endpoint or a filter can bias the population behind a count.
Respect consent and blocking choices.

## Domain crossings

For one authorized journey across your domains, carry the device and session
identifiers and timestamp across the boundary. Otherwise the journey may split
into two people. Exclude internal referrals to protect acquisition counts.

## Receipt

Confirm arrival, name, properties, identity and app version at the destination.
A local call proves no delivery. In a production-equivalent build aimed at the
intended test project, complete one checkout. Inspect the submission status,
ingestion errors and then the test shopper's timeline. Expect one
`Checkout Completed` with the right total, identity and version. A decline
must add none. Prefer local debug logging while wiring, never in release.
After release prefer inspecting an authorized individual stream since totals
can hide attribution errors.

## Automated checks

Mock the application wrapper in behavior tests. Keep the real client inert
and never send suite traffic to a live project. Prefer asserting the name
and properties alongside the behavior, such as an order total of 42.5.
Where available, prefer a plan coverage check too. One assertion can miss
an unimplemented event.

## Release

Verify in a release or production-equivalent build before declaring success.
Check the received app version. Missing native changes, consent gates,
production routing and remote capture can differ from development.
Prefer watching volume for the first hours to catch runaway emitters.
