---
name: effective-data-querying
description: Reading only what a task needs from a file or a command's output, by asking `jq`, `yq`, `treemd` or `rg` for the answer instead of printing the whole thing into context. Use before opening a large or unfamiliar file, a Markdown document or documentation tree, or before changing part of a file, and before running a command whose output may be long — `gh`, `git`, a package manager, a test run, `gh api`. XML, HTML and CSV get a search and a ranged read only. Shell script authoring owns quoting and pipelines; application security owns trust in the input. Covers size checks, structured output flags, outlines, sections, search, bounded output, targeted edits, and falling back when a query tool is missing and reporting it.
user-invocable: false
---

# Effective Data Querying

Use this capability whenever you are about to read a file or run a command whose output will enter your context. Most reads need one value, a count, a yes or no, a location or one section, not the whole payload. A query tool runs outside your context: let it read the file or the output, and read back only its answer.

This skill gives the principles, the tool facts you cannot reliably recall, and the rules the author holds with their reasons. It leaves out step-by-step procedure on purpose: how to combine these tools for a given question is reasoning you can do, and a fixed recipe would go stale as tools and models change.

The key words "MUST", "MUST NOT", "SHOULD" and "SHOULD NOT" mark the author's opinionated rules and are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Principles

**Context is paid for twice.** Everything a read prints costs tokens, and material the decision does not need also costs judgment: it competes with the part that matters and can pull a conclusion toward whatever happened to be printed. So before each read, name the question it answers, and ask a tool for that answer. Read whole only when the task needs all of it, or when the content is small enough (a few kilobytes) that reading it costs less than querying it; a small file is also read whole when no route below runs.

- SHOULD answer several questions about one input in one invocation, and MUST NOT launch a tool once per item in a shell loop when the tool can iterate itself. Reason: each invocation parses the input again and costs another turn.

**Know the size before you print.** Check the size of a file or saved output (`wc -c -l`) before printing it, unless it is known to be small. Bytes and lines together tell you what kind of read fits; many bytes on few lines means minified or generated content, where one "line" can be megabytes. A command's default report is written for a person at a terminal; its summary form (`--stat`, `--name-only`) or structured output (`--json`, `--format`, `--porcelain`) usually holds the answer in a fraction of the bytes.

- MUST bound what a query prints in bytes as well as lines (`head -c`, truncating long strings inside the query) unless the answer is known to be small. Reason: a line bound does nothing against one compact or minified line.
- MUST treat a capped, limited or truncated result as partial, and widen it when the task is exhaustive or judges the full content. Reason: a bound that silently becomes "all there is" turns a saving into a wrong answer.

**Absence is a claim that needs proof.** Empty output can mean "no match", "wrong path", "tool missing" or "error on stderr you discarded".

- MUST NOT read absence from empty output or `null`; test presence with an exit status (`rg -q`, `treemd -s … > /dev/null`) or a predicate (`has("key")` in jq), with stderr kept visible so that an error is not read as absence. The exception is a tool whose reference names empty output as its only test, as [markdown.md](./references/markdown.md) does for a treemd frontmatter field. Reason: each tool fails silently in its own way, and the references list those ways.

**Fidelity outranks savings.** Some material must arrive whole.

- MUST read in full a document whose rules you are to follow — an agent instruction file, a skill, a reference its routing selects — as the skill-selection and instruction-acquisition practice decides which material applies, querying it only to find where that material starts. Reason: a rule you never saw is a rule you break.
- MUST NOT truncate or filter a body, description or file that a later write-back, stored-body or plan-identity comparison, or byte comparison depends on; read it in full, or save both sides to files and compare them with `cmp` or `shasum`. Reason: a filtered read written back loses content, and a filtered comparison proves nothing.

**A tool is available only when it runs where the query runs.**

- MUST run the tool's version command (`jq --version`, `yq --version`, `rg --version`, `treemd --version`) once per tool and shell, in the shell that will run the query, before relying on it; for `yq`, the output must name mikefarah. Reason: `command -v` is not enough — a version manager's shim exists even when no version is configured for the directory, and a host can provide a tool, such as a bundled `rg`, as a function of its own top-level shell that scripts, `bash -c` and `xargs` cannot see.
- SHOULD fall back down the route row below when a tool does not run.
- MUST NOT install a missing tool yourself, mid-task or because a report suggested it; leave installation to the human and to the machine's or project's rules for installing tools. Reason: installing changes the machine, which is not a side effect of reading a file.

## Telling the human what a missing tool cost

A fallback's extra cost recurs in every later session on that machine, and the human cannot see it unless told. Two tests apply, for different reasons: the version command decides whether to use a tool now; whether your own shell — the one your commands run in by default — finds the command at all decides whether the tool is missing rather than misconfigured.

