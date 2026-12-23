# UI writes

## Submission

Where direct server actions exist, prefer them for app UI writes and invoke them directly to preserve integration. Prefer native submission without scripts when pending and error feedback are unnecessary. Prefer integrated action state for pending, error or optimistic views so they follow the submission.

## Results

Only serializable, non-sensitive results may reach clients. Map failures to controlled display values and never return raw errors or stacks as they leak details. Redirect outside ordinary catches or rethrow navigation so it succeeds.

## Render

Never invoke writes in render because it can repeat. Use events, actions or effects and prefer repeat-safe submissions where possible. Never capture secrets in client-transferable actions because even protected captures can leave the server.

## Review

Swallowed redirects and raw error or stack returns are Major because users stay on the wrong page or see internal details.
