# High-Fidelity UI & Visual Design — Typography

A semantic type scale and readable text across languages and scripts.

Part of the research-grounded best-practices set for this skill (see the skill's `SKILL.md` for the full routing). Each principle below is distilled from reputable design sources; the `**Guidelines:**` bullets are the normative rules for this topic.

## Build a semantic type scale, not ad-hoc sizes

The failure this prevents is ad-hoc sizing: a designer wants one line to stand out and types font-size: 19px inline, or an engineer bumps body text to 18px on a single screen to "make it breathe." These orphan values never match a token, never theme, and quietly multiply until the app has forty near-duplicate sizes and no legible hierarchy. Assign by content importance, not by how a particular screen happens to feel in isolation — if the text is a section heading, it gets the title role everywhere, and if the title looks wrong, you fix the token, not the instance.

What makes that possible is a closed set of named roles, each a token bundling family, size, line height, and weight, plus letter spacing where declared. Both major platforms provide semantic styles ([Material 3 type-scale tokens](https://m3.material.io/styles/typography/type-scale-tokens), [Apple Dynamic Type](https://developer.apple.com/design/human-interface-guidelines/typography)). The bundling is the part that pays: because the properties travel as a unit, changing the brand font or nudging the scale updates every screen consistently, and light/dark or platform variants stay in lockstep.

Use the host project's approved role ramp first. Caption, chart label, and metric value serve different reading tasks; a deliberate ramp need not fit one modular ratio. Consistency comes from shared semantic roles and a tested hierarchy, not from making every role satisfy the same formula.

When starting a new design without an approved ramp, a 16px body with one modular ratio is one useful starting point ([A Responsive Guide to Type Sizing](https://cloudfour.com/thinks/responsive-guide-to-type-sizing/)). For example, 1.25 (major third) gives restrained steps, while 1.333 (perfect fourth) gives stronger heading contrast. Start with a small ladder, such as 6-8 distinct sizes, then test the roles against real content and platform text scaling. Neither that count nor that formula replaces an approved design system or the readability and accessibility requirements below.

**Good Example:**

> A settings screen uses `title` (22px / semibold) for the screen heading, `body` (16px / regular) for each row label, and `label` (13px / medium / +0.5 tracking) for the helper text under a toggle — three named roles pulled from the shared scale, so switching the app font or dark theme restyles all of them at once.

**Bad Example:**

> To make a card stand out, a developer writes `fontSize: 19` inline on its heading and `fontSize: 15` on its body — values that exist nowhere else in the system, match no token, don't scale with Dynamic Type, and leave the app with a dozen near-identical one-off sizes that read as visual noise instead of hierarchy.

**Guidelines:**

- MUST assign every string to a named role from the shared type scale (such as title, body, or label) and MUST NOT introduce raw font-size values that match no token.
- MUST use the host project's approved semantic role ramp, including purpose-specific roles, rather than forcing it onto a universal base size, modular ratio, or role count.
- MAY start a new scale with a 16px body and one modular ratio when no approved ramp exists.
- MUST validate that choice against real content, supported scripts, and platform accessibility requirements when using that new-scale starting point.
- SHOULD keep new scales small and express emphasis by pairing weight with size rather than leaning on color or all-caps as the primary hierarchy signal.
- MUST assign roles by content importance consistently across screens and fix the token rather than overriding a single instance when a role looks wrong.

Sources: [Typographic Hierarchies — Smashing Magazine](https://www.smashingmagazine.com/2022/10/typographic-hierarchies/)

## Choose text roles by language, script, and purpose

Language selects translated copy and language-appropriate glyph forms; script is the writing system whose glyphs the font needs to cover. Purpose determines the reading task. These are separate decisions: a translated chart label follows the prose font policy, while a rank pair or metric value can have a deliberately language-independent face. Being numeric alone does not make a role invariant — localized digits and units can change its required glyphs.

Choose script-specific faces and fallbacks for the content a role can receive, not only the app's current language. A Latin-language interface can still contain a Japanese name. [CSS Fonts' font-matching rules](https://www.w3.org/TR/2018/REC-css-fonts-3-20180920/#font-style-matching) distinguish character coverage from the shaping information required by a script; [cluster matching](https://www.w3.org/TR/2018/REC-css-fonts-3-20180920/#cluster-matching) treats base characters and combining marks together. A covered face or fallback can still render broken joins, required ligatures, or mark positioning. Test representative clusters for the supported scripts against the [required script features](https://www.w3.org/TR/2018/REC-css-fonts-3-20180920/#default-features), not only missing-glyph boxes.

Correct shaping does not establish correct language-specific forms: [CSS Fonts' language-specific display rules](https://www.w3.org/TR/2018/REC-css-fonts-3-20180920/#language-specific-support) use the element's content language when selecting glyphs. Define a content/font policy rather than requiring automatic script detection for every string. Token resolution and platform fallback mechanics belong to the project's component-styling practices where present; otherwise resolve complete roles centrally with supported-script coverage and shaping.

Judge text and roles against the same already-resolved effective language the app uses for translations, even when device language differs. For preference initialization, ordering, or late-completion verification, consult the project's component/app-state language-preference practices where present. Without that optional capability, the host application still resolves preference state before supplying this input; typography does not define the precedence policy.

Exercise the following cases when judging the role mapping:

| Case                            | Content and state                                                                                       | Failure to look for                                                                                                                  |
| ------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| Script coverage and shaping     | Supported-script clusters and combining marks, mixed-script names, localized digits, units, and symbols | Missing glyphs, incorrect language forms, broken shaping/required ligatures, misplaced marks, or incorrectly split fallback clusters |
| Translation length              | Longest supported translations at narrow supported layouts                                              | Clipping, overlap, or loss of essential content                                                                                      |
| Resolved-language consistency   | Already-resolved language B while device language is A                                                  | Text or roles follow A instead of B, or disagree with each other                                                                     |
| Language and appearance changes | Switch language, then switch to a previously inactive theme                                             | Stale language-dependent faces or missing roles                                                                                      |
| Native large text               | Longest supported translations at default and largest accessibility text sizes supported by the OS      | Broken hierarchy, clipped line boxes, overlap, or essential content becoming unavailable                                             |

Apple's [typography guidance](https://developer.apple.com/design/human-interface-guidelines/typography) calls for testing at the largest accessibility text sizes, including custom fonts. These checks preserve the readability floors below; fitting a translation by reducing text size or disabling accessibility scaling does not satisfy them.

**Good Example:**

> `body`, `caption`, and `chartLabel` use faces suited to the selected language and supported scripts. A `metricValue` role keeps its purpose-specific face for a documented, unchanged digit/symbol repertoire. Localized units use a suitable text role, and localized digits or mixed-script values require a covered variant or fallback rather than an assumed Latin-only face.

**Bad Examples:**

> Switching language replaces every face with the prose font, losing the distinct rank-pair treatment.

> Another screen does the opposite: it labels every number language-independent, then renders localized digits and units through a face that cannot display them.

**Guidelines:**

- MUST choose a semantic role by content purpose and define its language/script coverage, including mixed-script content the role can receive.
- MAY keep a purpose-specific numeric or symbolic face language-independent only when its intended glyph repertoire remains covered; localized digits or units require an appropriate variant, role, or fallback.
- MUST verify the role mapping with the cases above on each supported platform. Missing glyphs, incorrect language forms, broken shaping or required ligatures, misplaced marks, incorrectly split fallback clusters, clipping, overlap, and loss of essential content are failures; shrinking text or disabling native text scaling does not remedy them.

## Tune body text for readability: size, measure, and leading

When a column is wide and its lines sit close together, readers can lose their place as they move to the next line. For Latin-script prose, about 50-75 characters per line including spaces is a useful starting point. Longer lines generally need more leading. Short columns and large display sizes can use proportionally less. [Baymard on line length](https://baymard.com/blog/line-length-readability)

A CSS cap such as `65ch` can help set an initial column width. In horizontal text, `1ch` measures the advance width of the digit zero (0) in the font used to render it. Proportional letters, kanji, and kana can all have different advances, so the number of characters that fit depends on the copy and the fonts that render it. [CSS Values and Units](https://www.w3.org/TR/css-values-4/#ch)

Size body text at roughly 15-25px ([Butterick](https://practicaltypography.com/summary-of-key-rules.html)), observe the 11pt mobile minimum for legibility at arm's length ([Apple](https://developer.apple.com/design/tips/)), and give body text a line-height of at least 1.5. [Butterick on line spacing](https://practicaltypography.com/line-spacing.html) puts optimal leading at 120-145% for most text, so the 1.5 body minimum is a project floor above that range; it also sits at the value [SC 1.4.12](https://www.w3.org/WAI/WCAG22/Understanding/text-spacing.html)'s override test applies, though that criterion does not require authors to use it. A ramp role for non-body text such as captions or display text sets its own leading. Around the geometry sit the legibility fundamentals ([NN/g](https://www.nngroup.com/articles/legibility-readability-comprehension/)): a clean typeface — serif is fine at high resolution, but avoid handwriting or decorative faces for body — on a plain, un-textured ground, with glyph contrast at [4.5:1 or better](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

The part a mockup usually skips is surviving a user override. SC 1.4.12 requires that when a reader forces those spacing values up, no content is clipped, overlapped, or lost — which means containers that grow with their text, and paragraphs that reflow rather than truncate. Fixed-height buttons, chips, and cards sized to exactly one line, single-line clamps on dynamic copy, and absolutely-positioned text over images are the usual sources of clipped or overlapping text once real content or accessibility settings enter the picture.

**Good Example:**

> Preview the same settings column with its English copy (“Choose which notifications you receive by email. You can change your preferences at any time.”) and its Japanese copy (“メールで受け取る通知を選んでください。通知の設定は、いつでも変更できます。”). Use the actual body fonts and fallbacks at each supported width. Check how easily you can find the next line in each version and whether the Japanese comma (、) and full stop (。) stay with the preceding text at a line break. Enlarge the text and check that both paragraphs reflow within the column and remain fully readable.

**Bad Example:**

> An English onboarding paragraph is set at 13px with 1.2 line-height and allowed to span the full 900px viewport, producing ~110-character lines the eye keeps losing — and its description sits in a fixed-height card that clips the last line once real copy or larger accessibility spacing kicks in.

**Guidelines:**

- MUST size body text at roughly 15-25px of rendered height and never below the platform floor (11pt on mobile, with 17pt the iOS body default).
- MUST constrain the body text container to a readable measure. Use about 50-75 characters per line including spaces as a starting point for Latin-script prose.
- MUST validate the measure with representative copy in every supported script, using the actual fonts and fallbacks at supported layout widths and text sizes. Check that readers can find the next line, punctuation breaks follow the language’s conventions, and paragraphs reflow at enlarged text sizes without clipping or overlap.
- MUST set body line-height to at least 1.5× the font size; no approval lowers that floor.
- MAY give a non-body ramp role, such as a caption or display role, its own leading, including below 1.5×, as part of the role applied whole.
- MUST keep glyph-to-background contrast at 4.5:1 or higher on a plain, un-textured ground.
- MUST let text containers grow with their content — avoid fixed-height cards, chips, and buttons and single-line clamps on dynamic copy — so no content clips or overlaps when WCAG 1.4.12 spacing overrides are applied.
