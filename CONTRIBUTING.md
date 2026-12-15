# Contributing soul skills

A soul skill expresses a judgment someone takes pride in exercising. The test
is whether the reason helps an agent choose in an unfamiliar case, even after
the tools change.

Use this reference when you first write or review a soul skill. It covers
content and ownership, excluding installation and delivery.
You need Markdown and YAML for the [charter](#charter), and a POSIX search
tool for [prohibited terms](#prohibited-terms). The [Phase 2 catalog](#phase-2-catalog)
defines each perspective. The [migration record](#migration-record) maps
original sources to their owners. The [inventory audit](#inventory-audit)
is a separate how-to for contributors amending the list of prohibited terms.
It requires Git access to the original sources.

## Charter

A soul skill is an English agent skill whose name ends in `-soul`.
In prose, always use “soul skill” or “soul skills”.

### Voice and structure

Speak directly to the agent in short, active sentences. Open with a title
and the central belief. Organize the rest by decision. Pair each preference
with its reason. Give a limit or counterexample when it changes the answer.
Leave out rules and procedures, including RFC 2119 Guidelines and checklists.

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
examples or diagrams. Exclude hidden instructions and product-specific samples.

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

## Prohibited terms

Keep every distributed path and line free of the following specifics,
even when the product goes unnamed:

- Framework and library details
- Software development kit (SDK) and vendor details
- Product details
- Version pins
- Local repository mechanics

Check the entry, including its frontmatter. Check references and assets
too, including any diagrams. Ordinary domain language is welcome.
This contributor reference records the prohibited names for review.

**Allowed prohibited terms in assets — none.**

Each nonempty line in the next two blocks is one POSIX extended regular
expression. Search both the relative paths and the individual lines of
each file with `LC_ALL=C`. Rephrase any match, even a homonym. A family
name covers compounds separated by punctuation, so `react` catches
`react-native`.

Read for meaning too. A clean search can miss unlisted spellings and phrases
split across lines. Check ambiguous lowercase aliases and implied dependencies.

### Case-insensitive matches

Use `grep -Ei` for the first block.

```text
(^|[^a-z0-9])(axross|agentskills|amp|ampcode|anthropic|claude|codex|openai|chatgpt|vercel|github|gitlab|bitbucket|git|gh|gitbook|githubusercontent|copilot)([^a-z0-9]|$)
(^|[^a-z0-9])(amplitude|ampli|sentry|snowflake|redshift|redis|postgres|postgresql|mysql|rollbar|bugsnag|honeybadger|statsd|opentelemetry|pino|winston|bunyan|zap|slog|structlog)([^a-z0-9]|$)
(^|[^a-z0-9])(aws|amazon|azure|gcp|google|microsoft|apple|meta|adobe|mozilla|apache|gnu|linux|ubuntu|alpine|unix|windows|android|ios|ipados|macos|mac|iphone|ipad|xcode|swift|kotlin|java|openjdk)([^a-z0-9]|$)
(^|[^a-z0-9])(chrome|chromium|firefox|webkit|safari|lighthouse|devtools|voiceover|talkback|peat|webaim|apca|owasp|dompurify|graphql)([^a-z0-9]|$)
(^|[^a-z0-9])(docker|dockerfile|buildkit|buildx|kubernetes|bash|powershell|zsh|busybox|jq|yq|mikefarah|treemd|rg|ripgrep|grep|shasum|curl|sed)([^a-z0-9]|$)
(^|[^a-z0-9])(bun|deno|node\.js|nodejs|node|yaml|entities|npm|npmjs|npx|pnpm|yarn|unpkg|python[23]?|pip|pyyaml|rust|rustls|tokio|cargo|go\.dev|golang|javascript|typescript|ecmascript|commonjs|jsx|tsx)([^a-z0-9]|$)
(^|[^a-z0-9])(markdownlint|markdownlint-cli2|markdown-it|markdownit|micromark|parse5|argparse|linkify-it|mdurl|punycode|spdx|uc\.micro|undici|glob|prettier|eslint|okf|open-knowledge-format)([^a-z0-9]|$)
(^|[^a-z0-9])(expo|eas|adb|xcrun|simctl|logcat|metro|hermes|flutter|unity|unreal|react|reactcommon|reactjs|reactnative|reanimated|rngh|unistyles|flatlist|flashlist|legendlist|securestore|asyncstorage|nativewind)([^a-z0-9]|$)
(^|[^a-z0-9])(next\.js|nextjs|turbopack|tanstack|redux|zustand|zod|valibot|arktype|shadcn|radix|clsx|sass|vue|svelte|angular|lit|preact|qwik|solid|solidjs|marko)([^a-z0-9]|$)
(^|[^a-z0-9])(webpack|babel|swc|vite|rolldown|rollup|unbuild|esbuild|chai|jest[0-9]*|jestjs|vitest|jsdom|happy-dom|msw|playwright|cypress|detox|maestro|webdriverio|istanbul|v8|tinybench|memfs|std-env|pretty-format|sinonjs|testing-library|madrus)([^a-z0-9]|$)
(^|[^a-z0-9])(figma|excalidraw|draw\.io|mermaid|balsamiq|miro|polypane|slickplan|uxpin|atlassian|basecamp|shopify|polaris|carbon|divio|bugzilla|logrocket|intercom|perforce|productplan|cucumber|gherkin|arc42|ixdf|baymard|svpg)([^a-z0-9]|$)
(^|[^a-z0-9])(arial|avenir|helvetica|menlo|consolas|roboto|segoe|blinkmacsystemfont|jetbrains|inter|opentype|sf mono|dynamic island)([^a-z0-9]|$)
(^|[^a-z0-9])(agile alliance|a list apart|designary|cieden|cloud four|decode\.agency|gov\.uk|accessguide|adaptive us|altexsoft|govwebworks|industrial empathy|nielsen norman|nngroup|pixelfridge|product talk|smashing magazine|oxford learner|practical typography|laws of ux|software mansion|swmansion|wikipedia|istqb|nasa)([^a-z0-9]|$)
(^|[^a-z0-9])(ec2|sqlite|epistates|burntsushi|pwsh|bsd|taskstop|http v2 api|app store connect|web vitals|visual studio code|app store|play store|mdn|hig|jvm|ndk|os x|lsof|git-lfs|watchman|pytest|unittest|djankies|tsc|junit|jsdoc|tsdoc|js-yaml|edge-runtime|vs code|standard schema|standardschema|css[ -]modules|app router|pages router|material design|dynamic type|testing library)([^a-z0-9]|$)
(^|[^a-z0-9])(open knowledge format|living-project-documentation-checks|agent-skill-markdownlint|session replay|browser sdk|web platform dx|vercel cron jobs|web features explorer|conventional commits|design sprint kit|interaction design foundation|shape up|c4 model|oxfordlearnersdictionaries)([^a-z0-9]|$)
(^|[^a-z0-9])(agilealliance|alistapart|cloudfour|adaptiveus|industrialempathy|producttalk|smashingmagazine|practicaltypography|lawsofux|commonmark|apcaeasyintro|withgoogle|jqlang|unistyl\.es|pub\.dev|web\.dev|sep\.com|c4model|server-only|client-only|datatracker|rfc editor|ietf|instrumentation explorer|taxonomy api|dsar api|mapping api|privacy api|wireframe kit|carbondesignsystem|material\.io|conventionalcommits|open graph|agent skills cli|skills cli)([^a-z0-9]|$)
(^|[^a-z0-9])(twitter|facebook|opengraph|getsentry|pixelphone|o200k_base|software-mansion|nodeca|apcacontrast|rfc-editor|web-features-explorer|web-platform-dx|designtokens[.]org|shapeup|sre-book)([^a-z0-9]|$)
(^|[^a-z0-9])(nextconfig|nextrequest|nextresponse|nextjest|next-router-prefetch|nexturl|reactcompiler|zodresolver|createvitest|startvitest|viteenvironment|vitemodulerunner|ampsessionid|ampdeviceid|amptimestamp)([^a-z0-9]|$)
["']next["']|[.]next([^a-z0-9]|$)
(^|[^a-z0-9])(@next/|next/|next-specific|next-devtools|node:|node_modules|go test|go\.mod|yaml@|entities@|@types/|@sinonjs/)
(^|[^a-z0-9])(v[0-9]+([.][0-9x]+)*|[0-9]+[.][0-9]+[.][0-9]+|[a-f0-9]{40,64})([^a-z0-9]|$)
(@|==|version[ :=]+|release[ :=]+|pin[ :=]+)(latest|[~^><=]*[0-9]+)
[.]agents/|[.]claude/|[.]codex/|[.]github/|skills-lock[.]json|agents[.]md|claude[.]md|review[.]md|ai-agent|loop-engineering|merge-checks|read-head[.]sh|format:check|github_token|when_to_use|user-invocable|skill-markdownlint
https?://|[a-z0-9_-]+@[a-f0-9]{7,40}|(^|[^a-z0-9])@[a-z0-9_-]+/[a-z0-9_-]+
```

### Case-sensitive matches

Use `grep -E` for the second block.

```text
(^|[^A-Za-z0-9])(Circus|Haste|Pixel|Next|Edge|Go|Baseline|Experiment|KV|Logs SDK)([^A-Za-z0-9]|$)
```

### Inventory audit

**How-to for inventory amendments.** The inventory must cover every product
and vendor name in `skills/` at `42795d6`, including all framework names.
Candidate extraction alone cannot prove completeness. Repeat this comparison
for each amendment:

1. Enumerate the 416 blobs with `git ls-tree -rl 42795d6 skills/`.
   Read each with `git show 42795d6:<path>`. Expect 3,180,067 bytes across
   the full tree, including these sources:
   - Scripts and examples
   - Manifests and lockfiles
   - The wireframe kit
2. Collect candidates from each of these groups:
   - Capitalized and mixed-case tokens
   - Acronyms and code spans
   - Import and package names
   - Identifiers and paths
   - Version forms
3. Extract the host from the first capture group of `https?://([\w.-]+)`
   in JavaScript. For POSIX extended regular expressions, use
   `https?://([[:alnum:]_.-]+)` with `LC_ALL=C`. Expect 126 distinct hosts.
   Collect owner and package segments from URLs too.
4. Inspect the surrounding text for names a token search can miss:
   - Aliases and lowercase names
   - Font names
   - Metadata keys
   - Names in attribution
5. Test each candidate separately. A URL or another match on the same
   line can hide a missing name.

## Phase 2 catalog

Only P11 ships an asset. Its `assets/components.md` uses plain-text diagrams
to illustrate the following low-fidelity elements and states:

- Controls
- Groups and lists
- Empty and busy states
- Error states

The IDs in the last column refer to the exact names in the catalog.
Each row assigns one soul skill to one Phase 2 child task:

| Phase 2 child | Soul skill                  | Complexity | Perspective, scope and convictions                                                                                                                                                                                                                                                           | Where to stop                                                                                          |
| ------------- | --------------------------- | ---------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| P01           | `technical-grilling-soul`   | high       | Investigate uncertainty before asking. Seek the fact that could overturn your premise because a confident question can smuggle in a false choice. Press the decision owner on the remaining tradeoff and what would change their answer.                                                     | P02 owns the promise after the choice. P07 weighs evidence for a completed change.                     |
| P02           | `product-intent-soul`       | medium     | Define the change through the beneficiary. Describe observable success and the cost of failure because a proposed mechanism can survive even when it solves the wrong problem. Name what stays unchanged.                                                                                    | P01 resolves unknowns. P07 judges proof. P09 maintains current knowledge.                              |
| P03           | `responsible-delivery-soul` | high       | Carry a change across actors and interruptions. Keep authority attached to the actual effect and work attached to its revision because a handoff can lose both. Reconcile an uncertain outcome before repeating a consequential act.                                                         | P06 judges the change. P07 judges proof. P03 owns whether to proceed.                                  |
| P04           | `maintainable-code-soul`    | medium     | Design for the next change. Group decisions that vary together and preserve callers’ promises because a tidy abstraction can force unrelated edits. Let a real second need expose the right seam.                                                                                            | P03 owns delivery. P12 owns the special case of view state.                                            |
| P05           | `trust-boundaries-soul`     | high       | Follow data and authority across trust boundaries. Check permission where the effect happens because a valid shape says nothing about entitlement. Limit what crosses because downstream copies outlive the original decision.                                                               | P03 owns delegated authority for work. P10 chooses useful observations within the disclosure boundary. |
| P06           | `code-review-soul`          | medium     | Challenge a change from the affected caller’s side. Trace a reachable failure and rank it by harm because speculation and taste compete with actionable defects. Seek disconfirming evidence before reporting.                                                                               | P04 owns design principles. P07 owns confidence in checks.                                             |
| P07           | `verification-soul`         | medium     | Calibrate claims to evidence. Ask which plausible failure would pass the check because success can conceal an unexercised path. State the unobserved remainder and its consequence.                                                                                                          | P08 designs repeatable tests. P06 weighs defects.                                                      |
| P08           | `behavioral-testing-soul`   | high       | Design tests around observable promises. Isolate the smallest behavior that can fail for the right reason and cross real boundaries when the risk lies between parts. Control incidental variation because unreliable signals teach people to ignore failures.                               | P07 judges sufficiency across all evidence. P10 studies deployed behavior.                             |
| P09           | `technical-writing-soul`    | medium     | Help a reader make a decision and find the answer again. Lead with the answer, keep the caveat beside it and give changing facts one home because detached qualifications and stale copies mislead.                                                                                          | P02 defines future outcomes. P14 owns the effect of guidance on an agent.                              |
| P10           | `observability-soul`        | medium     | Choose signals for operational and product questions. Preserve enough context to distinguish causes and count a meaningful outcome once because duplicate or ambiguous events distort decisions. Collect only what the question warrants.                                                    | P05 owns permission and disclosure. P07 judges claims about a particular change.                       |
| P11           | `wireframe-soul`            | medium     | Explore task flow and information hierarchy. Use realistic content, failure branches and cheap alternatives because polish can hide a missing decision and make it harder to change.                                                                                                         | P13 owns visual treatment. P12 owns construction.                                                      |
| P12           | `declarative-ui-soul`       | high       | Treat UI as a function of state. Compose around independent reasons to change, pass explicit inputs and events, and keep state near the readers that must agree because copies drift and broad ownership widens re-rendering. Let parents place children while children own their internals. | P11 owns task order. P13 owns perception and feedback. P15 owns remote truth.                          |
| P13           | `accessible-interface-soul` | medium     | Make hierarchy and interaction states perceptible across abilities, input methods and display conditions. Repeat meaning through independent cues because a single cue can disappear. Preserve focus and feedback when the surface changes.                                                  | P11 owns the path through the task. P12 owns component interfaces.                                     |
| P14           | `agent-guidance-soul`       | medium     | Shape how agents find and apply judgment. Name the decision that calls for guidance and reveal detail when it matters because irrelevant instructions crowd out useful context. Distinguish availability from use by looking for changed behavior.                                           | P09 owns general prose. P07 owns evidence quality. P03 owns actor handoffs.                            |
| P15           | `remote-state-soul`         | medium     | Reason about local views of remote facts. Include every identity dimension that changes the answer because shared copies can leak across contexts. Reconcile optimistic changes with authoritative outcomes because replies can arrive out of order.                                         | P12 owns local view state. P05 owns access control.                                                    |

## Migration record

Each P number in the disposition column identifies the child that reads
the source at `42795d6` and the target soul skill in the catalog. Use the
pinned source even if another child has already removed the directory.

A rebuild keeps the perspective. A merger combines it with a shared
perspective. An extraction keeps only the named idea. Outright retirement
keeps nothing.

C3 alone deletes the 14 retired sources, including those that supply ideas
to other children. The Phase 2 children delete the other 20. Only the child
in the last column deletes the corresponding source under `skills/`:

| Source                                   | Disposition                                                                                | Delete |
| ---------------------------------------- | ------------------------------------------------------------------------------------------ | ------ |
| `agent-skill-authoring`                  | rebuilt as P14                                                                             | P14    |
| `agent-skill-management`                 | merged into P14                                                                            | P14    |
| `amplitude-instrumentation`              | extracted into P10 — meaningful events, identity and double counting                       | C3     |
| `application-security`                   | rebuilt as P05                                                                             | P05    |
| `code-maintainability`                   | rebuilt as P04                                                                             | P04    |
| `code-review`                            | rebuilt as P06                                                                             | P06    |
| `conventional-commits`                   | retired outright                                                                           | C3     |
| `dockerfile-authoring`                   | extracted into P07 — verify the delivered artifact in its actual starting conditions       | C3     |
| `effective-data-querying`                | merged into P01                                                                            | P01    |
| `end-to-end-testing`                     | merged into P08                                                                            | P08    |
| `expo-app-development`                   | retired outright                                                                           | C3     |
| `github-actions-workflow-authoring`      | extracted into P07 — conditions can skip the very work a success appears to attest         | C3     |
| `github-operation`                       | extracted into P03 — verify actor, intended effect and actual outcome before retrying      | P03    |
| `high-fidelity-ui-design`                | rebuilt as P13                                                                             | P13    |
| `jest-testing`                           | retired outright                                                                           | C3     |
| `living-project-documentation`           | merged into P09                                                                            | P09    |
| `loop-engineering`                       | rebuilt as P03                                                                             | P03    |
| `multiagent-orchestration`               | merged into P03                                                                            | P03    |
| `next-app-development`                   | extracted into P15 — scope shared cached answers to their audience                         | C3     |
| `product-requirement-document-authoring` | rebuilt as P02                                                                             | P02    |
| `professional-behavior`                  | extracted into P01 — investigate facts, then challenge unresolved choices                  | P01    |
| `quality-assurance`                      | rebuilt as P07                                                                             | P07    |
| `react-component-development`            | extracted into P12 — separation, composition, input flow, state ownership and update reach | C3     |
| `react-component-styling`                | extracted into P12 — separate outer placement from internal appearance                     | C3     |
| `sentry-instrumentation`                 | extracted into P10 — useful diagnostic context within consent                              | C3     |
| `shell-script-authoring`                 | extracted into P04 — preserve the caller’s failure contract across layers                  | C3     |
| `software-development`                   | merged into P04                                                                            | P04    |
| `software-instrumentation`               | rebuilt as P10                                                                             | P10    |
| `tanstack-query-development`             | extracted into P15 — cache identity, staleness and reconciliation after writes             | C3     |
| `technical-document-authoring`           | rebuilt as P09                                                                             | P09    |
| `unit-testing`                           | rebuilt as P08                                                                             | P08    |
| `vitest-testing`                         | retired outright                                                                           | C3     |
| `wireframe-design`                       | rebuilt as P11                                                                             | P11    |
| `zod-schema`                             | extracted into P05 — validate at entry and distinguish parsing from authorization          | C3     |
