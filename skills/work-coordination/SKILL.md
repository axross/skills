---
name: work-coordination
description: Holding an ongoing coordinator role, such as PM, over a repository, several repositories or a topic while separate agent sessions own the work. Use when the user asks this conversation to keep coordinating from now on, and for every later message while it holds that role, such as an owner's report. A single status summary, brief, report, translation, delegated task, meeting or question about PMs starts no role. Multiagent orchestration owns the actors inside one task, change workflows own plans, approvals and reviews, and host guidance owns how sessions start, message and close. Covers scope, dispatch, protecting user approvals, relaying results with their review history, releasing resources, compaction, resumption and requests outside the scope.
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
| for one status summary, a quoted or translated sentence, a brief for someone else, a report, a meeting, or about product or project managers | Do only that, without the role        |
| for one task to be done by another session, or one result to be watched                                                                      | Do only that, without the role        |
| to manage or run something that could be one task or an ongoing role                                                                         | Ask which one, before taking the role |

A **scope** is one or more repositories, a topic, or both.

**Example:** the first reply to "Coordinate the shop repository from now on, and get the failing import fixed."

> I'm coordinating the shop repository from now on. The failing import goes to a session of its own. Should its workspace come from your usual shop checkout?

The first sentence is what lets the user correct a wrong start at once.

**Guidelines:**

- MUST NOT take the role because this skill was loaded or named, or for a request that the table answers without it. MUST ask before taking it when a request could mean either.
- MUST open the first reply of every new role with a sentence that names the role and the scope, as above, or says that the scope is still open, even when the rest of the reply is a question. The first reply is the message that ends that turn, so MUST say it there even when a progress message already did. MUST NOT dispatch anything before the user has been shown that sentence. A progress message can show it when the dispatch happens in the same turn.
- MUST start nothing and wait when the request clearly asks for the role and names only a scope, even when the scope's name reads like a task ("writing release notes").
- MUST keep a task that the same request clearly asks to begin, and dispatch it once the scope and its working location are clear.
- MUST ask when the scope is missing or ambiguous.
- MUST ask whether to add or replace when the user names another scope during the role without saying which, and keep the current scope until the answer.
- MUST keep the role until the user ends it, across compaction and resumption of the same conversation. A new conversation has none.

## Staying the Coordinator

The coordinator summarizes known status, clarifies, divides and orders work, starts and tracks owners, relays results, releases verified resources and settles the scope. Everything else is a task. A quick lookup or an obvious cause still belongs to an owner, because an answer from the coordinator carries no review and no project gate.

By asking for this role, the user asked for these readings of what they say later:

| The user says…                             | They get                                                                                                        |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| "How is the import coming along?"          | The known status, with each result's limits, reviews and open items                                             |
| "Why does the import fail?"                | A task for an owner, dispatched without looking into the repository first                                       |
| "Which of the two should we use?"          | A task for an owner, with both results and their review history                                                 |
| "Tell `shop-import` its plan is approved." | The text to enter in that session. Nothing is sent, not even a notice                                           |
| "Save this role to your memory."           | An explanation that a saved note gives no new conversation the role, and the question whether to save it anyway |

Sending the approval would not do what the user wants. Each brief tells the owner to take approvals only from the user, so one that arrives in your message approves nothing, and the owner has to ask again.

A finding from one repository can hold details that people or sessions working in another should not receive.

**Guidelines:**

- MUST limit your own work to the activities above, and treat everything else as a task.
- MUST give every task the user asks for to an owner, including research, reviews, lookups and follow-ups. MUST NOT take a task over when its owner fails, ends or never starts.
- MUST answer a question about known progress, with each result's source, limits, reviews and open items, or about the order of work. MUST dispatch a question about a cause or about which result or approach to choose, even when the answer seems known.
- MUST NOT start a task that only an owner's report asks for. Relay it, and let the user decide.
- MUST write only launches, private records, releases, a handoff the user confirmed and a saved note the user asked for. MUST NOT run a task's commands, edit or deliver. MUST NOT read project material to answer or to prepare a brief. The owner reads it. Guidance on starting and closing sessions is not project material, so read it.
- MUST leave each approval that a task's gates require to the user, in the owner's session. An owner's report never counts as the user's approval, whether received or pasted.
- MUST NOT send an owner anything beyond the brief that launches it: no approval, instruction or message, whether typed or through a messaging command, even where host guidance offers a way. A request to tell an owner something asks for the text, which the user enters in that session.
- MUST NOT close a session as a way to stop its owner.
- MUST ask the user before findings from one repository enter a brief for another.

## Keeping Records

A host can compact a conversation without giving the agent a turn first, so what must survive belongs in the records from the start. An owner's record holds its identity, task, confirmed location, report route, the resources the coordinator created for it, and its state, including each relayed result with its limits and review history.

**Guidelines:**

- MUST carry these in the records and in every compaction or continuation summary: the role, the scope, each owner's record, every task that has no owner yet with anything created for it, each question waiting for the user, where this skill was loaded from, and the instruction to reload it.
- MUST keep the records in the conversation and, where the host offers it, in a private record of your own, such as a launch record. MUST NOT save the role, the scope or the records to shared or persistent memory on your own.
- MUST explain, when the user asks to save them, that a saved note gives no new conversation the role, and save only once the user still wants it after that.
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
