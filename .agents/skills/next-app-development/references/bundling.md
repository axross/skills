# Bundling

Apply this reference when a client bundle grows unexpectedly, a server package breaks a build, a dynamic import is introduced, or a review needs to judge what a change ships to the browser.

## The Boundary Is Transitive

`"use client"` marks an **entry point**. Its runtime imports join the client graph transitively. If a utility imports a date library, the bundler follows that dependency and can eliminate unused code when producing client chunks. A Client Component can directly import a Server Function exported from a module with `"use server"` at the top. Only its callable reference ships. For an inline Server Function, a Server Component passes the reference to the client as a prop. [Next.js 16.2.0 server directive](https://github.com/vercel/next.js/blob/v16.2.0/docs/01-app/03-api-reference/01-directives/use-server.mdx)

[Component Boundaries](./component-boundaries.md#choose-the-boundary) covers choosing the entry point when only one part of a page needs interaction.

**Guidelines:**

- MUST trace runtime imports from a new client entry point, stopping at Server Function exports from modules marked with top-level `"use server"`.
- SHOULD split a mixed module — half browser logic, half shared helpers — so the client entry point pulls in only the browser half.

## Server Packages Reaching the Client

A server-only package imported into the client graph fails in one of two ways: a build error naming a Node built-in, or a silent inclusion that ships code and, worse, whatever constants it captured.

**Guidelines:**

- MUST fence server modules with `import "server-only"` so this fails at build time rather than at runtime or not at all.
- MUST NOT silence a `Module not found: Can't resolve 'fs'` error with a resolve-alias fallback; that hides the real problem, which is that client code is reaching a server module. Refactor the import instead.
- MAY use `turbopack.resolveAlias` to map a Node built-in to an empty module only as a last resort, and record why.
- MUST list packages that must stay outside the server bundle — native modules, packages that read from disk at runtime — in `serverExternalPackages`.
- SHOULD add a dependency shipping untranspiled modern syntax to `transpilePackages` rather than working around its parse errors.

## Barrels and Namespace Imports

Suppose an ES module barrel, `./icons`, re-exports `SearchIcon` and `CloseIcon` from separate modules. Compare two alternative client consumers. In the first, the bundler can identify the only referenced export and can remove the unused icon if its module has no side effects.

```js
import * as icons from "./icons";

export const ToolbarIcon = icons.SearchIcon;
```

The first consumer could also name its dependency explicitly with `import { SearchIcon } from "./icons"`. Both forms let the bundler identify the referenced export.

In the second, the caller supplies the export name at runtime. When the bundler cannot narrow the possible keys, it may need to retain every icon the caller could select.

```js
import * as icons from "./icons";

export function getToolbarIcon(name) {
  return icons[name];
}
```

Module initialization also matters. If the module exporting `CloseIcon` registers a custom element at the top level, evaluating the barrel runs that registration. Even the first consumer needs the observable registration to run, though the bundler may still remove the unused icon implementation.

If an icon package exposes a documented entry point for `SearchIcon`, importing from it can reduce the number of modules the bundler traverses during the build.

**Guidelines:**

- MAY consider `experimental.optimizePackageImports` for named imports from a large package after checking whether Next.js already optimizes it. [Next.js 16.2.0 package import optimization](https://github.com/vercel/next.js/blob/v16.2.0/docs/01-app/03-api-reference/05-config/01-next-config-js/optimizePackageImports.mdx)
- MUST verify suspected retention in the production client bundle before reporting a size regression. Compare the affected route's client chunks with the baseline as described in [Measuring What Shipped](#measuring-what-shipped).

## `next/dynamic`

`next/dynamic` code-splits a component so it loads on demand. Passing `ssr: false` additionally excludes it from the server render.

That second flag has a consequence people discover late: **the component's content is not in the initial HTML.** A crawler that does not execute JavaScript never sees it, and the content does not count toward the largest contentful paint.

**Guidelines:**

- SHOULD use `next/dynamic` for heavy components that are below the fold, behind an interaction, or conditionally rendered.
- MUST NOT set `ssr: false` on anything that carries indexable content or primary page copy.
- MUST reserve space with a `loading` fallback matching the eventual size, or the page shifts when the chunk arrives.
- MUST NOT use `next/dynamic` with `ssr: false` inside a Server Component; the option is meaningful only in a Client Component.
- SHOULD NOT dynamic-import a small component; the extra request costs more than the bytes saved.

## The React Compiler

[`reactCompiler`](https://nextjs.org/docs/app/api-reference/config/next-config-js/reactCompiler) is stable in v16, promoted out of `experimental`, and off by default. When enabled it auto-memoizes components, which changes the calculus on hand-written memoization.

**Guidelines:**

- MUST check whether the compiler is enabled before adding `memo`, `useMemo`, or `useCallback`; under it, most hand-memoization is redundant.
- SHOULD NOT remove existing hand-memoization wholesale when enabling the compiler; do it as its own change, with measurement.
- SHOULD expect longer dev and build times when enabling it, since it runs through Babel.
- MUST NOT rely on the compiler to fix a re-render caused by an unstable context value or a component defined inside another component; it does not.

## Measuring What Shipped

v16 removed the `size` and `First Load JS` columns from `next build` output. They were inaccurate for server-driven architectures, and the two bundlers disagreed on how to attribute client payload.

**Guidelines:**

- MUST NOT cite the removed build-output metrics as evidence about bundle size; they no longer exist.
- SHOULD measure with a bundle analyzer for composition, and with Lighthouse or a field-data tool for what users actually download.
- SHOULD compare against a baseline build rather than an absolute threshold when judging whether a change regressed.

**Review checks:**

- A server-only package, database client, or secret-reading module in the client import graph — **Critical**. Dependencies behind a Server Function reference stay on the server.
- A resolve-alias fallback added to silence a Node-built-in resolution error — **Major**; it hides client code reaching server code.
- `ssr: false` on a component carrying indexable content — **Major**; it disappears from the HTML crawlers read.
- A `next/dynamic` import with no `loading` fallback on an above-the-fold component — **Minor**; the page shifts on arrival.
- A production client bundle comparison shows that a new import retained additional, unneeded code on the affected route — **Minor**. A runtime namespace lookup or a barrel with side effects warrants inspection.
- Hand-written memoization added in a project with the compiler enabled, with no measurement — **Minor**.
