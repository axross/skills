---
name: effective-data-querying
description: Reading only what a task needs from a file or a command's output, by asking `jq`, `yq`, `treemd` or `rg` for the answer instead of printing the whole thing into context. Use before opening a large or unfamiliar file, a Markdown document or documentation tree, and before running a command whose output may be long — `gh`, `git`, a package manager, a test run, `gh api`. XML, HTML and CSV get a search and a ranged read only. Shell script authoring owns quoting and pipelines; application security owns trust in the input. Covers size checks, structured output flags, outlines, sections, search, bounded output and targeted edits.
user-invocable: false
---

# Effective Data Querying

Use this capability whenever you are about to read a file or run a command whose output will enter your context. Most reads need one small answer, not the whole payload. A query tool runs outside your context: let it read the file or the output, and read back only its answer.

This skill holds principles, tool facts and rules with their reasons. Other combinations of these tools are yours to work out, since recipes go stale as tools and models change.

"MUST", "MUST NOT", "SHOULD" and "SHOULD NOT" follow [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Principles

### Name the question before each read

Everything printed costs tokens, and what you do not need also competes for judgment. When the answer is a value, a count, a presence check, a location or one part of a document, ask a tool for it. Read the whole content only when the task needs all of it, such as reviewing every line of a short file, or when it is small: below a few kilobytes, reading costs fewer tokens and turns than querying.

- SHOULD filter where the data is produced (an API query parameter, `--limit`, a field list), and save the output of a slow, paid or rate-limited command once to a file in a temporary or scratch directory, not the repository, then query the file as often as needed.
- SHOULD answer several questions about one input in one invocation, since each invocation parses it again.
- MUST NOT launch a tool once per item in a shell loop when the tool can iterate itself, since the loop pays a process start per item.

### Know the size before you print

A command's default report is written for a person and often costs many times its summary.

- MUST check the size of a file or saved output before printing it, unless it is known to be small (`wc -c -l`), and choose a query or a ranged read when it is not.
- MUST ask a command whose output is not known to be small for a summary form (`--stat`, `--name-only`) or machine-readable output (`--json`, `--format`, `--porcelain`) and select from it, rather than printing its human-oriented report.
- MUST bound what a query prints in bytes as well as lines (`head -c`, truncating long strings inside the query) unless the answer is known to be small: one minified or compact line can be megabytes.
- MUST treat a capped, limited or truncated result as partial, and widen it when the task is exhaustive or judges full content.

### Absence needs proof

Empty output can also mean a wrong path, a missing tool or a discarded error.

- MUST NOT read absence from empty output or `null`; test presence with an exit status (`rg -q`, `treemd -s … > /dev/null`) or a predicate (`has("key")` in jq), keeping stderr visible so that an error is not read as absence, unless the tool's reference names empty output as its only test.

### Fidelity outranks savings

A rule you never saw is a rule you break, and a filtered copy written back loses content.

- MUST read in full a document whose rules you are to follow — an agent instruction file, a skill, a reference its routing selects — as the skill-selection and instruction-acquisition practice decides which material applies, querying it only to find where that material starts.
- MUST NOT truncate or filter out part of a body, description or file that a later write-back, stored-body or plan-identity comparison, or byte comparison depends on, since the owning skill's fidelity rules govern it; read it in full, or save both sides to files and compare them with `cmp` or `shasum` without printing them.

## Choosing a route

In the row for what you are about to read, use the first tool that runs.

| About to read                      | Use when it runs                                      | Otherwise                                         |
| ---------------------------------- | ----------------------------------------------------- | ------------------------------------------------- |
| JSON, JSON Lines, an API response  | `jq`                                                  | a search with `rg` or `grep`, then a ranged read  |
| YAML or TOML                       | `yq` (mikefarah)                                      | a ranged read, located with a search              |
| A Markdown document or tree        | `treemd`                                              | `rg` for frontmatter or headings, then a range    |
| A file tree, to locate something   | `rg`                                                  | `git grep`; `grep -rIn` with exclusions           |
| Other formats (XML, HTML, CSV, …)  | `rg` to locate, then a ranged read                    | `grep -n`, then a ranged read                     |
| A `gh`, `git`, `npm`, … report     | its own summary form, structured output and selection | —                                                 |
| A directory tree or file listing   | a count (`git ls-files \| wc -l`), then a capped list | `find` with `-maxdepth`                           |
| Long log, test, build or CI output | save it to a file, then search, tail or count it      | —                                                 |
| A file, to change part of it       | owning tool; `yq -i` if its diff shows only that key  | a text edit of a range found by search or outline |

- MUST run the tool's version command (`jq --version`, `yq --version`, `rg --version`, `treemd --version`) once per tool and shell, in the shell that will run the query, before relying on it: it must succeed, and for `yq` name mikefarah. `command -v` is not enough: a version manager's shim exists even when no version is configured for the current directory, and a host can provide a tool, such as a bundled `rg`, as a function of its own top-level shell that scripts, `bash -c` and `xargs` cannot see.
- SHOULD fall back down the row when a tool does not run, and read a file whole only when it is small and no route is left.
- MUST NOT install a missing tool yourself, mid-task or because a report suggested it: that changes the machine, so its human and install rules decide.
- MUST report once per task, in the completion report and not mid-task, each of `jq`, `yq`, `treemd` and `rg` that your own shell does not find (`command -v`, or `Get-Command` in PowerShell, finds nothing) and the task used a fallback for. The cost recurs every session, and the human cannot see it otherwise. MUST name the fallback, and estimate as an upper bound what the tool could have saved: the bytes the fallback printed, noted as you fall back, against the answer's size, or say it cannot be estimated; never invent a percentage.
- MUST put that in your handback as a delegated actor, and MUST carry each such handback into the one report as the actor reporting to the human.
- Owe no report for a tool that is found but does not run, another program named `yq`, a tool only a sub-shell cannot see, or one the environment forbids: these are environment faults, which the machine's or project's own rules cover.

## Map

### Reading files

See [reading-files.md](./references/reading-files.md) for:

- a large file, lockfile, dump or log: `sed -n` ranges, byte bounds for minified lines, and a shape probe before extraction

### Command output

See [command-output.md](./references/command-output.md) for:

- summary forms and field selection of `gh`, `git` and `npm`, and what `gh --jq` accepts
- exit-status answers, capped listings, test, build and CI logs saved once, and text-only output

### Searching

See [searching.md](./references/searching.md) for:

- `rg -l`, `-c` or `-q` before any matching line, then `-M`, a bounded `-o` regex and `-m`
- `--hidden -g '!.git'` for an exhaustive search, since the default skips `.github/`; the `git grep` and `grep` fallbacks, and handing files to a structured query

### Editing

See [editing.md](./references/editing.md) for:

- changing one value with the owning tool, `yq -i` or jq, previewing the diff, and locating lines before a text edit

### Markdown

See [markdown.md](./references/markdown.md) for:

- which document in a tree answers a question, from frontmatter `description`; an outline with line ranges; one section by title, `#anchor` or search hit
- table rows, links, frontmatter fields, presence and code blocks, duplicate titles and substring matches, where `treemd` returns the first or several, and the `rg` fallbacks

### jq

See [jq.md](./references/jq.md) for:

- a bounded probe, value, count and presence queries, keeping to jq 1.7 built-ins, `--arg`, `@tsv`, and `jq -e` exiting 4 on no output
- stopping a JSON Lines run early, which only `-n` with `inputs` and `limit` or `first` does reliably

### yq

See [yq.md](./references/yq.md) for:

- telling mikefarah's `yq` from the other `yq`; `-o=json -I0` for structural answers, since comments travel with keys and TOML cannot print a list; `null` with exit 0 for a missing key, and multi-document files
- why `--front-matter=extract` misreads Markdown
