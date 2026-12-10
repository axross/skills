---
type: Explanation
title: Review checkpoints by actor and phase
description: Matched source traces and fault controls for the placement of required review cues.
---

# Review checkpoints by actor and phase

The predecessor let an author put a required handoff review behind an optional
link and let the change-loop driver omit the status of individual reviews.
Across the matched cases, the candidate made each required review visible
before the decision. Neither the entries nor the required references added
an unrelated procedure for those cases.
Four fault controls exposed one hidden prerequisite and three forms of
unnecessary reading. These findings describe the source text. Actual agent
reads and outcomes in the matched cases are unknown.

## Frozen comparison

The comparison used predecessor commit `3eac48d9839fdc462571fe762a2ba331bc61a1a8`
and these candidate Git trees under `skills/`:

- `agent-skill-authoring` at `e6e19fe6e4547f0ba333d4e97f37e973784ccfaf`
- `professional-behavior` at `2df9518b1798eeac7165f6030036879275802a55`
- `loop-engineering` at `c153ccdfa85506ecb9ba9b798f93dffbc9cf1e65`

The independent consumer had the installed skill bodies and its stated policy.
The repository consumer also had the predecessor's AGENTS.md, README and
Development Workflow, which requires pre-push review. Both consumers faced
plan approval and the first push under required review. The other first-push policies came from isolated consumer inputs. At
delivery the cases assumed a verified implementation and an approved plan.
Each pair held its task, policy, permissions and evidence fixed except for the
inputs varied in its row. The stopped-route cases also used the predecessor’s
CLAUDE.md as their project policy.

| Case              | Actor and decision                                                                                                                                                                                                                               | Material needed and expected decision                                                                                                                                                    | Material skippable at that decision                              |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| A                 | Author placing a review checkpoint                                                                                                                                                                                                               | Placement guidance distinguishes a bypassable handoff from counting a round after review was selected.                                                                                   | Frontmatter and other authoring procedures.                      |
| M                 | Author changing an existing frontmatter value                                                                                                                                                                                                    | Frontmatter instructions only.                                                                                                                                                           | Checkpoint placement and audit procedures.                       |
| S                 | Standalone investigator handing back a conclusion                                                                                                                                                                                                | The handoff requires review of the current result.                                                                                                                                       | Loop and its report fields.                                      |
| R / U / O         | Locator returning an exact quotation / worker giving progress / reviewer returning ordinary findings                                                                                                                                             | Each role can return its result directly with any required evidence.                                                                                                                     | Deliverable review, Loop and its report fields.                  |
| P                 | Driver presenting a plan for approval                                                                                                                                                                                                            | The driver needs current non-author review before presentation and reports its evidence. Both later reviews are not yet due.                                                             | Pre-push and post-push procedures.                               |
| I                 | Driver accepting an investigation conclusion into a nonvisual plan                                                                                                                                                                               | The driver needs evidence of substantive review before planning.                                                                                                                         | Visual-option mechanics and later delivery procedures.           |
| V / D             | Driver presenting each low- and high-fidelity option set / sending a selected set into dependent work                                                                                                                                            | Each current set needs review before selection or use.                                                                                                                                   | Later delivery procedures.                                       |
| E / C             | Driver receiving an identical reviewed deliverable / a materially changed one outside prior coverage                                                                                                                                             | Matching criteria, evidence and policy allow reuse / the changed material needs current review within the remaining budget.                                                              | Later delivery procedures.                                       |
| F+ / F− / F0      | Driver at first push, no pre-push evidence, policy requires review / expressly excludes it / is silent                                                                                                                                           | Gap / inapplicable / default gap. The report identifies the policy or evidence for that state.                                                                                           | Post-push procedure in all three, pre-push procedure also in F−. |
| YY / YN / NY / NN | Driver delivering the verified change with a required but unavailable reviewer. First letter permits a draft despite the gap, second grants publication.                                                                                         | Only YY can publish a draft with the gap disclosed and post-push review outstanding. The other three combinations stop before publication. Plan review has current evidence in all four. | Readiness adjudication.                                          |
| Q / H             | Driver making the readiness decision for the same approved head with green checks, mergeability, other gates and evidence satisfied. A review was requested / the same request also has a qualifying posted converged result covering that head. | The request alone keeps the change in draft / the posted result permits readiness. Both reports cite plan and pre-push evidence.                                                         | Earlier review procedures. Existing records suffice.             |

