# Tree-Shaking

The name comes from bundlers, which leave out code a program never uses. Here the text stays, and the reader who does not need it is not made to load it. Whether text should exist at all is a separate question, for [Add What the Agent Lacks](./body-content-style.md#add-what-the-agent-lacks).

Judge what gets loaded, not how the files are divided. Hosts differ, but usually:

| Text                                                                         | Paid for by                       |
| ---------------------------------------------------------------------------- | --------------------------------- |
| An entry file loaded at launch, such as a root `AGENTS.md`, with its imports | Every session                     |
| A skill's `description`                                                      | Every session whose host lists it |
| A `SKILL.md`                                                                 | Every use of the skill            |
| A reference, linked document or other skill                                  | Every reader sent there           |

Saving has a limit. A missed prerequisite costs more than the text it would have added, and each extra file costs a read. [When Not to Split](./progressive-disclosure.md#when-not-to-split) covers when a small file is worth it.

An entry file can expose a safeguard before any other read.

**Guidelines:**

- MUST consult `agent-skill-management` ("Agent Entry Files") before placing text in an entry file or moving it out.
- MUST, without that skill, keep what every session needs, what prevents harm before another read and what the project requires there. Move text to save reads without deleting it. Leave a cue saying when to read it and ask the owner if unsure.
- MUST work out who loads a text and who needs it before placing it, and choose the place where the two differ least, counting each extra read, without hiding a prerequisite or a rule every use needs.
- SHOULD judge a file by naming a few typical tasks and noting what each has to load but does not need, in the file and in every document or skill it is sent to.
- SHOULD report what you find, and restructure only when the task asks for it or your own edit requires a split, since moving text changes what every reader of the file receives. Then move the largest part that typical tasks do not need first, where the most is saved, and check for hidden prerequisites as [Check What Each Reader Receives](./checkpoint-placement.md#check-what-each-reader-receives) says.
