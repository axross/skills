# Web analytics

## One collector

Never run a page loader and a bundled collector for the same stream.
They can split device identity and double automatic counts. Prefer checking
what an existing loader emits before adding events.

## Submission

Never wait for analytics on a user path. In debugging or a manual release
check, prefer awaiting the original submission to inspect its status before
checking receipt. A resolved promise can carry a failure code.

## Identity across visits

Accept the loss of anonymous return counts before removing persistent
identity. A fresh device each visit leaves only authenticated links.
Prefer subdomain-local storage only for intentional isolation. Account for
identity and campaign cookies in policy and consent notices. Treat encoded
identifiers as readable.

## Acquisition

Start attribution only once the final URL is known. Exclude your own domains
as referrals or checkout can become the leading acquisition source.
Prefer verifying a real campaign URL through redirects and internal routes.

## Page views

Test client navigation in the actual router. Check which source fires first,
then keep exactly one. Never add manual views alongside working automatic
ones. Prefer one router subscription if manual tracking is needed.

## Performance events

Performance measurements can crowd the product taxonomy. Prefer dedicated
monitoring where available and include them in analytics only when someone
charts them.
