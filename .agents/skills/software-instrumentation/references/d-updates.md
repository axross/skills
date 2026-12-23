# Managed mobile applications

## Resolved frames

Build uploads grant no runtime permission. For approved script stacks intended to resolve, check a release frame by default.

## Startup

Gate initialization and root instrumentation separately. Uploads require neither runtime effect.

## Navigation

Leave routing capture off if context or automatic spans are excluded. For permitted traces match the actual router.

Apply identical gates to programmatic navigation to avoid a second capture path.

Check runtime support before enabling features unavailable in a generic client.

Prefer verifying received route patterns and stripping sensitive parameters before capture.

## Update context

Check every sender for automatic update IDs, channel, runtime and emergency fallback events. Exclude unapproved tags, context and events. Disable uncontrollable enrichment.

Distinguish updates when one release and path would collide. Two installations of one store version can run different code.

Prefer alerting on permitted emergency reversions because the application may appear healthy.

Prefer deriving environment from an approved channel to separate previews.

## Evidence

Verify in development or release builds. Never diagnose failure solely from a generic client that cannot run native paths.

Prefer runtime checks for unsupported options.
