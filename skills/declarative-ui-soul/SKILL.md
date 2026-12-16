---
name: declarative-ui-soul
description: When building or reviewing a declarative UI, decide how to compose components, what passes between them and who owns view state and layout.
---

# Declarative UI

Treat the UI as a function of state. Derive the selection count from the
selection itself. A count you update separately can drift every time a new
way to select an item appears.

Keep state as close as possible to the readers that need to agree. A list
and its summary need one owner for the selection. A row can own its expansion
until another view depends on it. Sharing it sooner can make unrelated rows
re-render when one opens.

Compose parts that change for different reasons. Give a row its selected
status explicitly and let it report which item the user chose. The parent
can then switch from single to multiple selection without teaching each row
the new policy.

Let the parent set the gaps between rows because it knows the surrounding
layout. Let the row own its internal appearance, including the gap between
its icon and label. You can then move the row without carrying the old
layout with it or rebuilding its contents.
