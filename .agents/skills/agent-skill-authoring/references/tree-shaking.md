# Tree-Shaking

Bundlers omit unused code. Here readers skip text they don't need. Whether to keep it is a [separate decision](./body-content-style.md#add-what-the-agent-lacks).

Judge what gets loaded, not how the files are divided. Hosts differ, but usually:

| Text                                                                         | Paid for by                       |
| ---------------------------------------------------------------------------- | --------------------------------- |
| An entry file loaded at launch, such as a root `AGENTS.md`, with its imports | Every session                     |
| A skill's `description`                                                      | Every session whose host lists it |
| A `SKILL.md`                                                                 | Every use of the skill            |
| A reference, linked document or other skill                                  | Every reader sent there           |

Missing a prerequisite costs more than including it. Each extra file costs a read. See [When Not to Split](./progressive-disclosure.md#when-not-to-split) for small files.

An entry file can expose a safeguard before any other read.

**Guidelines:**

- MUST consult `agent-skill-management` ("Agent Entry Files") before placing text in an entry file or moving it out.
- MUST, without that skill, keep what every session needs, what prevents harm before another read and what the project requires there. Move text to save reads without deleting it. Leave a cue saying when to read it and ask the owner if unsure.
- MUST work out who loads a text and who needs it before placing it, and choose the place where the two differ least, counting each extra read, without hiding a prerequisite or a rule every use needs.
- SHOULD judge a file by naming a few typical tasks and noting what each has to load but does not need, in the file and in every document or skill it is sent to.
- SHOULD report what you find.
- MUST NOT restructure unless the task requests it or your own edit requires a split. Moving text changes what every reader receives. If another rule requires a move and neither condition holds, retain that duty, pause only that move and ask the maintainer.
- SHOULD start restructuring by moving the largest part typical tasks can skip. This saves the most reading.
- MUST recheck for hidden prerequisites after restructuring, regardless of move order. See [Check What Each Reader Receives](./checkpoint-placement.md#check-what-each-reader-receives).
