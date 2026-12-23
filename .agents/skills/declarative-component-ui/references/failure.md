# Failure views

## Catch scope

Catch page and descendant failures inside their layout with an interactive error boundary. Catch layout failures in the parent segment since inner boundaries cannot see them. Prefer a global replacement when root rendering can fail. It must supply its own document and body. Route unmatched addresses to a root missing view, or a supported whole-document alternative. Prefer retry or home to a dead end. Never show raw messages or stacks in production because they can expose server details.

## Navigation

Use the nearest not-found outcome for missing records. A successful empty page misleads monitors and caches. Prefer a missing response over forbidden when existence itself is private. Distinguish sign-in from forbidden views when supported. Enable any required preview control and document its instability to avoid unsupported navigation. Reserve permanent redirects for permanent moves because clients can cache them. Keep redirects outside ordinary catches or propagate control flow.

## Catching

Place redirects, missing outcomes and other navigation signals outside catches unless rethrown. First propagate router control flow in every catch that could intercept it or navigation silently stops. Prefer one decision about visible failure at the root call site. Never log and proceed as though successful.

## Reporting and review

Keep a reporting path from failure views including root replacement under the project’s collection policy. Prefer including permitted route and request context before it is lost. Never report redirects or missing outcomes as errors because they hide real failures.

A noninteractive boundary requiring client recovery is Critical. Swallowed navigation, a missing record shown as success, missing reporting hooks, raw messages or stacks and unguarded or undocumented preview auth features are Major. Reporting ordinary navigation as failure is Minor.
