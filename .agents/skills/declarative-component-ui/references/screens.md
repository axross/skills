# Screen routes

## Mounting

Keep a screen mount limited to the exported entry, its own options and route-only literals. A bare re-export suffices when mounting alone. Put the screen body in the owning domain’s screen area as an ordinary component with explicit inputs. Keep fetching, business rules and reusable presentation out of the mount so the screen works in tests and under other URLs. Prefer passing parameters from the route.

## Local identity

Use local parameters by default, including under a pushed screen that leaves its predecessor mounted. Read global parameters only to follow focus deliberately and comment why, since they can name a different screen. Prefer reading at the route and passing values down to isolate the router.

## Untrusted parameters

Even typed paths can receive absent, empty, repeated or hostile values via links, notifications or internal navigation. Parse each input to its required type explicitly or by schema before any use, including rendering, lookup or interpolation in requests, queries or file paths. Handle arrays even for a single string. Show a missing or error surface for invalid or absent inputs. Prefer keeping schemas beside screen models to expose the contract.

## Options

Set each title, header or presentation option once to avoid mount races. Prefer structural choices in the declaring layout and dynamic ones in the resolving route. Prefer reactive screen options for fetched values so late data updates the title.
