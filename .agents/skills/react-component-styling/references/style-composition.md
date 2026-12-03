# Style Composition

Apply this reference when deciding which styles live inside a component and which its consumer supplies, when accepting an incoming `className` or `style`, and when a repeated appearance tempts you to share a stylesheet.

The governing idea is that a component owns **what it looks like** and its consumer owns **where it sits and how much space the surrounding layout gives it**. Intrinsic defaults and internal geometry belong to the component; contextual placement does not. Splitting ownership at that seam is what makes a component composable.

## The Ownership Split

A component's own styles describe its interior: layout of its children, spacing between them, colour, typography, borders, radii, and its interaction states. Its consumer supplies the properties that only make sense relative to the surrounding layout.

Property spelling alone does not decide ownership. A relative root that anchors its own badge differs from an offset that moves the component among siblings. A component's structural or state-owned paint order differs from arbitrary elevation above neighbouring components. An icon's overrideable intrinsic size differs from a width chosen for one screen layout. A portal host can own screen-level overlay geometry; an ordinary embedded component cannot claim that role merely because it renders overlay content. Zeroing a native control's framework-default margin is a neutral reset, not permission to impose surrounding spacing.

**Example — the split across two files:**

```css
/* comment-avatar.module.css — appearance only, no size */
:where(:scope) {
  background-color: var(--color-component-accent-rest);
  border-radius: var(--radius-full);
  object-fit: cover;
}
```

```css
/* comments.module.css — the parent sizes the avatar it renders */
.avatar {
  inline-size: var(--space-40);
  block-size: var(--space-40);
}

.reply .avatar {
  inline-size: var(--space-32);
  block-size: var(--space-32);
}
```

**Guidelines:**

