---
name: wireframe-soul
description: When sketching, wireframing or reviewing a screen or flow, decide which open question the artifact must answer, how finished it should look for what is decided, where each action and failure leads, what real content does to it, which content leads for the task and whether that ranking survives a narrower frame, and which structurally different alternatives to compare.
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
drags, so sketch those. Raise fidelity when the question changes, because
detail spent on a settled question buys nothing and detail ahead of an open
one hides it.

## Does the finish match what is decided?

Reviewers pitch their feedback to how settled the work looks. If someone
critiques the color, it looked too done. Once the structure is agreed, a
sketch misleads the other way and reads as stalled, so raise the finish to
meet the next open question.

Make it rough but complete: every screen, state and branch the task needs,
however crude the boxes. Keep one finish level throughout, because a single
polished region absorbs the comments while unresolved ones pass unnoticed.
Mark what you have not decided, including an expensive piece that tracing
the flow exposes, such as "Undecided: who approves a refund". A blank reads
as done or as forgotten, and an unnamed hard problem grows during the
build. Note only what the screen cannot show, because a note on the obvious
buries the one that matters.

## Where does each action lead?

Trace every action to where it lands, and follow one task through its
failure branches: rejected input, nothing found, a lost connection, a
refused permission, a request that half succeeds, a user who goes back.
Screens drawn one at a time look complete on their own and hide the dead
end between them. Suppose an invitation form has a "Send" button that leads
to a success message. Ask where it lands when one address is wrong, and
you find nobody decided whether the other invitations go out, or whether
the typed addresses survive. When the rest of the screen stays the same,
draw only the region that changes, so each branch stays cheap to draw.
When you draw a failure or busy state, take it from the
[plain-text components](assets/components.md). Each error state there
says where the user lands, what is kept and what they can do next.

## What does real content do to it?

Use the longest plausible name, the real error sentence, and lists with
none, one and too many items. Tidy filler passes review, then real data
breaks the approved layout. Where the words are unknown, label them by
intent and length, such as "[two-line reason the upload failed]", so the
space is sized for what will fill it. Keep the boxes rough and the words
real. The [plain-text components](assets/components.md) draw lists at these
lengths. Build each screen from its task rather than from those components,
because a catalog of parts tends to press every screen into the same shape.

## What matters most here?

Rank content by what the task needs before placing a box. Otherwise
leftover space or the largest element decides emphasis, and the next step
gets buried. A narrower frame tests the ranking. If the next step falls out
of view or something minor now leads, the ranking was wrong. Keep the same
destinations reachable as the frame narrows, because a place that vanishes
with the width is a dead end. Name the content that forces each change
rather than a device, because content is what you can still reason about
when the frame differs.

## Which alternatives are worth comparing?

Make alternatives that differ in structure, such as the order of steps,
how the user moves between places or which content leads. Nudging the
sizes, alignment or spacing of one arrangement leaves every structural
decision the same, so comparing the results settles nothing. Give them
one finish level and state what each gives up, so a polished favorite
cannot win by looks. Combine their strongest parts, because the losing
sketch often holds the best answer to one part of the task. Then hand the
rough version to someone with a task rather than a tour, because a task
shows where they hesitate. If you have to explain it, that is the finding.

## Where this stops

Making hierarchy and states perceptible, and the visual treatment after the
structure settles, belong to `accessible-interface-soul`. Building the
screen from components and state belongs to `declarative-ui-soul`. Who
benefits and what the change leaves out belong to `product-intent-soul`.
