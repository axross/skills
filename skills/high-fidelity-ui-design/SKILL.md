---
name: high-fidelity-ui-design
description: Designing, building, or reviewing the appearance and behavior of a production UI, from a button's focus and disabled states to a complete surface. Triggers on "focus ring disappears", "interaction states", "design tokens", "dark mode", "contrast", "typography", "spacing scale", and "touch target". Use wireframe or breadboard design for low-fidelity regions and flow, and React component styling for stylesheet implementation. Covers semantic tokens, layout, type, color, interaction feedback, and accessibility.
user-invocable: false
---

# High-Fidelity UI Design

Design or review how a web or native surface looks and responds at full fidelity. Use the host project's semantic tokens for real color, type, spacing, radii, motion, and interaction states. Add a missing role through the design system, unless a spacing length qualifies as approved local geometry or the value specifies an icon’s drawn dimensions. Use a semantic color for its fill.

For a focused decision, follow the matching bullets below. For a whole-surface review, walk all six topics and check each decision the surface calls for, including treatments missing from the mockup.

The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "MAY", and "OPTIONAL" in this document are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Design Tokens and Theming

See [tokens-and-theming.md](./references/tokens-and-theming.md) for:

- adding a missing role, choosing a component alias, or auditing a surface's bindings to semantic tokens
- defining or changing light and dark theme mappings, elevation tones, or appearance switching

## Layout, Hierarchy, and Spacing

See [layout-and-spacing.md](./references/layout-and-spacing.md) for:

- arranging or reviewing a screen's hierarchy and groups, including the squint test, proximity, and whitespace
- deciding [whether the screen needs a filled primary action](./references/accessibility-and-cognitive-load.md#decide-whether-a-screen-needs-a-filled-primary-action) before choosing its focal elements
- choosing grid spacing, responsive columns, or safe-area insets across device sizes, and checking [reflow at a viewport width of 320 CSS pixels](./references/layout-and-spacing.md#respect-safe-areas-and-design-adaptively-across-device-sizes)
- deciding whether a measured off-scale length qualifies as approved local geometry, or belongs to the type ramp or icon artwork

## Typography

See [typography.md](./references/typography.md) for:

- choosing or reviewing a semantic type scale for headings, labels, and body copy
- choosing text roles by language, script, and purpose, including invariant numeric or symbolic faces
- verifying supported-script shaping and fallback clusters, mixed-script coverage, long translations, language/appearance changes, and native accessibility text sizes
- tuning body text for readability — size, measure, and leading

## Color and Contrast

See [color-and-contrast.md](./references/color-and-contrast.md) for:

- checking [contrast](./references/color-and-contrast.md#meet-contrast-minimums-for-text-and-non-text-ui-per-theme) on any text or required control cue in each theme, including focused and disabled buttons and their explanatory text
- resolving [effective colors](./references/color-and-contrast.md#verify-effective-colors-not-token-structure) when state layers, backdrops, or foreground opacity change a pairing
- distinguishing statuses, actions, or chart series that depend on color

## Interaction States and Feedback

See [interaction-states-and-feedback.md](./references/interaction-states-and-feedback.md) for:

- specifying a control's [individual states](./references/interaction-states-and-feedback.md#design-a-complete-differentiated-set-of-interaction-states), including missing states, and [overlaps and exits](./references/interaction-states-and-feedback.md#resolve-competing-states-and-verify-their-exits) such as focus → disabled → enabled
- deciding [when to disable an action and how to explain it](./references/interaction-states-and-feedback.md#prefer-clear-error-surfacing-over-silently-disabled-controls)
- sizing touch targets, choosing an operable dense-grid interaction, or distinguishing controls from static elements
- designing [field errors and failed-submit notification](./references/interaction-states-and-feedback.md#associate-validation-errors-and-notify-users-on-failed-submission) for web or native, writing error messages, or matching feedback to response time

## Accessibility and Cognitive Load

See [accessibility-and-cognitive-load.md](./references/accessibility-and-cognitive-load.md) for:

- specifying or reviewing [keyboard focus visibility and order](./references/accessibility-and-cognitive-load.md#provide-a-visible-high-contrast-focus-indicator-and-a-logical-focus-order), including a button that retains focus while disabled
- adding or reviewing motion, native semantics, or labels for assistive technology
- checking [chart information equivalence](./references/accessibility-and-cognitive-load.md#provide-task-relevant-chart-information-beyond-identification) separately from identification
- choosing [which action, if any, gets a filled button](./references/accessibility-and-cognitive-load.md#decide-whether-a-screen-needs-a-filled-primary-action) on a form, instant-save settings screen, or read-only view
- reducing cognitive load and investing in visual quality without masking usability
