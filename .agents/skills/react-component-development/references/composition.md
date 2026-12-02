# Composition

Apply this reference when creating a component file, deciding where a sub-component lives or whether an exclusive child may leave its owner's file, exporting a component, or judging where a component belongs: a declared design-system tier, its feature, or the shared location once a repeated pattern has earned it.

## File and Directory Naming

A component's file name is its identity in kebab-case, and its exported name is the PascalCase of that file name. Keeping the two mechanically related means a reader who sees `<JobListItem>` in a tree knows the file without searching.

A component made of **sub-components** gets its own directory, and every part lives in it. Cohesion, not file count, is what earns the directory: `JobList`, `JobListHeader`, `JobListItem`, `JobListItemLoading`, and `JobListLoading` change together, so they sit together.

**Example:**

```
job-list/
├── job-list.tsx              # the parent; bears the component's name
├── job-list-header.tsx
├── job-list-item.tsx
├── job-list-item-loading.tsx
└── job-list-loading.tsx
```

**Guidelines:**

- SHOULD name component files in kebab-case, and MUST match the host project's existing file-name casing where it has one.
- MUST name the exported component the PascalCase of its file name, so a reader who sees `<JobListItem>` in a tree finds the file without searching.
- MUST group a component's parts into one directory named for the component once it has sub-components, so the parts that change together sit together.
- MUST NOT scatter a component's parts across sibling directories, or leave a sub-component beside an unrelated component because it happened to be written there first.
- SHOULD name the parent's file after the component and each part's file after what it exports, prefixed by the parent's name (`job-list-item.tsx` exports `JobListItem`) — but MUST follow the host project's existing shape where it differs, such as a parent file sitting beside its directory with role-named parts (`job-list.tsx` alongside `job-list/loaded.tsx`).
- SHOULD keep a component with no sub-components as a single file, unless the host project gives every component its own directory — some do, and consistency there beats saving a directory.
- MUST follow the host project's directory layout for where component directories themselves live — a feature-owned components directory, a route-local underscore directory, or a shared component root — rather than imposing a new one.

### Exclusive Children

A fragment that only its owner renders normally stays unexported in the owner's file. A child with a responsibility of its own is different: it has a props contract worth reading by itself, and state, effects, or tests that would otherwise bury the owner's file. An **exclusive child** is such a component used only by its owner, and it may live in a sibling file inside the owner's directory without becoming shared API.

**Example:**

```
job-list/
├── job-list.tsx                # the owner; the only importer of the filter
├── job-list-filter.tsx         # exclusive child: own props type, own state
└── job-list-filter.test.tsx    # may import the child directly
```

**Guidelines:**

