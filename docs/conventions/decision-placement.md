---
type: Convention
title: Decision Placement
description: How to choose the durable owner of a decision and record that destination in the plan.
---

# Decision Placement

Give a decision a durable home if a later change or step needs to honor it
or deliberately change it. A closed issue is hard to find when the next
contributor starts from an umbrella plan or the current checkout. A choice
a reader can already recover from the resulting tree needs no extra record.

Use `technical-writing`'s **Choose the home for an edit**, **Choose the
subject**, and **Placing a project rule** to select the document that
answers the reader's question. `goal-driven-development`'s **What did the
human agree to?** explains how a decision binds a plan revision.
[Development Workflow](../operations/development-workflow.md) and
[GitHub Delivery](../operations/github-delivery.md) own the local process,
canonical plan, and archive boundary.

## The Obligation

A decision this convention governs MUST reach a durable document before the
plan that settled it closes. The step issue records the original discussion,
and the durable document gives the next contributor a route to the decision.

## The Placement Test

Apply these choices in order.

1. **Beside the thing it governs.** A standing fact about the project MUST
   land in the document that owns the affected subject. Use
   `technical-writing`'s **Record what became true** to record the current
   behavior and its constraint.
2. **Into the umbrella plan, by amendment.** A decision that only governs
   later steps in the same lineage MUST land in the umbrella plan those
   steps open. Follow [Development Workflow](../operations/development-workflow.md)
   for plan amendments and [GitHub Delivery](../operations/github-delivery.md)
   for the canonical plan and its approval record.

Keep a standing constraint and its rationale together. If a rejected
alternative is likely to recur, explain the constraint it violates where
the reader would try it. Git and the pull request preserve the original
decision, its alternatives, and its approval.

The plan MUST explicitly state when a decision needs no lasting record
under this test.

## Which Document Receives It

Choose the subject that governs the decision. Preserve the reader's path
when an established document already answers their question.

**Specifications document machinery no skill owns.** For any new spec
under `docs/specs/`, name the machinery it describes and show that no
skill owns its behavior. A spec that restates a skill gives one rule two
places to drift and leaves the installed skill dependent on notes its
consumer may lack. Reviewers check ownership by reading the subject and the
skill.

**Contributor conventions and operating procedures live under
`docs/conventions/` and `docs/operations/`.** Give each rule one owner and
a heading a reviewer can cite. The [README](../../README.md) introduces the
library, explains how to get started, and links to these guides.
[Development Setup](../operations/development-setup.md) owns local setup and
the command reference.

The [catalog](../../README.md#skill-catalog) gives each skill its own
section. A section can keep an accompanying note beside the description,
such as the `goal-driven-development` entry's route to settings for long
Claude Code sessions. A table would let readers compare entries side by
side but leave less room for those notes.

Use the [working agreement](../../AGENTS.md) to route contributors to the
relevant convention or operating procedure. A task can match a skill
description on its own. A repository document needs an entry route readers
can find.

## The Plan-Recording Requirement

For each decision this convention covers, the plan MUST name the document
that will carry it and include that destination in the acceptance criteria.
The reviewer checks the finished pull request against that record.
