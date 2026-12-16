---
name: wireframe-soul
description: When sketching or reviewing a screen or flow before its visual design, decide which open question the artifact must answer, where each action and failure leads, how content is ranked, and which structurally different alternatives to compare.
---

# Wireframe

A wireframe exists to expose a missing decision while it is still cheap to
change. Polish works against that. A finished-looking screen reads as
decided, so people review its surface and defend its layout, while the
branch nobody drew waits for the build, where it costs most to fix.

## What question is this for?

Name the decision the artifact must unblock, and choose the cheapest form
that answers it. Words settle a sequence: each place, what the user can do
there and where it leads. A drawn layout at that stage starts an argument
about spacing before anyone agrees on the order. Words fail when the
arrangement itself is the question, as with a map or something the user
drags, so sketch those. Raise fidelity when the question changes.

## Does the finish match what is decided?

Reviewers pitch their feedback to how settled the work looks. If someone
critiques the colour, it looked too done. Once the structure is agreed, a
sketch misleads the other way and reads as stalled.

Make it rough but complete: every screen, state and branch the task needs,
however crude the boxes. Keep one finish level throughout, because a single
polished region absorbs the comments while unresolved ones pass unnoticed.
Mark what you have not decided, such as "[refund rule undecided]", because
a blank reads as done or as forgotten.

## Where does each action lead?

Trace every action to where it lands. "Send" must arrive somewhere when it
succeeds and somewhere else when it fails, and following it often exposes
a destination nobody designed. Design one task with its failure branches:
rejected input, nothing found, a lost connection, a refused permission, a
request that half succeeds, a user who goes back.

## What does real content do to it?

Use the longest plausible name, the real error sentence, and lists with
none, one and too many items. Tidy filler passes review, then real data
breaks the approved layout. Label unknown words by intent and length, such
as "[two-line reason the upload failed]". Keep the boxes rough and the
words real. To draw an element in the states that change the task path,
take it from the [plain-text components](assets/components.md). They give
you vocabulary, not screens, so start from the task.

## What matters most here?

Rank content by what the task needs before placing a box. Otherwise
leftover space or the largest element decides emphasis, and the next step
gets buried. A narrower frame tests the ranking: what still comes first is
what you claimed matters most.

## Which alternatives are worth comparing?

Make alternatives that differ in structure, such as the order of steps or
how the user moves between places. Rearranging one layout leaves every
structural decision the same, so comparing the results settles nothing.
Rough versions are cheap enough to make several. Give them one finish level
and state what each gives up, so a polished favourite cannot win by looks.
Combine the strongest parts. Then hand the rough version to someone with a
task. If you have to explain it, that is the finding.

## Where this stops

Making hierarchy and states perceptible, and the visual treatment after the
structure settles, belong to `accessible-interface-soul`. Building the
screen from components and state belongs to `declarative-ui-soul`. Who
benefits and what the change leaves out belong to `product-intent-soul`.
