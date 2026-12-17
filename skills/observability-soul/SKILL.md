---
name: observability-soul
description: When deciding what a running system records about an operation, a failure or a user outcome, choose the signal for the question it must answer, the context that tells causes apart, how an outcome is counted once and whom it belongs to, what to capture ahead or leave out, how to read a gap, and how to keep a signal from disturbing the work or changing meaning.
---

# Observability

Record what answers a question someone will act on. A signal nobody reads
still adds noise, volume and cost.

## What question does it answer?

Name the question and who acts on the answer. How far did this request
get? Its trail shows that. How often does it fail? A measure that an
alert watches. Should a person look? A report. Where did the time go
across parts? A trace. Did people get what they came for? An outcome
event.

Report what nobody expected. Invalid input and an ordinary “not found”
are the system working, and reporting them teaches everyone to ignore
the reports. Report them only when they signal abuse or a defect.

## What tells one cause from another?

Keep the detail that would change the fix. Give each known failure a
fixed reason. One generic error over every cause merges distinct
defects, and the second goes unseen. A record identifier in what groups
reports splits one defect into hundreds.

Group and aggregate by a small, known set, such as a route template.
One unbounded label turns a series into millions. Keep an occurrence’s
identifier and context with that occurrence, or a concurrent one
inherits them.

## What does a gap mean?

A missing signal is not a zero, because quiet reads as health when it
is blindness. Say so when capture failed or was partial. A lower sample
rate does the same. Write down why a rate was lowered, so a choice can be
told from an accident.

## Did it happen once?

Count a meaningful outcome once, because a doubled count steers the
decision it feeds. Name it from the user’s side, such as “order
placed”, so it outlives a redesign of the button. Record it where
success is known. A press or an automatically captured click is only an
intention.

Give each outcome and each incident one source. An automatic capture
beside a hand-written call, or a catch and a boundary both reporting,
doubles the count. A retry or a replayed queue sends the same fact
again, so derive its key from the fact. A fresh key per attempt makes
each retry a second outcome.

A missing completion does not say why a flow stopped. When the question
is whether people gave up or the system failed them, record the outcome
with its reason.

## Who did it?

Attach an identity only once a real one exists. A placeholder such as
“anonymous” makes everyone one person, and a merged identity rarely
comes apart. Clear it when the person changes, as at sign-out, or the
next person’s activity lands on the last.

## How much is enough?

Collect only what the question warrants. The limit is the question an
incident will ask. What was never captured cannot be rebuilt, so a
record nobody reads today may be the only trail when a rare job fails.
Mark where a step that can stall starts and ends. A start with no end
shows where it stopped.

When the permitted scope is narrow, choose the smallest signal that
still answers, because it decides as well at less cost. A fixed
identifier for one known failure shows how often it happens without the
exception behind it. `trust-boundaries-soul` owns who may receive the
data and whether it may leave.

## Does the work still come first?

The work is what the system is for, and a signal only watches it, so a
signal never fails or stalls the work. Let the operation continue while
a send is pending, and contain a failed send. A record the work itself
requires, such as a mandated audit entry, is part of the work, not a
signal about it.

## What if it changes later?

A signal’s name and definition are a contract with every chart and alert
built on them. Change either and they go empty or shift without a
sound, while released clients keep sending the old shape.
