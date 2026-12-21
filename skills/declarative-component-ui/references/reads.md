# Route data

## One owner

In server-rendered trees default to reading through protected data access in server components. Follow existing data conventions. Prefer adding client reads only for unmet needs such as polling or infinite scrolling. Never fetch one resource through competing approaches because views can disagree.

## Presentation inputs

Keep queries outside route mounts. Require a protected data source that enforces access internally and supplies only fields needed by the view, never raw records. Never expose the read module as a public action. Prefer framework-independent reads for testability. Future consumers may otherwise disclose private fields.

## Concurrent rendering

Await independent work together within a scope. Never wait for a parent solely for an input already in the route. Prefer starting known descendant work at route entry and passing pending results to individually suspended consumers so comments can load without delaying an article.

## Shared reads

Read a record once per request for both page and metadata by sharing the result or memoizing. Prefer the same for repeated component reads such as session checks. Never assume request memoization crosses requests or enters isolated output caches because each has its own lifetime.

## Client reads

Prefer passing known values down at render time. For client reads require server validation, authorization and filtering before delivery because client filtering cannot protect a response. Prefer matching presentation shapes across paths to prevent drift.

Raw records are Major or Critical if unauthorized fields escape. Missing private read authorization is Critical. Serial independent reads or missing server isolation are Major. Duplicate page and metadata reads are Minor.
