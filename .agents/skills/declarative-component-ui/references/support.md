# Browser support

Evaluate guards when introducing a web feature, keeping a fallback or considering its removal. Browser comprehension and environmental conditions need separate evidence.

## Interoperability

Look up current [Baseline](https://web.dev/baseline) status and actual support across the project's browser matrix. Record source and date with any status because coverage changes. Limited availability indicates gaps, newly available indicates recent agreement and widely available reflects thirty months of agreement. Prefer keeping the project matrix discoverable because it can differ from all three.

Never decide by age, syntax or neighboring guards. Leave interoperable features unguarded to avoid dead branches. For gaps choose a guard, another mechanism or a deliberate support change. Never silently exclude users.

## Reachability

Before writing a fallback, filter supported versions by every enclosing gate, then identify those lacking the feature. Repeat when gates or support change. If a token is outside a scoped block, state which consumers benefit. A browser passing scope and missing a color format can use the earlier color, one supporting both uses the enhancement and one dropping scope cannot use either inside it. Global readers can still benefit separately. Prefer deleting unreachable fallbacks to avoid false reassurance and duplicate costs.

## Block adoption

Check the matrix and record adoption once before relying on a construct such as cascade layers or scoping. Unsupported browsers drop everything inside, so place any fallback outside the block and choose a different structure when coverage cannot sustain it.

## Mechanisms

Use syntax support queries for comprehension and media queries for environment or preference. Never substitute one for the other. Test the protected declaration itself because even related features can ship independently.

Use `@supports` for syntax and `@media` for conditions.

## Consequences

Before writing any guard decide both whether reachable support gaps warrant it and what their consequences demand. Judge each feature separately. Losing decoration may need no extra rule. For missing controls or collapsed layout deliberately author and inspect the usable fallback.
