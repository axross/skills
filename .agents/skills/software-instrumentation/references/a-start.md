# Start collecting events

## First identity

Start each client once. Repeating startup on navigation can overwrite the
campaign source. Never pass an unresolved user ID. Identify after login if
necessary. On web prefer waiting for resolved identity and the final URL
because both affect initial attribution.

## Order

Start after required consent and before any event can queue against a
temporary device ID. Prefer an entry point independent of feature imports
so the first screen cannot change that order.

## Environments

Prefer separate projects to isolate production counts. When environments
share one, attach the actual environment to every event and document the
required chart filter in the plan. A hardcoded production label hides leaks.

## Shared journeys

Prefer one project for web and mobile when users cross both. Confirm
identity resolution with the organization owner. Client settings alone
cannot prove how the service links users.
