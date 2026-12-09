# Component Boundaries

Apply this reference when deciding where a component runs, adding or moving a `"use client"` directive, passing props across the boundary, or reviewing a change that touches either side of it.

## Choose the Boundary

Next.js places a module in the server or client graph through its imports. This skill calls a props-only component **universal** when either graph can import it. A server parent can also render a client entry point. [Next.js 16.2.0 component boundaries](https://github.com/vercel/next.js/blob/v16.2.0/docs/01-app/01-getting-started/05-server-and-client-components.mdx)

```mermaid
flowchart TD
  A{Await data or read request APIs during render,<br/>or transitively depend on a server-only module?}
  A -- Yes --> B{Does it also need client state, effects,<br/>browser events, or browser APIs?}
  B -- Yes --> C[Keep server work in a Server Component.<br/>Extract an interactive client leaf.]
  B -- No --> D[Server Component, no directive]
  A -- No --> E{Does it need client state, effects,<br/>browser events, or browser APIs?}
  E -- Yes --> F[Client Component at the interactive boundary]
  E -- No --> G[Keep props-only, hook-free components with<br/>shareable imports universal, no directive]
```

**Guidelines:**

- MUST default a presentational component to universal when it renders synchronously from props, uses no hooks or browser event handlers, and its dependencies can run on either side. Leave it free of server and client directives.
- MUST NOT add `"use client"` merely because a Client Component imports a universal component. The import already includes it in that client graph.
- SHOULD keep universal components free of framework imports so they stay testable as plain functions.

## What Belongs on the Server

The server side is not just "everything that is not interactive". It is a positive catalogue of work that is cheaper, safer, or only possible there:

- **Data access** — querying a database, calling an internal service, reading the filesystem.
- **Secret handling** — anything touching an API key, a signing key, or a session secret. A secret used in a Client Component is a published secret.
- **Encryption and hashing** — work that must not be reproducible by the caller.
- **Heavy transforms** — rendering Markdown, parsing large documents, generating images. The output ships; the library does not.
- **Authorization decisions** — see [Authentication](./authentication.md) when implementing a session or ownership check.

**Guidelines:**

- MUST perform data access, secret handling, and authorization on the server, never in a component that ships to the browser.
- SHOULD move an expensive pure transform to the server when its input is server-known, so the library cost stays out of the client bundle.
- MUST NOT pass a secret across the boundary as a prop in order to do server work on the client; move the work instead.

## Placing the Client Boundary

`"use client"` starts a client module graph. Trace imports through helpers and imported children. A Server Function reference can cross this boundary without bundling its implementation. [Directives](./directives.md) covers fencing a data-access module or exposing a Server Function. [Bundling](./bundling.md) covers tracing an unexpected client dependency.

**Guidelines:**

- MUST put `"use client"` first, above the imports, in the smallest module that needs a client entry point. Keep a page or layout on the server when only a descendant handles interaction.
- MUST keep server-only dependencies out of the client import graph, including through a shared utility. Split a mixed utility at the boundary.

## Crossing the Boundary

React serializes props from server to client. This includes plain objects and arrays with serializable contents, dates, maps, sets, typed arrays, JSX elements, promises of serializable values, and Server Function references. Calling a Server Function makes a network request. [React's serializable props](https://react.dev/reference/rsc/use-client#serializable-types)

**Guidelines:**

- MUST pass only serializable, non-sensitive values. Pass a plain transfer object with the fields the client needs. Ordinary callbacks, custom class instances, and unregistered symbols fail serialization.
- MUST keep symbols out of boundary props by project convention. React also serializes globally registered symbols (`Symbol.for`).
- MUST keep Client Components synchronous. To consume a promise from the server, read it with React's `use()` inside a Suspense boundary.

## Composing Server and Client Components

**Server content inside an interactive wrapper.** Here the server owns Suspense and imports the async, server-backed `ArticleDetailLoaded`. The client wrapper manages its open state and renders the `children` it receives. The fallback can be a universal component.

```tsx
import { Suspense } from "react";
import { ArticleDetailLoaded } from "./article-detail-loaded";
import { ArticleDetailLoading } from "./article-detail-loading";
import { Expandable } from "./expandable";

export function ArticleDetail({ slug }: { slug: string }) {
  return (
    <Expandable>
      <Suspense fallback={<ArticleDetailLoading />}>
        <ArticleDetailLoaded slug={slug} />
      </Suspense>
    </Expandable>
  );
}
```

**Interactive leaf inside server content.** The loaded component reads from a server-fenced repository. The props-only `ArticleTitle` can render on either side. The interactive `BookmarkButton` is a client entry point receiving an id and a Server Function reference.

```tsx
import { toggleBookmark } from "./actions";
import { getArticle } from "./article-repository";
import { ArticleTitle } from "./article-title";
import { BookmarkButton } from "./bookmark-button";

export async function ArticleDetailLoaded({ slug }: { slug: string }) {
  const article = await getArticle(slug);
  return (
    <>
      <ArticleTitle title={article.title} />
      <BookmarkButton articleId={article.id} toggleAction={toggleBookmark} />
    </>
  );
}
```

**Guidelines:**

- MUST construct server-backed JSX in a Server Component and pass the element through `children` or another prop when a client wrapper displays it. Importing `ArticleDetailLoaded` inside `Expandable` would bring its server dependencies into the client graph.
- SHOULD keep the loading fallback and the loaded component separate when streaming server data.
- MUST keep reads of `window`, `document`, and `localStorage` out of render, including in Client Components, which Next.js can prerender on the server.
- MUST keep the initial server and client output in agreement. Use an effect for values such as the browser's current time or locale when the server cannot supply a matching value.

**Review checks:**

- A `server-only` module, a database client, or a secret-reading module reachable from a `"use client"` file — **Critical**; it crosses a trust boundary and can leak into the browser bundle.
- A non-serializable prop (class instance, ORM entity, plain function) passed from a Server to a Client Component — **Critical**; the render fails.
- `"use client"` added to a layout, a page, or a shared utility to satisfy one interactive descendant — **Major**; it pulls the module’s imports into the client bundle.
- An `async` Client Component — **Critical**.
- A browser global read during render, or a non-deterministic value rendered outside an effect — **Major**; it produces a hydration mismatch.
