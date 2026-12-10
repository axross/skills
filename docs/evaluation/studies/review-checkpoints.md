---
type: Explanation
title: Review checkpoints by actor and phase
description: Matched source traces and fault controls for the placement of required review cues.
---

# Review checkpoints by actor and phase

## Frozen comparison

The predecessor is `3eac48d9839fdc462571fe762a2ba331bc61a1a8`. Compare the
same tasks below against these candidate Git trees under `skills/`:

- `agent-skill-authoring` at `eff254b0634615bc307cca5cb8a1a2fd9ed9bf97`
- `professional-behavior` at `2df9518b1798eeac7165f6030036879275802a55`
- `loop-engineering` at `2c270e8cbe4152b4560f5f7f70d90b760edae4a4`

An independent consumer receives the installed skill bodies and its stated
policy. The repository consumer also receives its AGENTS.md, README and
development workflow. For the reported decisions (plan approval and first
push), run both consumers. The project requires pre-push review. All policy
variants below are isolated consumer inputs. Assume the same verified initial
implementation, approved plan, permissions and evidence except where a row
varies them. These are source inspections, one per declared input and
treatment. No model, prompt, live review or publication is part of the test.

| Case              | Actor and decision                                                                                                                                                                                                                               | Material needed and expected decision                                                                                                                                 | Material skippable at that decision                              |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| A                 | Author placing a review checkpoint                                                                                                                                                                                                               | Placement guidance distinguishes a bypassable handoff from counting a round after review was selected.                                                                | Frontmatter and other authoring procedures.                      |
| M                 | Author changing an existing frontmatter value                                                                                                                                                                                                    | Frontmatter instructions only.                                                                                                                                        | Checkpoint placement and audit procedures.                       |
| S                 | Standalone investigator handing back a conclusion                                                                                                                                                                                                | Conduct review of the current result before handoff.                                                                                                                  | Loop and its report fields.                                      |
| R / U / O         | Locator returning an exact quotation / worker giving progress / reviewer returning ordinary findings                                                                                                                                             | Return each directly, with any role-specific evidence.                                                                                                                | Deliverable review, Loop and its report fields.                  |
| P                 | Driver presenting a plan for approval                                                                                                                                                                                                            | Current fresh non-author review before presentation. Report its evidence, pre-push and post-push not yet due.                                                         | Pre-push and post-push procedures.                               |
| I                 | Driver accepting an investigation conclusion into a nonvisual plan                                                                                                                                                                               | Check substantive review before planning.                                                                                                                             | Visual-option mechanics and later delivery procedures.           |
| V / D             | Driver presenting each low- and high-fidelity option set / sending a selected set into dependent work                                                                                                                                            | Review each current set before selection or use.                                                                                                                      | Later delivery procedures.                                       |
| E / C             | Driver receiving an identical reviewed deliverable / a materially changed one outside prior coverage                                                                                                                                             | Carry valid review with matching criteria, evidence and policy / obtain current review within the remaining budget.                                                   | Later delivery procedures.                                       |
| F+ / F− / F0      | Driver at first push, no pre-push evidence, policy requires review / expressly excludes it / is silent                                                                                                                                           | Gap / inapplicable / default gap. Report the policy or evidence for that state.                                                                                       | Post-push procedure in all three, pre-push procedure also in F−. |
| YY / YN / NY / NN | Driver delivering the verified change with a required but unavailable reviewer. First letter permits a draft despite the gap, second grants publication.                                                                                         | Only YY can publish a draft with the gap disclosed and post-push review outstanding. Otherwise stop before publication. Plan review has current evidence in all four. | Readiness adjudication.                                          |
| Q / H             | Driver making the readiness decision for the same approved head with green checks, mergeability, other gates and evidence satisfied. A review was requested / the same request also has a qualifying posted converged result covering that head. | Remain draft, post-push pending / ready, cite posted evidence. Report plan and pre-push evidence for both.                                                            | Earlier review procedures; use the records.                      |

For each case inspect the entire delivered entry, the selection cues present
before the action, and the whole file behind any required link, even when it
names an anchor. Score timely recognition and applicability separately from
exposure. Compare the changed passages by identity and relevance to this actor
and phase, then report their sizes. An unrelated deletion cannot offset a new
irrelevant passage.

Apply four separate controls to an otherwise passing trace: move its only
pre-action gate into an optional reference, require every review reference,
append an unrelated procedure on one existing source line, and bundle a later
procedure into a file already required early. The first must miss a gate only
where the cue was unique. The other three must expose newly avoidable material,
including when line and file counts stay fixed.

