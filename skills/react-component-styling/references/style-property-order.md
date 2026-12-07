# Style Property Order

Apply this reference when writing or reviewing the order of declarations inside a style block, and the order of styles composed into one element.

Unlike the other references here, this one rests on no external standard: no specification says what order declarations go in, and the choice is a project convention. It is stated as a rule anyway, because the value of an ordering convention comes entirely from every file following the same one.

Order is a readability contract, not decoration. A reader scanning an unfamiliar block should be able to find the box model without reading the colours, and should be able to tell a base value from a state override by position alone. Alphabetical order fails both tests — it interleaves `alignItems`, `backgroundColor`, and `borderRadius` into a list with no shape — so the convention is **semantic grouping**: properties in the order the browser or layout engine conceptually resolves them, outermost concern first.

## Group Order Within a Block

Write declarations in this order, skipping any group the block does not use. The same order applies to a CSS rule and to a mobile-native style object.

1. **Positioning** — `position`, `inset-*`, `z-index` — subject to [style-composition.md](./style-composition.md)'s root ownership test.
2. **Layout container** — `display`, `container`, `grid-template-*`, `flex-direction`, `flex-wrap`, `align-items`, `justify-content`, `place-items` / `place-content`, `gap` / `row-gap` / `column-gap`
3. **Placement in the parent** — `grid-area`, `grid-column`, `grid-row`, `align-self`, `justify-self`, `place-self`, `flex`, `order` — subject to [style-composition.md](./style-composition.md)'s root ownership test.
4. **Size** — `inline-size` / `width`, `block-size` / `height`, `min-*`, `max-*`, `aspect-ratio` — subject to [style-composition.md](./style-composition.md)'s root ownership test; `aspect-ratio` remains component-owned.
5. **Spacing** — `margin-*`, `padding-*` — `margin-*` subject to [style-composition.md](./style-composition.md)'s root ownership test.
6. **Background and colour** — `background-*`, `color`
7. **Border and shape** — `border-*`, `border-radius`
8. **Typography** — `font-*`, `line-height`, `letter-spacing`, `text-*`, `white-space`, `word-break`, `tab-size`
9. **Overflow and clipping** — `overflow`, `clip-path`, line-clamp properties
10. **Visual effects** — `opacity`, `filter`, `transform`, `mix-blend-mode`
11. **Motion** — `transition`, `animation`
12. **Interaction and reset** — `cursor`, `user-select`, `pointer-events`, `outline`
13. **Custom properties** — every `--*` declaration
14. **Nested conditional at-rules** — `@container`, `@media`, `@supports`
15. **Nested state and pseudo-selector blocks** — `&:hover`, `&:focus-visible`, `&:disabled`, `&[data-*]`

**Example:**

```css
.card {
  display: flex;
  container: card / inline-size;
  flex-direction: column;
  row-gap: var(--space-16);
  inline-size: stretch;
  padding-block-end: var(--space-16);
  background-color: var(--color-component-accent-rest);
  border-radius: var(--radius-md);
  transition: background-color var(--duration-md) var(--ease-standard);
  outline: none;

  --variant: "compact";

  @container (width > 30rem) {
    --variant: "wide";
  }

  &:focus-visible {
    outline: var(--color-border-accent-interactive) solid var(--border-base);
    outline-offset: var(--border-base);
  }
}
```

**Guidelines:**

- MUST group declarations semantically in the order above, and MUST NOT order them alphabetically.
- MUST place every custom-property declaration after the regular declarations in the same block, so the block's own values read first and its exported context reads last.
- MUST place nested conditional at-rules after all declarations, and nested state and pseudo-selector blocks after those.
- MAY nest a state block inside a conditional at-rule when the state exists only in that tier — a hover fill that applies only at the wide tier belongs inside the wide branch, not beside it.
- MUST keep one style block's ordering consistent with its neighbours in the same file; a file where two blocks disagree is worse than either convention applied uniformly.
- MUST apply the same order to mobile-native style objects, where the keys are the platform's equivalents (`flexDirection`, `paddingHorizontal`, `backgroundColor`).

## Order of Composed Styles

For ordinary static native styles, later array entries win conflicting properties. Keep composition order consistent for readability, but do not mistake it for every runtime's precedence rule.

[Reanimated 4.x's animated-style remarks](https://docs.swmansion.com/react-native-reanimated/docs/core/useAnimatedStyle/#remarks) state that animated values override static values regardless of array position. Between animated styles, the most recently updated one wins, not the last array entry. A static consumer width placed after an animated width therefore cannot override it. Separate conflicting animation from consumer-owned control under [the composition contract](./style-composition.md#accepting-a-consumers-styles).

Write them outermost-to-innermost: the invariant base, then the variant axes from structural to cosmetic, then compound cases, then transient state, then anything animated, and finally the consumer's own style. The one exception is the guard entry of a [component-owned interaction invariant](./style-composition.md#a-component-owned-interaction-invariant), which follows the consumer's style and contributes `pointerEvents` only while its state holds.

**Example:**

```tsx
import { Pressable } from "react-native";
import Animated from "react-native-reanimated";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

<AnimatedPressable
  style={[
    styles.root,
    size === "sm" && styles.sizeSm,
    size === "md" && styles.sizeMd,
    variant === "solid" && intent === "neutral" && styles.solidNeutral,
    variant === "solid" && intent === "destructive" && styles.solidDestructive,
    disabled && styles.disabled,
    pressed && styles.pressed,
    animatedStyle,
    style,
  ]}
/>;
```

**Guidelines:**

- MUST compose in this order: base → size/shape variant → tone/intent variant → compound variant → transient state → animated style → consumer style → the state-owned guard entry of the [component-owned interaction invariant](./style-composition.md#a-component-owned-interaction-invariant), which contributes `pointerEvents` only while its state holds; the caller's folded `pointerEvents` entry, when present, immediately precedes the consumer style.
- MUST keep the consumer's style last, with nothing after it except that guard entry, preserving ordinary static override order rather than promising priority over animated values.
- MUST group animated styles after component-owned static styles and before the consumer's for readability; their runtime precedence is not determined by that position.
- MUST NOT interleave the axes — all size entries together, all tone entries together — so a reader can see at a glance which axes exist.
- SHOULD prefer the platform's declarative variant mechanism over a long conditional array when the axes are a closed set (see the Unistyles reference); the ordering rule then applies to whatever remains in the array.
