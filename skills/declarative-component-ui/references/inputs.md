# Inputs and events

Define both what callers can supply and what reaches the rendered root.

## Input types

Extend the actual root element or wrapped component contract with custom inputs so supported attributes stay current. Account for a node handle where the platform passes it as an input. Remove inherited fields before redefining them to prevent incompatible overlaps. State the return type explicitly, including absence, so callers know whether to expect a node. Follow local mutability conventions consistently.

## Forwarding

Separate consumed inputs exactly one level deep so nested objects stay intact. Forward every remaining input to the actual rendered root even through invisible providers or wrappers. Lost attributes can silently break accessibility or tests. Exclude a consumed value only where forwarding it would be wrong, such as content already placed internally.

### Override order

Forward caller inputs after defaults to permit overrides. Separate and merge styles explicitly so defaults survive. Set correctness invariants after forwarding and comment why each must win. Prefer allowing test identifier overrides to distinguish instances.

## Names

Name event inputs by event (onPress) and local handlers by subject and event (onSaveButtonPress) to distinguish controls. Avoid handleX unless required by a library. Alias inputs on receipt where local names need to differ. Prefer names that express the consumer's concept so implementation can change.

Use the forms `on<Event>` and `on<Subject><Event>` so the local subject stays visible at the call site.

### Terminal outcomes

Document meaning, timing and multiplicity of each published terminal result separately from value changes and close requests. Acceptance and completed exit can differ. Existing handlers or returned results work without a required reason enumeration. A session promise cannot guarantee exactly-once delivery across restarts.

Ongoing change and close handlers can coexist with the published result.

## Whole models

Pass a single project-typed domain model so new displayed fields need no extra caller arguments. Prefer formatting dates and labels in the component or a helper. Scalars are fine for genuine primitives such as a count without a model.

## Variants

Use a closed set of string choices for each exclusive appearance or behavior dimension. Never represent individual arms by flags because impossible combinations then compile. Independent binary facts such as disabled may use booleans. Prefer a default only for a genuine common case, otherwise require an explicit choice to expose intent.

## Value ownership

Prefer one implementation supporting both modes. On first render only an absent value (undefined) selects local control. Null, empty and false can be deliberate caller values. Reject switches before rendering to protect ownership. In local mode seed once from the initial default and update locally. Later defaults cannot replace edits. In controlled mode wait for the parent to pass a change, even after a cleared selection. Notify the supplied change handler in both modes to keep observation consistent. Prefer value and defaultValue to match familiar controls.

Throw before rendering if a parent supplies a value after local initialization, even null, or removes control after a controlled start.

## Web facts

Use data attributes for facts instead of classes. Keep test identifiers, variant carriers and entity identifiers distinct so a runner can find a repeated item by stable nonsensitive identity rather than position. Supply that identity whenever a test must target a particular item. Never expose personal or sensitive data there because page scripts can read it.

Prefer a data attribute for a variant needed by tests or descendant selectors, otherwise a class suffices. Style external controls through published state attributes to avoid coupling to private structure. On native surfaces use platform test identifiers and express state through inputs and accessibility attributes.

For example, use `data-testid` for location, `data-banner-type` for a shared variant and `data-slug` for a safe entity key.

## Node handles

Let supported node handles reach the actual root via the project's forwarding mechanism. Prefer exposing one for focus, measurement or imperative control so callers need no layout-changing wrapper.
