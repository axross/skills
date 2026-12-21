# Reusable operations

## Separate definition and subscription

Define identity and work together outside components. Consume that definition directly. A wrapper hiding the subscription also hides the key needed for refresh and binds every screen to one selection and gate. Prefer sharing across features only once two use it to avoid coupling unrelated views.

## Scope

Scope list, detail and action to the same user and any independently varying server. Derive reads and invalidations from the definition's key to prevent drift. Prefer defining intrinsic freshness there and varying screen options locally.

## Construction

Build definitions without effects or component context so other callers can reuse them. Prefer narrow identifiers and filters. Include every result-changing input in identity. Read mutable store values directly at execution for reads and writes so a captured session cannot go stale.

Grade component-context access in construction Critical. Grade a wrapper replacing the definition, premature store capture or raw component read bypassing cache identity Major.
