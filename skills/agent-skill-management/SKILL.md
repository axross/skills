---
name: agent-skill-management
description: Checking which agent skill is active, tracing a source change to its installed copy, and deciding where guidance belongs (instructions, docs, host configuration or a skill). Use when adding, editing, renaming, moving or removing skills, choosing a tier, auditing or writing an agent entry file, diagnosing drift, masking or missing discovery, checking actor-local acquisition, recovering lost text or reporting a defective loaded rule. Authoring owns metadata, development and review own task selection and output assessment, and project policy and host operations own safeguard activation and commands. Covers targeted refresh, lockfiles, safeguard qualification and retention.
user-invocable: false
---

# Agent Skill Management

When you place, change or troubleshoot guidance, trace it from the editable source to the actor who needs it. Derive routine steps from ownership and evidence because fixed walkthroughs age as models improve.

The [tier](#choosing-a-tier) identifies the source. [Local edits](#repository-local-skills) stay in place. [Distributables](#distributable-skills-install-and-refresh) need [drift checks](#lockfile-changes-and-installed-copy-drift) before overwrite and a refresh. [Verification](#verification) covers both.

For session checks start with [active loading](#discovery-and-active-loading). A matching copy can be masked, and a load can omit text an actor needs. Examples use `skills/` for source and `.claude/skills/` or `.agents/skills/` for the host skill root.

A stale index can hide a rename. A blocked refresh can leave stale text.

**Guidelines:**

- MUST use actual project paths and resolve symlinks for shared installations.
- MUST sync any written skill index per project authoring conventions on addition, rename, move or removal in either tier. Without one, each `description` alone advertises applicability and no index is owed.
- MUST finish tasks touching skills or loading by reporting maintenance as **performed** (source, installed copy or lockfile changed), **skipped** (unneeded, say why) or **blocked** (needed, state obstacle).

The RFC 2119 keywords in this document are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Is the Material a Skill?

**Does the material need to surface unasked during matching work?** Discovery is the one advantage of a skill over a document. Every description competes for space on every task, even when the guidance never applies.

A project's assignee rule, portable assignment checks and host permissions can have three owners.

| The material is…                                                                      | Route it to                                                                                        |
| ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| What the product is, means, does, and is constrained by                               | The project's own living documentation of the product                                              |
| A project-specific obligation for agents alone                                        | The project's agent instructions, such as `AGENTS.md`, or a document they route to                 |
| How human contributors and agents lay out, write, build, operate, and run the project | The project's contributor documentation                                                            |
| An actual personal, host, or environment preference or configured value               | That owner's supported configuration surface and workflow                                          |
| A capability that needs discovery while a matching task or surface is being worked on | Its existing skill owner, or [Choosing a Tier](#choosing-a-tier) below if a new skill is justified |

A host runbook can explain a setting. Copying portable rules into settings creates competing versions.

A layout guide and a layout skill can be equally project-specific. Portability alone cannot decide the need.

**Guidelines:**

- MUST respect explicit project placement policy and the active host's instruction hierarchy.
- MUST decide whether guidance needs discovery before [Choosing a Tier](#choosing-a-tier), even for additions to existing skills.
- MUST split mixed guidance by project scope, intended actor and actual environment dependence before assigning each statement its owner.
- MUST assign each statement by the table, using the supported workflow for actual settings.
- MUST keep reusable procedures with their capability owner, out of project instructions and personal settings.
- MUST NOT create a skill when always-loaded instructions can already route to the material on demand. One line there costs the project's sessions little and other projects' skill listings nothing.
- MUST place an agent-only obligation that only some tasks need as [Agent Entry Files](#agent-entry-files) says, since every session loads the entry file.
- MUST retire a reclassified skill under applicable change gates. Move its content to the owning instructions, documentation or supported configuration. Remove the skill so readers get one answer.

## Choosing a Tier

**Would this work unchanged in another project?** Portability determines whether consumers can share a source.

- **Distributable.** A self-contained skill names no repository-specific file, workflow or layout. Its source lives under `skills/<name>/`.
- **Repository-local.** A project's tailored authoring rules, change loop or diff review policy can encode its process as a capability. Its source lives under the host skill root, such as `.claude/skills/<name>/` or `.agents/skills/<name>/`.

**Guidelines:**

- MUST choose exactly one tier by portability after [establishing the need for a skill](#is-the-material-a-skill) and before writing `SKILL.md`.
- MUST NOT store a repository-local skill under the source directory or manage it with `npx skills`; it never appears in `skills-lock.json`.
- MUST move deliberately when scope changes. A generalized local skill moves to `skills/<name>/` for CLI installation.
- MUST NOT keep copies in both tiers.
- MAY locate a distributable's recorded source in `skills-lock.json`.
- MUST verify ownership before choosing an edit path when the lock entry is missing, even without a lookup. Find a separate source or confirm direct project maintenance in the committed skill root. An incomplete install can also lack an entry.

## Repository-Local Skills

The committed skill root is the only source. Discovery depends on metadata and routes.

**Guidelines:**

- MUST edit and commit `SKILL.md`, `references/` and any `scripts/` under the host's skill root, such as `.claude/skills/<name>/`. No separate source or install applies.
- MUST follow the same authoring standard as other skills under project conventions, including frontmatter, naming, discovery metadata and progressive disclosure.
- MUST rename with `git mv` on the directory and update frontmatter `name` and every old-name reference together so callers can still find it.

## Distributable Skills: Install and Refresh

An install replaces edits to a generated copy. The CLI reads `--skill a,b,c` as one name. A failed match can look like help.

**Guidelines:**

- MUST author under `skills/<name>/` with `SKILL.md` and `references/` together, never directly in the skill root.
- MUST NOT hand-edit an installed copy whose source you own. Edit the source and reinstall.
- MUST [check drift](./references/refresh-and-drift.md#installed-copy-drift-check) before an install can overwrite unexpected edits. Preserve those edits until resolved.
- MUST reinstall after every source edit so committed copies and `skills-lock.json` agree.
- MUST track and commit every installed root (`.claude/skills/<name>/`, `.agents/skills/<name>/` or both) and `skills-lock.json` with the source so a checkout reproduces that state.
- MUST treat `No matching skills found` as an empty result. The CLI lists available skills instead of a summary. Nothing was installed and no lockfile was written.

See [install-and-refresh.md](./references/install-and-refresh.md) for:

- installing or refreshing with the CLI, one name per flag or a wildcard for broad changes
- copy mode without symlinks, the command directory and summary checks
- listing installed skills

## Uninstall or Retire a Distributable Skill

A shared path may serve several hosts.

See [uninstall-or-retire.md](./references/uninstall-or-retire.md) for:

- removing one install or link while preserving source and other readers
- retiring owned source, managed installs, lock entries and catalog listing

## Discovery and Active Loading

Hosts can select a different copy.

See [active-loading.md](./references/active-loading.md) for:

- checking session origin and body, including after refresh
- diagnosing missing discovery, masking or stale text before install changes
- establishing selected source for revision comparisons

## Actor-local Acquisition and Recovery

A parent’s load can leave a worker without text.

See [actor-local-acquisition.md](./references/actor-local-acquisition.md) for:

- checking one actor's full applicable body and references or recovering after truncation or context loss
- separating acquisition from output assessment
- qualifying and separately authorizing safeguards that observe or refuse an actor's mutations

## Proposing a Change to an Installed Skill

A proposal grants no exception.

See [installed-rule-changes.md](./references/installed-rule-changes.md) for:

- tracing a suspected wrong, missing or outdated loaded rule to the owner who can correct it
- choosing a local convention, adopted deviation or upstream proposal
- checking deviation scope and status with optional, exhaustive or absent registers

## Agent Entry Files

Route generic rules so local copies cannot go stale.

See [entry-file-contract.md](./references/entry-file-contract.md) for:

- writing or auditing routing, bootstrap order, comment marker, default branch, merging human and delegation request
- canonical items 2–6 with or without change-loop or orchestration guidance
- adding text to an entry file or trimming one, since every session loads all of it

## Lockfile Changes and Installed-Copy Drift

Locks miss later edits on disk.

See [refresh-and-drift.md](./references/refresh-and-drift.md) for:

- choosing a CLI version or retrying an unresolved install command
- interpreting local paths, content hashes or pins in lock changes
- checking drift before refresh and verifying installed bytes afterward

## Verification

An edit can break a route or leave stale copies.

**Guidelines:**

- MUST inspect the lockfile and verify installed bytes after refresh.
- MUST run the project's documentation checks (format, lint, relative-link integrity) after any skill change — a direct edit or a reinstall — and fix any failure before committing.
- MUST run the relative-link check whenever a skill's files or links moved, since a stale link inside an installed copy fails the same check as the source.
- MUST confirm, after adding, renaming, moving, or removing a skill or a reference file, that discovery metadata and parent routing still resolve to the change — per your skill-authoring conventions, which own those rules — because a tier move changes paths that discovery and routing depend on.
- SHOULD validate a changed skill with the structure validator your skill-authoring conventions ship, if any.
- SHOULD inspect the tracked changes after a refresh (for example, `git diff --stat HEAD`) to confirm the reinstall affected the expected files. The [installed-copy drift check](#lockfile-changes-and-installed-copy-drift) establishes byte-for-byte agreement.