- MUST report, once per task, in the completion report and not mid-task, each query tool (`jq`, `yq`, `treemd`, `rg`) that your own shell does not find (`command -v` prints nothing, or `Get-Command` finds nothing on PowerShell) when the task used a fallback for it. Reason: the human decides whether to install, and needs to know the cost to decide.
- MUST name in that report the tool and the fallback used, and give the bytes the fallback put into context against the size of the answer it needed, labelled as an estimate and as an upper bound on what the tool could have saved, or say that it cannot be estimated. Note those byte counts when you fall back. Reason: an unmeasured percentage would be invented.
- MUST, as a delegated actor that fell back, say so in your handback; and MUST, as the actor that reports to the human, carry each such handback into that one report.
- A tool that is found but fails its version check, a `yq` that is not mikefarah's, a tool your own shell finds but a sub-shell such as `bash -c` or `xargs` cannot see, or a fallback taken because the environment forbids running the tool owes no report. Reason: this rule reports a tool that is not installed; a command that is found but does not run is an environment fault this rule does not cover, and the machine's or project's own rules, where they exist, decide whether to report it.

## Choosing a route

Match the route to what you were about to read, and use the first tool in its row that runs.

| About to read                               | Use when it runs                                                                      | Otherwise                                                     |
| ------------------------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| JSON, JSON Lines, an API response           | `jq`                                                                                  | a search with `rg` or `grep`, then a ranged read              |
| YAML or TOML                                | `yq` (mikefarah)                                                                      | a ranged read, located with a search                          |
| A Markdown document or documentation tree   | `treemd`                                                                              | a frontmatter or heading search with `rg`, then a ranged read |
| Files in a tree, to find where something is | `rg`                                                                                  | `git grep`; `grep -rIn` with exclusions                       |
| Any other format (XML, HTML, CSV, …)        | `rg` to locate, then a ranged read                                                    | `grep -n`, then a ranged read                                 |
| A report from `gh`, `git`, `npm`, …         | the command's own summary form, structured output and selection                       | —                                                             |
| A directory tree or file listing            | a count first (`git ls-files \| wc -l`), then a capped list                           | `find` with `-maxdepth`                                       |
| A long log, test run, build or CI output    | save it to a file, then search, tail or count it                                      | —                                                             |
| A file, in order to change part of it       | the owning tool's command, or `yq -i` if its diff preview changes only the edited key | a text edit of a range located with a search or outline       |

## Map

### Reading and changing files

See [reading-files.md](./references/reading-files.md) for:

- reading a range with `sed -n` or a host read tool's offset and limit, and bounding minified lines with `head -c` or `cut -c`
- lockfiles, dumps and logs, and the shape probe before an extraction
- changing one value with the owning tool (`npm pkg set`, `yq -i`, jq through a temporary file) or a located text edit, and checking the diff rather than the file

### Command output

See [command-output.md](./references/command-output.md) for:

- measured byte savings of `gh`, `git` and `npm` summary forms and field selection, and that `gh --jq` takes none of jq's options (`--arg`, `-n`, `-e`) and lacks built-ins such as `keys_unsorted`
- filtering at the source (API parameters, `--limit`), an explicit limit on list commands, and saving a slow, paid or rate-limited command's output once to scratch
- exit-status answers, capped listings, and saving test, build and CI logs to a file before querying them

### Searching a tree

See [searching.md](./references/searching.md) for:

- `rg -l`, `-c`, `-q` before matching lines, and `-M` or a bounded `-o` regex against minified lines
- what rg skips by default (`.github/` and other dot-directories, ignored files, symlinked directories without `-L`), and the `git grep` and `grep` fallbacks with their own limits
- re-testing a text pre-filter in a structured query

### jq

See [jq.md](./references/jq.md) for:

- a bounded shape probe, the jq 1.7 built-in floor, `--arg` versus `--argjson`, and `jq -e` exiting 4 on empty output
- why only `-n` with `inputs` and `limit` or `first` stops a JSON Lines run early, since `| head` depends on SIGPIPE handling
- `--stream` for memory, and editing JSON through a temporary file

### yq

See [yq.md](./references/yq.md) for:

- `-o=json -I0` for lists and mappings, and `null` printed with exit 0 for a missing key
- multi-document files, stderr warnings, and the unrelated lines an in-place edit reformats

### Markdown

See [markdown.md](./references/markdown.md) for:

- a documentation tree's map from frontmatter `description`, an outline with line ranges, and one section by title, `#anchor` or search hit
- table rows, links, frontmatter fields and code blocks with `treemd -q`, and its substring and duplicate-heading traps
- the `rg` fallbacks for outlines and frontmatter, and where they miss