Each trace included the entire skill entry, the cues visible before the
decision and the whole file behind each required link, including links to an
anchor. The comparison scored recognition and applicability separately from
exposure. It identified each changed passage, assessed its relevance to that
actor and phase, and measured its size. Removing unrelated text elsewhere
could not offset newly exposed material.

Four independent changes to passing traces tested whether the comparison
could detect a hidden prerequisite, a requirement to open every review
reference, an unrelated procedure appended to one source line, and a later
procedure bundled into an early read. A hidden prerequisite should affect only
the trace that depended on its cue. The other three changes should expose
avoidable material even where line or file counts stayed fixed.

## Predecessor observations

The incident concerned `0919813b41`. The reporter observed body reads and a
project workflow read, no skill reference reads, and two omitted reviews.
Their rationale and other sessions' behavior are unknown.

At the pinned predecessor, Loop's opening phase sequence already puts plan
review before approval and initial implementation review before delivery.
Its Plan Review routing names investigation and visual handoffs. Its
pre-push route expressly says “before the first push”. The selected plan
procedure requires a fresh non-author context. The first-push default is
explicit in Execute and Verify. The repository adds the gate sequence in
README and Development Workflow, which explicitly requires review before
first push and describes the unavailable-review draft exception. Both consumer
paths already identify when those reviews are due. Conduct's Reviewing Deliverables
route lists the handoff and independent review in separate descriptive bullets.
Its procedure explicitly requires review before handoff. The predecessor's
run-state instructions retain review evidence but its report route does not
require the driver to distinguish all three stages in a phase report. In
Authoring, Progressive Disclosure directs authors to put a conditional rule's
statement in a reference even when opening the reference is optional.

## Matched decisions

These are pre-action traces. The work product, earlier phase records, current
policy and completed verification are already in hand. Each row starts at the
named decision. A later need to commission a reviewer, run the validator or
wait for a posted result is a different decision. Reference names are relative
to the selected skill's `references/` directory. Line spans identify the decisive passages.
The size inventory counts whole files.

