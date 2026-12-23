# Rendering boundaries

## Placement

By default keep synchronous input-only presentation without hooks or event handlers and with portable imports usable on either side. A client importer already includes it, so never force client placement for that reason alone. Prefer avoiding framework dependencies to keep isolated tests simple. Split mixed needs into a server parent for asynchronous or request work and a client leaf for state, effects, events or browser features.

## Server work

Keep privileged data access, secrets, private cryptographic operations and authorization on the server. Never pass secrets as inputs because browser code and values are public. Prefer doing expensive transforms there for server-known inputs to avoid shipping large libraries.

## Client entry

Start the client graph at the smallest interactive module. Keep the page and layout on the server for a single interactive child. Trace dependencies through helpers and children, split mixed utilities and exclude all server-only imports to avoid leaking code. Callable server references transfer a handle only.

## Values

Pass only serializable, non-sensitive inputs with just the required fields. Plain records and arrays work with serializable contents. Check support for dates, collections, rendered elements, callable server references and promises of safe values. Exclude ordinary callbacks, custom classes and even registered symbols for consistent transfer. Keep interactive client renders synchronous and consume incoming promises through a suspending read inside a pending boundary to avoid blocking.

## Composition and review

Construct server-backed children on the server and pass the rendered content into interactive slots. An expandable panel can own open state while the parent supplies an article. Prefer separate loading and loaded components for streaming. Keep browser globals and storage out of render even on the client because initial rendering can run on the server. Match initial output on both sides and defer unmatched time or locale to an effect.

Server dependencies or secrets reachable from clients, unserializable inputs and asynchronous client components are Critical. Moving a page, layout or shared utility to the client for one child, reading browser globals in render or rendering nondeterministic values outside effects is Major.
