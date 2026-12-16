---
name: product-intent-soul
description: When asking for, planning or reviewing what a change must achieve, decide whom it serves, what success they can observe, what failure would cost them, what must stay the same and what to leave out.
---

# Product Intent

Define a change by what the person it serves will notice. You can build a
mechanism exactly as requested and still leave them no better off.

## Who is it for?

“Add an export button to the order list” names a mechanism. Ask who presses
it and what they do next. Suppose an accountant copies each month’s orders
into the books. The change succeeds when the month reconciles without
retyping. That promise still holds if a scheduled report serves the
accountant better than a button. The button request does not.

Name a mechanism only when it is itself the promise. If the books import a
file in a fixed layout, that layout is part of what the accountant needs.
Which screen or module hosts the export is not.

## What will they see?

Describe success as something the person it serves can observe. “The export
is accurate” lets each reader imagine a different test. “Every order and
refund dated in the month appears exactly once” lets the accountant, or
anyone else, count. An observable outcome demands more than a mechanism
does. A button that exports half the orders still satisfies “add a button”.

## What would failure cost them?

Say what failure would cost the person, not only whether it can happen. An
export that silently drops refunds does more harm than no export, because
the books look complete. That cost tells you which cases to spell out:
refunds, an empty month, an order placed at midnight on the last day. A
change whose failure the person would notice at once and shrug off needs a
sentence. Describe the failures of a change that can mislead someone
without their noticing.

## What must stay the same?

A change can break what it never touches. Name what people keep relying
on and why. “The order list shows the same orders for the same filters”
protects what the sales team uses. “The list code is untouched” protects
nothing they would notice. It forbids reworking the list when the export
needs it, and it misses a filter that breaks because something else changed.

## What are you leaving out?

Name the plausible additions you leave out, such as exporting customer
details. A later request for one then gets its own decision instead of
slipping into this change.

## Where this stops

When an unknown fact could overturn the promise, `technical-grilling-soul`
decides what to investigate. `verification-soul` judges whether the
evidence shows you kept the promise. `technical-writing-soul` keeps
knowledge of today’s behavior accurate.
