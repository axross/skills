---
name: declarative-component-ui
description: Implementing, refactoring or reviewing declarative web and native UI, including components, styles, screen navigation and displayed data. Use for a list that scrolls poorly, broken dark mode, a deep link that opens the wrong screen or a stale view after saving. Interface design sets flow and visual intent. Projects own framework conventions, builds, deployment, server operations, transport, persistence and general remote state. Covers props, events, state, memoization, testability, tokens, adaptive layouts, nested navigators, providers, rendering boundaries, loading, empty and error states, local edits and component output reuse.
user-invocable: false
---

# Declarative Component UI

Trace component inputs to visible output. Derive steps as models improve and recipes age. To avoid migrations, project conventions (including lint and format) override component, web route and fetched view defaults.

## Components

Follow the design for semantics, keyboard behavior, feedback and copy. Consume parsed data through its owner to avoid duplicating fetch policy. Check for automatic memoization before adding manual optimizations.

See [parts.md](./references/parts.md) when:

- placing components, grouping children, promoting primitives or building compounds or accessible icons

See [inputs.md](./references/inputs.md) when:

- defining props, forwarding, events, outcomes, models, variants, web attributes or controlled values

See [merge.md](./references/merge.md) when:

- choosing overrides versus variants or merging classes, native styles or touch guards

See [logic.md](./references/logic.md) when:

- placing data access, effects, helpers, route fragments or platform logic

See [state.md](./references/state.md) when:

- placing state, sessions, stores or language setup

See [memo.md](./references/memo.md) when:

- weighing render costs, compiler support or identity comparisons

See [views.md](./references/views.md) when:

- rendering loading, error, empty, loaded or retry UI, including skeletons

See [hooks.md](./references/hooks.md) when:

- choosing test hooks, locators or doubles

See [lists.md](./references/lists.md) when:

- building or nesting lists, including approval to virtualize over 100 web rows

## Styles

The parent allocates space and the component owns appearance so it can move between layouts. Use semantic tokens with project values. Add missing roles as tokens so theme changes reach every use. Follow the current stylesheet or the project's primary mechanism for new components.

See [roots.md](./references/roots.md) when:

- placing roots, sharing styles, applying caller overrides or resolving animation and hidden touch conflicts

See [tokens.md](./references/tokens.md) when:

- applying themes, tokens, spacing, fonts, language, shadows, geometry exceptions, motion or icons

See [color.md](./references/color.md) when:

- choosing roles, ramps, alpha or gamut fallbacks

See [sizing.md](./references/sizing.md) when:

- scaling by container, breakpoint or measurement

See [adapt.md](./references/adapt.md) when:

- handling motion, pointers, targets, direction or print

See [support.md](./references/support.md) when:

- introducing browser features, guarding them or assessing fallbacks

See [order.md](./references/order.md) when:

- ordering declarations or styles

See [global.md](./references/global.md) when:

- setting resets, layers, schemes or native defaults

See [web.md](./references/web.md) when:

- scoping web styles, inherited values, units, animation or external controls

See [native.md](./references/native.md) when:

- styling native themes, insets, variants, measurements, overrides or navigation across platforms

## Verify rendering

Types miss dropped inputs and untested conditions. Render every declared branch. Exercise both platforms for split implementations. Confirm caller styling and test identifiers reach the actual root. Prefer realistic counts for list changes.

Check color changes in light and dark, interactive changes on coarse pointers for size and fine pointers for hover, new or changed motion with reduced motion, and fluid or tiered layouts at both ends and both sides of every breakpoint. Prefer testing beyond-sRGB colors on wide and sRGB displays and directional additions right to left. Report checks, omissions and risk under development practices.

## Routes and rendering

A route selects a view and its lifetime. Persistent layouts can keep stale state, so check identity and freshness again on navigation and after writes.

Never let an endpoint collide with a page (Critical) or unchecked route inputs reach queries, paths or URLs (Critical). Render missing entries as such even after generation, since they may disappear. Never share personalized or authenticated output publicly (Critical).

### Screen navigation

See [forks.md](./references/forks.md) when:

- organizing screens, platform forks, fallbacks or initialization

See [wrappers.md](./references/wrappers.md) when:

- mounting observers or withdrawing consent

See [tree.md](./references/tree.md) when:

- adding, moving or checking routes, anchors or types

See [screens.md](./references/screens.md) when:

- mounting screens, setting options or reading parameters

