---
name: remote-state-soul
description: When a program keeps a local copy of a fact another system owns, decide whether it is remote, what identifies a stored answer, who shares it and when it goes, how old it may grow, what a write makes stale, and how optimistic changes and late replies reconcile.
---

# Remote state

A local copy of a remote fact is a view of something another system owns. It
ages while nobody touches it, it answers one audience, and only the owner
can settle it.

## Is it remote?

A fact another system owns and can change is remote, even when stored on the
device. Keep one local copy of each answer and send changes to the owner,
because the owner changes the fact without telling any copy, so copies age
apart and nothing says which is newest. A fact only the app reads and writes
is local state, and `declarative-ui-soul` owns where it lives.

## What identifies the answer?

Put every input that changes the answer into its identity, including each
dimension of the audience that varies on its own. Leave one out and the
second asker gets the first one's answer. An input another input already
settles adds nothing. Convert inputs without losing a distinction the read
uses, so different reads never share an entry and equal ones still match.
Wait for a missing input rather than store a placeholder, because that entry
is later served to a real asker.

Leave out what the answer does not depend on, such as a rotating credential.
It splits one answer into many entries, and each renewal strands the old
ones. If it was the only thing telling audiences apart, put the audience in
its place.

## Who shares this copy?

A store that serves several audiences holds only what is the same for all of
them, or keeps each audience apart by identity. Pass the viewer's values in
as inputs, so they enter identity. Otherwise a shared process, a shared
cache, a copy kept across sessions, or a seed taken from another audience's
entry serves one person's answer to the next. `trust-boundaries-soul`
decides whether the viewer may see it at all.

When a session ends, remove its copies. A copy marked stale or left to
expire is still found by the next audience's reads, and its refresh runs
without the credentials that fetched it. Shape identity so one audience's
copies can be removed together.

## How old may it be?

Choose the age from how fast the fact changes and what acting on an old
answer costs. A copied or inherited setting was never decided for this fact.
Count age from when the owner answered, so a copy never makes an old answer
look new. Treat as never stale only what cannot change while the process
runs, because anything that can change must stay refreshable.

## What did the write change?

A write makes other views of the same fact stale. Name them and refresh them
once the write settles, at the narrowest reach that covers them all. A
missed view keeps serving the old answer, and a blanket refresh spends work
on unchanged facts. The refresh and any undo belong to the write, not to the
screen that started it, because that screen may be gone when the reply
arrives. Prefer reading the answer back over writing the reply in, because
the owner may fill in what the reply omits.

## What if the reply disagrees?

An optimistic change is a claim. Show it as pending until the owner's
outcome replaces it in the refreshed views, so it never vanishes in between.
Keep it on the surface that made it, because every place it reaches must be
undone. Where other surfaces must agree, mark it pending there too, so no
copy mistakes the claim for the fact. On failure, restore what was there and
keep the person's input for a retry. Then read the owner's value, because
the write may have applied. `responsible-delivery-soul` decides whether to
send it again. When a failure must not be missed, as with a payment, show
the real wait instead.

Replies arrive out of order. A read that left before your change can land
after it and erase it, so stop or discard it. Apply writes to one fact in
order, because two edits applied in reverse leave the wrong result.
