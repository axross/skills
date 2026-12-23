<!--
Thanks for the pull request! Fill in every section below, and delete a
section that does not apply rather than leaving it empty. Detailed guidance:
`software-development` ("Pull Request Descriptions").

Title: use a Conventional Commits header, `<type>[(scope)][!]: <description>`
(e.g. `fix(parser): handle empty input`). Read the title rules first, in
docs/operations/development-workflow.md ("Commit messages and pull request titles"):
https://github.com/axross/skills/blob/main/docs/operations/development-workflow.md#commit-messages-and-pull-request-titles

Keep the pull request small and single-purpose; split unrelated changes into
separate pull requests.
-->

## Summary

<!--
What this change does and, above all, WHY. The diff already shows what
changed — explain the problem or motivation, why this approach was chosen,
and any known trade-offs or shortcomings. Write it self-contained: linked
pages rot or sit behind access walls, so summarize their key points inline.
-->

## Related issues

<!--
Link the tracking issue with a closing keyword so merging closes it. Put
closing keywords only here in the body, never in commit messages. In a part
of a split change other than its last, write "Part of #<issue>" instead and
leave the closing keyword to the last part; see `software-development`
("Linking and Merging a Split Change"). If there is no related issue, say so
here instead of deleting the section.
-->

Closes #

## Acceptance criteria

<!--
Every acceptance criterion a reviewer can confirm or refute from this diff,
and every criterion the approved plan designates for out-of-tree verification,
quoted verbatim including its designation, each with its status — met, not met,
unverifiable, or pending evidence. Include a published evidence link beside
each designated criterion unless its approved destination requires creating
this draft first; in that case, record the approved destination and pending
status. Follow the publication sequence in `goal-driven-development` ("What a
reviewer can see") to publish and verify the evidence link before readiness.
Then the number of criteria not carried here, a link to the issue that holds
them, and the plan revision this was copied from, as that issue's state block
records it.

Reviewers work from this section alone; they are not expected to open the
issue. Do not restate a criterion in your own words — a softened criterion is
invisible to someone who cannot compare it against the original.

when a required check ran locally and CI excludes the changed paths or
otherwise lacks coverage, give the command or manual procedure, result and tested
commit (or a durable link identifying it) here. place evidence beside the
criterion it supports, including screenshots or recordings where relevant.
a local check adds no criterion or designation. omit transcripts and duplicate
green CI results. preserve pending, failed or unknown CI status. after a push,
obtain evidence for the new revision before claiming it is verified.

Keep this section even when no criterion can be settled from the diff, saying
so here instead of deleting it — reviewers otherwise cannot tell "nothing a
diff can check" from "nobody wrote them down".
-->

## Risks and breaking changes

<!--
Breaking changes (what breaks, who is affected, the migration path), risky
areas to scrutinize, and rollback notes. Name every required check that was
skipped, why, and the residual risk it leaves. Delete this section only if
there are none of these.
-->

## Notes for reviewers

<!--
Help the review start well: where to begin reading, what kind of feedback
you want, contentious decisions, and open questions. Delete this section if
there is nothing to flag.
-->
