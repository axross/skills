# Style ownership

The component owns appearance and interior geometry. The caller controls placement and allocated size. Classify the purpose of each declaration so a reusable part can move between layouts.

## Geometry

Keep internal child layout, spacing, padding, aspect ratio, color, typography, borders, radii and interaction states inside. Never set contextual placement or size on the child root, including inline and animated styles. Check positioning, offsets, stacking, grid placement, self alignment, flex growth, shrinkage and basis, order, margins and all size bounds across platforms, including logical and shorthand forms.

Allow justified intrinsic defaults, coordinates anchoring an internal badge, structural or state-dependent paint order, actual overlay-host geometry and neutral framework resets. None licenses sibling offsets or arbitrary elevation. Keep intrinsic sizes overridable and subject to token and literal limits.

Full fill or an equivalent full upper bound may claim the allocation. Leave contextual fractions, adjusted fills, layout-specific fixed lengths and viewport sizing on embedded children to the parent through public styling inputs. Keep appearance inside and apply caller sizing to every alternative root, such as an avatar image and initials, to prevent jumps. Prefer commenting on conspicuous size omissions to prevent accidental reversal.

## Caller styles

Accept and apply a caller class on every styled web root and caller style on native. Merge it last except for the conditional touch guard. Use zero root specificity so one class can override. Keep native styles in arrays without flattening or object spreading to preserve runtime updates. Separate conflicting animation from promised placement and size, for example on an inner visual, because static order cannot override all animation writers. No extra wrapper is needed without conflict.

## Native touch guard

Keep a mounted hidden native pane's published root untouchable. First verify style support for touch targeting. This exception covers root touch alone, with no promise about descendants, accessibility or other inputs. Only component state such as declared visibility may trigger it, never caller styling.

Keep the hiding appearance before caller styles. Remove the caller's touch mode from general forwarding. Insert it if defined before caller styles, so a supplied style key wins when shown. With no key use the supplied input, otherwise omit the key for the platform default. An explicit undefined style key may differ from omission.

After caller styles allow exactly one guard entry. Disable pointer targeting (none) only while hidden, even against an explicit caller enable. Otherwise supply no key, never an unconditional mode. In a variant system use separate look, caller-mode and guard choices, with empty default modes and no guard key for false. Keep opacity, display, visibility, transforms, placement and sizing overridable.

Recompose on state change and keep the guard last across stylesheet updates. Include state, caller style and touch input in a manual cache key to avoid stale behavior. Publish that caller animation and imperative writes on the same root escape the guarantee. They may outrank static order or survive an unchanged render. For controlled writers, own targeting exclusively or move the conflict to another property or inner node. Keep the guard on the original root. Avoid a guard-only wrapper since it could redirect handles and hit testing.

When shown, a caller disable plus a style enable resolves to enabled. Removing the style restores disabled. Removing both restores platform behavior.

## Context or identity

Use caller styles for position, size, margin and grid placement. Expose a variant for identity such as outlined appearance or destructive intent so callers need no private knowledge. Never pierce scopes or override unpublished classes. Use public inputs, a caller class on the root or shared tokens. Prefer promoting an identical override at its second caller to avoid divergence.

## Style sharing

Give each component its own matching style module. Never import another component's styles because changes then silently affect both. Extract common appearance into a shared component. Multiple roots may share the module when their components are defined together. Prefer splitting styles when components split.

## Child size

Pass dimensions through the child's public styling input, never through a selector into it. Separate outgoing classes from internal rules, outside web scope blocks, so the intended recipient is visible. Prefer naming them for the child they size.
