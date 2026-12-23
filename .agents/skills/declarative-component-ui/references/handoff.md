# Server-rendered views

## Request isolation

Create a separate view cache per request. Never expose a process singleton to server code, including through shared modules, since another viewer could receive it. Hold one browser instance per session even through initial suspension to avoid discarding results.

## Initial freshness

Set a nonzero default freshness window for server-prepared data so mounting does not repeat every read.

## What crosses

Only transfer data the browser may read. Redact internal error details since page readers can inspect the whole payload. Extend existing eligibility checks when selecting entries to avoid accidentally including failed or pending data. Prefer a small payload since every visit pays for it.

## First paint

Never prepare unauthorized data even for a hidden component. Reuse the same read definition on both sides and preferably verify the result arrived because mismatches silently repeat work. Prefer waiting only for first-paint needs and letting other results arrive later.

## Boundary

Keep handoff decisions separate from where components render because compatible data alone cannot determine placement.

Grade shared server caches and unauthorized payloads Critical. Browser recreation, immediate expiry and unredacted errors are Major. Key mismatch and replacing eligibility rules are Minor, raising replacement to Major when it includes failed entries.
