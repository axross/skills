# Tokens and themes

Resolve visual decisions once in the theme. Components consume meaningful roles so their choices remain valid as values change. Use project scales for values and the following contracts for shapes.

## Families

Declare every used family even with one member. Keep families separate even for equal numbers so retuning one cannot accidentally change another. Use purpose or tier names that survive value changes. Match every key across light and dark appearances to prevent missing lookups.

Color uses semantic roles or component aliases, with thirteen-step generic ramps distinct from domain meanings. Bundle typography into text roles. Key spacing by base pixels, use separate named radius and border tiers including hairline, duration by magnitude, easing by role and shadow by ordered layer recipe.

## Shadows

Resolve a named recipe as a whole. Preserve front-to-back order, color, horizontal and vertical offsets, blur, spread and inset. Blur softens while spread changes extent. A mask shadow lacking spread or inset cannot substitute. Resolve appearance-dependent colors centrally. Prefer deriving a purely transformed variant such as mirrored sheet offsets. Use a separate role for different purposes or layer semantics.

Convert units explicitly at platform boundaries. For positive-right and positive-down offsets, negate vertical values only for a verified upward-positive target. Resolve documentation conflicts with the target implementation or an asymmetric rendered probe. If unsupported, choose another rendering path or document intentional fallback and lost semantics since flattened effects can look deceptively similar.

## Text roles

Apply family, size, leading, weight and declared tracking as one named role to prevent mismatched combinations. Pair families with their declared features to keep glyphs consistent. Never inline numeric font sizes or override leading locally. Request missing leading as a complete scale role from the design owner. A genuine new pairing may earn a new role through design. Prefer content names such as caption or title so size changes preserve meaning.

### Native font classification

Once per family inspect the raw [OpenType name table](https://learn.microsoft.com/en-us/typography/opentype/spec/name), comparing ID 1 with IDs 16 and 17 because merged displays can conceal differences. Use numeric addressing if every used face shares ID 1. Otherwise use per-face addressing across all roles of that family. Reference a weighted face by token and never add numeric weight to it since that can synthesize extra boldness. Self-hosted web declarations supply family and weight independently of ID 1. Prefer consistent per-face treatment across platforms when any requires it.

### Effective language

At the theme boundary resolve stable roles from the application's effective translation language. Use central variants or supported fallback for known language or script differences. Provide web font stacks and native-supported fallbacks. Verify translated and mixed scripts, including localized digits, separators and units. Keep fixed symbol or metric faces for documented invariant repertoires. Translation fallback alone cannot ensure glyph coverage.

On each language change rebuild affected complete roles even in inactive themes so switching appearance cannot restore old fonts. Preserve unrelated tokens and fixed bindings. Apply each selected face's weight form, declared tracking and features. Neither invent tracking nor inherit the previous mapping's.

Map application identifiers to valid BCP 47 tags in web markup for the document and known differing-language content. For example, map en_US to en-US. Synchronize document language and independently determined writing direction under application policy with translations and roles. Keep run-specific language and direction overrides tied to their content. Neither a chosen font nor a language tag establishes direction.

Follow design typography checks where available. Otherwise check glyphs, shaping, fallback clusters, long translations and native accessibility sizes for broken rendering, clipping and lost content.

Use `lang` on `html` and differing runs, with `dir` set separately. For instance an English run inside Arabic keeps its own language and left-to-right direction.

## Spacing and edges

Key spacing to base pixel values on both platforms so the key identifies the fluid floor. Use separate named radius and border scales, never spacing for radius. Prefer assigning each radius a role such as chip or card. Include a hairline border tier using platform-defined thin width on native and project-defined thin length on web. Never interpolate hairlines, borders or focus dimensions because precision matters and native thin widths can vary with density.

## Motion

Take transition and animation durations from a small named magnitude scale and curves from role tokens such as enter. Never name easing by curve or inline a curve since retuning would invalidate the name or miss consumers. A deliberate noninteractive cadence outside the scale may use literal duration. Prefer promoting it at the third surface to keep repeated use aligned.

## Scale fit

Resolve color, spacing, radius, border width, duration, easing and typography through tokens on every branch. Snap ordinary off-scale spacing to the nearest step. Raise missing steps for design rather than hiding arbitrary values under local names. Respect adapter constraints and the separate scoped approval path below.

Keep unconditional literal exceptions closed to theme definitions, ratios and multipliers including opacity, flex, stacking and scale, full-fill and intrinsic values, and fixed element geometry such as artwork itself, avatar diameter, aspect ratio or a placeholder box. Extra space around artwork needs assessment. Text size and leading always need roles and hairlines need border tokens.

### Approved local geometry

Apply design admission rules. Without that owner keep every requirement here. Declared spacing steps, multiples of the base unit and half the base unit itself for tight optical correction are on scale. Text leading never qualifies. A published hit minimum or goal is an accessibility constant. Extra icon space including an enlarged hit box counts as layout.

Compare resolved platform lengths against nearest steps using fluid floors, naming the constraint snapping changes. Prefer the scale when it works. For example, adding 4 above and below content of height 16 gives 24 where a required 20 fits only 2 per side. Take unmatched lengths to the design-system owner as a scale proposal or local geometry. Never invent a single-use step.

Only retain off-token padding, gaps, alignment offsets, placement margins or icon layout boxes with explicit responsible human approval for the component, conditions and placement context. Image approval is insufficient. Stop on independent grid, token or adapter conflicts unless a valid human-adopted deviation covers that rule, source, scope and conditions under host priorities and restrictions. Admission satisfies its own design rule. Without that guidance an independent project grid still binds.

Keep linked evidence in project documentation or established records if unspecified. Include comparison, exact values and properties, scope, approval location and shared-scale decision. A constant, agent assertion or pending proposal cannot establish adoption.

Reassess before changing component or context and on changes to geometry, assets, type, scale or any approval trigger. Apply approved fluid behavior and recheck grouping at wider widths. Shared demand reopens the scale decision without transferring approval. Preserve target size, contrast, focus, scaling, reflow, body leading and grouping floors. A noninteractive box sets no hit minimum. Verify it if it becomes interactive.

Keep the measurement, approver, constraint and reassessment triggers recoverable with the approval so a later editor can establish its limits.

### Expressing approved lengths

Keep a literal or geometry-named local custom property inside the owning rule. Never publish it globally, through a theme or across components because shared use needs a scale decision. Only the caller sets approved placement margins in the approved context. Keep hit padding with its equal compensating negative margin in the component under one approval naming both.

On native keep internal padding, gaps, offsets and icon boxes in component styles as literals or local named constants. On web use local clamped interpolation only for approved scaling with approved floor, range and ceiling. Otherwise keep lengths fixed. For example, approval for a fixed thumb inset at two sizes cannot cover a third size automatically.

Use `clamp()` for that interpolation to bound the result.

## Outside stylesheets

Read native input and option values from the active theme so they track switches. Prefer stylesheet reads when possible for reactive updates. Use surrounding text color for web vectors unless deliberately independent. Keep icon size and tint with the control for supplied components and callbacks and pass both resolved values on native. Use one project icon set for consistency. A second requires a design decision.
