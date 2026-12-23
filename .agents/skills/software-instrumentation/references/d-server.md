# Multi-runtime web diagnostics

## Startup

Gate each browser, server and edge path independently before loading code with reporting side effects. Early imports can run before guards.

Keep secrets out of client code because it ships publicly.

Forward only approved route and request fields. Use build attribution and frame resolution only for payloads needing them. Identifier-only clients can omit both.

## Hooks

Gate server reporting by request and failure class. Browser permission cannot cover server components, handlers, functions or middleware.

Install transition tracking only for permitted navigation so reports follow the active route.

Exclude control-flow throws to avoid reporting ordinary redirects.

## Build effects

Verify automatic instrumentation and exclusions in actual output. Accepted settings can be inert.

## Server endpoints

Apply content rules to headers, form fields and responses. Automatic wrapping can expose entire bodies.

Prefer naming functions by operation for readable traces.

Add explicit spans by default for selected handlers lacking automatic coverage.

## Boundaries

Gate global boundary reporting on current permission.

Render usable recovery at every boundary even without reporting.

Prefer route boundaries for independent failures to preserve unaffected views.

## Relays

Verify receipt after enabling forwarding. Interception can be silent.

Account for added application traffic.

## Distributed traces

Forward trace headers only over permitted boundaries including same-origin calls. Without propagation traces stay separate.

Check continuity across enabled boundaries and absence of trace headers elsewhere by default.
