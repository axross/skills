# Styling Props

Apply this reference when a component accepts a `className`, a `style`, or whatever styling prop the host project's mechanism uses.

> **Twin section.** Three things in this reference are deliberately restated from a React component styling capability's style-composition reference, so this skill stands alone where that one is not installed: the **three obligations** below — accept, never drop, merge last — the **component-owned interaction invariant** on mobile native, and the **override-versus-variant** split at the end. Both copies are maintained; a change to either belongs in the other, and a difference in what they **require** is a defect in whichever was edited alone, not a distinction to preserve. Where that capability is installed it governs, naming the project's concrete tooling; this copy names mechanisms generically to stay portable, and is the shorter of the two by design.
>
> Everything else here has no twin and is this skill's own: how the props spread interacts with the styling prop and with the invariant's `pointerEvents` prop, which composition helper a project uses, and how the style prop is typed are props-contract concerns, not style-ownership ones.

## The Contract

A component owns **what it looks like**; its consumer owns **where it sits and how much space the surrounding layout gives it**. The styling prop carries that control, including overrides of intrinsic size defaults. Detailed intrinsic and internal geometry decisions belong to the project's React component styling practices when those are installed; otherwise distinguish geometry needed for the component itself from placement chosen for its current layout.

Three obligations, and all three are load-bearing:

