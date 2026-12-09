---
name: wireframe-design
description: Designing low-fidelity mobile and web screens and flows. Triggers on breadboarding a sequence in words, mapping a named control to success and edge states in a wireflow, annotating how a screen changes as its viewport narrows, comparing layouts, or reviewing a wireframe. Defer brand color, final type, and spacing to high-fidelity UI design. Includes a self-contained HTML kit and validator for screen artifacts.
user-invocable: false
---

# Wireframe Design

Use low fidelity to settle regions, hierarchy, and flow. A project's high-fidelity UI design capability covers the later round with brand color, final type, spacing, and density. A surrounding review or delivery workflow owns option rounds, recommendation markers, and recording.

The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "MAY", and "OPTIONAL" in this document are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Choosing the Artifact

Choose the cheapest artifact that answers the open question. For a word breadboard, name each place and trace each affordance to its destination. The completed sequence is the deliverable.

```mermaid
flowchart TD
    Q{What is the open question?}
    Q -->|Steps and sequence of a flow| BB["Breadboard in words<br/>places · affordances · connection lines"]
    Q -->|"2D arrangement itself<br/>(chart, canvas, map, drag-and-drop)"| FM["Fat-marker sketch<br/>strokes too thick to detail"]
    Q -->|Regions and hierarchy of a screen| WF["Clean grayscale wireframe<br/>the HTML kit"]
    Q -->|"How a multi-screen task connects,<br/>including error and edge paths"| WL["Wireflow<br/>wireframes joined by control-rooted arrows"]
    WF -->|Behavior needs explanation| ANN["Annotate intent as a<br/>reserved-color callout layer"]
    WL -->|Behavior needs explanation| ANN
```

**Guidelines:**

- MUST choose the artifact by the open question — breadboard flow-and-sequence questions in words, fat-marker sketch a 2D-arrangement question, wireframe a regions-and-hierarchy question, and wireflow a multi-screen task with branches — rather than reaching for the pixel kit by default.
- SHOULD start with words or a rough sketch, then use grayscale wireframes with draft labels once the structure is settled.

## Screen Wireframes and Wireflows

See [screen-artifacts.md](./references/screen-artifacts.md) for:

- building mobile or desktop screens for a wireframe, wireflow, or layout comparison
- validating the filled screen artifact before presenting it

## Sequence, Hierarchy, and Content

See [structure-and-content.md](./references/structure-and-content.md) for:

- tracing a sequence from each named affordance to its landing place in a word breadboard, or choosing a fat-marker sketch when placement is the question
- ranking and grouping screen regions or testing their fit with realistic content

## Branched Flows and Screen Annotations

See [flow-and-annotation.md](./references/flow-and-annotation.md) for:

- mapping one task's success and edge paths from the triggering controls to screens or changed regions
- attaching numbered perimeter callouts to behavior the screen cannot show, including a region that changes as the viewport narrows
- choosing consistent marks for repeated controls and states across screens

## Viewport and Platform Changes

See [responsive-and-platform.md](./references/responsive-and-platform.md) for:

- deciding what a responsive callout says when a region changes across compact, medium, and expanded frames, including the content constraint that triggers each transition
- adapting primary navigation as width changes
- assessing real-device scale, thumb reach, touch targets, and the fold when the target is mobile

## Fidelity Decisions

See [fidelity-and-intent.md](./references/fidelity-and-intent.md) for:

- deciding which fidelity axis a review question warrants raising
- judging whether the screens and branches are resolved enough to refine and whether options share a comparable finish

## Review and Collaboration Decisions

See [process-and-collaboration.md](./references/process-and-collaboration.md) for:

- generating or converging on alternatives, agreeing on scope, or involving cross-functional collaborators
- choosing when and how to test rough flows with users or present a more refined round
