# skills

An opinionated library of 20 [Agent Skills](https://agentskills.io/home) for
coding agents. Each skill gives the agent ways to make a class of decisions,
with examples and tools where they help. This repository ships the same
skill sources for Claude Code, Codex, and other supported agents.

## Getting started

Use the [skills CLI](https://github.com/vercel-labs/skills) from your project
directory. This command installs `code-review` for Codex.

```bash
npx skills add axross/skills --agent codex --skill code-review
```

Use another ID, such as `claude-code`, to target a different host.
The CLI's [supported agents](https://github.com/vercel-labs/skills/blob/main/docs/agents.md)
reference lists the IDs and installation locations.

Browse the [catalog](#skill-catalog) or ask the CLI to list the available skills
before installing.

```bash
npx skills add axross/skills --list
```

Use `'*'` for both selectors to install the whole catalog for every agent.

```bash
npx skills add axross/skills --agent '*' --skill '*'
```

Add `--copy` to install files in place of symlinks. See the CLI's
[command reference](https://github.com/vercel-labs/skills/blob/main/docs/commands.md#skills-add)
for other installation options.

Hosts use the available skill descriptions to choose which bodies to load.
If a skill must govern a task, name when to use it in your agent instructions.
For example, this repository's [working agreement](./AGENTS.md) routes changes
through `goal-driven-development` and assigns checkpoint work through
`multiagent-orchestration`. [Development Workflow](./docs/operations/development-workflow.md)
owns the repository's approval, verification, and review gates.

## Skill catalog

Start with the decision you need to make. Each entry opens the source of
an installable skill.

### Investigating and communicating

Use these skills when you need evidence, a human decision, or a clear handoff.

#### [`technical-grilling`](./skills/technical-grilling/SKILL.md)

Investigate uncertain claims, distinguish facts from decisions, and design
questions that surface the human's constraints. Get independent scrutiny
before relying on a plan or other substantive deliverable.

#### [`adaptive-communication`](./skills/adaptive-communication/SKILL.md)

Deliver decision questions and reports in a form the reader can use. Recover
unanswered questions, confirm decisions, and explain results at the right level
of detail.

#### [`effective-data-querying`](./skills/effective-data-querying/SKILL.md)

Extract the value, section, count, or evidence a task needs from files and
command output. Choose a bounded query and recognize when a fallback or fuller
read is necessary.

### Delivering a change

Choose the skill for the work in front of you, from defining success and
assigning work to implementing and recording a change.

#### [`goal-driven-development`](./skills/goal-driven-development/SKILL.md)

Define success, identify the evidence that justifies advancing, and recover
interrupted work. Use the project's workflow for its concrete gates and
handoffs. If a long Claude Code session needs tuning, see
[Agent Sessions](./docs/operations/agent-sessions.md#recommended-environment-variables).

#### [`multiagent-orchestration`](./skills/multiagent-orchestration/SKILL.md)

Choose an eligible investigator, implementer, or independent reviewer. Give
each actor the right material and authority, then verify its handoff.

#### [`work-coordination`](./skills/work-coordination/SKILL.md)

Keep one conversation coordinating a repository or topic while separate
sessions own the work. Track what is outstanding, relay results with their
review history, and leave every approval to the user.

#### [`software-development`](./skills/software-development/SKILL.md)

Follow the project's documented commands, keep a change focused, and verify
preserved behavior and the output readers or callers actually get.

#### [`github-operation`](./skills/github-operation/SKILL.md)

Write commit messages and pull request titles to the repository's own rules.
Choose a permitted GitHub channel, verify the target and stored result, and
recover an incomplete or uncertain issue, pull-request, or review operation.

### Reviewing and testing

To choose a test, start with the behavior you need to observe. To review a
change, start with the evidence that supports its claims.

#### [`code-review`](./skills/code-review/SKILL.md)

Review the actual change for correctness, maintainability, security, and
coverage. Test suspected defects and report findings with precise evidence
and remedies.

#### [`quality-assurance`](./skills/quality-assurance/SKILL.md)

Decide whether verification distinguishes success from likely failure. Check
artifacts, manual observations, and the CI steps that actually ran.

#### [`unit-testing`](./skills/unit-testing/SKILL.md)

Test caller-visible behavior with focused assertions, fixtures, and fakes.
Cover regressions without tying tests to private implementation details.

#### [`end-to-end-testing`](./skills/end-to-end-testing/SKILL.md)

Exercise user journeys or client workflows against a real build, using stable
locators, meaningful assertions, and deterministic test data.

### Designing and implementing software

Choose by the decision you own, from interface intent to component behavior,
security boundaries, or operational signals.

#### [`interface-design`](./skills/interface-design/SKILL.md)

Work from flows and wireframes to production interface design. Use realistic
labels, explicit states, layout comparisons, and accessibility constraints
to make design choices testable.

#### [`declarative-component-ui`](./skills/declarative-component-ui/SKILL.md)

Implement declarative web or native components, styles, navigation, and
data-backed views. Preserve displayed state and freshness as users interact.

#### [`code-maintainability`](./skills/code-maintainability/SKILL.md)

Keep code easy to change by giving rules clear owners, controlling
dependencies and complexity, and making failures visible in application code
and scripts.

#### [`application-security`](./skills/application-security/SKILL.md)

Write and review secure application boundaries, including validation,
authorization, injection prevention, data exposure, and dependency trust.

#### [`software-instrumentation`](./skills/software-instrumentation/SKILL.md)

Choose telemetry that answers operational questions. Design events, logs,
metrics, and error reports that preserve meaningful context and respect data
boundaries.

### Writing documentation and authoring skills

Choose the guidance for the artifact you maintain, whether it is a document,
a skill definition, or a skill installation.

#### [`technical-writing`](./skills/technical-writing/SKILL.md)

Write and review software documents, turn a need into a scoped plan or
specification with observable acceptance criteria and a verification
strategy, and maintain engineering collections. Use its guidance on subject
placement, reader routes, and Open Knowledge Format (OKF) to keep a
collection useful as the project changes.

#### [`agent-skill-authoring`](./skills/agent-skill-authoring/SKILL.md)

Write portable skill bodies, descriptions, and references. Audit boundaries,
validate structure, and design evaluations that distinguish adoption evidence
from synthetic checks. For the distributed Markdown checks, use its
consumer setup guidance.

#### [`agent-skill-management`](./skills/agent-skill-management/SKILL.md)

Choose where a skill belongs, install and refresh it, and diagnose which copy
an agent actually loads. Recover missing material and distinguish a repository
exception from a change to the skill.

## Development

Install dependencies with `npm install`, or use `npm ci` to reproduce the
committed lockfile. Run `npm run format:check` to check the Prettier merge
gate and `npm run format` to apply formatting.

- [Development Setup](./docs/operations/development-setup.md) covers the
  toolchain and commands.
- [Development Workflow](./docs/operations/development-workflow.md) covers
  approval, verification, review, and the repository's naming conventions
  for commits and pull requests.
- [Contributing Skills](./CONTRIBUTING.md) covers what a skill change must
  follow and check here.
- [Agent Skills](./docs/operations/agent-skills.md) covers working with source
  and installed copies.
- [Documentation](./docs/index.md) indexes the repository's conventions and
  operating guides.

## License

The skills and everything else in this repository are available under the
[MIT License](./LICENSE).
