# Progressive rendering

## Static output

Trace all request inputs and uncached reads before claiming static rendering since they can silently require per-visit work. Never force static output over such dependencies. Prefer isolating each in a pending boundary and diagnosing the cause before forcing dynamic rendering.

## Partial rendering

Where supported, prefer a reusable shell with request-dependent regions streaming separately in new applications. Introduce this separately with dedicated review in existing apps because it changes what renders ahead of time.

## Loading views

Prefer the slow segment over root loading to keep other destinations visible. Where speeds differ prefer local boundaries around slow children to let fast ones appear first. Match fallback structure to final layout to avoid shifts.

## Region size

Prefer separate boundaries for independent regions and one boundary for parts that must appear together to prevent staggered arrival. An invisible fallback may isolate deferred work below the fold. Enclose every suspending promise or client-side URL search parameter read in a boundary so it cannot block the page.

## Pregeneration

Prefer popular, stable known destinations such as published articles. Never enumerate an unbounded set. Render the rest on demand and prefer missing outcomes for unlisted paths when the list is exhaustive. Never depend on request inputs before a request exists.

## Timing and review

Prefer deferring nonessential work to avoid delaying a view. Never defer anything required for correctness past delivery.

Uncontained request reads at route entry or in broad layouts, unexplained forced dynamic rendering and unbounded pregeneration are Major. Root loading for one page and mismatched fallback structure are Minor.
