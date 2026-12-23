# Native styling

Use for native component styles. Verify shared styles on web too because identical inputs can produce different rendering.

## Reactive styles

Configure themes and breakpoints once at application entry. Keep styles on the project's reactive path, reading selected theme and needed device metrics there. Never import a raw palette or switch on device appearance in a styled component because explicit preference and subsequent updates can be lost. An isolated platform constant such as hairline width may supply a clearly attributed token without replacing reactive styling.

## Theme selection

For System, register light and dark and enable adaptation, restoring it when returning to System. Never combine adaptation with an explicit initial theme. Disable adaptation before selecting explicit Light or Dark so device changes cannot override it. Use application fallback policy for missing or invalid settings. Verify transitions on installed versions and native targets since satisfying a precondition alone cannot establish safe timing.

## Safe areas

Use style-runtime insets when exposed for styles. Apply once at the actual edge owner so nested surfaces cannot double clearance. Use logical start and end padding with the greater of each horizontal inset and design gutter to preserve spacing even without a cutout. Measure parent space separately since device metrics cannot establish it.

## Variants

Represent closed choices including booleans with variants and combinations with compound variants. Use the current selection on every render to avoid stale states. Give each group a default for unset values. Supply false explicitly for a false branch. Repeat all option keys wherever the group appears, even empty entries, to keep accepted choices consistent.

### Open values

Follow project convention for continuous values. Otherwise compose an independent measurement beside the registered style or use a dynamic entry for several dependent properties where allowed. Keep theme properties registered and results intact. For example, start an unmeasured bar at zero with themed height and color. Apply caller overrides after measurement.

Keep variants and dynamic computation in separate entries to avoid ambiguous selection. Pass only serializable arguments across native boundaries. An unused entry can miss a theme change before dependencies are known, so check first use independently.

### Measurement verification

While mounted, switch visibly different themes at a fixed positive width without color override. Check rendered color. Separately register under the initial theme in a fresh run. Measure positive width with the bar absent and entry entirely unused, even with missing input. Switch themes before mounting and verify first paint because earlier use can hide a stale binding.

Check fallback then measured width. Override width, resize the parent, verify caller precedence and remove the override to reveal the latest measurement. For native failure or recovery claims record installed version, target, theme and measurement sequence and on-device result at the claimed step.

## Competing states

Follow design for retained cues. Without that guidance, keep actual focus visible and distinct from selection, preserve independent error and operation feedback and block disabled activation without erasing intentionally retained focus.

Prefer one resolved variant with complete values per indivisible conflict and independent axes elsewhere. Specify how every overlapping base, variant and compound resolves and check installed merge behavior. Order alone cannot guarantee array replacement. Verify changed combinations and exits with real variants on supported native targets and shared web targets, including earlier shadow removal with shorter or empty arrays. Keep semantic tests separate since mocks can omit paint entirely.

## Parent size

Prefer intrinsic layout to avoid an extra pass. Otherwise provide a first layout before measuring parent width. Never substitute screen tiers unless the component always fills the screen.

## Merging

Compose an array even when returning styles from a press-state function. Never spread or flatten bound entries because that can detach updates. Accept and apply caller style last except for a hidden pane's conditional guard.

On that root apply hiding appearance and any defined caller touch mode before caller style. Disable touch targeting only in a trailing hidden guard. Verify actual transitions against a caller enable, restoring caller style on show. Remove that style and clear the caller input to verify the empty default restores platform behavior.

## Nonstyle values

Read icon and navigation options reactively from the selected theme, never direct imports that can freeze. Prefer stylesheet reads wherever possible to retain automatic updates.

## Platform differences

Derive each platform implementation from one base input type and use the same theme tokens to prevent drift. Prefer splitting only the control that actually differs to minimize duplication.

## Navigation cloning

Never let navigation directly clone a styled child whose binding relies on a node handle since injection can steal it and drop computed appearance. Clone a plain wrapper or navigate from the press event. Comment on the reason there and prefer verifying wrapped controls in a release build since development can hide the loss.
