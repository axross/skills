---
okf_version: "0.3"
title: Skills engineering documentation
description: Engineering decisions and operating procedures for maintaining this skill library.
---

# Documentation

To contribute a change, start with [Development Setup](./operations/development-setup.md)
for the toolchain, then follow [Development Workflow](./operations/development-workflow.md).
For a change to a skill, also follow [Contributing Skills](../CONTRIBUTING.md).
The [glossary](./glossary.md) defines terms used across these guides.

This collection follows Open Knowledge Format (OKF) v0.3. For its bundle
structure and how to maintain the index and glossary, see
`technical-writing`'s topics **OKF v0.3 requirements**, **The index**, and
**The glossary**. Normative requirements follow
[RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Conventions

- [Directory Structure](./conventions/directory-structure.md) locates skill
  sources, installed copies, validators, and agent definitions.
- [Verification Gates](./conventions/verification-gates.md) explains what
  the merge workflow checks and what still needs separate evidence.
- [Skill Portability](./conventions/skill-portability.md) defines the
  boundaries of a distributable skill.
- [Decision Placement](./conventions/decision-placement.md) explains where to
  record a decision made during implementation.

## Operations

- **Make and deliver a change.** Use [Development Setup](./operations/development-setup.md)
  for commands and [Development Workflow](./operations/development-workflow.md)
  for approval, verification, and review.
  [GitHub Delivery](./operations/github-delivery.md) covers tracking issues,
  pull requests, and review evidence.
- **Start or troubleshoot an agent session.** [Agent Sessions](./operations/agent-sessions.md)
  covers startup and telemetry. For a skipped edit repair or
  blocking Stop check, use [Quality Hooks](./operations/quality-hooks.md).
  [Agent Skills](./operations/agent-skills.md) covers installation, discovery,
  loading failures, and adopted exceptions.
- **Choose a host operation or recover interrupted work.** See
  [development responsibilities](./operations/loop-migration.md) for the
  decision owner and recovery route, and
  [Claude Code Execution](./operations/claude-code-execution.md) for Claude
  Code and Codex.
- **Work on the website.** [Website](./operations/website.md) covers the
  commands for `site/`, what a skill page declares, the build check, what the
  install page rests on, and the Cloudflare settings.
- **Run a review or update CI.** [Code Review](./operations/code-review.md)
  covers provider setup, invocation, failure handling, and report requirements.
  [Claude CI Reviewer Controls](./operations/review-automation.md) covers the
  review workflow and its safeguards.
  [CI Actions](./operations/ci-actions.md) covers the workflow lockfile,
  action reference selection and updates, and the weekly Actions Relock.

For installation and the skill catalog, see the [repository README](../README.md).
For past evaluation procedures and study evidence, see the
[archived evaluation index](https://github.com/axross/skills/blob/42795d63d857ea17367a5b28495066107f1db9eb/docs/evaluation/index.md).
