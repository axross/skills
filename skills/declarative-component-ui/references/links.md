# Links across platforms

## Direct navigation

A real link retains accessibility, long press and opening in another context. Use one for every direct press, subject to the cloning exception below. Reserve imperative navigation for destinations that depend on later work, such as submission. Prefer replacing a completed step so Back cannot reopen it.

## Destinations

Pass a path pattern and parameters as a structured destination. Use the declared pattern, never interpolation or a substituted path. This preserves checks on renames and missing inputs and allows encoding reserved characters in a slug. Prefer the same form for imperative calls.

## Long press

For substantial destinations such as a detail screen, prefer a preview where supported. A menu may expose actions available there to save a trip. Keep the link usable without either feature because platforms differ.

## Cloned controls

Never let a link clone a styled element directly. It can steal the style reference and lose the background only in release. Let it clone a plain wrapper or navigate imperatively from the press instead. Record why at the site so the workaround survives cleanup.

## Inbound links

Declare the app scheme and complete platform association separately for verified links. Registration alone cannot prove ownership. Handle both cold and running arrivals and validate every value before use on both paths. Prefer translating an unrecognized callback at the routing boundary before matching, keeping screens independent of senders.

Opening a link must never perform an action such as deletion, payment, sign-out or changing settings. Anyone can publish a URL. Show what will happen and require confirmation. Prefer testing a nested link from cold launch to expose missing anchors or inputs.