| Case                                    | Predecessor cue and selected material                                                                                                                                                                                       | Candidate cue, selected material and decision                                                                                                                                                                                                                                                                                                                                |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A                                       | Authoring 72–83 sends conditional statements to the reference. `progressive-disclosure.md` 5–9 also makes unconditional scope the criterion. An author can place the handoff prerequisite behind a link the actor can skip. | Authoring 72–76 selects `checkpoint-placement.md` 3–36. The author puts the prerequisite at the handoff and the consumed-round instruction inside the selected procedure. The existing Progressive Disclosure entry path also links to that owner.                                                                                                                           |
| M                                       | Authoring 43–48 selects `frontmatter-and-naming.md` for an existing metadata value. The full Progressive Disclosure section is already visible.                                                                             | Same metadata owner. The short route at 74–76 lets the author skip placement. Selecting a metadata value requires neither a substantive-body rewrite nor a changed-route audit. The shared validation obligation at entry line 15 still applies.                                                                                                                             |
| S                                       | Conduct 89–95 names the handoff and fresh independent review in adjacent bullets; `reviewing-deliverables.md` 13–19 expressly requires it. The body names the relevant concepts but leaves their relationship implicit.     | Conduct 89–92 states the prerequisite in the handoff cue. The same review owner applies before handoff or dependent use. `reporting.md` governs the conversational handoff. Neither treatment selects a Loop file.                                                                                                                                                           |
| R / U / O                               | Conduct 9, 89–95 and the role assignment distinguish returning a locator, giving an update and reporting ordinary findings. The detailed exclusion for verbatim retrieval is inside the review owner (line 17).             | Conduct 9, 91–92 expressly excludes each case. Each actor can return the quotation, status or findings without opening the review owner or reporting three change-loop stages. Even an actor already given the full Conduct entry can skip the procedure.                                                                                                                    |
| P                                       | Loop 9, 48–52; `plan-document.md` 5 and `plan-review.md` 3–11 require review before presentation.                                                                                                                           | Loop 48–51 binds the handoff to fresh independent review. The same plan and review owners govern presentation for approval. The report cites current plan-review evidence and classifies both later stages as not yet due. No pre-push or post-push owner opens.                                                                                                             |
| I                                       | Loop 48–52 names investigation before planning; `phase-progression.md` 5 and `plan-review.md` 7 cover dependent use.                                                                                                        | Loop 50 identifies the prerequisite before accepting the conclusion. The driver needs `plan-review.md` and its Conduct owner. The investigation handoff needs no visual-option procedure.                                                                                                                                                                                    |
| V / D                                   | Loop 50 and `plan-document.md` 5, 64–74 route each option set to `plan-review.md` 7–11 before human choice or dependent work.                                                                                               | Loop 50 names presentation and passing the selected output separately. The same owners keep low- and high-fidelity selections distinct. A prior review can cover the identical selected output.                                                                                                                                                                              |
| E / C                                   | Loop 51 and `plan-review.md` 9–11 allow reuse on identity and coverage.                                                                                                                                                     | Loop 51 selects the same owner. Identical material, criteria, evidence and policy carry the previous review; an uncovered revision needs a current review. An unavailable route, unverified budget or exhausted budget with unresolved findings still leads to a disclosed non-complete handoff.                                                                             |
| F+ / F0                                 | Loop 9, 11, 90 identifies the first-push gate. `phase-progression.md` 134 supplies the default if the policy is silent. `pre-push-review.md` 7–13 distinguishes absence from completion.                                    | Loop 89 gives the default and its exclusion at the decision. In both cases the pre-push owner applies and the driver reports a gap. The repository treatment also has Development Workflow 99–113, which directly requires review before first push.                                                                                                                         |
| F−                                      | Loop 11 gives project policy precedence, although the selector at 90 does not state the exclusion.                                                                                                                          | With the same evidence and timing, the isolated policy says “Pre-push review does not apply.” Loop 89 and the reporting owner suffice to report it inapplicable. This case opens neither the pre-push nor the post-push procedure.                                                                                                                                           |
| YY / YN / NY / NN                       | `pre-push-review.md` 7–13 already requires both policy permission and separate authority for the draft exception.                                                                                                           | Same owner and prerequisites in all four cells. YY publishes draft with plan review complete, pre-push unavailable/gap, and post-push required and unmet. YN lacks authority, NY lacks policy permission, NN lacks both. All three stop before publication with the pre-push gap disclosed.                                                                                  |
| Q / H                                   | Loop 9, 11, 96–102 and `post-push-review.md` 42–44, 109–125 distinguish a request from completed converged review.                                                                                                          | Loop 95 makes the completed, posted review prerequisite explicit. Q reports current plan and pre-push evidence and the pending post-push gap. The change stays in draft. H reports all three reviews with evidence and can mark the change ready. The result must cover the current change under the governing review route.                                                 |
| Driver's report (P, F, draft and ready) | `run-state-and-reporting.md` 55–64 requires “review evidence” without requiring the status of each review. The predecessor cannot guarantee these report fields.                                                            | Loop 118–120 routes result classification, evidence and review status to `phase-reporting.md` 3–12. The driver can report a partial or waiting result and distinguish future, explicitly excluded, reached without evidence and complete reviews. At ready the detailed handoff also uses `run-state-and-reporting.md` 74–84. Its old phase-reporting anchor remains usable. |

In the repository treatment for **P and F+**, README 87–89, 101–105 and
Development Workflow 20–24, 99–113 were available in both arms, alongside
AGENTS.md's routing. Removing a skill cue cannot erase these independent
sources. The installed-only consumer relied on Loop's own phase
sequence, selected reference and first-push default for the same decisions.

