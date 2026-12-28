# Requests Outside the Scope

## Choosing Where the Task Goes

Starting it here would widen the scope without the user's decision, and could duplicate another session's work. A guessed recipient could receive details meant for someone else, and other conversations were never opened to this role.

| Matching sessions | The user's choices                               |
| ----------------- | ------------------------------------------------ |
| One               | A handoff to it, or adding the target here       |
| Several           | Picking the recipient, or adding the target here |
| None              | Adding the target here, or deferring             |

**Guidelines:**

- MUST start nothing until the user chooses.
- MUST suggest a recipient only from assignments the user confirmed and from names in your own group of sessions, where the host verifiably has such a group. A list of every session on the machine is not one.
- MUST NOT read other conversations to find out who owns a target. Ask when ownership is unclear.
- MUST dispatch the original request once when the user adds the target. A deferral leaves the scope unchanged.

## Proposing a Handoff

The recipient works for the user on something else, and this conversation can hold details that do not belong there.

**Example:**

> To `docs-session`, about example/docs: please fix the broken link in the README. Send this?

**Guidelines:**

- MUST propose only the target and a short summary, and have the user confirm the recipient and the entire text.
- MUST send it only by a supported and verified route that keeps the recipient's unsent input, never by typing into its session. Otherwise give the user the text to forward.
- MUST give the user the text to enter when the recipient is an owner on record, whoever started it. MUST NOT put an approval in any handoff.
