---
name: interface-design-soul
description: When designing or reviewing an interface, decide how much detail a wireframe needs to compare flows and how to make the chosen path accessible through visual hierarchy, design tokens, focus and feedback across themes and interaction states.
---

# Interface Design

Let the open question set the fidelity. A sketch can tell you where someone
can go next. It takes more detail to tell whether they can find that path
and follow it.

## Which flow leaves people able to continue?

At low fidelity, compare different ways through the same task while changing
the sequence is cheap. Keep both sketches equally rough so polish cannot
decide between them. Use real labels, long names and actual error messages.
A box marked “Results” can hide the hardest decision in the flow.

Suppose someone invites six people. Compare returning to the form with
opening a separate results page. If all six invitations go out, either can
confirm success. If only four go out, where can the sender tell which two
failed and correct them without inviting anyone twice? The form keeps the
addresses at hand. A results page can isolate the two failures, but it needs
a way back to those addresses. Trace what each path preserves and what the
sender has to reconstruct.

When a branch is hard to picture, the [plain-text components](assets/components.md)
show how to sketch where people land, what they keep and what they can do.

## What should stand out on the chosen path?

Once you know what people need next, judge at high fidelity whether that
priority comes through. On the results page, “4 of 6 sent” sets the context.
The two failures deserve more attention than the four confirmations.

Reuse design tokens for spacing and typography by role so people can
recognize the same relationships across screens. A smaller gap within a group than
between groups ties each error to its address. A heavier heading gives
the result priority over the details. Keep those relationships as text
grows or wraps.
A theme can change token values, so judge contrast against the actual
background in light and dark mode.

## Can people act and tell what changed?

Carry the same priorities into reading and keyboard focus order so people
can reach the two corrections without stepping through four confirmations.
Proximity alone cannot tell a screen reader which address an error describes.
Associate each message with its field and name the action by its effect,
such as “Send the two corrected invitations”. Keep it within reach without
hovering, since keyboard and touch users may never see a hover control.

Keep each cue distinct when states overlap. An error says what needs fixing.
Focus says which control will receive keyboard input. If both rely on the
same border, one can erase the other. A focus ring and a written error preserve both
meanings even when color is hard to distinguish.

Show progress and announce the result so a wait never looks or sounds like
a lost action. If the focused control disappears, move focus where the task
continues so the person can pick up without searching from the beginning.

`declarative-ui-soul` owns component construction and state.
