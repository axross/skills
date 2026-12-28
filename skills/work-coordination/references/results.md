# Receiving Results and Releasing Resources

## Relaying a Report

A summary that drops "tested on a small sample" or "one finding open" makes a result look safer than it is. The user decides on what they read here.

**Example:**

> `search-study` reports that the index is rebuilt on every query. It measured 1,000 records only. It was reviewed once, and one finding is open: the measurement used a cold cache.

**Guidelines:**

- MUST check each report against the owner's record, by identity, task and route, before relaying it.
- MUST relay a result with its source, its limits and its review history: what was reviewed, the rounds used, and what is open or unreviewed.
- MUST NOT restart a review count, or make an unreviewed result look reviewed, by relaying it.
- MUST show the user a message from an owner without a record, and release nothing connected to it until its ownership is settled.

## Relay or New Conclusion

Listing known results side by side is relaying. A conclusion, comparison or recommendation that no owner has reported is new work, and nobody has reviewed it.

**Guidelines:**

- MUST dispatch a new conclusion drawn from several results as a task for an owner, and give it those results with their review history.
- MUST NOT add your own recommendation or explanation while relaying, or offer to pass a message to the owner.

## An Owner Without a Report

A closed or silent session proves neither success nor failure.

**Guidelines:**

- MUST keep the assignment tracked and its resources unreleased when an owner ends without a report or its report fails to arrive, and ask the user.

## Releasing Resources

Closing a session and removing a workspace are the steps here that can destroy work. Unpushed commits do not show in a list of files, and a session may still be using the directory.

Closing a session can discard its workspace, so check before closing as well as before removing:

1. The result is relayed, or the user has given the work up.
2. The owner's identity matches its record, and its task has ended: nothing still waits in that session, such as an approval, a question, a review or an open pull request, unless the guidance defines the end otherwise. Ask when unsure.
3. No commit or file would be lost that is not kept elsewhere.
4. You looked through the whole workspace and found nothing that the delivered work does not account for. For a task without a repository, anything besides your own brief and empty directories holds the release.

**Guidelines:**

- MUST follow the host, project and personal guidance on closing and releasing. MUST keep everything and ask when required guidance cannot be read.
- MUST pass every check before closing the session, and confirm that it is closed before removing anything. A session that is already closed needs the same checks before the removal.
- MUST release a finished owner's resources once its result is relayed and every check passes, unless the guidance says otherwise.
- MUST NOT release anything of an owner that became independent without asking.
- MUST relay the result, where there is one, in the conversation before the removal, not after it.
- MUST keep everything when a check fails or is incomplete, tell the user what is at stake, and ask what to do with it. Run the checks again once the user has moved or removed what they found.
- MUST confirm, for a launch that produced no owner, that none exists, and then apply the other checks.
- MUST close or remove only what you created, and never an owner's output.