See [stacks.md](./references/stacks.md) when:

- defining stacks, tabs, headers, guards, root layouts or sheets

See [links.md](./references/links.md) when:

- wiring presses, cloned controls, previews or deep links

See [insets.md](./references/insets.md) when:

- clearing chrome or scrolling near edges

See [startup.md](./references/startup.md) when:

- ordering providers or checking readiness, first paint or chrome

See [images.md](./references/images.md) when:

- showing launch or recycled images

See [session.md](./references/session.md) when:

- leaving, migrating or restoring sessions or going offline

See [access-gate.md](./references/access-gate.md) when:

- gating device features or facing denial

See [nav-tests.md](./references/nav-tests.md) when:

- testing navigation or route trees

### Web routes

See [prefetch.md](./references/prefetch.md) when:

- protecting routes or prefetching

See [runtime.md](./references/runtime.md) when:

- rendering private or changing inputs

See [model.md](./references/model.md) when:

- changing render models or diagnosing slow builds

See [domains.md](./references/domains.md) when:

- separating routes from domains

See [paths.md](./references/paths.md) when:

- adding paths, checking conflicts or nesting groups or slots

See [layouts.md](./references/layouts.md) when:

- defining pages or layouts, validating async inputs or preserving state

See [history.md](./references/history.md) when:

- linking, showing pending feedback, prefetching, refreshing or using history or overlays

See [access.md](./references/access.md) when:

- protecting pages with or without identity providers

See [locale.md](./references/locale.md) when:

- localizing paths, content or reuse

See [title.md](./references/title.md) when:

- titling or sharing routes

See [scripts.md](./references/scripts.md) when:

- adding scripts or layout observers

See [media.md](./references/media.md) when:

- rendering responsive images

### Server-rendered views

See [split.md](./references/split.md) when:

- placing components, imports, slots, transfers or hydration boundaries

See [fences.md](./references/fences.md) when:

- isolating runtimes, actions or shared output

See [cost.md](./references/cost.md) when:

- deferring client code or assessing compiler savings

See [reads.md](./references/reads.md) when:

- placing, sharing or parallelizing reads

See [stream.md](./references/stream.md) when:

- streaming, placing fallbacks or pregenerating

See [failure.md](./references/failure.md) when:

- recovering from errors, misses or redirects

See [forms.md](./references/forms.md) when:

- submitting forms or showing write status

See [reuse.md](./references/reuse.md) when:

- choosing inputs, audience, lifetime or refresh after writes for cached output

See [page-tests.md](./references/page-tests.md) when:

- testing rendered branches and their hooks

## Fetched views

Derive displays from one shared result per identity and keep edits separate.
A copy can silently diverge after navigation or a write.

See [drafts.md](./references/drafts.md) when:

- placing fetched values, drafts, effects or store state

See [source.md](./references/source.md) when:

- defining reusable reads or writes and their inputs

See [keys.md](./references/keys.md) when:

- identifying results, tenants or resource paths

See [subscribe.md](./references/subscribe.md) when:

- subscribing, rendering results or suspending

See [result.md](./references/result.md) when:

- distinguishing empty, failed, superseded or streamed reads

See [age.md](./references/age.md) when:

- choosing freshness, retention, triggers or polling

See [start.md](./references/start.md) when:

- gating, grouping, sequencing or warming reads

See [seed.md](./references/seed.md) when:

- showing provisional or preexisting data

See [pages.md](./references/pages.md) when:

- paging or appending rows

See [save.md](./references/save.md) when:

- wiring writes, callbacks or form feedback

See [sync.md](./references/sync.md) when:

- refreshing after writes, resetting or signing out

See [preview.md](./references/preview.md) when:

- previewing unconfirmed changes

See [errors.md](./references/errors.md) when:

- surfacing failures or offering retries

See [owner.md](./references/owner.md) when:

- scoping a view cache, provider or defaults

See [handoff.md](./references/handoff.md) when:

- reusing server-rendered data

See [focus.md](./references/focus.md) when:

- connecting device events or returning to mounted screens

See [restore.md](./references/restore.md) when:

- preserving display through outages or restoration

See [data-tests.md](./references/data-tests.md) when:

- testing fetched views, actions or identities

See [debug.md](./references/debug.md) when:

- checking cache conventions or diagnosing stale displays

See [types.md](./references/types.md) when:

- narrowing typed results and errors
