# Low-Fidelity Wireframe & Breadboard Design — Flow, Annotation & Consistency

Connecting screens into flows, annotating intent, and keeping a consistent visual language.

Part of the research-grounded best-practices set for this skill (see the skill's `SKILL.md` for the full routing). Each principle below is distilled from reputable design sources; the guideline bullets are the normative takeaways, and the MUST/SHOULD rules in `SKILL.md` remain authoritative.

## Design in connected flows, not isolated screens

The common failure mode is a wall of pretty, disconnected screens with no arrows and only the happy path drawn: it looks finished, hides every dead end, and defers the hard questions — what does the error say, where does Cancel go, what shows when the list is empty — to implementation, which is exactly where they are most expensive to answer.

Pick one task such as resetting a password. Lay out its screens and significant states in reading order. Start each arrow at the button, field, or row that triggers the transition so a reviewer can distinguish actions on the same screen ([wireflows](https://www.nngroup.com/articles/wireflows/), [combining wireframes with user flows](https://slickplan.com/blog/wireflow)).

Draw the region that responds whenever that suffices: a modal, a validation message under a field, a swapped list, or an inline confirmation ([a beginner's guide](https://balsamiq.com/blog/wireflows/)). At each decision, follow the alternative to its destination as well ([tracing every affordance to a place](https://sep.com/blog/breadboarding-a-simple-way-to-prototype/)). Split unrelated goals into separate wireflows and keep the nodes at box-and-label fidelity ([wireframing](https://ixdf.org/literature/topics/wireframing)).

**Good Example:**

> On Address, the Submit button has two outgoing arrows. A solid arrow reaches Confirmation when validation succeeds. A dashed arrow from the same button reaches the inline address error when validation fails.

**Bad Example:**

> A board of a dozen polished login, home, and settings screens with no arrows between them, showing only successful entry — leaving the reviewer to guess what a wrong password shows, where "forgot password" goes, and what appears while the request is loading.

**Guidelines:**

- MUST scope each wireflow to one concrete task goal, splitting any diagram that spans unrelated goals into separate wireflows.
- MUST root every transition arrow on the specific control that triggers it — a named button, field, or row — never on the whole frame.
- MUST draw each decision's alternative paths with dashed arrows (the kit's `.flowarrow.alt`), including invalid input, empty results, network failure, permission denial, and Back where they occur.
- SHOULD use a solid arrow for the primary path.
- SHOULD render a system response as the single region that changes — a modal, inline error, or swapped list state — shown at the point of interaction rather than as a full new screen.

## Annotate intent as distinct, non-UI callouts

A reviewer can see the Submit button. A note earns its place when the reviewer must infer what happens next, such as an address check or the recovery from a failed submission. An obvious destination needs no further explanation.

Use the perimeter for notes, with numbered markers and inward leaders in a color distinct from UI and error cues ([annotation guidelines](https://balsamiq.com/learn/annotations/), [a complete guide](https://decode.agency/article/wireframe-annotations/)). Write them as you draw, while the decision is fresh ([how to use them](https://balsamiq.com/blog/wireframe-annotations/)). State the expected behavior and include the user benefit when it explains a choice ([wireframing](https://ixdf.org/literature/topics/wireframe), [in practice](https://www.smashingmagazine.com/2016/11/wireframe-perfectionist-guide/)).

**Good Example:**

> On a checkout screen, marker 3 in the margin points to Place order. Its note reads “Check address on submit. On failure, keep entries and show the error below Postal code.” The wireflow carries the success arrow to Confirmation.

**Bad Example:**

> Every element gets a note — "1: this is the logo", "2: nav bar", "3: primary button" — printed in the same gray as the wireframe strokes, so the self-evident labels drown out the one annotation that actually matters (the hidden pricing-tier logic) and nothing visually separates note from UI.

**Guidelines:**

- MUST render every annotation — notes, numbered markers, and leader arrows — in one high-contrast color (the kit’s `--anno`) reserved exclusively for the annotation layer and used nowhere else on the canvas.
- MUST anchor callouts in the perimeter margins with inward leader arrows and number them so a note is citable as "note 3 on screen 2".
- MUST restrict notes to what raises questions — dynamic or conditional content, business logic, non-standard patterns, edge and empty states, accessibility behavior, and each primary CTA's outcome — and MUST NOT annotate elements a competent reader infers on sight.
- MUST keep each note to a scannable phrase stating the expected behavior.

## Keep a consistent visual language and reuse components

The common failure mode is accidental variation — a "Save" button drawn as a sharp rectangle on one screen and a rounded pill on the next, a card with a border here and a drop shadow there, image blocks that are crossed boxes on the home screen but grey fills on the detail screen. Each unintended difference implies a distinction that doesn't exist and quietly derails the review into questions about styling rather than structure and flow. It also breaks handoff: a developer or another designer can no longer trust that identical-looking things behave identically.

A wireframe is a shorthand language, and like any language it only communicates if the same mark always means the same thing — elements sharing shape, size, and weight are perceived as the same category ([similarity](https://www.nngroup.com/articles/gestalt-similarity/)), so a rectangle-with-an-X reads as "image" everywhere only if you never also use it for a video or a map. Settle a small vocabulary up front — a thick bar or horizontal rule for a header, a rectangle-with-an-X for image placeholders, a caret or chevron for dropdowns and disclosure, "greeked" horizontal lines (or lorem/Xs) for body copy, a plain rectangle for a button, a rounded pill for a chip — and apply it identically on every screen ([how to draw a wireframe](https://www.nngroup.com/articles/draw-wireframe-even-if-you-cant-draw/), [wireframing](https://ixdf.org/literature/topics/wireframe)). Because low fidelity strips out color and final type, this symbol grammar and consistent placement are almost the only cues a reviewer has to tell one region from another.

The high-leverage move is to reuse actual components rather than redraw them: build a header, tab bar, card, and empty-state once as a master/symbol/template, then instance it across screens so the nav is pixel-identical everywhere and one edit propagates to all ([practical tips](https://balsamiq.com/blog/practical-tips-for-better-wireframes/)). This is faster, and more importantly it makes flow legible — a reviewer recognizes "same header, new content below" instantly, which is exactly the mental model you want them holding during a walkthrough. Keep a real palette of your primitives (as the wireframe kit's component library does) so contributors pull from it instead of inventing. Consistency here is not only visual: keep terminology, label casing, control affordances, and spacing rhythm uniform too, since an inconsistent word or a button that changes shape reads as a different thing and forces the viewer to re-parse.

The corollary of similarity is difference: if two things are genuinely different, make them look different, and if they are the same, never let them drift. Reserve deliberate visual difference for real semantic difference (a primary action heavier than a secondary one), and let everything else stay boringly, reassuringly the same.

**Good Example:**

> Define an image placeholder once as a rectangle with an X through it and a header as a thick top bar, build the header as a reusable symbol, and instance that same symbol on the home, list, and detail screens so the nav is identical on all three.

**Bad Example:**

> The primary "Save" button is a sharp-cornered rectangle on the settings screen but a rounded pill on the profile screen, and image slots are crossed boxes in one place and plain grey fills in another — so reviewers start debating whether these are meant to be different controls instead of discussing the flow.

**Guidelines:**

- MUST define one primitive per meaning before drawing screens — a single mark for image placeholders, header, dropdown, body copy, button, and chip — and apply that same mark for that meaning on every screen.
- MUST build each repeated structure (header, tab bar, card, empty state) as one reusable symbol and instance it across screens rather than redrawing it, so shared regions stay pixel-identical and one edit propagates.
- MUST NOT let identical elements drift in shape, border, fill, casing, label wording, or spacing across screens, since each unintended difference implies a semantic distinction that does not exist.
- SHOULD reserve deliberate visual difference for real semantic difference, such as weighting a primary action heavier than a secondary one.
