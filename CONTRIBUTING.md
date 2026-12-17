# Contributing soul skills

A soul skill does not prescribe procedures or rules. It organizes the principles, ways of thinking and beliefs an agent needs to work out the right procedures and rules itself, and it includes the minimum facts it needs.

Use this reference when you write or review a soul skill. It assumes you
know Markdown and YAML. Installation and delivery procedures are outside
its scope.

The [charter](#charter)
sets the standard for content. The [Phase 2 catalog](#phase-2-catalog) defines
each perspective. The [migration record](#migration-record) traces each
original source to its destination.

## Charter

A soul skill does not prescribe procedures or rules. It organizes the principles, ways of thinking and beliefs an agent needs to work out the right procedures and rules itself, and it includes the minimum facts it needs.

A soul skill is an English agent skill whose name ends in `-soul`.
In prose, always use “soul skill” or “soul skills”.

The Summary in the rebuild plan explains which ideas to keep. C-audit
is the final review of each soul skill against this charter.

**Necessary facts.** A soul skill names a tool, product, format or standard only when a principle needs it as a fact, and every statement it makes about the named thing holds for any implementation or release of it, not for one in particular. For example, `effective-data-querying-soul` may name jq, yq, treemd and rg and say what each reads; a flag that exists only from one release on is not a necessary fact. Review, not a term list, judges this.

**RFC 2119.** A soul skill may use RFC 2119 keywords, including as directives in its own voice, and may teach what each signals.

**Judgment test.** The charter states one test that C-audit and every reviewer apply. A directive passes when it follows from a principle the skill states, with its reason, including an order that a stated principle explains. A passage fails when it is an ordered procedure whose order no stated principle explains, a list of rules with no principle that yields them, or command-level detail the principle lets the agent work out. Form alone is not the test: a `**Guidelines:**` block or a checklist fails only on those grounds, and a quoted example of one, for instance in `agent-skill-authoring-soul`'s references, is not a directive. A departure from this test is an Important finding.

**Scope.** Beyond the necessary-facts sentence, a soul skill states nothing specific to one repository or host, in keeping with the Summary's "keeping only their universal ideas"; review judges this.

### Voice and structure

Speak directly to the agent in short, active sentences. Open with a title
and the central belief. Organize the rest by decision. Pair each preference
with its reason. Give a limit or counterexample when it changes the answer.
Apply the judgment test to every directive, including those that use RFC 2119 keywords.

“Keep a decision near the people who bear its cost because distance hides
the tradeoff” tells the agent whose perspective might be missing.
“Keep decisions local because it is best practice” gives the agent no basis
for choosing when two groups share the cost.

### Entry and frontmatter

Each soul skill has one entry at `skills/<name>-soul/SKILL.md`. Start the
file with YAML between `---` lines. Omit host extensions such as
`user-invocable`. Include exactly the two fields below, each once and
each as a single-line string:

- `name` equals the directory name, including the `-soul` suffix. It matches
  `^[a-z0-9]+(-[a-z0-9]+)*-soul$` and has at most 64 characters.
- `description` names the situation and decision that call for this perspective.
  It matches the body and cannot be blank. Its decoded value takes at most
  1,024 UTF-8 bytes.

### Supporting material and links

Keep the entry useful on its own. Optional references explore a difficult
case in the same voice. Link each reference and asset directly from the
entry at the decision it helps with. Explain when to read it.

Every link must resolve inside the same soul skill, including any fragment.
Links to its own references and assets are valid. External links are forbidden.

Name a neighboring soul skill only by its exact catalog name in backticks
and state the decision it owns. The neighbor can be absent. Never link to
it or require its installation. Do not copy its advice.

An asset holds reusable data that helps the agent apply a belief.
Only assets listed in the catalog are allowed. Use static Markdown with text
examples or diagrams. Exclude hidden instructions.

### Files and size limits

Use only regular UTF-8 text files. Symlinks and binary payloads are forbidden.
Keep executable content out of text files too.
Every tracked path under `skills/**` uses only characters
in `[A-Za-z0-9._/-]`. Spaces are invalid.

The entry stays short for the common case. Worked cases and reusable data
have separate budgets. Each maximum is inclusive and counts committed UTF-8
bytes per soul skill. Only the following files are allowed:

| Path within the soul skill | What counts                 | Maximum bytes |
| -------------------------- | --------------------------- | ------------: |
| `SKILL.md`                 | Entry including frontmatter |         8,192 |
| `references/*.md`          | All references together     |        16,384 |
| `assets/`                  | All assets together         |        32,768 |

## Phase 2 catalog

Only P11 ships an asset. Its `assets/components.md` uses plain-text diagrams
to illustrate the following low-fidelity elements and states:

- Controls
- Groups and lists
- Empty and busy states
- Error states

The IDs in the last column refer to the exact names in the catalog.
The Child column gives the catalog ID for each planned soul skill:

| Child | Soul skill                      | Complexity | Perspective, scope and convictions                                                                                                                                                                                                                                                                                                                 | Where to stop                                                                                                                       |
| ----- | ------------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| P01   | `technical-grilling-soul`       | high       | Investigate uncertainty before asking. Seek the fact that could overturn your premise because a confident question can smuggle in a false choice. Press the decision owner on the remaining tradeoff and what would change their answer.                                                                                                           | P02 defines success for the beneficiary. P16 bounds what to read. P07 weighs evidence for a completed change.                       |
| P02   | `beneficiary-perspective-soul`  | medium     | Take the beneficiary’s point of view. What must change for them, and how will they know it worked? Ask what failure costs them and what they need to keep because a proposed solution can miss their goal.                                                                                                                                         | P01 investigates unknowns. P07 judges proof. P09 maintains current knowledge.                                                       |
| P03   | `goal-driven-delivery-soul`     | high       | Use the human’s goal and the repository’s workflow to decide what to do next, what verification is essential and when to seek human confirmation. Tie authority to each effect and work to its revision because either can change during an interruption. Reconcile the actual outcome before retrying.                                            | P17 chooses who works and what they need. P06 judges the change. P07 weighs the evidence.                                           |
| P04   | `maintainable-code-soul`        | medium     | Design for the next change. Group decisions that vary together and preserve callers’ promises because a tidy abstraction can force unrelated edits. Let a real second need expose the right seam.                                                                                                                                                  | P03 guides delivery toward the human’s goal. P12 owns the special case of view state.                                               |
| P05   | `trust-boundaries-soul`         | high       | Follow data and authority across trust boundaries. Check permission where the effect happens because a valid shape says nothing about entitlement. Limit what crosses because downstream copies outlive the original decision.                                                                                                                     | P03 ties authority to the effect. P17 sets out what delegates need. P10 chooses useful observations within the disclosure boundary. |
| P06   | `code-review-soul`              | medium     | Challenge a change from the affected caller’s side. Trace a reachable failure and rank it by harm because speculation and taste compete with actionable defects. Seek disconfirming evidence before reporting.                                                                                                                                     | P04 owns design principles. P07 owns confidence in checks.                                                                          |
| P07   | `verification-soul`             | medium     | Calibrate claims to evidence. Ask which plausible failure would pass the check because success can conceal an unexercised path. State the unobserved remainder and its consequence.                                                                                                                                                                | P08 designs repeatable tests. P06 weighs defects.                                                                                   |
| P08   | `behavioral-testing-soul`       | high       | Design tests around observable promises. Isolate the smallest behavior that can fail for the right reason and cross real boundaries when the risk lies between parts. Control incidental variation because unreliable signals teach people to ignore failures.                                                                                     | P07 judges sufficiency across all evidence. P10 studies deployed behavior.                                                          |
| P09   | `technical-writing-soul`        | medium     | Help a reader make a decision and find the answer again. Lead with the answer, keep the caveat beside it and give changing facts one home because detached qualifications and stale copies mislead.                                                                                                                                                | P02 defines outcomes for the beneficiary. P14 decides where agent guidance belongs and how to tell whether it changed behavior.     |
| P10   | `observability-soul`            | medium     | Choose signals for operational and product questions. Preserve enough context to distinguish causes and count a meaningful outcome once because duplicate or ambiguous events distort decisions. Collect only what the question warrants.                                                                                                          | P05 owns permission and disclosure. P07 judges claims about a particular change.                                                    |
| P11   | `interface-design-soul`         | high       | Start with the open question. At low fidelity, compare alternative flows with real content and failure branches while changes are cheap. At high fidelity, make the chosen flow accessible. Use consistent design tokens for spacing and typography to preserve hierarchy across themes. Keep focus and feedback clear in every interaction state. | P12 owns component construction and state.                                                                                          |
| P12   | `declarative-ui-soul`           | high       | Treat UI as a function of state. Compose around independent reasons to change, pass explicit inputs and events, and keep state near the readers that must agree because copies drift and broad ownership widens re-rendering. Let parents place children while children own their internals.                                                       | P11 owns task flow and interaction feedback. P15 owns remote truth.                                                                 |
| P14   | `agent-skill-authoring-soul`    | high       | Decide whether guidance belongs in agent instructions, documentation or a skill. Write a description that helps the agent select the skill. Use RFC 2119 keywords to clarify obligations. Apply tree shaking so the agent loads detail only when needed. Look for changed behavior because an agent can find guidance without using it.            | P09 owns general prose. P07 judges evidence. P17 owns delegation. Installation and refresh mechanics stay retired.                  |
| P15   | `remote-state-soul`             | medium     | Reason about local views of remote facts. Include every identity dimension that changes the answer because shared copies can leak across contexts. Reconcile optimistic changes with authoritative outcomes because replies can arrive out of order.                                                                                               | P12 owns local view state. P05 owns access control.                                                                                 |
| P16   | `effective-data-querying-soul`  | medium     | Check size first and ask query tools such as jq or rg for a bounded answer. Reading only what the decision needs saves tokens and keeps irrelevant material out of context so it cannot distort judgment.                                                                                                                                          | P01 decides what to investigate. P07 weighs evidence. P05 limits what may cross a trust boundary.                                   |
| P17   | `multiagent-orchestration-soul` | medium     | Choose who should do the work and what each delegate needs to decide well. Give them the relevant evidence and limits of their authority because a handoff can lose both.                                                                                                                                                                          | P03 decides whether to proceed and which effects are authorized. P06 judges the change. P07 judges the evidence.                    |

## Migration record

Read the original sources at `42795d6`. Each P number in the Disposition
column identifies the target soul skill in the catalog.

A rebuild keeps the perspective. A merger combines it with a shared
perspective. An extraction keeps only the named idea. Outright retirement
keeps nothing.

C3 deleted the 14 retired sources, including those that supplied ideas
to other children. The Phase 2 children deleted the other 20. The Child
column records who deleted each source under `skills/`:

| Source                                   | Disposition                                                                                | Child |
| ---------------------------------------- | ------------------------------------------------------------------------------------------ | ----- |
| `agent-skill-authoring`                  | rebuilt as P14                                                                             | P14   |
| `agent-skill-management`                 | merged into P14                                                                            | P14   |
| `amplitude-instrumentation`              | extracted into P10 — meaningful events, identity and double counting                       | C3    |
| `application-security`                   | rebuilt as P05                                                                             | P05   |
| `code-maintainability`                   | rebuilt as P04                                                                             | P04   |
| `code-review`                            | rebuilt as P06                                                                             | P06   |
| `conventional-commits`                   | retired outright                                                                           | C3    |
| `dockerfile-authoring`                   | extracted into P07 — verify the delivered artifact in its actual starting conditions       | C3    |
| `effective-data-querying`                | rebuilt as P16                                                                             | P01   |
| `end-to-end-testing`                     | merged into P08                                                                            | P08   |
| `expo-app-development`                   | retired outright                                                                           | C3    |
| `github-actions-workflow-authoring`      | extracted into P07 — conditions can skip the very work a success appears to attest         | C3    |
| `github-operation`                       | extracted into P03 — verify actor, intended effect and actual outcome before retrying      | P03   |
| `high-fidelity-ui-design`                | merged into P11                                                                            | P13   |
| `jest-testing`                           | retired outright                                                                           | C3    |
| `living-project-documentation`           | merged into P09                                                                            | P09   |
| `loop-engineering`                       | rebuilt as P03                                                                             | P03   |
| `multiagent-orchestration`               | rebuilt as P17                                                                             | P03   |
| `next-app-development`                   | extracted into P15 — scope shared cached answers to their audience                         | C3    |
| `product-requirement-document-authoring` | rebuilt as P02                                                                             | P02   |
| `professional-behavior`                  | extracted into P01 — investigate facts, then challenge unresolved choices                  | P01   |
| `quality-assurance`                      | rebuilt as P07                                                                             | P07   |
| `react-component-development`            | extracted into P12 — separation, composition, input flow, state ownership and update reach | C3    |
| `react-component-styling`                | extracted into P12 — separate outer placement from internal appearance                     | C3    |
| `sentry-instrumentation`                 | extracted into P10 — useful diagnostic context within consent                              | C3    |
| `shell-script-authoring`                 | extracted into P04 — preserve the caller’s failure contract across layers                  | C3    |
| `software-development`                   | merged into P04                                                                            | P04   |
| `software-instrumentation`               | rebuilt as P10                                                                             | P10   |
| `tanstack-query-development`             | extracted into P15 — cache identity, staleness and reconciliation after writes             | C3    |
| `technical-document-authoring`           | rebuilt as P09                                                                             | P09   |
| `unit-testing`                           | rebuilt as P08                                                                             | P08   |
| `vitest-testing`                         | retired outright                                                                           | C3    |
| `wireframe-design`                       | merged into P11                                                                            | P11   |
| `zod-schema`                             | extracted into P05 — validate at entry and distinguish parsing from authorization          | C3    |
