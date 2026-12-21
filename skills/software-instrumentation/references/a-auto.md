# Automatic capture

## Platform coverage

Check support and defaults in the installed release's documentation before
planning around them. Never assume that mobile screens, sessions or taps
arrive because browser events do.

## Event ownership

Include automatic event and property names in the tracking plan. Prefer to
inventory enabled capture before adding code. Never duplicate an automatic
event by hand. Enable element tracking selectively since changing page
structure can generate many distinct values and clicks.

## Effective collection

Check live remote settings too when enabled, including for privacy claims.
Verify whether the captured click identifies **Pay**.
Reuse it for that question. A decline can yield the same click, so emit
`Checkout Completed` on confirmed success and verify receipt.

## Displayed content

Mask rendered personal text explicitly. Pattern filters miss arbitrary
names and addresses. Never rely on them for personal data or override
protections to restore sensitive values. Prefer inspecting captured text on
pages with account details, including labels on clicked elements.

## Event processing

When excluding events or fields, drop them before they leave the client.
For example, remove email and discard internal traffic. Filtering at
ingestion may retain raw values.
Prefer one shared enrichment step. Keep blocking and failure-prone work off
that path because an exception can lose events. Verify retries and batching
before trusting a replacement transport.
