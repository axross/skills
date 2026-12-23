# Global styles

Ask which component could own the rule. Keep it there whenever possible to avoid competing definitions and unnecessary overrides.

## Global scope

Allow only neutral box resets including project-wide shape defaults, document settings such as scroll padding and root background, browser chrome such as selection and scrollbars, inherited typography defaults and root containment for document tiers. Never style individual routes or components globally or impose element opinions beyond neutral resets. Prefer a separate token file to allow independent review.

## Specificity

Keep every global selector at zero specificity with a specificity-neutral wrapper so one component class suffices. Never rely on source order alone or use important globally since those invite escalation. Prefer minimal resets to avoid needless restoration.

Wrap every global selector in `:where()` to enforce that limit.

## Layer order

Declare layer order once in its own file and import it before anything populates a layer. Put every rule into its assigned layer since unlayered styles outrank layered ones. Prefer a short sequence such as tokens, base and components to make precedence apparent.

## Color scheme

Declare the browser scheme once at root from a token so system controls follow it. Drive scrollbar, selection and focus ring colors from palette tokens. Prefer exposing the active scheme through a root property so descendants can query it without repeating preference checks.

Set `color-scheme` at root so native controls follow the token.

## Native defaults

Set up app theming once at entry using application preference policy. Consume the selected theme since device settings can disagree. Apply a type role to each text element wherever inheritance is absent. Configure navigator, tabs, headers and status chrome from theme tokens at layout level. Prefer defaults in the theme so screens outside any shared wrapper also receive them.
