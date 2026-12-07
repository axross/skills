---
name: react-component-styling
description: Writing, reviewing, or refactoring React component styles, typography, fonts, or language/locale-driven text roles on web or mobile native — token and stylesheet mechanics. Web content-language `lang` and independent `dir` belong to markup, not typography tokens; language-preference initialization belongs to component/app-state practices, and design rationale to high-fidelity UI design. Covers scoped CSS Modules and consumer class overrides, native Unistyles variants and style composition, `StyleSheet.create`, theme/token files, global styles, "dark mode", "container query", "breakpoint", "responsive", "touch target", "hover on mobile", "safe area", "className", "colour gamut", "P3", "@supports", "Baseline", "reduced motion", and surfaces wrong at a width, pointer type, or colour scheme.
user-invocable: false
---

# React Component Styling

Use this capability whenever you write, review, or refactor the styles of a React component — a CSS Module, a Unistyles stylesheet, a theme file, or the global styles beneath them. It owns **implementation mechanics**: which properties belong to a component and which belong to its consumer, what shape the design tokens take and how they are consumed, how a surface adapts to viewport, container, pointer type, colour gamut and motion preference, and in what order the properties are written.

It does **not** own design rationale. Visual hierarchy, contrast targets, what a colour means, how much motion is tasteful, whether a state reads as interactive, and when an off-scale length may be admitted as approved local geometry — those belong to a high-fidelity UI design capability. Where a rule here has a design counterpart, this skill states the mechanic and points at that capability rather than restating its reasoning.

This skill is self-contained and prescribes token **shapes**, never token **values**. The palette, the ramp, the type scale, and the spacing steps are the host project's. Semantic tokens are the default; a missing role calls for a token, not an arbitrary literal. [Snapping to the Scale](./references/theming.md#snapping-to-the-scale) distinguishes permitted literal categories from approved local geometry.

For an existing component, follow the adapter for its stylesheet. For a new component, use the project's primary styling mechanism. Start with [CSS Modules](#css-modules-web) for a scoped web root or [Unistyles](#unistyles-mobile-native) for native variants. The native adapter also covers verification on web when the project shares those styles there.

