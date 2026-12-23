---
name: interface-design
description: Designing, building or reviewing mobile, native and web UI from low-fidelity wireframes and flows to production visuals and behavior. Declarative component UI owns implementation. Workflows own approval. Covers breadboards, wireflows, layout comparisons, responsive annotations, HTML kit and validator, design tokens, dark mode, typography, spacing scale, contrast, touch targets, interaction states and "focus ring disappears".
user-invocable: false
---

# Interface Design

Design for what users must notice and do next.
Read matching sections (L = line). Derive steps as recipes age with better models. RFC 2119 applies.

## Explore structure

MUST use the cheapest artifact that answers the question. Polish distracts from structure.
SHOULD start with words or a rough sketch, then use
grayscale with draft labels once structure settles. Defer brand color, final
type, spacing and density to refinement. Host workflows own option rounds, recommendation marks and records.

- For sequence, breadboard in words. Name every place, trace each affordance to its destination and deliver the full sequence.
- For 2D arrangement (chart, canvas, map, drag and drop), use a fat-marker sketch too coarse for detail.
- For regions and hierarchy use a clean grayscale wireframe from the HTML kit.
- For branched tasks, join wireframes in a wireflow with control-rooted arrows including errors and edge paths.

See [structure-and-content.md](./references/structure-and-content.md) for:

- breadboarding, sketch choice, ranking, grouping and realistic content

See [screen-artifacts.md](./references/screen-artifacts.md) for:

- mobile or desktop screens, comparisons, wireflows and validation before presenting

See [flow-and-annotation.md](./references/flow-and-annotation.md) for:

- success and edge paths, changed regions and shared marks. Annotate unseen behavior, including narrowing, with numbered perimeter notes in a reserved color

See [responsive-and-platform.md](./references/responsive-and-platform.md) for:

- content breakpoints across compact, medium and expanded frames, adapting navigation and checking mobile scale, reach, targets and fold

See [fidelity-and-intent.md](./references/fidelity-and-intent.md) for:

- raising a fidelity axis, comparing finish or judging screens and branches ready to refine

See [process-and-collaboration.md](./references/process-and-collaboration.md) for:

- scope, alternatives, collaboration, testing rough flows with users and refined presentations

## Production UI

Use project semantic tokens for color, type, spacing, radii, motion and states
so themes can change together. Add missing roles in the design system
except approved local spacing geometry and drawn icon dimensions. Icon fill
still needs semantic color. In whole-surface reviews check all six topics, including absent
treatments. Omissions can hide barriers.

See [tokens-and-theming.md](./references/tokens-and-theming.md) for:

- roles, aliases, bindings, light and dark mappings, elevation and switching

See [layout-and-spacing.md](./references/layout-and-spacing.md) for:

- hierarchy, squint test, proximity, whitespace, grid, columns, safe areas, 320 CSS px reflow L116 and off-scale geometry vs type or icon art

See [typography.md](./references/typography.md) for:

- scale, roles by script, language and purpose, invariant faces, shaping, fallback, mixed scripts, long translations, language and appearance changes, native accessibility sizes, size, measure and leading

See [color-and-contrast.md](./references/color-and-contrast.md) for:

- contrast L7 for text and required cues per theme including focus, disabled controls and explanations, effective colors L33 under layers or opacity and color-only distinctions

See [interaction-states-and-feedback.md](./references/interaction-states-and-feedback.md) for:

- control states L94 even if missing, overlaps and exits L115, disabling and reasons L154, targets, dense grids, affordances, field errors, failed submissions L172, messages and timing

See [accessibility-and-cognitive-load.md](./references/accessibility-and-cognitive-load.md) for:

- whether to fill a primary action L137 before choosing focal elements, keyboard focus visibility and order L7 even while disabled, motion, native semantics, labels, chart equivalence L85 beyond identification, cognitive load and usability under polish
