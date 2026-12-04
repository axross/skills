# Unistyles (mobile native)

Apply this reference to a mobile-native component that already uses Unistyles, and to a new one when Unistyles is the project's primary styling mechanism.

This guidance covers mobile-native authoring. When those native styles are shared on web, verification also covers that web target. Web-only Unistyles authoring is outside scope.

## The Stylesheet Signature

A Unistyles stylesheet is a function of the theme and, when it needs device metrics, of the mini runtime. Styles recompute in native code when a dependency changes, without a React re-render — which is why values have to come through this signature rather than be read in the component body.

**Example:**

```tsx
import { StyleSheet } from "react-native-unistyles";

const styles = StyleSheet.create((theme, rt) => ({
  screen: {
    flex: 1,
    paddingTop: rt.insets.top,
    backgroundColor: theme.colors.background.neutral.app,
  },
}));
```

**Guidelines:**

- MUST create Unistyles stylesheets with `StyleSheet` from the Unistyles package, not React Native, so styles participate in the theming and runtime update path.
- MAY read a React Native platform constant in a narrowly justified constants-only token module, naming its source distinctly, as in [the hairline token example](./theming.md#spacing-radius-and-border-width). This permits neither React Native stylesheet creation in the Unistyles update path nor spreading or flattening Unistyles styles.
- MUST configure themes and breakpoints once at the app entry point, selecting adaptive or explicit theme configuration under [Native Theme Selection](#native-theme-selection).
- MUST take values from the `theme` argument rather than importing the palette module directly; a direct import bypasses the update path and freezes at the theme that was current when the module loaded.
- MUST NOT branch on the device colour scheme in a styled component; read the selected theme through Unistyles so explicit preferences and runtime changes use the same update path.

## Native Theme Selection

[Unistyles v3 theming](https://www.unistyl.es/v3/guides/theming/) supports adaptive themes and explicit selection. An application's System preference follows the OS; explicit Light or Dark remains selected when the OS scheme changes. Theme policy belongs to the application, not to this capability.

Disabled adaptation is an API precondition for `setTheme`, not evidence that consecutive disable-then-select calls are native-safe across v3. [Issue #1179](https://github.com/jpudysz/react-native-unistyles/issues/1179) reports iOS release crashes on 3.2.4 during theme transitions, including immediate disable-then-select calls. [Release 3.4.0](https://github.com/jpudysz/react-native-unistyles/releases/tag/v3.4.0) includes an associated lifetime fix, but [the fix PR](https://github.com/jpudysz/react-native-unistyles/pull/1266) explicitly did not verify that issue's original reproduction. Neither a universally safe minimum version nor a portable delay or workaround is established here.

**Guidelines:**

- MUST enable adaptive themes for System mode with the reserved `light` and `dark` themes registered; returning to System re-enables adaptation with `UnistylesRuntime.setAdaptiveThemes(true)`.
- MUST select an explicit Light or Dark theme with `setTheme` only while adaptation is disabled; `UnistylesRuntime.setAdaptiveThemes(false)` satisfies that API precondition, not a native-safety guarantee.
- MUST verify theme transitions against the consuming project's installed Unistyles version and native targets rather than treating consecutive calls as a universally safe recipe.
- MUST NOT combine enabled `adaptiveThemes` and `initialTheme` configuration; those startup options are mutually exclusive.
- MUST resolve an unset or invalid stored preference using the consuming application's fallback policy, not an assumed Dark default.

## Safe Areas

> **Twin section.** The stylesheet mechanics below are deliberately restated, in shorter form, by an Expo app development capability's safe-areas reference, so that skill stands alone where this one is not installed. This copy owns the topic and governs wherever both are installed, naming the concrete style system where the other names mechanisms generically. Both copies are maintained; a difference in what they **require** is a defect in whichever was edited alone. That skill additionally owns what this one does not: which edges a screen owns once navigators supply their own chrome, edge-to-edge configuration, and the fallback when no style system exposes insets.

The mini runtime carries the safe-area insets, so safe-area handling belongs in the stylesheet rather than in a provider-and-hook wrapper around the component. An inset is a _minimum_ clearance, not a padding value — a device with no notch reports zero, and a surface that uses the raw inset then has no gutter at all.

**Example:**

```tsx
const styles = StyleSheet.create((theme, rt) => ({
  row: {
    paddingTop: rt.insets.top,
    paddingBottom: rt.insets.bottom,
    paddingStart: Math.max(rt.insets.left, theme.space.x16),
    paddingEnd: Math.max(rt.insets.right, theme.space.x16),
  },
}));
```

**Guidelines:**

- MUST take safe-area insets from the mini runtime rather than from a separate safe-area context hook when the value is consumed by a style.
- MUST combine a horizontal inset with the surface's own gutter as `Math.max(inset, gutter)`, so a device without an inset still gets the design's spacing.
- MUST apply insets with the direction-agnostic properties (`paddingStart` / `paddingEnd`), not `paddingLeft` / `paddingRight`, so a right-to-left layout mirrors correctly.
- MUST apply an inset at the surface that actually reaches the screen edge; applying it further in leaves a visible gap, and applying it twice down a tree doubles the clearance.
- MUST NOT treat the mini runtime as a source of parent geometry — it exposes screen, insets, status and navigation bars, breakpoint, orientation, pixel ratio, font scale, and content-size category, all device-level ([Mini runtime](https://www.unistyl.es/v3/references/mini-runtime/)). Parent size requires measurement (see below).

## Variants versus Dynamic Functions

Use [variants](https://www.unistyl.es/v3/references/variants/) for named options and [compound variants](https://www.unistyl.es/v3/references/compound-variants/) for combinations. A measured width or another continuous input belongs under [Open Runtime Values](#open-runtime-values).

**Example — button frame with the Unistyles 3.9.0 Metro resolver and no Unistyles Babel transform:**

```tsx
import type { ComponentPropsWithRef, JSX } from "react";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";

const styles = StyleSheet.create((theme) => ({
  button: {
    borderRadius: theme.radius.md,
    variants: {
      tone: {
        neutral: { backgroundColor: theme.colors.solid.neutral.rest },
        accent: { backgroundColor: theme.colors.solid.accent.rest },
        default: { backgroundColor: theme.colors.solid.neutral.rest },
      },
      size: {
        sm: { minHeight: 36, paddingHorizontal: theme.space.x12 },
        md: { minHeight: 44, paddingHorizontal: theme.space.x16 },
        default: { minHeight: 44, paddingHorizontal: theme.space.x16 },
      },
    },
    compoundVariants: [
      {
        tone: "accent",
        size: "md",
        styles: { paddingHorizontal: theme.space.x24 },
      },
    ],
  },
}));

type FrameProps = ComponentPropsWithRef<typeof View> & {
  tone?: "neutral" | "accent";
  size?: "sm" | "md";
};

function ButtonFrame({ tone, size, style, ...props }: FrameProps): JSX.Element {
  const selected = styles.useVariants({ tone, size });
  return <View style={[selected.button, style]} {...props} />;
}
```

The [3.9.0 native implementation](https://unpkg.com/react-native-unistyles@3.9.0/cxx/core/HostUnistyle.cpp) returns a selected sheet. Read its entries on every render, including after changing `tone` from `"accent"` to unset so the button takes its `default` tone. The shipped [codemod](https://unpkg.com/react-native-unistyles@3.9.0/codemods/use-variants.js) makes those reads explicit when migrating standalone calls from the Babel integration. For a trailing interaction guard, see [Merging Styles](#merging-styles).

**Guidelines:**

- MUST express closed options such as intent, size and boolean state with variants and compound variants.
- MUST call `styles.useVariants(...)` in the component body under the rules of hooks. With the 3.9.0 Metro resolver and no Unistyles Babel transform, read the selected entries from the returned sheet.
- MUST declare a `default` option in each group. Pass `false` explicitly to select the boolean `false` option. An unset value selects `default`.
- MUST repeat every option key in each style that declares the same variant group, using an empty object where a style has nothing to add, or the group's type becomes a mismatched union.

### Open Runtime Values

For open values, follow the project's convention. In its absence, compose an independent dimension at the use site, or use a [dynamic entry](https://www.unistyl.es/v3/references/dynamic-functions/) when the input determines several stylesheet properties.

For example, a bar receives its parent's measured width and an optional caller `style`. Until measurement it has zero width. Both implementations keep its height and colour in the registered stylesheet and accept the same props.

```tsx
type BarProps = ComponentPropsWithRef<typeof View> &
  Readonly<{ measuredWidth: number | null }>;
```

**Dynamic entry.** Pass the measured width as a serializable argument and keep the returned style intact.

```tsx
const styles = StyleSheet.create((theme) => ({
  bar: (width: number | null) => ({
    width: width ?? 0,
    height: theme.space.x4,
    backgroundColor: theme.colors.solid.accent.rest,
  }),
}));

function Bar({ measuredWidth, style, ...props }: BarProps): JSX.Element {
  return <View style={[styles.bar(measuredWidth), style]} {...props} />;
}
```

**Separate measured value.** Keep the theme-backed entry attached to the bar. Compose only the width in a plain style object and apply the caller's style last.

```tsx
const styles = StyleSheet.create((theme) => ({
  bar: {
    height: theme.space.x4,
    backgroundColor: theme.colors.solid.accent.rest,
  },
}));

function Bar({ measuredWidth, style, ...props }: BarProps): JSX.Element {
  return (
    <View
      style={[styles.bar, { width: measuredWidth ?? 0 }, style]}
      {...props}
    />
  );
}
```

**Non-normative source caveat — Unistyles 3.3.0 native.** An uncalled dynamic entry has no captured result dependencies: the [native proxy](https://github.com/jpudysz/react-native-unistyles/blob/744f33205d63ba291e3aea979ea80f0c27b67c87/packages/unistyles/cxx/parser/Parser.cpp#L582-L615) invokes its stored function before parsing the returned dependency metadata. Babel generating that metadata is not the same as native code reading it.

The outer stylesheet factory's JavaScript `length`, not the dynamic entry's argument count, [determines its native classification](https://github.com/jpudysz/react-native-unistyles/blob/744f33205d63ba291e3aea979ea80f0c27b67c87/packages/unistyles/cxx/core/StyleSheetRegistry.cpp#L15-L35). A one-argument theme factory is [selected on every `THEME` change](https://github.com/jpudysz/react-native-unistyles/blob/744f33205d63ba291e3aea979ea80f0c27b67c87/packages/unistyles/cxx/core/UnistylesRegistry.cpp#L200-L238), without a known matching dependency. A two-argument theme/runtime factory is dependency-gated; a known match in another entry can select the whole sheet. Empty dependencies in one entry alone do not exclude other refresh paths through affected linked nodes.

If no applicable path refreshes that sheet, an uncalled entry can retain an old theme-capturing closure. Its first call after the theme change can use that closure before capturing dependencies; capture does not replay the missed event. A later matching update has a [closure-replacement path](https://github.com/jpudysz/react-native-unistyles/blob/744f33205d63ba291e3aea979ea80f0c27b67c87/packages/unistyles/cxx/parser/Parser.cpp#L285-L425), so permanent staleness does not follow. These are source-control-flow observations, not a reproduced native failure or verified on-device recovery. They establish no blanket ban, guaranteed remedy, safe version, or behavior on other releases or web.

**Guidelines:**

- MUST express an open runtime value with either a dynamic entry or a separate value composed with the registered style. Keep theme-derived properties in the stylesheet. Place the caller's style after the measured value so it can override the width. Follow [Merging Styles](#merging-styles) for the full array order. A project MAY restrict dynamic functions locally.
- MUST NOT expect a single style to be both a dynamic function and a variant declaration; pick one per style.
- MUST pass only serializable arguments to a dynamic function; they cross into native code.

### Verifying a Measured Style

For example, give the parent a width of 120 and switch from a blue accent to an orange accent. A mounted bar should change to orange at the same width. In a fresh run, a bar first mounted after that switch should already be orange.

**Guidelines:**

- MUST switch between themes with visibly different bar colours while the bar stays mounted. Hold the measured width at a positive value and leave the colour unoverridden so the rendered colour shows whether the registered theme binding updated.
- MUST check first use separately. In a fresh run, register the stylesheet under the initial theme. Measure a positive parent width while the bar remains unmounted and its entry unused. Switch themes, then mount the bar with that width and check its colour on the first render. With a dynamic entry, even an earlier call with `null` would exercise a different path.
- MUST check the fallback width before measurement and the measured width afterward. Set a conflicting caller width and resize the parent. Check that the caller still controls the rendered width after remeasurement, then remove the override and check that the latest measurement takes effect.
- MUST substantiate a claim of native failure or recovery with on-device observations for the consuming project's installed Unistyles version and native target. Record the theme and measurement sequence and the rendered result at the step where failure or recovery is claimed.

## Resolve Shared Properties Before Selecting Variants

Independent boolean variants become competing writers when they all assign `boxShadow`. Reordering those groups hides the decision in merge behaviour. Resolve the competing facts into one visual-state variant instead; leave axes that write different properties independent. When available, a high-fidelity UI design capability owns which cues survive and the focus/disable policy, not Unistyles declaration order.

**Example:**

Given complete shadow-array tokens under `theme.shadows.field`, this field's `groove` is the sole internal writer of `boxShadow`; neither the base nor another variant supplies shadow fragments:

```tsx
const styles = StyleSheet.create((theme) => ({
  frame: {
    variants: {
      groove: {
        rest: { boxShadow: theme.shadows.field.rest },
        focused: { boxShadow: theme.shadows.field.focused },
        error: { boxShadow: theme.shadows.field.error },
        disabled: { boxShadow: [] },
        disabledError: { boxShadow: theme.shadows.field.disabledError },
        default: { boxShadow: theme.shadows.field.rest },
      },
    },
  },
}));
```

In the component body, select one branch from the current facts. This example uses the Unistyles Babel transform, which rewrites subsequent `styles.frame` reads to use the selected sheet. For the 3.9.0 Metro resolver without that transform, use the [explicit return form](#variants-versus-dynamic-functions).

```tsx
const { disabled, invalid, focused, style, ...props } = frameProps;
let groove: "disabledError" | "disabled" | "error" | "focused" | "rest";

if (disabled && invalid) {
  groove = "disabledError";
} else if (disabled) {
  groove = "disabled";
} else if (invalid) {
  groove = "error";
} else if (focused) {
  groove = "focused";
} else {
  groove = "rest";
}
styles.useVariants({ groove });
return <View style={[styles.frame, style]} {...props} />;
```

This example chooses error over focus for the groove only, not for a complete focus indicator or a general state priority. A separate focus treatment or a combined branch still follows the design's retained-cue contract. Explicit compound variants are another option when each matching case has a deliberate resolution, not an assumption that arrays always replace.

Verified against [Unistyles 3.5.2](https://github.com/jpudysz/react-native-unistyles/releases/tag/v3.5.2) and the [compound-variant reference](https://www.unistyl.es/v3/references/compound-variants/): within one style entry, native merges base, selected variants, then matching compounds by [whole-property assignment](https://github.com/jpudysz/react-native-unistyles/blob/dd6bd4b32ffaf0936c78f2232a57f4352008f0a6/packages/unistyles/cxx/common/Helpers.h#L70-L76). Shared native/web code needs a parity check: web uses [recursive merging](https://github.com/jpudysz/react-native-unistyles/blob/dd6bd4b32ffaf0936c78f2232a57f4352008f0a6/packages/unistyles/src/web/variants.ts#L23-L49) through [deepMergeObjects](https://github.com/jpudysz/react-native-unistyles/blob/dd6bd4b32ffaf0936c78f2232a57f4352008f0a6/packages/unistyles/src/utils.ts#L3-L23). Overlapping array properties become numeric-key objects at that merge stage; a shorter or empty later array leaves earlier tail indices, rather than replacing the whole array or concatenating it. These source observations do not establish final rendering, JSX style-array precedence, or other releases' behaviour.

The supplied [3.5.2 Jest mock](https://github.com/jpudysz/react-native-unistyles/blob/dd6bd4b32ffaf0936c78f2232a57f4352008f0a6/packages/unistyles/src/mocks.ts#L129-L149) removes `variants` and `compoundVariants`, and [useVariants is a no-op](https://github.com/jpudysz/react-native-unistyles/blob/dd6bd4b32ffaf0936c78f2232a57f4352008f0a6/packages/unistyles/src/mocks.ts#L256-L265), as the [testing guide](https://www.unistyl.es/v3/start/testing/) warns. A passing resolver or transition test proves semantic selection, not the shadow that real variants produce.

**Guidelines:**

- MUST, when that design capability is absent, keep actual focus visible and distinct from selection. Preserve independently active error and operation feedback; disabled activation stays blocked without erasing intentionally retained focus.
- SHOULD give an indivisible conflicting property one resolved visual-state variant with complete values, keeping non-conflicting variant axes independent.
- MUST specify the intended resolution when base, selected variants or matching compounds share a property, and check the consuming version's merge behaviour rather than relying on group order or an assumed array replacement.
- MUST verify changed combinations and exits with real Unistyles variants on the supported native targets, and on web when styles are shared; check removal of earlier shadows, including transitions to shorter or empty values. Keep semantic tests separate from this rendering evidence rather than claiming the stripped mock verifies paint.

## Parent-Size Styling

Follow the [parent-size example](./fluid-and-responsive.md#parent-size-styling-on-mobile-native) to measure the space the parent gives the component and handle the first-render `null` case.

**Guidelines:**

- MUST NOT substitute a screen breakpoint for the measured parent width unless the component always spans the screen.
- SHOULD prefer intrinsic layout to measurement wherever it produces the same result, since measurement costs a render pass.

## Merging Styles

Array syntax is not a stylistic preference here: Unistyles tracks styles through a binding that spreading or flattening destroys, and the result is a style that silently stops updating when the theme or runtime changes. See [Merging styles](https://www.unistyl.es/v3/guides/merging-styles/).

A mounted pane can promise that its hidden root ignores touches. Its appearance and the caller's `pointerEvents` prop precede the caller's style. Only the [interaction guard](./style-composition.md#a-component-owned-interaction-invariant) follows it.

**Example — Unistyles 3.9.0 Metro resolver without the Unistyles Babel transform:**

```tsx
import type { ComponentPropsWithRef, JSX } from "react";
import { View } from "react-native";
import { StyleSheet } from "react-native-unistyles";

const styles = StyleSheet.create({
  pane: {
    variants: { hidden: { true: { opacity: 0 }, false: {}, default: {} } },
  },
  callerEvents: {
    variants: {
      events: {
        auto: { pointerEvents: "auto" },
        none: { pointerEvents: "none" },
        "box-only": { pointerEvents: "box-only" },
        "box-none": { pointerEvents: "box-none" },
        default: {},
      },
    },
  },
  guard: {
    variants: {
      hidden: { true: { pointerEvents: "none" }, false: {}, default: {} },
    },
  },
});

type PaneProps = ComponentPropsWithRef<typeof View> & { visible: boolean };

export function Pane({
  visible,
  pointerEvents,
  style,
  ...props
}: PaneProps): JSX.Element {
  const selected = styles.useVariants({
    hidden: !visible,
    events: pointerEvents,
  });
  return (
    <View
      style={[selected.pane, selected.callerEvents, style, selected.guard]}
      {...props}
    />
  );
}
```

Hide the pane with caller style `{ pointerEvents: "auto" }`. The selected guard sets `"none"`. Show it again. The explicit `hidden: false` branch contributes no guard key, so the caller's `"auto"` wins. With the pane shown and the caller style removed, change the caller prop from `"none"` to unset. The `events` group returns to its empty `default` branch and leaves the platform default in effect. The [3.9.0 Jest mock](https://unpkg.com/react-native-unistyles@3.9.0/src/mocks.ts) returns the sheet with variant definitions stripped. Verify these exits with [real variants on the supported targets](#resolve-shared-properties-before-selecting-variants).

**Guidelines:**

- MUST merge styles with array syntax (`[styles.root, style]`).
- MUST NOT spread a Unistyles style into an object literal, and MUST NOT pass one through `StyleSheet.flatten`.
- MUST accept the consumer's `style` last in the array, except for the guard entry of [the interaction invariant](./style-composition.md#a-component-owned-interaction-invariant), and MUST actually apply it — a destructured `style` that is never used is a broken contract the type system will not catch.
- MUST keep a `Pressable`'s render-prop style in the same array form, returning the array from the function rather than merging inside it.

## Reading the Theme Outside a Stylesheet

Some values are consumed as props or options rather than as styles — an icon's colour, a navigator's tint, a tab bar's background.

**Guidelines:**

- MUST read those values from the theme through the Unistyles hook, so they update with the theme like any style.
- MUST NOT import the theme module directly for this; the value would not follow a theme change.
- SHOULD keep such reads to values the platform genuinely accepts only as props or options — anything that can be a style should be one.

## Platform-Forked Style Files

Where a platform's native control differs enough that one component cannot serve both, fork the file by platform extension and keep a shared module as the contract.

**Guidelines:**

- MUST keep a base module that declares the shared props type when forking a component into `.ios` and `.android` files, and MUST derive each fork's props from it so the two cannot drift apart.
- MUST keep both forks styled from the same theme tokens; a fork exists to use a different native control, not to adopt different colours or spacing.
- SHOULD fork only the component that genuinely differs, rather than the whole surface that contains it.

## The Navigation-Cloning Caveat

> **Twin section.** Deliberately restated, in shorter form, by an Expo app development capability's navigation-and-links reference, so that skill stands alone where this one is not installed. This copy owns the topic and governs wherever both are installed. Both copies are maintained; a difference in what they **require** is a defect in whichever was edited alone. That skill frames the same defect around the router's own link primitive, which is where it is met in an Expo app.

A navigation primitive that clones its child to inject press and href props takes over the ref Unistyles applies styles through. Cloning a Unistyles-styled `Pressable` directly therefore **drops its computed style** — often only on a release build, where it appears as a control rendering with no background at all.

**Guidelines:**

- MUST NOT let a navigation primitive clone a Unistyles-styled element directly. Either wrap the styled element in a plain component and let the primitive clone the wrapper, or navigate imperatively from an `onPress` handler.
- MUST record the reason in a comment at the site, since the symptom appears only on a release build and the obvious "simplification" is to undo the workaround.
- SHOULD verify any navigation-wrapped pressable on a release build, not only in development, before treating its styling as done.