Choose the other topics by the decision the change affects. A consumer override calls for [Style Composition](#style-composition). A new browser feature calls for [Feature Support and Fallbacks](#feature-support-and-fallbacks). Check the [rendering conditions](#verifying-a-styling-change) the change affects.

The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "MAY", and "OPTIONAL" in this document are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Style Composition

See [style-composition.md](./references/style-composition.md) for:

- separating contextual consumer placement from intrinsic defaults, internal coordinates, structural/state paint order, overlay-host geometry and neutral root resets
- [accepting a consumer's styles](./references/style-composition.md#accepting-a-consumers-styles) on a styled root, including `className`, native `style` and overrides that conflict with animation
- [guarding a hidden native pane](./references/style-composition.md#a-component-owned-interaction-invariant) when the caller can set `pointerEvents` through either a style or a prop
- deciding when a consumer overrides a child's styles rather than the child growing a prop
- pairing one style module per component, and sharing a component instead of sharing a stylesheet
- sizing a child from its parent, and the "appearance here, size there" split

## Design Tokens and Theming

See [theming.md](./references/theming.md) for:

- [adding or renaming a token](./references/theming.md#token-families) and choosing the shape for its family
- [applying a composite text role](./references/theming.md#composite-text-roles) with its family, size, leading, and weight
- [classifying a native font family at registration](./references/theming.md#classify-a-font-family-for-native-text-roles) from its OpenType name table and applying a per-face token in a text role
- [resolving text roles for the effective language or script](./references/theming.md#resolve-roles-for-the-effective-language) and synchronizing affected appearance mappings when the app's language changes
- [setting web content language and writing direction](./references/theming.md#resolve-roles-for-the-effective-language) on the document and text runs independently of theme font selection
- [changing a px-keyed spacing step](./references/theming.md#spacing-radius-and-border-width) and [snapping ordinary off-scale spacing to the nearest step](./references/theming.md#snapping-to-the-scale)
- [declaring named radius and border-width tiers](./references/theming.md#spacing-radius-and-border-width), including how a token module reads the platform-defined native hairline constant
- [choosing a duration or a role-named easing token](./references/theming.md#duration-and-easing)
- [checking a literal colour, spacing, radius, border-width, type, duration, or easing value](./references/theming.md#snapping-to-the-scale) against the permitted categories, [assessing off-scale local geometry](./references/theming.md#approved-local-geometry), and [expressing an approved length in a component-scoped custom property](./references/theming.md#expressing-an-approved-local-length)
- [reading a token outside a stylesheet](./references/theming.md#reading-a-token-outside-a-stylesheet) for icon colour and size, navigator options, or animated values

## Colour and Gamut

See [color-and-gamut.md](./references/color-and-gamut.md) for:

- the internal 13-step ramp behind generic UI roles, and the separate domain-role and optional component-alias namespaces
- the step-to-role table, the colour schemes a project declares, and the alpha ramp
- picking a step by role rather than by how it looks in one scheme, and what a per-scheme override signals
- preferring a wide-gamut colour format, deciding whether it needs an sRGB fallback from the project's support matrix rather than from the format, and which of `@supports` and `@media (color-gamut:)` answers which question
- the colour-space reality on mobile native, and what it means for parity with web

## Fluid and Responsive Sizing

See [fluid-and-responsive.md](./references/fluid-and-responsive.md) for:

- fluid scalar tokens built with `clamp()`, and which tokens stay fixed
- choosing between viewport units and container units, and why root-level tokens force the viewport
- tiering a surface against its own container rather than the viewport, and propagating the tier to descendants
- declaring breakpoints, and what belongs at a breakpoint versus in proportional sizing
- measuring the space a parent gives a native component, handling the first layout and preserving caller overrides

## Adaptive Styling

See [adaptive-styling.md](./references/adaptive-styling.md) for:

- which conditions belong in a media query and which belong elsewhere
- honouring a reduced-motion preference on both platforms
- gating hover styles on the primary pointer, and why that gate differs from the one used for sizing
- sizing an interactive target from the pointer type, on both axes, and expanding a hit area without moving the visual
- print styles, and writing direction-agnostic styles for right-to-left layouts

## Feature Support and Fallbacks

See [feature-support.md](./references/feature-support.md) for:

- authoring, keeping, or removing a fallback for a web platform feature
- deciding a guard from the feature's interoperability across the project's own browser support matrix, rather than from its format or its age
- identifying which supported browser versions reach a surface through every enclosing gate and need the fallback
- a block-gating feature such as `@scope` as a one-time adoption decision rather than a per-use guard
- `@supports` for what the browser understands against `@media` for what the environment has
- interoperability and consequence as the two axes a guard answers separately

## Style Property Order

See [style-property-order.md](./references/style-property-order.md) for:

- writing or reviewing the property group order inside a single style block
- where custom properties, nested at-rules, and pseudo-selector blocks sit
- writing or reviewing composed-style order — base, variant, state, animated, consumer, then the state-owned guard entry that follows the consumer and contributes `pointerEvents` only while its state holds — without mistaking array order for Reanimated precedence

## Global Styles

See [global-styles.md](./references/global-styles.md) for:

- adding a rule to a global stylesheet, and what belongs in global styles versus a component
- weakening global styles so a component can override them without a specificity fight
- declaring or reordering cascade layers on web
- setting the colour-scheme declaration, scrollbar, and selection styling
- the mobile-native equivalents of a global stylesheet

## CSS Modules (web)

See [css-modules.md](./references/css-modules.md) for:

- [creating a scoped root](./references/css-modules.md#the-module-skeleton) in a `.module.css` file and exposing it to a caller’s class
- keyframes placement and animation naming
- propagating style context to descendants through custom properties
- size-based styling with container queries and container-relative units
- styling a third-party component through its state attributes, and the one narrow case for `!important`
- scroll-driven animation, modern units, and logical properties

## Unistyles (mobile native)

See [unistyles.md](./references/unistyles.md) for:

- writing a Unistyles `StyleSheet.create` call versus a narrowly justified React Native constants-only token read
- configuring native System adaptation versus explicit Light/Dark selection, mutually exclusive adaptive/initial settings, and product-owned fallback policy
- safe-area-aware styling with the mini runtime
- [selecting a closed variant](./references/unistyles.md#variants-versus-dynamic-functions) and [composing the selected entries](./references/unistyles.md#merging-styles) with caller styles or a hidden-pane guard
- [styling an open runtime value](./references/unistyles.md#open-runtime-values) such as a measured width
- [resolving competing states and verifying variant transitions](./references/unistyles.md#resolve-shared-properties-before-selecting-variants) on native and on web when the native styles are shared
- checking a measured style across a mounted theme switch, first use after a switch, remeasurement and caller overrides
- reading the theme outside a stylesheet
- platform-forked style files, and the navigation-cloning caveat that silently drops styles

## Verifying a Styling Change

A styling change is verified by looking at the surface under every condition the rules above make conditional — not by the type-checker, which sees none of them. Reviewing one rendering proves one branch. This section names the checks a styling change earns; how the result is then reported — which of them ran, which were skipped, and what risk a skip leaves — belongs to a **software development capability** under its verification topic, which owns it for every kind of change.

**Guidelines:**

- MUST check both colour schemes for any change that touches colour; a surface legible in one and not the other is a defect, not a polish item.
- MUST check both pointer classes for any change to an interactive surface — a coarse-pointer rendering for target size, a fine-pointer rendering for hover.
- MUST check the reduced-motion branch whenever an animation or transition is added or changed.
- MUST check the width range a fluid or container-tiered surface spans, at minimum the two ends and one point either side of each breakpoint.
- SHOULD check a wide-gamut display and an sRGB display when a colour is authored outside the sRGB gamut.
- SHOULD check a right-to-left rendering when a change adds directional properties.