- MUST NOT set consumer-owned contextual placement or size on a component's own root, whether in a stylesheet, inline or animated declaration. On web, inspect [style-property-order.md](./style-property-order.md)'s **Positioning**, **Placement in the parent**, **Size** and `margin-*` **Spacing** properties for that purpose. Longhands, logical properties and shorthands follow the same ownership test. The **Layout container** group, `padding-*` and `aspect-ratio` describe the interior and stay with the component.
- MUST apply the same ownership test to mobile-native `position`, edge offsets, `zIndex`, `flex`/`flexGrow`/`flexShrink`/`flexBasis`, `alignSelf`, every `margin*` spelling and width/height bounds. `aspectRatio` stays with the component as on web; spelling a contextual declaration differently does not change its owner.
- MAY set a root property needed for justified intrinsic default geometry, an internal coordinate system, structural/state-owned paint order, overlay-host geometry or a neutral framework reset. These roles do not permit contextual sibling positioning or arbitrary elevation.
- MUST keep intrinsic size defaults overrideable through the published styling prop and apply [the token and literal rules](./theming.md#snapping-to-the-scale); off-scale spacing does not become intrinsic geometry by being labelled a default.
- MAY set a full-fill value on the root — `width: stretch`, `inline-size: 100%`, or `flex: 1` on native, and any other spelling of the same claim (`width: -webkit-fill-available`) — and the same claim expressed as an upper bound, `max-inline-size: 100%` or `maxWidth: '100%'`. Each claims **the whole** of the space the consumer gave. A fraction of it chosen for surrounding layout stays prohibited: `50%`, `calc(50% + 10px)` and `calc(100% - 32px)`. An absolute length (`320`, `20rem`) chosen for that layout, or a viewport-relative size on an embedded component (`100vw`, `100dvh`), is equally contextual; it is not an intrinsic default or overlay-host responsibility.
- MUST set consumer-owned contextual properties from the consumer, passing them through the component's `className` (web) or `style` (native) prop.
- MUST keep appearance in the component even when size lives outside it; a child that renders two roots (an image and a letter fallback) applies the consumer's size class to both so the roots stay interchangeable.
- SHOULD state the split in a comment when a component's stylesheet conspicuously lacks a size, so the next reader does not "fix" it by adding one.

## Accepting a Consumer's Styles

> **Twin section.** This section's three obligations — accept, never drop, merge last — and the override-versus-variant split in [When a Consumer Overrides](#when-a-consumer-overrides) are deliberately restated, in shorter form, by a React component development capability's styling-props reference, so that skill stands alone where this one is not installed. [A Component-Owned Interaction Invariant](#a-component-owned-interaction-invariant) is a separate section here, and it is restated there as well. Both copies are maintained; a change to either belongs in the other, and a difference in what they **require** is a defect in whichever was edited alone, not a distinction to preserve. This copy owns the topic and governs wherever both are installed, naming the project's concrete tooling where the other names mechanisms generically.

Every component that renders a styled root accepts the consumer's styles and merges them **last**, with one bounded exception: the guard entry of [a component-owned interaction invariant](#a-component-owned-interaction-invariant) follows them and contributes a `pointerEvents` value only while its state holds. Ordinary static native styles then give the caller precedence; web overrides also depend on the cascade and selector specificity. Array position does not outrank an animation runtime — see [composed-style precedence](./style-property-order.md#order-of-composed-styles).

Internal animation may own an appearance property, but cannot defeat promised external placement or size control. A composition boundary is effective only when it separates the conflicting property: an outer placement surface and inner animated visual can do that, while forwarding both conflicting declarations to the same animated root cannot. Components without that conflict need no extra wrapper.

**Example — web:**

```tsx
export function Snippet({
  className,
  children,
}: ComponentProps<"pre">): JSX.Element {
  return <div className={clsx(css.snippet, className)}>{children}</div>;
}
```

**Example — mobile native:**

```tsx
export function Card({
  style,
  ...props
}: ComponentPropsWithRef<typeof View>): JSX.Element {
  return <View style={[styles.card, style]} {...props} />;
}
```

**Guidelines:**

- MUST accept `className` on every web component that renders a styled root, and `style` on every mobile-native one.
- MUST merge the incoming value **last**, except for the guard entry of [the interaction invariant](#a-component-owned-interaction-invariant), and keep the published consumer-controlled placement and size overrides effective; when internal animation conflicts, separate that control rather than promising that array order resolves it.
- MUST NOT destructure the prop and then fail to apply it — a silently dropped `style` breaks the contract for every caller and is invisible at the type level.
- MUST merge Unistyles styles with array syntax (`[styles.root, style]`) and MUST NOT spread them or pass them through `StyleSheet.flatten`; both destroy the binding Unistyles updates through, so the style silently stops reacting to theme and runtime changes ([Merging styles](https://www.unistyl.es/v3/guides/merging-styles/)).
- MUST keep the component's own root selector at zero specificity on web (see the CSS Modules rules) so a single incoming class is enough to override it.

## A Component-Owned Interaction Invariant

Merging the consumer's style last hands the caller control of the component's published appearance, placement and size. One narrow case runs the other way: a component can promise an interaction behaviour that no caller styling may break. A pane that stays mounted while hidden must not receive touch input even when a caller passes `pointerEvents: "auto"`, yet a shown pane must honour a caller's `"none"`. An unconditional `"auto"` or `"none"` placed last breaks one of the two states, and a wrapper added to carry the value can change the node the caller's ref and hit testing reach. This section covers mobile native and pointer touch input only, not assistive-technology or other input. It rests on React Native 0.88 and Reanimated 4.x documentation, cited where used. The project's React Native version must accept `pointerEvents` as a style key; the cited pages document no minimum version, so confirm it rather than assume one.

**Admission test.** A value is a component-owned interaction invariant only when component-owned state determines it and it affects neither published appearance, placement nor size. Component-owned state is state fixed by the component's own contract, such as a published `visible` prop or internal state, as opposed to the caller's styling channels, the `style` prop and the `pointerEvents` prop. The test is necessary, not sufficient: the only admitted value is `pointerEvents` with the value `"none"`, and the list is closed, so a property that passes the test is not admitted by it. `opacity`, `display`, `visibility`, `transform` and sizing are excluded by name. How the hidden pane looks is the component's own entry before the consumer's style, so the caller can still override it.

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

| State  | Caller `style` key | Caller prop  | Resolved `pointerEvents`       |
| ------ | ------------------ | ------------ | ------------------------------ |
| Hidden | any or unset       | any or unset | `"none"`                       |
| Shown  | `"none"`           | unset        | `"none"`                       |
| Shown  | unset              | `"none"`     | `"none"`                       |
| Shown  | `"auto"`           | `"none"`     | `"auto"`, the style key wins   |
| Shown  | unset              | unset        | no value, the platform default |

The array is the base entry, the hidden look while hidden, the caller's prop only when it is set, the consumer's `style`, and the guard entry, the `hidden && styles.hiddenGuard` entry, while hidden. The guard entry is the only entry after the consumer's `style`, and while the pane is shown it contributes no `pointerEvents` key, so a shown pane resolves to the caller's style key when set, else the caller's prop when set, else no value. The component destructures the caller's `pointerEvents` prop and folds it into the array instead of forwarding it with `{...props}`, so no prop channel competes with the style array. The prop entry is emitted only when the prop is set. The cited React Native pages do not define how an entry carrying an `undefined` value flattens against an earlier entry, so the component never emits one and the guidance relies on no such behaviour. In the table, "unset" means the key or prop is absent; the cited pages do not say how an explicit `undefined` value in the caller's `style` flattens, so the guidance does not rely on it either.

React Native 0.88 documents `none` as ["The View is never the target of touch events"](https://reactnative.dev/docs/view#pointerevents), and `box-none` as "never the target of touch events but its subviews can be". Against that contrast `none` implies that descendants cannot be touched either, but the documentation does not say so; the guard promises only that the root is never a touch target. The same documentation lists `pointerEvents` both as a [View prop](https://reactnative.dev/docs/view#pointerevents) and as a [View style prop](https://reactnative.dev/docs/view-style-props#pointerevents) and defines no precedence between the two. Putting the prop entry before the consumer's `style` is therefore the component's own choice, which makes the style key win when a caller sets both.

**Two readings of a style dependency update.** Keep them apart.

- _The state changes._ When `visible` flips, the composed array is recomputed and the hidden look and the guard entry begin or stop contributing on the same root; no other node is involved. A composition memoized by hand lists the state, the consumer's `style` and the `pointerEvents` prop as dependencies, because leaving one out returns a stale array.
- _A stylesheet dependency updates._ Styles recompute when a theme or runtime value changes (see [the stylesheet signature](./unistyles.md#the-stylesheet-signature)). The values inside the entries change but the entries keep their order, so the guard entry stays last on the same root. That is a property of this composition, not a claim about Unistyles runtime behaviour beyond that page.

The example is plain React Native. In a Unistyles project its conditional entries take other forms. The hidden look is a variant, the caller's prop entry takes one of a closed set of fixed strings and so is a variant with a `default` option that carries no `pointerEvents` key, and the guard entry is a dedicated trailing stylesheet entry carrying a boolean variant whose `false` and `default` options carry no `pointerEvents` key, so the guard contributes it only while the variant is true, with the bounded exception in [Merging Styles](./unistyles.md#merging-styles). These forms meet [the closed-set rule](./unistyles.md#variants-versus-dynamic-functions), so that rule needs no exception. How `useVariants` behaves for an unset value is undocumented in that reference, so this text asserts nothing about it, and none of these forms is a claim about Unistyles runtime behaviour.

**What composed styles cannot guarantee.** Array order governs ordinary static styles only. [Reanimated 4.x](https://docs.swmansion.com/react-native-reanimated/docs/core/useAnimatedStyle/#remarks) gives animated styles precedence over static ones regardless of array position, and the most recently updated animated style wins; the same remarks say a `useAnimatedStyle` value applies only to `Animated` components, so a caller-supplied animated writer can reach this root only where the root is, or is wrapped as, an animated component, and the example's root is a plain `View`. A value from [`setNativeProps`](https://reactnative.dev/docs/the-new-architecture/direct-manipulation-new-architecture) is overridden when the component re-renders and that property changes (React Native 0.88), and the documentation describes the API as one to reach for rarely. The documentation implies, as an inference and not a separate documented fact, that an imperative write is not overridden by a render in which the guard's value does not change, so a re-render does not heal it. A caller-supplied animated style or imperative write that sets `pointerEvents` on the same root therefore escapes the guarantee, and the component's published contract says so.

**Guidelines:**

- MUST admit a value as this invariant only when it passes the admission test and is `pointerEvents` with the value `"none"`; MUST keep merge-last caller precedence for `opacity`, `display`, `visibility`, `transform`, sizing and every other published appearance, placement and size property.
- MUST carry the invariant with one guard entry after the consumer's `style`, contributing a `pointerEvents` key only while the state holds and none otherwise; MUST NOT place an unconditional `"auto"` or `"none"` there.
- MUST destructure the caller's `pointerEvents` prop and fold it into the array before the consumer's `style`, only when it is set; MUST NOT forward it through the props spread.
- MUST put the hiding appearance in the component's own entry before the consumer's `style`, never in the guard entry.
- MUST keep the guard entry last across state changes and stylesheet updates, and list the state, the consumer's `style` and the prop as the dependencies of a hand-memoized composition.
- MUST state in the published contract that a caller-supplied animated style or imperative write on the same root is not covered; for a writer the component controls, MUST make the component the sole writer of `pointerEvents` or separate the conflicting writer onto another property or an inner node, with the guard entry on the published root.
- SHOULD NOT add a wrapper only to carry the invariant, because it can change which node the caller's ref and hit testing reach (a reasoned consequence, not a documented fact); the ref-forwarding rule of the React component development practices applies, and a wrapper for another purpose, such as the placement surface above, stays allowed.

## When a Consumer Overrides

An override is legitimate when the difference is contextual — where the component sits, how large it is in this layout, how much room it gets. It is illegitimate when it changes what the component _is_, because the next caller then has to copy the override to get the same thing.

**Guidelines:**

- MUST express a contextual difference — position, size, margin, grid placement — as a consumer style.
- MUST express an identity difference — a filled versus outlined button, a destructive versus neutral action — as a variant prop on the component, not as a consumer override of its colours.
- MUST NOT reach into a component's internals from outside — no descendant selector that pierces another component's scope, and no override of a class the component did not publish. Route cross-component styling through a prop, a consumer class on the root, or a shared token.
- SHOULD promote a repeated override into a variant once a second caller needs it identically; the third caller is too late.

## One Module per Component

Sharing a stylesheet between two components couples them invisibly: a change made for one silently reshapes the other, and neither file says so. Sharing a _component_ makes the coupling explicit and reviewable.

**Guidelines:**

- MUST give each component its own style module, named after the component file (`blog-post-header.tsx` → `blog-post-header.module.css`).
- MUST NOT import another component's style module. When two components genuinely need the same appearance, extract a shared component and use it in both.
- MAY declare more than one scope root in one module when a single file exports more than one component — a loaded and a loading variant, for example.
- SHOULD split a component's own stylesheet when the component splits, rather than leaving one module serving two files.

## Sizing a Child from Its Parent

Because size is a consumer concern, a parent frequently sizes children it does not own. On web the consumer's class carries the size; on mobile native the consumer's `style` does, and where a child's size depends on a _measured_ parent, see the parent-measurement rules in the fluid-and-responsive and Unistyles references.

**Example — a parent supplying block spacing to child components it renders:**

```css
/* markdown-content.module.css — outside the component's own scope block:
   these classes are handed to child components, not applied to own markup. */
.snippet {
  margin-block: var(--space-24);
}

.embed {
  margin-block: var(--space-24);
}
```

**Guidelines:**

- MUST keep consumer-destined classes visually separate from the component's own scoped rules — outside the scope block on web — so a reader can tell which rules apply to this component's markup and which travel to a child.
- MUST size a child through the child's published styling prop, never by selecting into it.
- SHOULD name a consumer-destined class after the child it targets (`.avatar`, `.snippet`) rather than after the property it sets.
