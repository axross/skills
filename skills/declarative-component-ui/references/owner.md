# View cache lifetime

## Shared instance

Create one cache per mounted application, lazily or once outside rendering. Never recreate during render or share a process instance between users. One loses results and the other leaks them. Prefer placing the provider above all consumers and below its dependencies.

## Display defaults

Choose a deliberate shared baseline for freshness, retention and refresh. Override locally for a single exceptional view so unrelated screens keep their behavior. Prefer one place to inspect those defaults.

## Access

Components must read the actual provider. Never import a singleton there or use component context outside components. Prefer using the operation's own cache in callbacks so separate requests remain isolated.

## Related views

Prefer defining common freshness once by resource family alongside shared defaults so related views stay consistent.

Grade render-time construction, process sharing across users and component context outside components Critical. Changing defaults for one view is Major. Bypassing the provider in a component is Minor.
