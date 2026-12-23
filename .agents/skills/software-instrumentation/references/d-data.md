# Diagnostic data and content

## Data classes

Check current consent and allowed signals before choosing categories. Even structural context such as opaque IDs, stacks and build metadata needs permission. Payloads disclose actual values.

Default bodies in either direction, model inputs and outputs, raw input and other content off.

Record beside each exception what an identifier cannot answer.

Prefer permitted identifiers where sufficient.

Require security and privacy review for enabling content.

## Collection controls

Check supported controls separately per installed runtime. One may lack another's restrictions.

Never enable every category as a shortcut to identifiers.

Set collection policy explicitly so reviewers can see it.

Prefer source allowlists and exclusions over later cleanup.

## Defaults

Inspect actual default collection before declaring safety. Local variables, neighboring source lines, URL queries and fragments and console trails can expose payloads.

Reduce frame variables and surrounding source on credential or regulated surfaces by default.

Keep secrets out of URLs regardless of query conventions.

## Outbound filtering

Prevent forbidden capture and storage at source. Filter approved events by signal and inspect final serialization for late additions.

Handle sanitizer throws and rejections inside the filter. Drop the original, partial output and exception. Never retry, report or redirect any of them, even to local logging or console bridges.

Use each signal's supported drop or disable mechanism. An error filter cannot govern independent senders.

Prefer visible category controls to fragile code. Reserve custom filters for gaps.

Never add excluded content back.

## Active leaks

If production is sending sensitive data, apply server scrubbing first for immediate coverage, then fix clients.

Never rely on server removal to prevent data leaving devices.

Prefer recording server rules beside client configuration so maintainers see both.

## Affected accounts

Associate users only by permission and use internal IDs. Without one, affected-account counts are unavailable.

Clear user scope on sign-out to prevent misattribution.

Add role, plan or tenant only if separately approved and useful for triage.

## Indirect disclosure

Require approved route and transaction names. Concrete paths can reveal IDs or search terms.

Prevent forbidden navigation parameter capture or disable routing instrumentation.

Apply event content rules to trail text and data because they travel together.

Treat free text as unscrubbable and cover it in privacy documentation instead of relying on filtering.

## Privacy declarations

Include crash, performance and other diagnostics in required platform declarations to avoid late release failures.

Revisit them for every added signal including replay, profiling and feedback.
