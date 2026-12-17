---
name: accessible-interface-soul
description: When designing or reviewing how an interface shows its hierarchy, interaction states, focus, feedback and touch targets, decide which cues carry each meaning so it reaches people whatever their ability, input method, theme or text size, and where focus and feedback go when the surface changes.
---

# Accessible Interface

Design for the person whose conditions are least like yours. An interface
built around its author's eyes, mouse and bright screen serves the person
least likely to need help, and fails the rest where its author never looks.

## What must everyone perceive and reach?

What the flow ranked first reads first for everyone. Keep that order, each
state distinct and each cue legible when the theme changes, the text grows or
the screen narrows, because a hierarchy tuned to one display collapses on
another. Give the top-ranked action alone the strongest emphasis. Equal
emphasis everywhere ranks nothing.

Let touch, pointer, keyboard and assistive technology reach every action and
state, so nothing rests only on hover, a precise drag or a gesture. Size a
target for a real finger, which is blunter than a cursor.

Give focus, hover, pressed, busy, disabled and error each their own look, so
people can tell which one they are in. When two hold at once, keep both
visible. An error border that replaces the focus ring tells someone what went
wrong but hides where they are.

## Which cues carry the meaning?

Any single cue can disappear: color for someone who cannot tell red from
green, hover on a touch screen, a placeholder once someone types, size and
position for someone who cannot see the layout. So carry each meaning a person
relies on, such as a status, an error, a selection, a rank or a chart's
takeaway, through more than one cue. Pair color with text that states the
meaning, or with shape, and let structure and reading order repeat what size
shows. Cues that fail under the same condition, like a red border and a red
icon, count as one.

A clinic's booking page shows full time slots in pale gray. In bright light,
or to a screen reader, they read as any other slot. Write "Full" beside
each one so it survives any screen and speech.

## Where do focus and feedback go?

When the surface changes under someone, keep their place and tell them what
happened, because a keyboard or screen-reader user cannot see where things
went. If the focused row is deleted, move focus to its neighbor, not to the
top of the page, and announce the removal. If a button becomes unavailable
while its request runs, keep its focus visible.

Show that a wait has begun and work continues, and say when it ends, so
silence never looks like a freeze.

An unavailable action says why and what would make it available, so no one
has to guess, in text someone can reach without hovering. While a form can
still be corrected, leave its submit action available so it can point to what
is missing.

Reduced motion removes the travel, not the result. A panel still appears and
takes focus without sliding in.
