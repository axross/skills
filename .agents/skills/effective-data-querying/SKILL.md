---
name: effective-data-querying
description: Reading only what a task needs from a file or a command's output, by asking `jq`, `yq`, `treemd` or `rg` for the answer instead of printing the whole thing into context. Use before opening a large or unfamiliar file, a Markdown document or documentation tree, and before running a command whose output may be long — `gh`, `git`, a package manager, a test run, `gh api`. XML, HTML and CSV get a search and a ranged read only. Shell script authoring owns quoting and pipelines; application security owns trust in the input. Covers size checks, structured output flags, outlines, sections, search, bounded output and targeted edits.
user-invocable: false
---

# Effective Data Querying

Use this capability whenever you are about to read a file or run a command whose output will enter your context. Everything a read prints is paid for in tokens, and most reads need one value, a count, a yes or no, a location or one section, not the whole payload. A query tool runs outside your context: let it read the file or the output, and read back only its answer.

The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "MAY", and "OPTIONAL" in this document are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).

## Query before you read

Before each read, name the question it answers. When the answer is a value, a count, a presence check, a location or one part of a document, ask a tool for that answer. Read the whole content only when the task needs all of it, such as reviewing every line of a short file, or when the content is small: below a few kilobytes, reading it directly costs fewer tokens and turns than querying it.

**Guidelines:**

- MUST check the size of a file or of a saved output before printing it, unless it is known to be small (`wc -c`, `wc -l`), and choose a query or a ranged read when it is not.
- MUST ask a command whose output is not known to be small for a summary form (`--stat`, `--name-only`) or machine-readable output (`--json`, `--format`, `--porcelain`) and select from it, rather than printing its human-oriented report and reading the answer out of it.
- SHOULD filter where the data is produced — an API query parameter, a `--limit`, a field list — and save the output of a slow, paid or rate-limited command once to a file in a temporary or scratch directory, not the repository, then query the file as often as needed.
- MUST bound what a query prints in bytes as well as lines (`head -c`, truncating long strings inside the query) unless the answer is known to be small: one minified or compact line can be megabytes. A capped, limited or truncated result is partial; widen it when the task is exhaustive or judges full content.
- SHOULD answer several questions about one input in one invocation, and MUST NOT launch a tool once per item in a shell loop when the tool can iterate itself.
- MUST NOT read absence from empty output or `null`; test presence explicitly with an exit status (`rg -q`, `treemd -s … > /dev/null`) or a predicate (`has("key")` in jq), keeping stderr visible so that an error is not read as absence, unless the tool's reference names empty output as its only test.
- MUST read in full a document whose rules you are to follow — an agent instruction file, a skill, a reference its routing selects — as the skill-selection and instruction-acquisition practice decides which material applies, querying it only to find where that material starts; and MUST NOT truncate or filter out part of a body, description or file that a later write-back, stored-body or plan-identity comparison, or byte comparison depends on, since the owning skill's fidelity rules govern it.

## Choosing a route

Match the route to what you were about to read, and use the first tool in its row that runs. A tool runs when its version command succeeds in the shell that will run the query, and, for `yq`, names mikefarah. `command -v` is not enough: a version manager's shim exists even when no version is configured for the current directory, and a host can provide a tool, such as a bundled `rg`, as a function of its own top-level shell that scripts, `bash -c` and `xargs` cannot see.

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

**Guidelines:**

- MUST run the tool's version command (`jq --version`, `yq --version`, `rg --version`, `treemd --version`) once per tool and shell, in the shell that will run the query, before relying on it.
- SHOULD fall back down the row rather than install a tool, and read a file whole only when it is small and no route is left.

## Reading files

See [reading-files.md](./references/reading-files.md) for:

- checking size and line count, and reading a range with `sed -n` or a host read tool's offset and limit instead of the whole file
- lockfiles, minified files and logs, and the shape probe before an extraction

## Command output

See [command-output.md](./references/command-output.md) for:

- the summary forms and field selection of `gh`, `git` and `npm`, with measured savings, and the jq-compatible filter `gh --jq` embeds
- an exit status as the answer to a yes-or-no question
- file listings: counting before listing, and capping the list
- saving test, build and CI logs once and querying them, and text-only output

## Searching

See [searching.md](./references/searching.md) for:

- answering "which files" or "how many" with `rg -l`, `rg -c` or `rg -q` before printing any matching line
- capping minified lines with `-M` or a bounded `-o` regex, and matches per file with `-m`
- adding `--hidden -g '!.git'` for an exhaustive search, since the default skips `.github/` and other dot-directories
- the `git grep` and `grep` fallbacks, and handing the files found to a structured query

## Editing without reading everything

See [editing.md](./references/editing.md) for:

- changing one value with the owning tool, `yq -i` or jq through a temporary file, and previewing the diff
- locating the lines to change with a search or a Markdown outline before a text edit

## Markdown

See [markdown.md](./references/markdown.md) for:

- finding which document in a tree answers a question from its frontmatter `description`, and the `rg` fallback with its incomplete-value rule
- an outline with line ranges, one section by title or by a link's `#anchor`, and the section around a search hit
- a row or column of a large table, the links of an index, a frontmatter field, presence and code blocks
- duplicate titles and substring matches, where `treemd` returns the first or more than one match

## jq

See [jq.md](./references/jq.md) for:

- a bounded probe of an unknown document, and value, count and presence queries
- keeping filters to jq 1.7 built-ins, since the jq that runs may be an older system copy
- why only `-n` with `inputs` and `limit` or `first` reliably stops a JSON Lines run early, since `| head` depends on SIGPIPE handling
- why `jq -e` on a filter that prints nothing exits 4, not 1, and `@tsv` for uniform records

## yq

See [yq.md](./references/yq.md) for:

- confirming that `yq` is the mikefarah program, since another program installs under the same name
- `-o=json -I0` for any structural answer, since comments travel with keys and a TOML file cannot print a list as TOML
- a missing key printing `null` with exit 0, multi-document files, and why `--front-matter=extract` is the wrong reader for Markdown