1. **Accept it.** Every component rendering a styled root takes the styling prop.
2. **Never drop it.** Destructuring the prop and then failing to apply it breaks every caller silently — the type checker sees a prop that was consumed, and the layout is simply wrong at runtime.
3. **Merge it last.** Keep the consumer's value after the component's own and preserve the published placement and size control. One bounded exception: the guard entry of [the interaction invariant](#component-owned-interaction-invariant) follows it and contributes `pointerEvents` only while its state holds. Static composition order alone cannot guarantee priority over animated values.

**Guidelines:**

- MUST accept the host platform's styling prop on every component that renders a styled root element.
- MUST apply the accepted value; a destructured styling prop that never reaches an element is a defect even though it type-checks.
- MUST merge the consumer's value **last**, after the component's own styles and after any variant or state styles, except for the guard entry of [the interaction invariant](#component-owned-interaction-invariant), keeping published placement and size overrides effective; separate conflicting internal animation rather than relying on array order.
- MUST NOT let the props spread overwrite the styling prop — destructure it out explicitly and merge it (see [props.md](./props.md)).
- MUST keep the component's own root selector at zero specificity on web — the platform equivalent on native — so a single incoming value is enough to override it.

## Composing Class Names on Web

Class names compose by concatenation, filtered for falsy values. Which helper does it is a property of the host project's styling mechanism, not a choice this skill makes: a CSS Modules project concatenates, a utility-class project needs a conflict-aware merge so a later utility beats an earlier one in the same property group.

**Example — CSS Modules:**

```tsx
import { clsx } from "clsx";
import css from "./job-list-item.module.css";

export function JobListItem({
  className,
  ...props
}: ComponentProps<"li">): JSX.Element {
  return <li className={clsx(css.item, className)} {...props} />;
}
```

**Guidelines:**

- MUST use the host project's existing class-composition helper rather than string concatenation or template literals, so falsy values drop out predictably.
- MUST pass the consumer's `className` as the final argument to that helper.
- MUST use a conflict-aware merge helper when the host project styles with utility classes, since plain concatenation leaves both conflicting utilities in the list and lets source order decide the winner.
- MUST import a CSS Module under a consistent local name. Which modules a component may import at all — one per component, never another's — is owned by the project's React component styling practices.
- MUST determine the mechanism from the project itself — its dependencies, its existing components, its build configuration — rather than assuming one.

## Merging Styles on Mobile Native

Ordinary static native styles compose as an **array**, evaluated left to right, with the consumer's value last, except for the guard entry of [the interaction invariant](#component-owned-interaction-invariant). When a binding-based style runtime is in use, preserve its binding with array composition rather than flattening its styles.

Animation runtimes can give animated values priority over static entries regardless of array position, or resolve conflicting animations by update order. When that conflicts with promised consumer placement or size control, use an effective boundary that separates the conflicting property from internal animation. Do not forward both to the same animated root and assume that a later static style wins. An internal appearance animation with no such conflict needs no additional wrapper.

**Example:**

```tsx
export function Card({
  style,
  ...props
}: ComponentPropsWithRef<typeof View>): JSX.Element {
  return <View style={[styles.card, style]} {...props} />;
}
```

**Guidelines:**

- MUST merge native styles with array syntax, placing the consumer's `style` last, except for the guard entry of [the interaction invariant](#component-owned-interaction-invariant).
- MUST NOT spread style objects together or flatten them into a single object when a style-runtime library is in use; both destroy the binding it updates through, and the style silently stops reacting to theme and runtime changes.
- MUST place variant and state styles between the base style and the consumer's value, apart from the guard entry of [the interaction invariant](#component-owned-interaction-invariant), preserving static override order rather than claiming priority over runtime-controlled animated values.
- MUST accept the platform's style-prop type for the root element rather than narrowing it to a plain object type, so a caller may pass an array or a resolved registry value.
- SHOULD apply the same array-merge contract to a pressable's function form (`style={({ pressed }) => [ … ]}`), keeping the consumer's value last inside the returned array, apart from the guard entry of [the interaction invariant](#component-owned-interaction-invariant).

## Component-Owned Interaction Invariant

Merging the consumer's value last gives the caller control of the component's published appearance, placement and size. One narrow case runs the other way: a component can promise an interaction behaviour that no caller styling may break. A pane that stays mounted while hidden must not receive touch input even when a caller passes `pointerEvents: "auto"`, as a style key or as a prop, yet a shown pane must honour a caller's `"none"`. An unconditional value placed last breaks one of the two states, and a wrapper added to carry it can change the node the caller's ref and hit testing reach. This section covers mobile native and pointer touch input only, not assistive-technology or other input, and rests on React Native 0.88 and Reanimated 4.x documentation. The project's React Native version must accept `pointerEvents` as a style key; the cited pages document no minimum version, so confirm it rather than assume one.

**Admission test.** A value is a component-owned interaction invariant only when component-owned state determines it and it affects neither published appearance, placement nor size. Component-owned state is state fixed by the component's own contract, such as a published `visible` prop or internal state, as opposed to the caller's styling channels, the `style` prop and the `pointerEvents` prop. The test is necessary, not sufficient: the only admitted value is `pointerEvents` with the value `"none"`, and the list is closed. `opacity`, `display`, `visibility`, `transform` and sizing are excluded by name. How the hidden pane looks is the component's own entry before the consumer's style, so the caller can still override it.

**Example — one root, hidden and shown:**

```tsx
type PaneProps = ComponentPropsWithRef<typeof View> & { visible: boolean };

export function Pane({
  visible,
  pointerEvents,
  style,
  ...props
}: PaneProps): JSX.Element {
  const hidden = !visible;

  return (
    <View
      style={[
        styles.pane,
        hidden && styles.hiddenLook,
        pointerEvents !== undefined && { pointerEvents },
        style,
        hidden && styles.hiddenGuard,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  pane: { flexDirection: "column" },
  hiddenLook: { opacity: 0 },
  hiddenGuard: { pointerEvents: "none" },
});
```

Only the hidden guard follows the caller's style. The table shows the `pointerEvents` key that the static style array supplies to the root `View`.

| Pane   | Caller prop   | Caller style key | Root style key |
| ------ | ------------- | ---------------- | -------------- |
| Hidden | Any or absent | Any or absent    | `"none"`       |
| Shown  | `"none"`      | `"auto"`         | `"auto"`       |
| Shown  | `"none"`      | Absent           | `"none"`       |
| Shown  | Absent        | Absent           | No key         |

When shown, the caller's style value wins if both channels supply a value. The prop supplies the fallback when the style key is absent. If both are absent, React Native applies its platform default of `"auto"`. [React Native 0.88 View defaults](https://github.com/facebook/react-native/blob/v0.88.0/packages/react-native/ReactCommon/react/renderer/components/view/BaseViewProps.h) and [pointer event modes](https://github.com/facebook/react-native/blob/v0.88.0/packages/react-native/ReactCommon/react/renderer/components/view/primitives.h).

`Pane` skips the prop entry when the prop is `undefined`. “Absent” in the style column means the caller omitted the key. The React Native docs leave open how an explicit `pointerEvents: undefined` in the caller's style combines with an earlier entry.

React Native 0.88 documents `none` as ["The View is never the target of touch events"](https://reactnative.dev/docs/view#pointerevents), and `box-none` as "never the target of touch events but its subviews can be". Against that contrast `none` implies that descendants cannot be touched either, but the documentation does not say so; the guard promises only that the root is never a touch target. The same documentation lists `pointerEvents` both as a [View prop](https://reactnative.dev/docs/view#pointerevents) and as a [View style prop](https://reactnative.dev/docs/view-style-props#pointerevents) and defines no precedence between the two, so placing the prop entry before the consumer's `style` is the component's own choice. For the same reason, setting the prop after the spread, as [the spread-order rule](./props.md#spread-order-and-override-capability) advises for a prop that must not be overridable, is not enough here. Destructuring `pointerEvents` out of the rest object leaves nothing spread to override the guard entry, which meets that rule's intent.

**Two readings of a style dependency update.** Keep them apart.

- _The state changes._ When `visible` flips, the composed array is recomputed and the hidden look and the guard entry begin or stop contributing on the same root. A composition memoized by hand lists the state, the consumer's `style` and the `pointerEvents` prop as dependencies, because leaving one out returns a stale array.
- _A stylesheet dependency updates._ When a theme or runtime value changes, a style runtime that recomputes styles changes the values inside the entries, but the entries keep their order, so the guard entry stays last on the same root. That is a property of this composition, not a claim about any runtime's behaviour.

With a style runtime that offers declarative variants, the example's conditional entries take other forms: the hidden look is a variant, the caller's prop entry takes one of a closed set of fixed strings and so is a variant with a `default` option that carries no `pointerEvents` key, and the guard entry is a dedicated trailing stylesheet entry carrying a boolean variant whose `false` and `default` options carry no `pointerEvents` key, so the guard contributes it only while the variant is true. The project's React component styling practices own the matching exception to their merge-last rule. How a runtime treats an unset variant value is not covered here, so this text asserts nothing about it, and none of these forms is a claim about a runtime's behaviour.

**What composed styles cannot guarantee.** Array order governs ordinary static styles only. [Reanimated 4.x](https://docs.swmansion.com/react-native-reanimated/docs/core/useAnimatedStyle/#remarks) gives animated styles precedence over static ones regardless of array position, and the most recently updated animated style wins; the same remarks say a `useAnimatedStyle` value applies only to `Animated` components, so a caller-supplied animated writer can reach this root only where the root is, or is wrapped as, an animated component, and the example's root is a plain `View`. A value from [`setNativeProps`](https://reactnative.dev/docs/the-new-architecture/direct-manipulation-new-architecture) is overridden when the component re-renders and that property changes (React Native 0.88), and the documentation describes the API as one to reach for rarely. The documentation implies, as an inference and not a separate documented fact, that an imperative write is not overridden by a render in which the guard's value does not change, so a re-render does not heal it. A caller-supplied animated style or imperative write that sets `pointerEvents` on the same root therefore escapes the guarantee, and the component's published contract says so.

**Guidelines:**

- MUST admit a value as this invariant only when it passes the admission test and is `pointerEvents` with the value `"none"`; MUST keep merge-last caller precedence for `opacity`, `display`, `visibility`, `transform`, sizing and every other published appearance, placement and size property.
- MUST carry the invariant with one guard entry after the consumer's `style`, contributing a `pointerEvents` key only while the state holds and none otherwise; MUST NOT place an unconditional `"auto"` or `"none"` there.
- MUST destructure the caller's `pointerEvents` prop and fold it into the array before the consumer's `style`, only when it is set; MUST NOT forward it through the props spread.
- MUST put the hiding appearance in the component's own entry before the consumer's `style`, never in the guard entry.
- MUST keep the guard entry last across state changes and stylesheet updates, and list the state, the consumer's `style` and the prop as the dependencies of a hand-memoized composition.
- MUST state in the published contract that a caller-supplied animated style or imperative write on the same root is not covered; for a writer the component controls, MUST make the component the sole writer of `pointerEvents` or separate the conflicting writer onto another property or an inner node, with the guard entry on the published root.
- SHOULD NOT add a wrapper only to carry the invariant, because it can change which node the caller's ref and hit testing reach (a reasoned consequence, not a documented fact; see [Refs](./props.md#refs)); a wrapper for another purpose stays allowed.

## Override or Variant

An override is legitimate when the difference is **contextual** — where the component sits, how much room it gets. It is illegitimate when it changes what the component **is**, because the next caller then has to copy the override to get the same thing.

**Guidelines:**

- MUST express a contextual difference — position, margin, size, grid placement — as a consumer style passed through the styling prop.
- MUST express an identity difference — a filled versus an outlined button, a destructive versus a neutral action — as a variant prop on the component, never as a consumer override of its colours.
- MUST NOT reach into another component's internals to restyle it; route the change through a prop, a value on its root, or a shared token.
- SHOULD promote a repeated override into a variant once a second caller needs it identically.
