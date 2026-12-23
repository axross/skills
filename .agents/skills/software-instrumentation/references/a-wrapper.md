# Analytics wrapper

## Client ownership

Use one analytics integration through one importing module to prevent
parallel device histories. Verify identity and consent capabilities before
relying on an older integration.

## Separate streams

Use one default client. Only a separate project requiring its own stream,
such as a tenant's audit trail, justifies a second explicitly named client.
Prefer recording the target and reason beside startup. Never split clients
for default properties, naming or sampling. Each can create its own device
ID and session clock.

## Submission boundary

Normalize names and property keys inside the wrapper. Prefer a closed typed
schema and one analytics provider per wrapper so naming stays consistent.

Contain immediate throws and later rejections from optional tracking there.
Let callers proceed while delivery is pending. Keep business operations
and required privacy actions outside that handler. A failed purge must reach
the withdrawal owner while tracking stays disabled.

Never include properties or client errors in wrapper diagnostics or emit
another analytics event from the handler. End the attempt there unless
an independent authorized sink and guidance to limit diagnostics and
contain sink failures are both available. Apply that guidance if reporting.
