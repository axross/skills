# Styling inputs

Apply these contracts wherever a caller can style a component. Separate what the parent controls from behavior the child must guarantee.

## Root contract

Accept and apply the platform style input on every styled root. Separate it from ordinary forwarding to prevent accidental replacement. Merge caller styles after base, variant and state, except the conditional touch guard. Use zero specificity on web or equivalent native priority so one caller override can control published placement and size including intrinsic defaults. Isolate conflicting animation because order alone cannot guarantee this.

## Web classes

Check dependencies, components and build settings for the actual mechanism. Use the established class helper with caller class last so false entries disappear predictably. Require conflict-aware merging for utility classes since source order could reverse intent. Refer to scoped styles by a consistent local name for readability.

## Native composition

Accept the full root style type including lists and registered values. Compose an ordered array of base, variant, state and caller styles followed only by the conditional touch guard. Prefer the same order inside press-state functions. Never flatten or spread runtime styles into objects because that can break live bindings. Separate conflicting animated writes from promised size and placement overrides. Independent appearance animation needs no extra wrapper.

## Native touch guard

Keep a mounted hidden native pane's published root untouchable. First verify style support for touch targeting. This exception covers root touch alone, with no promise about descendants, accessibility or other inputs. Only component state such as declared visibility may trigger it, never caller styling.

Keep the hiding appearance before caller styles. Remove the caller's touch mode from general forwarding. Insert it if defined before caller styles, so a supplied style key wins when shown. With no key use the supplied input, otherwise omit the key for the platform default. An explicit undefined style key may differ from omission.

After caller styles allow exactly one guard entry. Disable pointer targeting (none) only while hidden, even against an explicit caller enable. Otherwise supply no key, never an unconditional mode. In a variant system use separate look, caller-mode and guard choices, with empty default modes and no guard key for false. Keep opacity, display, visibility, transforms, placement and sizing overridable.

Recompose on state change and keep the guard last across stylesheet updates. Include state, caller style and touch input in a manual cache key to avoid stale behavior. Publish that caller animation and imperative writes on the same root escape the guarantee. They may outrank static order or survive an unchanged render. For controlled writers, own targeting exclusively or move the conflict to another property or inner node. Keep the guard on the original root. Avoid a guard-only wrapper since it could redirect handles and hit testing.

When shown, a caller disable plus a style enable resolves to enabled. Removing the style restores disabled. Removing both restores platform behavior.

## Overrides and variants

Use caller styles for contextual position, margin, size and grid placement. Use a component variant for identity such as destructive intent so the next caller need not reproduce colors. Never reach into internals. Change a public input, root value or shared token instead. Prefer a variant when a second caller needs the identical override.
