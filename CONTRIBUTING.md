# Contributing skills

This library's skills are written with its own `agent-skill-authoring` skill
and placed and installed with `agent-skill-management`. This document holds
what is specific to this repository: when its existing skills must follow a new
rule, where it departs from those two skills, how a change is checked, and
which skill owns what.

## Writing and managing skills

Follow `agent-skill-authoring` for how to write a skill and
`agent-skill-management` for where guidance belongs and how a skill is
installed. Use the versions under `skills/` in this repository, because an
installed copy can be older. A second copy of a writing rule here could drift
from the skill, so change a general writing rule in the skill, where other
projects receive it too.

When two rules conflict or a rule is wrong, stop the affected part of the work
and ask the maintainer. Fix a wrong rule, in this document or among the writing
rules of `agent-skill-authoring`, in its own small pull request with its own
approved plan, so that no change alters the standard it is judged by.

## Existing skills

RFC 2119 keywords, the declaration, the `**Guidelines:**` label and the opener
each rule section needs apply to a new skill at once. They apply to an existing
skill when its conversion merges. A skill is converted when all three hold:

- the validator bundled with `agent-skill-authoring`, with its missing-label
  audit on, reports no error on that form
- the declaration is present
- a reviewer finds no rule outside the form

Until then an existing skill keeps its form. The absence of the new form in its
old or new text is no finding, so that a small fix need not convert a whole
skill. Checks and detail that the v2 rebuild left repeated in an entry
(`SKILL.md`) are no finding until then either, because the maintainer
[decided](https://github.com/axross/skills/issues/1114#issuecomment-7963942047)
that the form and this detail change in the same pull requests after the v2
release.

Split an existing reference by situation when a change adds or restructures
material for another situation in it. A small fix does not require the split,
because restructuring changes what each reader loads and needs its own review.

## Discovery and invocation

Set `user-invocable` in every `SKILL.md`, because a missing value leaves the
choice to each host's default. An existing skill keeps its value. Each part of
a split inherits the original value. A merged skill is `true` if any source is
`true`, otherwise `false`. The approved plan for a new skill names its value.
Only `technical-writing` is `true` today.

`README.md` lists every skill under `skills/` and no other. It is the one
catalog that links to them, so that readers can open the skill they choose.

## Website pages

The website has a page for each skill in English and in Japanese. Change a
skill's pages in the same pull request when the change:

- adds, renames or removes the skill, or changes its `# ` heading, because the
  site's build fails without the page change
- changes the skill's purpose or scope, or makes a statement on its pages untrue

[Website](./docs/operations/website.md#add-a-skills-pages) says how a page is
made. A change under `skills/` or `site/` starts a Cloudflare build. Read its
result on the pull request before the merge, because a failed build does not
block the merge and leaves the old site up. Where no result appears, as may
happen for a pull request from a fork,
[build the site](./docs/operations/website.md#run-and-build) on your machine.

## Departures from the skills

Each departure below is an exception to a rule of one of the two skills, within
the scope it states. The rules are stated as of the change for
[#1181](https://github.com/axross/skills/issues/1181), unless a departure names
another revision. Reconsider a departure when its rule changes
or when the condition it names is met.

### Existing skills convert later

- **Rule:** `agent-skill-authoring` requires the RFC 2119 form in every skill,
  keeps detail out of the entry, and splits references where readers' situations
  differ.
- **Case:** a one-line fix in a skill written before these rules would have to
  convert the whole skill.
- **Instead:** follow [Existing skills](#existing-skills).
- **Reason:** converting changes how much an agent reads, so it needs its own
  review.
- **Adopted:** by the maintainer for the
  [form](https://github.com/axross/skills/issues/1181#issuecomment-7957840081)
  and for the
  [timing of the form and entry detail](https://github.com/axross/skills/issues/1114#issuecomment-7963942047),
  and for openers and splitting with the
  [plan of #1181](https://github.com/axross/skills/issues/1181#issuecomment-7965010838).
- **Scope:** skills that existed before this rule and are not yet converted.
- **Reconsider:** for each skill, when its conversion merges.

### No new validator errors

- **Rule:** `agent-skill-authoring` requires every error its structure validator
  reports to be fixed.
- **Case:** a one-word fix in a skill with old errors would have to clear them
  all.
- **Instead:** a change adds no new error, of the skill rules (`AS`) or of the
  standard Markdown rules. In an existing skill that is not converted, the form
  errors AS003, AS005 and AS006 do not count. Measure with the example configuration
  bundled with the validator.
- **Reason:** a change stays reviewable, and other errors still cannot grow.
  Counting form errors would require the new form before the conversion.
- **Adopted:** by the maintainer for
  [new errors](https://github.com/axross/skills/issues/1181#issuecomment-7958204253)
  and for
  [form errors](https://github.com/axross/skills/issues/1181#issuecomment-7965010838).
- **Scope:** changes to any skill here.
- **Reconsider:** when every skill is converted.

### No merge gate for installed copies

- **Rule:** `agent-skill-management` says to wire its installed-copy check into
  the merge gate (unchanged since `42795d6`).
- **Case:** a pull request that forgets to refresh a copy passes CI.
- **Instead:** authors run the check after a refresh and report the result.
- **Reason:** the repository reduced its CI to the format check and rebuilds the
  rest of the tooling separately.
- **Adopted:** by the maintainer with the plan of
  [#1114](https://github.com/axross/skills/issues/1114).
- **Scope:** this repository's CI.
- **Reconsider:** when the evaluation tooling is rebuilt.

### No scheduled audit of external links

- **Rule:** `agent-skill-authoring` requires its external link audit to run from
  a scheduled job on the default branch (unchanged since `42795d6`).
- **Case:** a vendor page a skill cites moves, and no job reports it.
- **Instead:** no job runs the audit.
- **Reason:** the same as for the merge gate above.
- **Adopted:** by the maintainer with the plan of
  [#1114](https://github.com/axross/skills/issues/1114).
- **Scope:** this repository's CI.
- **Reconsider:** when the evaluation tooling is rebuilt.

### Permalinks in the register of deviations

- **Rule:** `agent-skill-authoring` forbids a document outside the skills to
  link to a skill or a file in it.
- **Case:** an entry in the register must show the exact rule it departs from,
  even after the skill changes.
- **Instead:** the register in `docs/operations/agent-skills.md` keeps links to
  files under `skills/` at a fixed commit.
- **Reason:** a link to a fixed commit cannot break or change when a skill
  moves, which is what the rule guards against.
- **Adopted:** by the
  [maintainer](https://github.com/axross/skills/issues/1179#issuecomment-7938579785).
- **Scope:** that register only.
- **Reconsider:** when the register no longer cites a skill's earlier text.

## Verification and review

Test a changed skill alone and with its neighbors. Include cases where a project
convention or another owner is absent, because an installed skill cannot count
on either. A required output must still be available.

### Checks before a pull request

Run these checks on a clean committed head, and report the head and the results
in the pull request. CI runs only the first, so for the others the report is the
only evidence.

- `npm run format:check`
- the validator bundled with `agent-skill-authoring`, over `skills/` at the base
  and at the head, comparing the errors. Use the example configuration bundled
  with it, and run it from a temporary copy with its own packages, because this
  repository installs only Prettier. Turn on the missing-label audit only for
  new and converted skills, because an existing skill owes the form only once it
  converts
- the link check `check-links.mjs`, bundled with the same skill, over `skills/`
- the installed-copy check `check-installed-copies.mjs`, bundled with
  `agent-skill-management`, after a refresh of an installed copy

A change that alters a skill also refreshes its installed copy and lock entry,
because agents working here load the copy and not the source.

The Subtractive pass and the Repository Severity Floors of `REVIEW.md` do not
apply to skill content. They are written for this repository's code and
documents, and the two skills already say what to cut.

### Scripts and assets a change touches

A broken script fails in the project that installed the skill, where nobody
here sees it. For the scripts and assets a change touches, read each item, run
each documented command, exercise a supporting module through what uses it, and
render or use each example. Report observed results, exit behavior and gaps.
These checks are the author's and add no test gate to CI.

## Boundaries between skills

`interface-design` owns flow and visual intent. `declarative-component-ui`
owns implementation across frameworks, including router components and
component-level caches. For a cached view after navigation, preserve display
identity and freshness. General remote data management falls outside the skill.

`technical-writing` separates writing or reviewing a document, specifying a
change and maintaining a collection in its entry, so each part is readable
alone. Editing a sentence alone must leave plan guidance skippable, and
collection guidance too, except the checks that a `docs/` page needs. For a
plan, the plan rules win over the writing rules, except for a design doc's or
RFC's opening, order and Summary lead.

`technical-grilling` and `adaptive-communication` apply to top-level and
delegated work, even a single read-only answer. Delegated locator lookups and
ordinary reviews are exempt where the role covers them. Reassess when duties
change and apply the full guidance where the role leaves conduct unspecified.

`technical-grilling` owns the common principle of verifying information.
Before asking, sort uncertainties by who can settle them. Check local and
external evidence for accuracy and judge which sources to trust. State what
the evidence supports and what remains uncertain. Test supplied claims and
learned assumptions. Assess feedback against the goal. Check observations,
proposed causes and remedies separately.

`technical-grilling` designs and sequences questions for the decision owner
about choices the evidence leaves open. Draw on cognitive psychology and
research on user experience interviews to counter confirmation bias and the
urge to agree. Separate facts from interpretations, probe contradictions
and test credible alternatives. Apply these questions in interviews, in
plan reviews and when checking code against requirements. Delegated
reviewers answer the questions themselves.

`technical-grilling` also owns independent review before anyone shares or
relies on substantive work, including internal and read-only investigations.
It holds the limits and exceptions of that review. `code-review` owns
assessment of the change and its findings. `goal-driven-development` owns
development gates and retains a short reason to test a finding, the authority
needed to act and the record needed to continue. Projects specify tools and
permissions, choose providers and define storage and evidence formats because
these vary by host and repository.

`adaptive-communication` delivers questions, waits for replies and recovers
unanswered prompts. Return blocked questions and partial results to the
parent. Match each actual answer to its question, including partial and
late replies. Once the interview is complete, confirm shared understanding
with the human before acting. Include each independently settled fact and
its evidence. Reconfirm after adjustments.

`adaptive-communication` owns conversational reporting. Use the human's
language and perspective. Give concise explanations that fit the context
and fill gaps in the reader's knowledge. Use tables or Mermaid diagrams
with ASCII rendering when helpful. It states when a report is due and what
it contains. Explain gaps, risks and reasons for stopping. Support
disagreement with evidence. `technical-writing` owns document craft and
maintenance.

`work-coordination` owns an ongoing role over work that separate sessions own:
its scope, dispatch, tracking, relay and release. `multiagent-orchestration`
owns the actors that contribute to one task and return to its driver, and the
full contents of a brief. `work-coordination` keeps the parts of a brief that
its role depends on, so that it works alone. Neither one approves a plan or
judges readiness, which `goal-driven-development` and the project own. How a
host starts, names, messages and closes sessions stays in host guidance.

## Rebuild records

This section applies only to work on the
[v2 rebuild](https://github.com/axross/skills/issues/1114) until v2 is released.
That is every pull request into one of the rebuild's branches, and the one that
releases v2 into `main`. For that work it prevails over the sections above. It
is removed after the release, when no work compares a skill with its original
any more.

When you rebuild or review a skill, preserve every rule in scope at full
strength and require no more reading for any use.
A shorter skill can still hide a check or make one decision more expensive.

Use the [original dispositions](#original-dispositions) to find what transfers
and the [destination catalog](#destination-catalog) to find all sources for a
skill. Compare the originals at `42795d6` with the proposed revision. Check for
changes on `main` before assuming the originals still match. Updates to indexes,
project entry files and installed copies wait for step 9 of [the
rebuild](https://github.com/axross/skills/issues/1114).

### Rebuild standard

A skill gives an agent a capability. Start with what the agent can do and the
principles, beliefs and ways of thinking it needs to decide how. In the entry
file (`SKILL.md`), give each principle a one- or two-sentence reason and map
each situation to the references it needs. Put detail in references so
readers can skip it when it does not apply.

#### What stays

Ask “Would a stronger model still need this line?” Replace only walkthroughs
of reasoning the model can derive with the principle behind them. Where a
reader would expect steps, explain why you omitted them. Detailed procedures
go stale as models improve, even for tasks that involve tools.

Keep facts and useful examples. Preserve tool names, commands and fragile
command forms along with the options and formats the capability needs.
Keep vendor option tables the skill uses and give each its upstream URL.
State each opinionated rule explicitly with its reason so later authors can
tell when the rule has outlived its purpose. Preserve any required order.

#### What takes precedence

Apply this standard together with `agent-skill-authoring` and
`agent-skill-management`, both at `42795d6`. [Existing skills](#existing-skills)
says when a skill takes RFC 2119 keywords, the declaration and rule labels.
No prescribed openers are required. Preserve obligations even in
openers without keywords. Native lint style rules, the Subtractive pass and
Repository Severity Floors do not apply. The line test above governs cuts.

[Ruling 7](https://github.com/axross/skills/issues/1114#issuecomment-7881838568)
requires both preservation and reading limits. Both take precedence over
brevity, removing familiar knowledge, avoiding repetition, moving detail
and combining short files. A rule hidden behind a narrower trigger no longer
protects every case it covered. Moving a single exception can force a second
read.

Give each shared principle one owner. A neighbor names the topic and keeps
the shortest reasoned statement that preserves the decision on its own.
Route examples and edge cases to references by default. Where either test
would fail, keep the necessary standalone check, repeated requirement or
entry detail. Keep even short references separate when different situations
need them. Explain each exception and show the comparison that requires it.
Limit the departure to what passes both tests. Rulings 6 and 8 apply only to
their respective pilots.

The reading limits also prevail over the pinned authoring skill's rule on wiring
references from the entry, a `See … for:` or `See … when:` lead-in followed by
bullets for its routes. Use that wiring while the entry and every use path still
meet the reading limits. Where the comparison shows the wiring would exceed a
reading limit, link each action label, the text naming the action, directly from
the entry instead, and keep a separate cue for each decision even when several
decisions share one reference, so that none stops being discoverable. In
`application-security`, for example, a mutation without an outbound fetch still
needs the CSRF section of the fetch reference. Report the entry and body bytes
of both forms against the limits in the pull request. `application-security`
[applied this exception and reported both
forms](https://github.com/axross/skills/pull/1151#issuecomment-7904174614), and
the maintainer [confirmed the
exception](https://github.com/axross/skills/issues/1114#issuecomment-7904399847).

If either test still fails or a conflict remains, stop the affected work and
ask the maintainer. The orchestration session records rulings on the rebuild
issue and passes them to later contributors. If the catalog or standard is
wrong, raise the problem and pause that part until a small, separate pull
request (PR) changes `CONTRIBUTING.md` under its own approved plan.

When two rules of the originals cannot both be met, within one original or
across originals, the maintainer decides and the rebuilt skill carries the
resolved rule. The rule the decision drops is not a lost rule under Ruling 7. It
still gets its row in the rule inventory's disposition table, marked retired by
that decision with a link to it. A decision covers only the conflict it names,
and every other rule of the originals stays under the preservation test.
Statements elsewhere in this standard that an original is preserved, kept or
merged in full carry the same exception. Recorded examples are the [placeholder
text in
wireframes](https://github.com/axross/skills/issues/1114#issuecomment-7916672459)
and the [local references in
documents](https://github.com/axross/skills/issues/1114#issuecomment-7918464211),
refined by the later ruling on its
[scope](https://github.com/axross/skills/issues/1114#issuecomment-7918644522).

### Rebuild verification

Compare the same situations at both revisions. Test the skill alone and with
neighbors. Include cases where a project convention or another owner is
absent. A required output must still be available.

#### Rule inventory

The author and a fresh reviewer each list every obligation in every original.
The reviewer completes the list **before seeing the author's inventory**
and adds independent cases that could disprove the comparison. Inspect the entry and
all references, including decisions implied by prose, tables and boundary
cases.

Reconcile both lists in a disposition table with one row per obligation.
Record old and new locations and the outcome of each comparison. Identify
the actor and trigger. Record the scope and strength of the obligation,
required order and exceptions. Include the expected output and whether the
actor proceeds or stops. Trace each rule from its trigger to where the actor
needs it.

Account for every move and drop, including discarded procedure. Give the
reason in every case. Name the destination or mark the item retired. A moved safeguard keeps
its meaning and policy values. For splits and deliberate reductions, apply
the no-loss test only to each assigned scope. Reading limits still apply in full.

#### Reading limits

Measure committed UTF-8 bytes at both revisions. These static comparisons
estimate required reading. They cannot establish runtime token use.

The entire entry including metadata must fit the smallest contributing
original entry, even for a narrowed contribution. The pilots reduced querying
from 9,643 to 9,640 bytes, review from 4,096 to 4,091 and development from
13,430 to 13,419. There is no general growth allowance. The
[accepted second reads](https://github.com/axross/skills/issues/1114#issuecomment-7893745455)
apply only to that confirmed head.

The entry limits for full merges are 4,416 bytes for `interface-design`
and 3,363 for `technical-writing`. Among merges with narrowed contributions,
`declarative-component-ui` allows 10,408 bytes and `code-maintainability`
allows 3,022. The retained entries set the limits for `quality-assurance`
(2,347 bytes), `software-instrumentation` (4,801) and `application-security`
(7,259).

For every reference, show a situation that needs it and one that can skip it.
Include routine entry-only decisions. Record the files and sections reached
and compare the entry, its body without metadata and the routed reading.
Measure whole-file and selected-section reads separately. Include any extra
reading a move to another owner requires.

For ordered sequences, record what each decision adds to material already
loaded and the cumulative union through that decision. Count each retained
file or passage once. Test shared evidence and the reply at a stop as cases
in their own right. Each situation, each increment and each cumulative union
must fit the corresponding original path. Even a smaller total fails if the
second decision needs more reading.

A use involving one source gets only that source's budget. For combined uses
count only what the situation needs from each original. For a split, count
all required successors together for each use, each increment and each
cumulative union. The `professional-behavior` entry at `42795d6` sets an
8,161-byte limit including metadata for each of `technical-grilling` and
`adaptive-communication`. A use that needs both still has one original budget.

#### Rebuilt scripts and assets

Keep scripts and assets the assigned scope needs, including distributed
validators. Document when to use each item, its dependencies and how to run
or use it. State expected output and exit behavior. Read every item. Run
each command and exercise supporting modules through their consumers.
Render or use examples. Report observed results, exit behavior and gaps.
These checks do not restore repository test gates.

#### Pull request evidence

Run `npm run format:check` and the published child check on a clean committed
head after verifying the script hash on the rebuild issue. The child check
replaces the removed `skill-markdownlint`, AS001 and `check-installed-copies`
gates. Report the head and results in the PR.

Link every original in the PR body and quote each ruling used with its
comment link. Include the reconciled inventory and byte comparisons.
List every anchor or rule in `AGENTS.md`, `CLAUDE.md`, `REVIEW.md` and
`docs/` on `origin/main` that depends on an original. Mark each as kept
(name the heading), moved to project guidance (name the decision) or dropped.
The orchestration session copies this list to the rebuild issue for step 9.

Use a fresh independent fallback reviewer subagent for every post-push
round starting with the first, with four rounds at most unless the maintainer
extends them. Each reviewer needs
all six sources to check the change against its original scope.

- The change
- The originals on `main`
- Both pinned skills
- This standard at the base commit
- `REVIEW.md` from `origin/main`
- The rulings

Each reviewer posts a `COMMENT` review marked `<!-- ai-agent -->`. Three
details let the maintainer verify coverage.

- The reviewed head
- The material the reviewer actually read
- The method the reviewer used to check each of the two tests

A missing or incomplete account of coverage prevents convergence even with
zero findings.

Only the maintainer extends a review cap, whether one of the change-loop
predecessor's caps or the four post-push rounds, and the maintainer chooses how
many rounds it adds. The change-loop predecessor at `42795d6` offers up to two
more at a time and asks again at each new limit. The orchestration session records the
extensions (the stage and the rounds each adds) on the rebuild issue, at the
latest in the comment that records the maintainer's confirmation of the change
it covers. Recorded examples are [the first post-push extension for
`software-instrumentation`](https://github.com/axross/skills/issues/1114#issuecomment-7918440717)
and [the pre-push extensions for
`declarative-component-ui`](https://github.com/axross/skills/issues/1114#issuecomment-7923983587).
An extension changes no reading limit and no other rule of this standard.

### Original dispositions

A keep carries the full original. Both design sources and both writing sources
merge in full. For the one-to-one change-loop successor, the
[amended PC3 handoff](https://github.com/axross/skills/pull/1130#step-9-handoff)
supersedes earlier assignments. For the other 11 merges, only the stated
portable scope transfers. Retire the rest, including product mechanics.
A retirement has no distributed successor. The writing rows refer to the
Open Knowledge Format (OKF).

Use the scope column to trace each of the 34 originals to its destination.

| Original                                 | Disposition                                                  | Complexity | Reason and scope                                                                                                                                                                                                                     |
| ---------------------------------------- | ------------------------------------------------------------ | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `agent-skill-authoring`                  | keep                                                         | high       | Discovery and content need their own scope, metadata, routing, assessment design and validation tools. Management owns installation.                                                                                                 |
| `agent-skill-management`                 | keep                                                         | high       | Placement, distribution, refresh, drift, actor acquisition and recovery establish which guidance actually reached an actor. Authoring owns the text.                                                                                 |
| `amplitude-instrumentation`              | merge into `software-instrumentation`                        | high       | Meaningful events, identity, sessions as counting boundaries and duplicate prevention matter across analytics services. Drop SDK, configuration and billing mechanics.                                                               |
| `application-security`                   | keep                                                         | high       | Trust, permissions, disclosure, secrets and dependency risks apply across frameworks. Parsing cannot establish authority.                                                                                                            |
| `code-maintainability`                   | keep                                                         | medium     | Cohesion, change boundaries, compatibility and where to repair a fault guide design outside delivery.                                                                                                                                |
| `code-review`                            | keep                                                         | medium     | A reviewer traces reachable defects, impact, evidence and remedies. Evidence sufficiency has a separate owner. Fixed pilot.                                                                                                          |
| `conventional-commits`                   | retire                                                       | low        | Header conventions belong to the adopting project. Retire the distributed validator and format guidance. Step 9 must supply local commit and PR title rules and repair consumers.                                                    |
| `dockerfile-authoring`                   | merge into `quality-assurance`                               | low        | Checking the delivered artifact under its real startup conditions catches build-only false positives. Drop Docker syntax and build recipes.                                                                                          |
| `effective-data-querying`                | keep                                                         | medium     | Bounded retrieval needs concrete tools, options and fallbacks independent of what warrants investigation. Fixed pilot.                                                                                                               |
| `end-to-end-testing`                     | keep                                                         | medium     | Real journeys require environment control, scenarios, locators and execution guidance beyond isolated tests. Keep the scenario example.                                                                                              |
| `expo-app-development`                   | merge into `declarative-component-ui`                        | high       | Screens, nested navigators, layouts, headers, shared providers and links determine composition across platforms. Drop Expo conventions, SDK, builds and release operations.                                                          |
| `github-actions-workflow-authoring`      | merge into `quality-assurance`                               | high       | Conditions and dependencies can skip required work despite a green result. Drop Actions syntax and workflow mechanics.                                                                                                               |
| `github-operation`                       | keep                                                         | high       | Channel, actor, object, faithful bodies, publication and recovery require GitHub-specific checks for real effects.                                                                                                                   |
| `high-fidelity-ui-design`                | merge into `interface-design`                                | high       | The chosen flow needs visual hierarchy, layout, typography, tokens, themes, contrast, interaction states and accessibility. Share structure with wireframes.                                                                         |
| `jest-testing`                           | retire                                                       | high       | Runner APIs, transforms and configuration move with Jest. No successor or extraction. Independent test-design owners remain.                                                                                                         |
| `living-project-documentation`           | merge into `technical-writing`                               | high       | Readers need current answers across a whole collection. Retain OKF adoption, upkeep, navigation, migration, bookmarks, examples and validators.                                                                                      |
| `loop-engineering`                       | merge into `goal-driven-development`                         | high       | Fixed one-to-one successor. The goal determines evidence, human gates, reviews, recovery and release. Local mechanisms go to step 9 under the amended PC3 handoff.                                                                   |
| `multiagent-orchestration`               | keep                                                         | high       | Actor selection, briefing, access, coordination and handback serve investigations as well as delivery. The outcome owner decides whether to advance.                                                                                 |
| `next-app-development`                   | merge into `declarative-component-ui`                        | high       | Routes, shared layouts, rendering boundaries, pending and failure views and component output reuse by inputs, audience and lifetime govern what viewers see. Drop Next directives, server operations, deployment and non-UI caching. |
| `product-requirement-document-authoring` | keep                                                         | medium     | Beneficiaries, scope, requirements and acceptance define future outcomes. Writing owns sentence craft and current documentation.                                                                                                     |
| `professional-behavior`                  | split into `technical-grilling` and `adaptive-communication` | high       | `technical-grilling` tests claims and designs questions even without human contact. `adaptive-communication` delivers questions and reports results. Projects own host-specific mechanisms. Retire no portable rule.                 |
| `quality-assurance`                      | keep                                                         | medium     | Expected results, exercised paths, blind spots and residual risk judge evidence independently of conducting verification.                                                                                                            |
| `react-component-development`            | merge into `declarative-component-ui`                        | high       | Composition, inputs, events, state, derived values, render scope, memoization, loading, empty and error states, testability and long lists generalize. Drop React APIs, syntax and file conventions.                                 |
| `react-component-styling`                | merge into `declarative-component-ui`                        | high       | Parent placement, internal styling, composition, themes, tokens, adaptive sizing, input and display fallbacks generalize. Drop library-specific setup and notation.                                                                  |
| `sentry-instrumentation`                 | merge into `software-instrumentation`                        | high       | Useful diagnostic context within consent survives vendor changes. Drop Sentry setup, SDK and release tooling.                                                                                                                        |
| `shell-script-authoring`                 | merge into `code-maintainability`                            | medium     | Preserving the caller's failure contract across layers matters beyond scripts. Drop shell syntax and platform procedures.                                                                                                            |
| `software-development`                   | keep                                                         | high       | Implementation, compatibility, diagnosis, verification and PR craft need a project baseline. Route title and commit conventions to project policy.                                                                                   |
| `software-instrumentation`               | keep                                                         | medium     | Signal choice, log levels, error capture and product event meaning persist across providers. Security sets disclosure limits.                                                                                                        |
| `tanstack-query-development`             | merge into `declarative-component-ui`                        | high       | Separate fetched and component-owned state, derive views, preserve display identity and freshness and avoid stale views after updates. Drop client APIs, transport, persistence and general remote-state management.                 |
| `technical-document-authoring`           | merge into `technical-writing`                               | high       | Audience, structure, sentences, tables, examples and accessibility help readers find the answer. Prose-only work can skip collection upkeep.                                                                                         |
| `unit-testing`                           | keep                                                         | medium     | Isolation, observable promises, fixtures, assertions and side effects warrant independent selection from system journeys.                                                                                                            |
| `vitest-testing`                         | retire                                                       | high       | Runner-specific APIs, mocks and watch settings change with Vitest. No successor or extraction. Keep test design independent.                                                                                                         |
| `wireframe-design`                       | merge into `interface-design`                                | high       | Compare flows through structure, hierarchy, branches, annotations and viewport changes before visual polish. Retain the HTML kit and checker.                                                                                        |
| `zod-schema`                             | merge into `application-security`                            | high       | Validate at the boundary and distinguish shape from permission. Drop Zod syntax, codecs and type APIs.                                                                                                                               |

### Destination catalog

Each destination owns the union of its assigned scopes. Complexity helps
order and size the work. Low means a narrow contract, medium covers multiple
situations and high indicates complex integration, extensive references or
sensitive decisions.

Compare each of the 20 destinations with every source in its row.

| Directory                                | Complexity | Sources                                                                                                                      |
| ---------------------------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `adaptive-communication`                 | high       | professional-behavior                                                                                                        |
| `agent-skill-authoring`                  | high       | agent-skill-authoring                                                                                                        |
| `agent-skill-management`                 | high       | agent-skill-management                                                                                                       |
| `application-security`                   | high       | application-security, zod-schema                                                                                             |
| `code-maintainability`                   | high       | code-maintainability, shell-script-authoring                                                                                 |
| `code-review`                            | medium     | code-review                                                                                                                  |
| `declarative-component-ui`               | high       | expo-app-development, next-app-development, react-component-development, react-component-styling, tanstack-query-development |
| `effective-data-querying`                | medium     | effective-data-querying                                                                                                      |
| `end-to-end-testing`                     | medium     | end-to-end-testing                                                                                                           |
| `github-operation`                       | high       | github-operation                                                                                                             |
| `goal-driven-development`                | high       | one-to-one change-loop predecessor                                                                                           |
| `interface-design`                       | high       | high-fidelity-ui-design, wireframe-design                                                                                    |
| `multiagent-orchestration`               | high       | multiagent-orchestration                                                                                                     |
| `product-requirement-document-authoring` | medium     | product-requirement-document-authoring                                                                                       |
| `quality-assurance`                      | high       | dockerfile-authoring, github-actions-workflow-authoring, quality-assurance                                                   |
| `software-development`                   | high       | software-development                                                                                                         |
| `software-instrumentation`               | high       | amplitude-instrumentation, sentry-instrumentation, software-instrumentation                                                  |
| `technical-grilling`                     | high       | professional-behavior                                                                                                        |
| `technical-writing`                      | high       | living-project-documentation, technical-document-authoring                                                                   |
| `unit-testing`                           | medium     | unit-testing                                                                                                                 |

#### Final catalog check

Keep one pipe-delimited table under each catalog heading in the column order
shown. Use unique backticked keys and single-line cells without embedded pipes.
At final verification compare the destination keys with the immediate
directories under `skills/` and the skill names linked from `README.md`.
All three sets must match. Missing and extra names fail.

For repository-local README link targets, strip leading `./` and fragments.
Take the first directory segment under `skills/`, ignoring deeper paths and
links to the collection root itself.

### Preserving boundaries

These instructions apply to the boundaries described in
[Boundaries between skills](#boundaries-between-skills).

- Both successors of `professional-behavior` preserve their assigned rules
  for top-level and delegated work. Keep the original exceptions for delegated
  locator lookups and ordinary reviews covered by the role. Record each
  exclusion and its destination.
- For the independent review `technical-grilling` owns, preserve the review
  limits and exceptions.
- For `goal-driven-development`, preserve the portable judgments in the amended
  handoff.
- For the reporting `adaptive-communication` owns, keep the original reporting
  triggers and required content.
