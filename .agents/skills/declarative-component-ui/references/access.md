# Protected pages

## Early redirects

An optimistic redirect may save rendering but is bypassable. Never treat it or a cookie’s presence as proof. Require the data owner to verify access on every private read and write.

## Shared identity

Require ownership checks after authentication because identity alone confers no record access. Prefer sharing verification within one request and passing only necessary claims. Repeating verification per component is Minor because it multiplies work.

## Persistent layouts

A layout may show a name, avatar or role-specific navigation. Never authorize descendants there. Sessions may expire without remount and other paths bypass the layout. Require enforcement at every protected page and every access to the data.

## Missing identity provider

Treat every session as absent if configuration is missing and keep development bypasses unreachable in production. Otherwise previews can accidentally expose protected pages.

Critical in review are layout-only or early-only protection, accepting unvalidated sessions, skipping record ownership after authentication and signing in by default without a provider.