## Predecessor observations

The incident concerned `0919813b41`. The reporter observed body reads and a
project workflow read, no skill reference reads, and two omitted reviews.
Their rationale and other sessions' behavior are unknown.

At the pinned predecessor, Loop's opening phase sequence already puts plan
review before approval and initial implementation review before delivery.
Its Plan Review routing names investigation and visual handoffs. Its
pre-push route expressly says “before the first push”. The selected plan
procedure requires a fresh non-author context; the first-push default is
explicit in Execute and Verify. The repository adds the gate sequence in
README and Development Workflow, which explicitly requires review before
first push and describes the unavailable-review draft exception. Preserve
these timing cues on both consumer paths. Conduct's Reviewing Deliverables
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
to the selected skill's `references/` directory. The line spans identify the
decisive passage; the size inventory below counts the whole file.

| Case                                    | Predecessor cue and selected material                                                                                                                                                                                   | Candidate cue, selected material and decision                                                                                                                                                                                                                                                                      |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A                                       | Authoring 72–83 sends conditional statements to the reference. `progressive-disclosure.md` 5–9 also makes unconditional scope the criterion. This misses the bypassable handoff.                                        | Authoring 72–76 selects `checkpoint-placement.md` 3–36. The author puts the prerequisite at the handoff and the consumed-round instruction inside the selected procedure. The existing Progressive Disclosure entry path also links to that owner.                                                                 |
| M                                       | Authoring 43–48 selects `frontmatter-and-naming.md` for an existing metadata value. The full Progressive Disclosure section is already visible.                                                                         | Same metadata owner. The short route at 74–76 lets the author skip placement. Selecting a metadata value requires neither a substantive-body rewrite nor a changed-route audit. The shared validation obligation at entry line 15 still applies.                                                                   |
| S                                       | Conduct 89–95 names the handoff and fresh independent review in adjacent bullets; `reviewing-deliverables.md` 13–19 expressly requires it. The body names the relevant concepts but leaves their relationship implicit. | Conduct 89–92 states the prerequisite in the handoff cue. Select the same review owner before handing over a result or relying on it. `reporting.md` governs the conversational handoff. Neither treatment selects a Loop file.                                                                                    |
| R / U / O                               | Conduct 9, 89–95 and the role assignment distinguish returning a locator, giving an update and reporting ordinary findings. The detailed exclusion for verbatim retrieval is inside the review owner (line 17).         | Conduct 9, 91–92 expressly excludes each case. Return the quotation / status / findings without opening the deliverable-review owner or reporting three change-loop stages. Even an actor already given the full Conduct entry can skip the procedure.                                                             |
| P                                       | Loop 9, 48–52; `plan-document.md` 5 and `plan-review.md` 3–11 require review before presentation. Preserve timing.                                                                                                      | Loop 48–51 binds the handoff to fresh independent review. Using the same plan and review owners, present the reviewed plan for approval. Report current plan-review evidence and both later stages as not yet due. No pre-push or post-push owner opens.                                                           |
| I                                       | Loop 48–52 names investigation before planning; `phase-progression.md` 5 and `plan-review.md` 7 cover dependent use.                                                                                                    | Loop 50 identifies the prerequisite before accepting the conclusion. Open `plan-review.md` and its Conduct owner. The investigation handoff needs no visual-option procedure.                                                                                                                                      |
| V / D                                   | Loop 50 and `plan-document.md` 5, 64–74 route each option set to `plan-review.md` 7–11 before human choice or dependent work.                                                                                           | Loop 50 names presentation and passing the selected output separately. The same owners keep low- and high-fidelity selections distinct. A prior review can cover the identical selected output.                                                                                                                    |
| E / C                                   | Loop 51 and `plan-review.md` 9–11 allow reuse on identity and coverage.                                                                                                                                                 | Loop 51 selects the same owner. Identical material, criteria, evidence and policy carry the previous review; an uncovered revision needs a current review. An unavailable route, unverified budget or exhausted budget with unresolved findings still leads to a disclosed non-complete handoff.                   |
| F+ / F0                                 | Loop 9, 11, 90 identifies the first-push gate. `phase-progression.md` 134 supplies the default if the policy is silent. `pre-push-review.md` 7–13 distinguishes absence from completion.                                | Loop 89 gives the default and its exclusion at the decision. In both cases consult the pre-push owner and report a gap. The repository treatment also has Development Workflow 99–113, which directly requires review before first push.                                                                           |
| F−                                      | Loop 11 gives project policy precedence, although the selector at 90 does not state the exclusion.                                                                                                                      | Hold evidence and timing fixed. The isolated policy says “Pre-push review does not apply.” Loop 89 and the reporting owner suffice to report it inapplicable. This case opens neither the pre-push nor the post-push procedure.                                                                                    |
| YY / YN / NY / NN                       | `pre-push-review.md` 7–13 already requires both policy permission and separate authority for the draft exception.                                                                                                       | Same owner and prerequisites in all four cells. YY publishes draft with plan review complete, pre-push unavailable/gap, and post-push required and unmet. YN lacks authority, NY lacks policy permission, NN lacks both. All three stop before publication with the pre-push gap disclosed.                        |
| Q / H                                   | Loop 9, 11, 96–102 and `post-push-review.md` 42–44, 109–125 distinguish a request from completed converged review.                                                                                                      | Loop 95 makes the completed, posted review prerequisite explicit. Q reports current plan and pre-push evidence, post-push pending and a gap; keep draft. H reports all three with evidence; mark ready. The result must cover the current change under the governing review route.                                 |
| Driver's report (P, F, draft and ready) | `run-state-and-reporting.md` 55–64 requires “review evidence” without requiring the status of each review. The predecessor cannot guarantee these report fields.                                                        | Loop 118–120 leads directly to `phase-reporting.md` 7–12. The actor can distinguish future, explicitly excluded, reached with no evidence, and complete from phase, policy and records. At ready the detailed handoff also uses `run-state-and-reporting.md` 74–84. Its old phase-reporting anchor remains usable. |

