# Building Screen Artifacts

## How to Use the Kit

The kit is a copy-and-fill starting point, not a library to import. Produce one self-contained HTML page for a standalone screen. When comparing alternatives, put the entire comparison set on one self-contained HTML page.

**Guidelines:**

- MUST start a wireframe from [wireframe-kit.html](../assets/wireframe-kit.html) rather than reinventing the format, so wireframes stay visually consistent across runs and authors.
- MUST copy the kit into a scratch location and build there, keeping the working file outside any source tree you would not want a throwaway mockup committed into.
- SHOULD NOT commit the kit-derived mockup or any render into a source repository; wireframes are disposable artifacts — attach them to the review or keep them in scratch, do not carry them in the codebase unless the human explicitly asks.
- MUST keep the produced page self-contained — no external fetches (no CDN fonts, scripts, or remote images); the kit uses system font stacks for exactly this reason.
- MUST fill every `<!-- FILL: ... -->` point with the wireframe's real content and remove leftover placeholder labels.
- SHOULD delete the components, states, canvases, and archetypes a wireframe does not use before presenting it, so it shows only the intended design.
- SHOULD follow your host's general page-craft guidance for the page that frames the mockups (its masthead, spacing, and type); this skill governs the mockup vocabulary, not the whole page.

## Validating the Output

The kit ships a dependency-light Node validator, [check-wireframe.mjs](../scripts/check-wireframe.mjs), that mechanically enforces two of the MUST rules a filled page must satisfy. From the skill directory, run `node scripts/check-wireframe.mjs <your-wireframe>.html` (it accepts multiple files) and fix any failure before presenting.

**Guidelines:**

- MUST run `check-wireframe.mjs` against the filled page and resolve every failure before presenting — it fails on any external resource fetch (a `src`/`srcset`, `<link href>`, `@import`, or CSS `url(...)` pointing at `http:`, `https:`, or a protocol-relative host), which breaks self-containment, and on any leftover `FILL:` marker or `lorem ipsum` placeholder text.
- MUST run it on your filled copy, not the un-filled kit: the kit deliberately carries `FILL:` markers and so is expected to fail until you have filled and pruned it.
- SHOULD treat the validator as a floor, not a ceiling — it cannot see hierarchy, grouping, or grayscale discipline, so review these decisions in the rendered page.

## Device Canvases

The kit carries two canvases so the same breadboard vocabulary serves both major client-app form factors. Pick the one that matches the target app; a project may use one or both.

- **Mobile** — `.phone` > `.screen`: a phone device frame with a status bar, nav bar, and tab bar.
- **Web / desktop** — `.browser` (`.chrome`, `.win`): a browser/desktop window with a title bar and address pill, hosting web navigation (`.web-topnav` top bar, `.web-shell` sidebar layout, `.web-drawer` side drawer).

## Breadboard Primitives

A wireframe shows places, affordances, and flow — regions and their arrangement — not fonts, exact spacing, or final copy. The kit gives each primitive a class and a legend swatch so a reviewer can read the breadboard without a key.

| Primitive             | Class                                              | Reads as                                                            |
| --------------------- | -------------------------------------------------- | ------------------------------------------------------------------- |
| Mobile canvas         | `.phone` > `.screen`                               | a mobile device screen                                              |
| Browser canvas        | `.browser` (`.chrome`, `.win`)                     | a web/desktop window                                                |
| Header / nav bar      | `.navbar` (`.back`, `.title`)                      | top navigation with optional back affordance                        |
| App mark / icon block | `.w-mark`                                          | logo or feature icon                                                |
| Heading / label       | `.w-h` (`.lg`)                                     | a solid grey bar — emphasis text                                    |
| Body text line        | `.w-t` (`.w80`/`.w60`/`.w40`)                      | a lighter grey bar — running text                                   |
| Input field           | `.field` > `.box` (`.filled`/`.focus`/`.invalid`)  | a dashed box — a text input                                         |
| Button                | `.btn` (`.primary`/`.ghost`/`.danger`/`.sm`/`.lg`) | a solid fill; `.primary` uses the accent                            |
| Error row             | `.err` (`.dot` + `.ln`)                            | danger-tinted inline error                                          |
| Tab bar               | `.tabbar` > `.tab` (`.active`)                     | mobile bottom tabs; active tab uses the accent                      |
| List / settings group | `.group` > `.rows` > `.row` (`.danger`)            | grouped rows; `.danger` for destructive                             |
| Modal sheet           | `.modal-scrim` + `.sheet` (`.grabber`)             | a mobile bottom sheet over a dimmed screen                          |
| Inline card           | `.inline-card`                                     | content embedded in a card on the primary surface                   |
| Top nav (web)         | `.web-topnav` (`.brand`, `.links`, `.actions`)     | a web top navigation bar                                            |
| Sidebar layout (web)  | `.web-shell` (`.side`, `.main`)                    | a web app shell with a sidebar                                      |
| Side drawer (web)     | `.web-drawer` + `.scrim`                           | a panel sliding in from the edge                                    |
| Breadboard (words)    | `.breadboard` (`.place`, `.afford`, `.conn`)       | places, affordances, and connection lines in text                   |
| Wireflow arrow        | `.flowarrow` (`.alt`)                              | a transition rooted on a control; `.alt` is dashed for an edge path |
| Annotation callout    | `.anno` (`.anno-mark`, `.anno-note`)               | a numbered intent note in the reserved annotation color             |