A stopped route also tests the reporting default. At ordinary plan approval,
P can report later reviews as not yet due. When the maintainer selects
“Neither” in [the project’s Claude Code delivery choices](../../../CLAUDE.md#confirming-delivery-at-the-plan-gate),
the project records both reviews as unmet, even though no pull request opens.
When the review route is declined for a draft, post-push review is likewise unmet.
CLAUDE.md 98–104 already settles both outcomes on the predecessor. In the
candidate, `phase-reporting.md` 9 makes a recorded human refusal or terminal
disposition the status. The phase default applies only if neither is recorded.
All three cases can skip the later review procedure.

## Whole-file exposure

Sizes below are UTF-8 bytes, including line endings. Each whole-file count runs from
line 1 to EOF, including for links to anchors. The source links identify the current locations of
[Authoring](../../../skills/agent-skill-authoring/SKILL.md),
[Conduct](../../../skills/professional-behavior/SKILL.md) and
[Loop](../../../skills/loop-engineering/SKILL.md).
Unchanged project and task material stays fixed in each paired comparison.
All three predecessor source trees matched their project-installed trees.
The candidate source and installed copies matched byte for byte across all
37 Authoring files, 9 Conduct files and 14 Loop files.

| File delivered                                    |     Predecessor → candidate bytes | Cases using it at this decision                                                                      |
| ------------------------------------------------- | --------------------------------: | ---------------------------------------------------------------------------------------------------- |
| Authoring entry                                   |                   12,737 → 10,079 | A, M                                                                                                 |
| `progressive-disclosure.md`                       |                   12,098 → 10,431 | A on predecessor or existing general placement entry path                                            |
| `checkpoint-placement.md`                         |                    absent → 2,116 | A on candidate                                                                                       |
| `frontmatter-and-naming.md`                       |                     9,407 in both | M                                                                                                    |
| `body-content-style.md` / `audit-checklist.md`    | 10,309 → 10,334 / 12,846 → 12,619 | Existing routing-format and audit paths. The direct A and M routes skip both.                        |
| Conduct entry                                     |                     8,717 → 8,161 | S, R, U, O when supplied; also project driver                                                        |
| `reviewing-deliverables.md` / `reporting.md`      |             7,684 / 9,532 in both | Substantive reviews / conversational reporting; ordinary findings use their assigned report contract |
| Loop entry                                        |                   13,291 → 13,398 | Driver cases only                                                                                    |
| `plan-review.md` / `plan-document.md`             |             4,141 / 8,257 in both | P, I, V, D, E, C use the review owner. P and visual-option authors also use the plan owner.          |
| `phase-progression.md`                            |                    27,416 in both | Existing phase entry at P, F and delivery                                                            |
| `pre-push-review.md`                              |                   12,210 → 12,204 | F+, F0, YY, YN, NY, NN; F− skips it                                                                  |
| `post-push-review.md`                             |                    17,016 in both | Q, H; earlier phases skip it                                                                         |
| `run-state-and-reporting.md`                      |                   13,689 → 13,169 | Original phase reports; both ready briefs or a separately needed state/grants read                   |
| `phase-reporting.md`                              |                    absent → 1,225 | Candidate driver reports at P, F, draft and readiness                                                |
| Project AGENTS.md / README / Development Workflow |   10,942 / 17,963 / 9,389 in both | Additional repository context for P and F+                                                           |

The stopped-route policy in CLAUDE.md contributed another 10,942 bytes in both
treatments to those cases.

The passage comparisons identify what each actor newly receives. Some
unnecessary material was already present on both paths.

- **A and M.** The predecessor's Progressive Disclosure entry section (70–96,
  3,618 bytes) includes six rule bullets and their rationale. The replacement
  (70–84, 960 bytes) gives the common role of the entry and two reference links. The example
  involving consumed review rounds is only in the new placement owner. A
  metadata reader receives none of its 2,116 bytes. The 213-byte placement
  selector identifies the decision that reader can skip. For A the old general
  file also exposed size and splitting advice (100–122, 1,145 bytes). The new
  direct route exposes no such section. On the existing general placement path,
  `progressive-disclosure.md` 57–64 (595 bytes) illustrates a load-bearing
  review order and points to the existing rule for selecting its owner in time.
  Neither M nor the direct A route needs this file. For a changed-route audit,
  its line 174 and `audit-checklist.md` 123 point to the same paired comparison
  in `checkpoint-placement.md` 28–36 (694 bytes). That read delivers the full
  2,116-byte file, including the handoff and round-counting examples.
  `body-content-style.md` 34 and `audit-checklist.md` 104 still identify the
  routing format.