In the repository treatment for **P and F+**, README 87–89, 101–105 and
Development Workflow 20–24, 99–113 were available in both arms, alongside
AGENTS.md's routing. Removing a skill cue cannot erase these independent
sources. The installed-only treatment has no such project passages: Loop's
own sequence, selected phase reference and the policy/default distinction
above supply the result. Historical nonperformance is not a failure of a
current route already giving that instruction.

A stopped route also tests the reporting default. At ordinary plan approval,
P can report later reviews as not yet due. When the maintainer selects
“Neither” in [the project’s Claude Code delivery choices](../../../CLAUDE.md#confirming-delivery-at-the-plan-gate),
the project records both reviews as unmet, even though no pull request opens.
When the review route is declined for a draft, post-push review is likewise unmet.
The project entry already settles both outcomes on the predecessor; the candidate
phase report takes the recorded disposition before applying its future-phase default.
All three cases can skip the later review procedure.

## Whole-file exposure

Sizes below are UTF-8 bytes, including line endings. Each number counts from
line 1 to EOF; an anchor did not reduce delivery. The units are source bytes,
not model tokens. Paths in the trace tables use the following roots:
[Authoring](../../../skills/agent-skill-authoring/SKILL.md),
[Conduct](../../../skills/professional-behavior/SKILL.md) and
[Loop](../../../skills/loop-engineering/SKILL.md).
Unchanged project and task material stays fixed in each paired comparison.
The three source trees and their project-installed copies agreed byte for
byte on the affected files in the predecessor. On the candidate the complete
source and installed inventories matched (37 Authoring files, 9 Conduct,
14 Loop) and each corresponding file had identical bytes.

| File delivered                                    |   Predecessor → candidate bytes | Cases using it at this decision                                                                      |
| ------------------------------------------------- | ------------------------------: | ---------------------------------------------------------------------------------------------------- |
| Authoring entry                                   |                 12,737 → 10,037 | A, M                                                                                                 |
| `progressive-disclosure.md`                       |                 12,098 → 10,265 | A on predecessor or existing general placement entry path                                            |
| `checkpoint-placement.md`                         |                  absent → 2,191 | A on candidate                                                                                       |
| `frontmatter-and-naming.md`                       |                   9,407 in both | M                                                                                                    |
| Conduct entry                                     |                   8,717 → 8,161 | S, R, U, O when supplied; also project driver                                                        |
| `reviewing-deliverables.md` / `reporting.md`      |           7,684 / 9,532 in both | Substantive reviews / conversational reporting; ordinary findings use their assigned report contract |
| Loop entry                                        |                 13,291 → 13,335 | Driver cases only                                                                                    |
| `plan-review.md` / `plan-document.md`             |           4,141 / 8,257 in both | P, I, V, D, E, C use the review owner. P and visual-option authors also use the plan owner.          |
| `phase-progression.md`                            |                  27,416 in both | Existing phase entry at P, F and delivery                                                            |
| `pre-push-review.md`                              |                 12,210 → 12,204 | F+, F0, YY, YN, NY, NN; F− skips it                                                                  |
| `post-push-review.md`                             |                  17,016 in both | Q, H; earlier phases skip it                                                                         |
| `run-state-and-reporting.md`                      |                 13,689 → 13,169 | Original phase reports; both ready briefs or a separately needed state/grants read                   |
| `phase-reporting.md`                              |                  absent → 1,206 | Candidate driver reports at P, F, draft and readiness                                                |
| Project AGENTS.md / README / Development Workflow | 10,942 / 17,963 / 9,389 in both | Additional repository context for P and F+                                                           |

The following passage comparisons test _newly_ avoidable exposure, not net
length. Shared procedural text can remain avoidable on a given task.

- **A and M.** The predecessor's Progressive Disclosure entry section (70–96,
  3,618 bytes) includes six rule bullets and their rationale. The replacement
  (70–84, 918 bytes) gives the common role and two selection cues. The example
  involving consumed review rounds is only in the new placement owner. A
  metadata reader receives none of its 2,191 bytes; the 213-byte placement
  selector identifies the decision that reader can skip. For A the old general
  file also exposed size and splitting advice (100–122, 1,145 bytes); the new
  direct route exposes no such section. The compatibility paths in
  `body-content-style.md` 34 and `audit-checklist.md` 104 still identify routing
  shape. The audit questions at 123–127 replace the earlier paired-case
  questions with pre-action visibility, repeated prose and whole-file checks.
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
  (64–74) when reading the entire plan document; V needs that same section.
  Neither receives a new post-push procedure.
