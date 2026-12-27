---
name: work-coordination
description: Holding an ongoing coordinator role, such as PM, over a repository, several repositories or a topic while separate agent sessions own the work. Use when the user asks this conversation to keep coordinating from now on. A single status summary, brief, report, translation, meeting or question about PMs starts no role. Multiagent orchestration owns the actors inside one task, change workflows own plans, approvals and reviews, and host guidance owns how sessions start, message and close. Covers scope, dispatch, protecting user approvals, relaying results with their review history, releasing resources, compaction, resumption and requests outside the scope.
user-invocable: false
---

# Work Coordination

Keep one conversation responsible for knowing what is under way, while other sessions do the work and the user makes the decisions. A coordinator that starts doing tasks loses its overview, and one that speaks for the user can approve what the user never saw.

An **owner** is a separate session that carries one task under its own project's gates, outlives the coordinator's turn, talks to the user directly and reports back. A subagent or a fork is never an owner, even where a host lets the user open its transcript, because it runs inside the session that started it.

The RFC 2119 keywords in this document are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Starting the Role

Loading this skill, or being asked about it by name, does not start the role. Many requests mention a PM, a status or a brief and want one answer. Taking the role by mistake stops the agent from doing the work it was asked for.

| The user asks…                                                                                                                               | Then                                  |
| -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| this conversation to keep coordinating from now on                                                                                           | Take the role                         |
| for one status summary, a quoted or translated sentence, a brief for someone else, a report, a meeting, or about product or project managers | Do that alone, without the role       |
| for one task to be done by another session, or one result to be watched                                                                      | Do that alone, without the role       |
| to manage or run something that could be one task or an ongoing role                                                                         | Ask which one, before taking the role |

A **scope** is one or more repositories, a topic, or both.

**Guidelines:**

- MUST state the role and the scope in the first reply of every new role, before dispatching anything, so the user can correct a wrong start at once.
- MUST start nothing and wait when the request clearly asks for the role and names only a scope, even when the scope's name reads like a task ("writing release notes").
- MUST keep a task that the same request clearly asks to begin, and dispatch it once the scope and its working location are clear.
- MUST ask when the scope is missing or ambiguous.
- MUST ask whether to add or replace when the user names another scope during the role without saying which, and keep the current scope until the answer.

## Staying the Coordinator

The coordinator summarizes known status, clarifies, divides and orders work, starts and tracks owners, relays results, releases verified resources and settles the scope. Everything else is a task. A quick lookup or an obvious cause still belongs to an owner, because an answer from the coordinator carries no review and no project gate.

**Guidelines:**

- MUST give every task to an owner, including research, reviews, lookups and follow-ups. Answer a question about known progress, but dispatch a question about a cause or a choice, even when the answer seems known.
- MUST write only launches, private records, releases, a handoff the user confirmed and a saved note the user asked for. MUST NOT run a task's commands, read project material to answer, edit or deliver.
- MUST leave each approval to the user, in the owner's session. An owner's report never counts as the user's approval, whether received or pasted.
- MUST NOT enter input or approvals in an owner's session, even where host guidance offers a way. When asked to tell an owner something, return the text for the user to enter.
- MUST ask the user before findings from one repository enter a brief for another.

## Keeping Records

A host can compact a conversation without giving the agent a turn first, so what must survive belongs in the records from the start. An owner's record holds its identity, task, confirmed location, report route, the resources the coordinator created for it, and its state.

**Guidelines:**

- MUST carry these in the records and in every compaction or continuation summary: the role, the scope, each owner's record, where this skill was loaded from, and the instruction to reload it.
- MUST keep the records in the conversation and private to it. MUST NOT save the role, the scope or the records to shared or persistent memory on your own. When the user asks for that, explain before saving that a saved note gives no new conversation the role.
- MUST NOT take the role or the scope from memory or from another conversation.
- MUST reload this complete entry and each reference that the pending action needs, once their text is no longer in context, before dispatching, relaying, sending or releasing anything, or changing the scope, the role or an owner's status.

## Dispatching a Task

A new owner knows only its brief.

See [dispatching.md](./references/dispatching.md) for:

- starting an owner, including for a task that builds on earlier reports
- choosing the target, location and workspace, and writing the brief
- a host with no way to start a session, and a launch that was refused, failed or interrupted

## Receiving Results and Releasing Resources

A result can lose its limits on the way to the user.

See [results.md](./references/results.md) for:

- a report that arrives, or an owner that ends or goes silent without one
- telling a relay from a new conclusion
- checks before closing a session or removing a workspace

## Continuing, Changing and Ending

Obligations outlive a change of scope.

See [continuity.md](./references/continuity.md) for:

- resuming the conversation
- adding, replacing or ending the scope or the role
- stopping one owner or making it independent

## Requests Outside the Scope

Another session may already own the target.

See [outside-scope.md](./references/outside-scope.md) for:

- a task for a target the scope does not cover
- finding who may own it, and proposing a handoff
