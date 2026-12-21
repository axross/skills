# Composition

Choose a component boundary by responsibility and who can use it. Keep parts that change together with their owner.

## Group related parts

Keep a control and its constituent parts together once it has children with responsibilities of their own. A list, its header and row change together, so scattering them among unrelated controls obscures their relationship.

### Exclusive children

Keep a single-owner fragment private. You may separate a child with its own input contract if it also owns state, effects or reactive logic, or a test renders it directly. Give a declared design system precedence when it admits that control. Otherwise group the child with its owner. Only tests may reach it from outside that group. Exclude it from public exports to avoid accidental commitments. At a second outside consumer reassess placement under the tier and promotion rules.

### Public access

Expose only parts intended for outside consumers through a shared interface. Keep internal context and private components hidden so unrelated code cannot accidentally depend on their structure.

## Compound components

Expose cooperating parts flat by name with the parent prefix, such as ButtonIcon and ButtonText. Never attach them as properties of Button. Independent parts let builds omit unused code and let callers compose content without a parameter per slot.

Supply shared intent, size and variant once on the parent via private context, never through repeated part inputs. Keep the context and its reader inside the group. The reader must throw an error naming part and parent if used without the parent, since guessing a default conceals misuse. Prefer colocating context with parts and limiting each part to inputs that only it varies.

## Primitives and domain components

Keep a domain component with the feature owning its entity. Compose existing primitives without recreating their appearance or reaching into their internals. Keep domain names, inputs and branches out of primitives to preserve reuse. Prefer a feature wrapper to bind a generic field to an entity or form controller.

### Declared design system

Recognize a tier only if contributor or convention guidance, agent instructions or a project skill states its location, domain-neutral admission criteria and named owner (person, team or role). A folder or import restriction alone cannot establish responsibility.

Place every new or moved eligible standalone public control or primitive there, even for one caller or an otherwise exclusive child. Another feature starting to import an existing eligible component counts as a move. An edit alone requires no move. Private fragments stay private unless they qualify as exclusive children.

Dependencies run from features to the tier via direct paths. Never import features or route-local code into it. Keep entity and policy wrappers in their feature to prevent policy leaking into unrelated uses. Apply promotion to components outside its admission criteria or without a declared tier. Place noncomponents such as helpers and formatters by usage, never by this rule.

### Promotion

Keep components outside an admitting tier in their feature until a second feature needs exactly the same thing or a third needs it at all. Then promote to shared use. Waiting reveals which variation is real. Prefer moving and updating all consumers together to avoid divergent copies. Never build unused variants, inputs or slots, even in a declared tier.

## Icons

Use a direct drawing for a fixed icon. For a choice, let the caller supply a drawing component or typed rendering callback. The control sets size and tint and forwards other supported root inputs. Render a component as an element. Invoke a callback with the promised appearance so custom artwork can adapt tint to stroke or size to diameter.

Apply the specified role and accessible name to the control independently of the drawing, protecting them from forwarded aliases. Hide decorative subtrees from assistive technology on each platform to avoid duplicate announcements.

Keep a finite catalogue and selector in the terminal drawing renderer. Derive allowed names from actual keys. Controls accept neither strings nor catalogue keys and stay independent of feature artwork. A caller can bind the bookmark key inside a callback. Checked names prevent typos but dynamic lookup may still include every drawing.
