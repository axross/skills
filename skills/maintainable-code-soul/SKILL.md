---
name: maintainable-code-soul
description: When shaping, refactoring or reviewing code structure, decide what to group, where a shared part lives, what a change must keep for its callers and when a new seam earns its place.
---

# Maintainable code

Design for the next change. Each change starts by reading the code, then
edits every place that shares its reason. Code stays cheap to change when
each reason lives in one place and every promise to its callers holds.

## What changes together?

Group decisions that change for the same reason. A quote and its invoice
both apply the customer's tax exemption. When the exemption rule changes,
both must follow, so give that rule one home.

A retry limit and a batch size can use the same number and the same
formula. Each follows its own policy. A shared helper would make an edit
for one disturb the other. Judge similarity by the reason to change, not
by the shape of the code.

## Where does a shared part live?

Put a shared part where all of its callers reach it, and no wider. Wider
placement invites callers it was never shaped for, and each one becomes
another promise to keep.

Keep a broader part free of any narrower one. A helper moved out of
billing for a second caller can still read billing's settings. Every
change to billing then reaches the second caller too.

## What do callers rely on?

A caller relies on more than the result it asked for. It also relies on
how failure reaches it, on the order of what it receives and on what the
call leaves untouched. Keep those promises when you refactor or add a
layer. Merging two similar paths can drop an order that one caller
depended on.

A wrapper that catches a failure and reports success breaks a promise its
caller cannot see. The caller then goes on as if the work happened. Pass
the failure on as the caller already expects it. Translate it only into a
failure the caller's contract names, because the caller can handle only
what it was promised.

When several consumers share a wrong result, trace it to the mechanism
that produces it and correct it at its owner. A patch in each consumer
leaves the next consumer to find the defect again. When only one caller
has a new need, adapt the input at that caller. The shared part then keeps
its promise to everyone else.

## When does a seam earn its place?

Wait for a real second need before you add a seam, an option or a wider
type. A guess shapes the seam around the first case and makes every reader
pay for the indirection. A second need shows what actually varies between
the two cases. Put the seam there, and keep what they share behind it.