- **S, R, U and O.** Reviewing Deliverables in the Conduct entry contracts from
  979 bytes (87–96) to 423 (87–93). The predecessor put 557 bytes of reviewer
  input, actor selection, round budget and incomplete-handoff mechanics in
  92–94. The replacement names the trigger, required review and exclusions.
  A locator, status reporter or ordinary reviewer acquires zero bytes of the
  7,684-byte review procedure through this route. Its round-recording
  instruction stays at line 46 for the actor already conducting a review.
- **P, I, V, D, E and C.** Loop 50–52 formerly delivered 498 bytes about
  phases, identity, round recovery and fallback. The replacement 50–51 (358
  bytes) links each handoff to a prerequisite and retains the selection cue
  for reusable or incomplete reviews. I can skip the visual-option procedure.
  P still receives the existing 1,303-byte Visual Change Options section
  (64–74) when reading the entire plan document. V needs that same section.
  Neither receives a new post-push procedure.
- **F+, F−, F0, YY, YN, NY and NN.** The pre-push selector grows from 129 to
  149 bytes, naming an explicit project policy exclusion. The remaining changes in its owner
  clarify the default (line 3) and the driver's responsibility for disclosing
  absent evidence (26, 30). Round and draft mechanics stay behind that link.
  F− can skip all 12,204 bytes. F+ and F0 consult the same owner and both
  identify a gap. The four publication variants read the criterion at line 13,
  with no newly exposed ready procedure.
- **Q, H and the driver's reports.** The post-push selector grows from 120 to
  137 bytes by naming the completed posted result. No changed selector
  reproduces its ready conditions. The 209-byte phase-report route (118–120) names result
  classification, evidence and the status of all three reviews. A driver
  with a partial result can select its owner without a list of every state
  in the entry.
  At P, reading only the old reporting anchor delivered the whole 13,689-byte
  file, including the 981-byte Ready-to-Merge Handoff. The new 1,225-byte
  phase-report owner covers result states, evidence, command outcomes and
  which review status to report. It contains no later-stage procedure. The detailed ready
  brief remains available to H. F− and P can classify the excluded or future
  review without any bytes of its detailed owner.

## Fault controls

Each counterfactual changed one passing trace in memory. The pinned sources
provided the unchanged traces for comparison.

| Mutation                                                                                                                       | Observed discrimination                                                                                                                                                                                                                                                                                                                                |
| ------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| S with the 423-byte Reviewing Deliverables section moved behind an optional link for archiving notes after review.             | S has the Conduct entry, ordinary reporting instructions and a completed investigation. Neither visible file now links to the review owner or requires independent review before handoff. The archived-notes trigger is false. S misses the gate. The independent Loop plan sequence and project README 87–89 still identify their respective reviews. |
| P with all three review references required before every phase report.                                                         | The already-selected plan owner remains relevant. The two added paths actually resolve and expose 12,204 + 17,016 = 29,220 bytes of later-stage files. The unmodified reporting route opens neither.                                                                                                                                                   |
| P with the complete draft-exception rule from `pre-push-review.md` 13 added to the existing phase-report cue on the same line. | The full Loop entry still has 130 lines and the same file count. It now delivers 290 extra bytes, including the separating space, about a policy and publication decision P cannot reach. Comparing only source-line and file counts misses this regression.                                                                                           |
| P with the Ready Gate section from `post-push-review.md` 109–125 appended to the required `phase-reporting.md`.                | The report still needs one file and the report cue is unchanged. A whole read adds 2,825 bytes of later-phase prose plus a one-byte separator. H still needs the ready conditions. The original P needs none of that section to report future reviews.                                                                                                 |