- MAY move a component used only by its owner into a sibling file when it declares a props type of its own, not the owner's props passed through, and either holds state, effects, or hook calls of its own or is rendered directly by a test.
- MUST place an exclusive child that a declared tier admits in that tier, as [Declared Design-System Tier](#declared-design-system-tier) requires; the sibling-file allowance covers the children the tier does not admit, such as ones that carry the owner's domain vocabulary.
- MUST make the owner a directory, per the grouping rule above, when its first exclusive child moves into a sibling file.
- MUST NOT import an exclusive child from a production module outside the owner's directory; a test of the child may import it.
- MUST NOT re-export an exclusive child from a barrel, where the project uses one.
- MUST keep a fragment that fails the test unexported in its caller's file.
- MUST treat a component that a second consumer outside the owner's directory needs as no longer exclusive, and place it by [Declared Design-System Tier](#declared-design-system-tier) and [Promotion](#promotion).

## Exports

Named exports let a reader match an import to a file without opening it, and let a file grow a second exported part without churn. A default export is reserved for the one case a framework demands it: a route or page module whose framework loads it by file position.

**Guidelines:**

- MUST use named exports for components.
- MUST reserve `export default` for route, page, or layout modules whose framework requires it.
- SHOULD write the export inline (`export function JobListItem(…)`) as the default; follow the host project's convention where it consistently uses a trailing `export { … }` block instead.
- MUST NOT mix both forms within one file.

### Barrel Files

A barrel re-exports a directory's public parts from one module. It shortens imports and hides which file a part lives in — which is a cost as often as a benefit, because it also hides that an import reaches into a component's internals.

**Guidelines:**

- SHOULD NOT add a barrel file by default; import each part from the file that defines it.
- MUST match the host project's barrel convention where it consistently uses them, following its placement and naming — while respecting the project's development practices, which prohibit importing _through_ a barrel where a direct path exists. A barrel added under this rule serves consumers outside the directory, not siblings inside it.
- MUST, when a barrel exists, export only the parts a consumer outside the directory may use, keeping internal parts (a context module, a private sub-component) out of it.

## Compound Components

A component with configurable parts is a set of cooperating components, not one component with a render prop for every slot. The parts are exported **flat**, each name prefixed by the parent's, so the tree reads as `<Button><ButtonIcon /><ButtonText>Save</ButtonText></Button>`.

Do not attach parts to the parent as properties (`Button.Text`). The dot form defeats tree-shaking, obscures where each part is defined, and reads as a namespace the parent does not actually own.

Variant state reaches the parts through a **private context** the parent provides, so a caller sets `variant` once on the parent instead of repeating it on every child. The context hook throws when a part renders outside its parent, turning a misuse into an immediate, named error.

**Example** — three files, then the call site:

```tsx
// button-context.tsx — private to the directory; not exported from a barrel
export type ButtonVariant = "primary" | "danger";

type ButtonContextValue = { variant: ButtonVariant };

const ButtonContext = createContext<ButtonContextValue | null>(null);

export const ButtonContextProvider = ButtonContext.Provider;

export function useButtonContext({
  componentName,
}: {
  componentName: string;
}): ButtonContextValue {
  const value = useContext(ButtonContext);

  if (value === null) {
    throw new Error(
      `<${componentName}> must be used within a <Button> component.`,
    );
  }

  return value;
}
```

```tsx
// button.tsx — the parent owns the variant and publishes it
import { ButtonContextProvider, type ButtonVariant } from "./button-context";

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant };

export function Button({
  variant = "primary",
  children,
  ...props
}: ButtonProps): JSX.Element {
  // Manual-memoization regime only — an auto-memoizing compiler already covers this.
  const context = useMemo(() => ({ variant }), [variant]);

  return (
    <ButtonContextProvider value={context}>
      <button {...props}>{children}</button>
    </ButtonContextProvider>
  );
}
```

```tsx
// button-text.tsx — a part reads the variant instead of re-declaring it
export function ButtonText({
  children,
  ...props
}: ComponentProps<"span">): JSX.Element {
  const { variant } = useButtonContext({ componentName: "ButtonText" });

  return (
    <span className={styles[variant]} {...props}>
      {children}
    </span>
  );
}
```

The caller sets `variant` once, and every part picks it up:

```tsx
<Button variant="danger" onClick={onDelete}>
  <ButtonIcon icon={TrashIcon} />
  <ButtonText>Delete</ButtonText>
</Button>
```

`ButtonText` renders outside a `<Button>` — a copy-paste into another tree, say — and `useButtonContext` throws `<ButtonText> must be used within a <Button> component.` rather than rendering with a silently wrong variant.

**Guidelines:**

- MUST export compound parts as flat, named exports whose names begin with the parent component's name.
- MUST NOT expose parts as properties of the parent component (`Button.Text`, `Card.Header`).
- MUST pass variant state (`variant`, `intent`, `size`, and similar) from the parent to its parts through a private context rather than re-declaring those props on every part.
- SHOULD place that context in a module named `<parent>-context.tsx` beside the parts it serves.
- MUST expose the context through a hook that throws when a part renders outside its parent, naming both — the general contract for a context hook lives in [state.md](./state.md).
- MUST NOT export the context or its hook outside the component's own directory.
- SHOULD keep a part's own props limited to what that part alone varies; anything the whole component varies belongs on the parent.

## Primitive and Domain Components

A **primitive** knows nothing about the product's domain — a button, a text field, a select list. A **domain component** knows one entity and composes primitives to present it — a feed row, a collection list item. Keeping them apart is what lets a primitive serve a second feature without carrying the first feature's vocabulary.

A domain component **composes** a primitive; it never re-implements the primitive's appearance, and it never reaches into the primitive's internals to restyle it.

**Guidelines:**

- MUST place a domain component with the feature that owns its entity, and a primitive where [Declared Design-System Tier](#declared-design-system-tier) or [Promotion](#promotion) places it, whichever applies.
- MUST compose an existing primitive rather than re-creating its appearance; re-implementing a control that already exists is a defect, not a shortcut.
- MUST NOT give a primitive a prop, a branch, or a name that refers to a domain entity.
- SHOULD build a domain wrapper around a primitive when a feature needs the primitive bound to something specific — a form library's field controller, or one entity's shape — rather than adding that binding to the primitive itself.

### Declared Design-System Tier

A project may reserve a location for domain-neutral UI, its design system, and declare it. Once it has, how many features use a component today says nothing about where a generic component belongs. Counting consumers keeps the component inside its first feature, and that feature's vocabulary and policy then leak into the component's import path and props.

A tier is **declared** only when the host project states all three of these:

- where the tier lives
- what it admits: domain-neutral UI with no domain vocabulary
- who owns it: a named person, team, or role

The statement counts when it is in contributor or convention documentation, including an agent entry file such as `AGENTS.md`, or in a project-specific skill. A lint rule on imports alone, a directory named `ui/` or `common/` with no such statement, or a statement missing any of the three is no declaration. The owner qualifies the tier; it changes nothing the agent does once the tier qualifies.

In this section a **UI component** is a primitive or control with its own file and export. A fragment left unexported in its caller's file is never a placement candidate.

| The component…                                                                                                                    | Is placed                                                     |
| --------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| is a domain-neutral UI component, a declared tier admits it, and the change adds or moves it, whatever its callers                | in the declared tier                                          |
| is a domain-neutral UI component the change adds or moves, and no tier is declared or the declaration does not admit it           | with its feature until [Promotion](#promotion) is met         |
| binds a primitive to one feature's entity or policy, however generic the primitive is                                             | with that feature, never in the tier                          |
| carries domain vocabulary                                                                                                         | with its feature, by consumer count ([Promotion](#promotion)) |
| is an exclusive child that a declared tier admits                                                                                 | in the declared tier, not a sibling file                      |
| is a domain-neutral UI component already in a feature that a declared tier admits, and the change makes another feature import it | in the declared tier, as a move                               |
| is already in a feature, and the change only edits it                                                                             | where it is; the change does not oblige a move                |
| is a helper, hook, or formatter, not a component                                                                                  | by consumer count, even when the declared tier would hold it  |

**Guidelines:**

- MUST treat a tier as declared only when the host project states its location, what it admits, and its owner in the places named above.
- MUST place a domain-neutral UI component (a primitive or control with its own file and export) that the change adds or moves in the declared tier that admits it, regardless of its current consumer count, and MUST NOT apply [Promotion](#promotion)'s threshold to it.
- MUST place a wrapper that binds a primitive to one feature's entity or policy with that feature, not in the tier, so the tier's primitives carry no feature policy.
- MUST apply [Promotion](#promotion) to a component when no tier is declared or the declaration does not admit it.
- MUST NOT extend this placement to helpers, hooks, formatters, or any other module that is not a UI component.
- MUST NOT let a component of the tier import from a feature or route-local module; features import the tier's components by their own paths, and no barrel is needed for that.
- MUST treat a change that makes another feature import a pre-existing in-feature component that a declared tier admits as a move, and place it in the tier.
- MUST NOT treat a fragment left unexported in its caller's file as a placement candidate; it stays there, or becomes an exclusive child under [Exclusive Children](#exclusive-children), which goes to the tier when one admits it and to a sibling file otherwise.

### Promotion

Where no declared tier admits a component, consumer count decides its place. Promoting too early costs as much as promoting too late. A component pulled into the shared location before a second consumer exists gets shaped entirely by the first caller's needs, and the second caller then either bends to a fit nobody designed for it or quietly forks. Waiting until the pattern has actually repeated is what makes the shared version's shape trustworthy.

**Guidelines:**

- MUST keep a component that no declared tier admits in the feature that owns it until a second feature needs it identically, or a third needs it at all; only then promote it to the shared location. This deliberately tightens, for components specifically, the second-consumer threshold the project's code-maintainability practices set for modules generally — a shared component is far more expensive to reshape than a shared helper.
- SHOULD promote by moving the component and updating its importers in one change, rather than copying it and leaving two divergent versions.

Building a variant, prop, or slot no current consumer uses is prohibited by the project's code-maintainability practices, which own speculative-configuration rules generally, even in a declared tier.

## Icon Components

A control with a fixed icon imports its drawing directly. When the caller chooses an icon, the control sets the slot's size and tint and applies the accessibility semantics specified by the design. Its public API can accept a component or a typed rendering callback.

A **component-valued slot** fits a drawing that already accepts the slot props. The caller passes the component (for example, `icon={BookmarkIcon}`), and the control renders it as an element:

```tsx
type IconAppearance = { color: string; size: number };

export function MenuItem({
  icon: Icon,
  label,
  style,
  ...props
}: ComponentPropsWithRef<typeof View> & {
  icon: ComponentType<IconAppearance>;
  label: string;
}): JSX.Element {
  return (
    <View style={[styles.item, style]} {...props}>
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        <Icon color={theme.colors.text.neutral.base} size={24} />
      </View>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}
```

A **callback slot** fits a caller that needs to bind additional drawing props or supply custom artwork. The control invokes the callback with the same appearance contract. Here the icon-only button exposes the specified role and action label. Its wrapper hides the decorative subtree with `accessibilityElementsHidden` on iOS and `importantForAccessibility="no-hide-descendants"` on Android. See React Native’s [role](https://reactnative.dev/docs/accessibility#role), [aria-label](https://reactnative.dev/docs/accessibility#aria-label), [accessibilityElementsHidden](https://reactnative.dev/docs/accessibility#accessibilityelementshidden-ios), and [importantForAccessibility](https://reactnative.dev/docs/accessibility#importantforaccessibility-android) documentation.

```tsx
export function IconButton({
  label,
  renderIcon,
  ...props
}: Omit<
  ComponentPropsWithRef<typeof Pressable>,
  | "children"
  | "role"
  | "accessibilityRole"
  | "aria-label"
  | "accessibilityLabel"
  | "aria-labelledby"
  | "accessibilityLabelledBy"
> & {
  label: string;
  renderIcon: (appearance: IconAppearance) => ReactElement | null;
}): JSX.Element {
  // The button owns the role and name. Set them after forwarded props.
  return (
    <Pressable
      {...props}
      role="button"
      aria-label={label}
      aria-labelledby={undefined}
      accessibilityLabelledBy={undefined}
    >
      <View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
      >
        {renderIcon({ color: theme.colors.text.neutral.base, size: 24 })}
      </View>
    </Pressable>
  );
}
```

A **terminal glyph renderer** owns its finite drawing catalogue. Derive its selector from the keys so TypeScript checks each name at the rendering call site:

```tsx
const drawings = { bookmark: BookmarkIcon, star: StarIcon };

export function Glyph({
  name,
  ...appearance
}: IconAppearance & { name: keyof typeof drawings }): JSX.Element {
  const Drawing = drawings[name];
  return <Drawing {...appearance} />;
}
```

The caller composes the renderer with the control:

```tsx
<IconButton
  label="Save"
  onPress={save}
  renderIcon={(appearance) => <Glyph name="bookmark" {...appearance} />}
/>
```

A caller with custom artwork adapts its drawing props through the same slot:

```tsx
<IconButton
  label="Open gallery"
  onPress={openGallery}
  renderIcon={({ color, size }) => (
    <GalleryMark stroke={color} diameter={size} />
  )}
/>
```

In these examples the design identifies the artwork as decorative. The control hides it from assistive technology and supplies its label independently of the drawing.

Direct drawing imports let a bundler omit unused drawings when the module layout supports tree shaking. Dynamic lookup in a registry can retain every drawing it references. A finite key type checks names at compile time and has no effect on bundle size.

**Guidelines:**

- MUST keep the glyph selector and catalogue in the renderer API. Controls accept neither an open string nor the renderer's key union. The caller imports the control and its chosen drawing. The control has no dependency on the catalogue or feature artwork.
- MUST render a component-valued prop as an element with a capitalized local name (`icon: Icon`), invoke a callback-valued prop with the documented appearance, and forward other supported root props to the root.

The project's React component styling practices govern theme values, web SVG colour inheritance, and icon-set selection.