**Guidelines:**

- MUST keep the whole page at breadboard fidelity: greys, dashed inputs, solid buttons, danger tint — never brand color (beyond the single accent/danger cue the primitives carry), final typography, or final copy.
- MUST include the legend when the wireframe uses the primitives, so the breadboard is self-explaining without a key.
- MUST signal destructive affordances with the danger primitive **and** an icon or label shape, never color alone, matching common accessibility intent.
- SHOULD reach for a primitive directly when no archetype or component fits, rather than bending one out of shape.

## Component Library

The kit opens with the common UI components client apps share (the shadcn-UI / Material vocabulary), grouped and laid out in isolation — the parts an author assembles into a screen when no archetype fits. Groups: _Foundations_ (heading/label, body text, avatar + stack, badge, divider, skeleton, mobile + web canvas); _Inputs & controls_ (text input, textarea, select — web and native-mobile variants, checkbox, radio group, switch, slider, date picker); _Buttons & menus_ (button, button group, dropdown menu, tooltip, progress); _Containers & navigation_ (card, sectioned navigation — grouped settings rows, tabs, pagination, carousel, empty state, message bubbles); _Data_ (table / data table); _Feedback_ (banner/alert incl. destructive, toast/sonner); _Navigation & overlays — mobile + web_ rendered inside device/browser frames (dialog, alert dialog, bottom sheet/drawer, bottom tabs; top nav bar, sidebar layout, side drawer for web). Each specimen is a `.wc-*`/`.web-*` breadboard part or a reuse of an existing primitive.

**Guidelines:**

- SHOULD assemble a novel screen from the library's components when no archetype fits, rather than bending an archetype out of shape.
- SHOULD show a component's relevant **states and variant axes** when they clarify the design — states (default, filled, focus, invalid/error, selected/checked, disabled), and where they apply importance (primary/secondary/tertiary), tone (neutral/accent/destructive), size (sm/md/lg), and loading. The library carries these as labeled rows, greys plus the single accent cue for selected/active/primary and the danger tint for invalid/destructive.
- MAY reach for a primitive directly when no component fits; MUST NOT let the catalog flatten genuinely different screens into the same shape (templated sameness).
- SHOULD delete the components and states a wireframe does not use before presenting it.

## Archetypes

The kit ships assembled breadboards for common screens in **both canvases** — mobile (empty state, form with error, settings/list group, tab-bar states, modal sheet, inline card) and web/desktop (app shell with nav + sidebar, form page, table/list page, modal dialog). They are **optional starting points**, present to speed authoring, not a required catalog.

**Guidelines:**

- MAY start from an archetype and adapt it; MUST NOT let the catalog flatten genuinely different screens into the same shape.
- MUST delete archetypes the wireframe does not use before presenting it.
- SHOULD add a one-line caption under each screen naming its regions, as the kit does, so the intent survives at breadboard fidelity.

## Options-Comparison Layout

When a wireframe is presented as a set of options to choose between, the comparison must let the reviewer weigh candidates side by side. The kit's `.grid-options` renders each option as a `.card` with a label, a mockup (in either canvas), a rationale, and its trade-offs; the recommended option gets `.card.rec` and a `.badge`.

**Example**

> To compare three layouts for hotel search results, show the shared search screen once above `.grid-options`. Fill one card per alternative on that page, assuming travelers choose primarily by price.
>
> - **List (Recommended)** — Sketch a list ordered by price. Travelers can compare rates at a glance, but need to open a hotel to see its location on a map. Give this card the `.rec` class and the recommendation `.badge`.
> - **Map** — Sketch a map with price pins. Travelers can see which hotels are near their destination, but overlapping pins can hide rates.
> - **Split view** — Sketch a map above a list of hotels. Travelers can check location and price together, but fewer hotels fit on screen.

**Guidelines:**

- SHOULD present at least three options, each differing on a structural axis — hierarchy, layout, or visual treatment — not merely decoration.
- SHOULD give every option a sketch, a rationale, and its trade-offs, and mark exactly one recommended.
- SHOULD make every non-recommended option a genuinely implementable alternative, never a straw-man that exists only to lose.
- SHOULD render screens shared across all options once, above the option grid, rather than repeating them in each card.
- SHOULD follow the host workflow's conventions for how the options round is recorded and how the recommended option is marked, when this skill runs inside a broader design-review or delivery workflow.