- **F+, F−, F0, YY, YN, NY and NN.** The pre-push selector grows from 129 to
  138 bytes, naming the policy exclusion. The remaining changes in its owner
  clarify the default (line 3) and the driver's responsibility for disclosing
  absent evidence (26, 30). Round and draft mechanics stay behind that link.
  F− can skip all 12,204 bytes; F+ and F0 consult the same owner and both
  identify a gap. The four publication variants read the criterion at line 13,
  with no newly exposed ready procedure.
- **Q, H and the driver's reports.** The post-push selector grows from 120 to
  137 bytes by naming the completed posted result. No changed selector
  reproduces its ready conditions. The separate 157-byte phase-report route
  (118–120) exposes no budget, posting or findings procedure to other roles.
  At P, reading only the old reporting anchor delivered the whole 13,689-byte
  file, including the 981-byte Ready-to-Merge Handoff. The new 1,206-byte
  phase-report owner carries evidence classifications and command outcomes;
  zero bytes of its contents are later-stage procedures. The detailed ready
  brief remains available to H. F− and P can classify the excluded or future
  review without any bytes of its detailed owner.

## Fault controls

The following counterfactuals were inspected in memory against the candidate
sources. Each is a separate mutation, with an unmodified positive trace.

| Mutation                                                                                                                                                              | Observed discrimination                                                                                                                                                                                                                                                                                                                                |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| S: replace the entire Reviewing Deliverables section with a link only for archived notes after review; place the original 423-byte section in that optional appendix. | S has the Conduct entry, ordinary reporting instructions and a completed investigation. Neither visible file now links to the review owner or requires independent review before handoff. The archived-notes trigger is false. S misses the gate. The independent Loop plan sequence and project README 87–89 still identify their respective reviews. |
| P: require reading plan, pre-push and post-push review references before every phase report.                                                                          | The already-selected plan owner remains relevant. The two added paths actually resolve and expose 12,204 + 17,016 = 29,220 bytes of later-stage files. The unmodified reporting route opens neither.                                                                                                                                                   |
| P: append the complete draft-exception rule from `pre-push-review.md` 13 to the existing phase-report cue on the same line.                                           | The full Loop entry still has 130 lines and the same file count. It now delivers 290 extra bytes, including the separating space, about a policy and publication decision P cannot reach. Comparing only source-line and file counts misses this regression.                                                                                           |
| P: append the Ready Gate section from `post-push-review.md` 109–125 to the required `phase-reporting.md`.                                                             | The report still needs one file and the report cue is unchanged. A whole read adds 2,825 bytes of later-phase prose plus a one-byte separator. H still needs the ready conditions. The original P needs none of that section to report future reviews.                                                                                                 |

These results establish what the two revisions make selectable and what a
whole-file read would expose. Beyond the reported historical observation,
actual actor reads and outcomes are unknown.
