# Command Output

Apply this reference before running a command whose output enters your context and may be long: a version-control or hosting CLI, a package manager, a test run, a build. A command's default report is written for a person at a terminal. Most CLIs can also print structured data and select fields from it, which turns a page of report into the one line the task needs.

## Measured gap

These sizes were measured in one repository with gh 2.106, git 2.54 and npm 11.21; the [gh manual](https://cli.github.com/manual/), the [git documentation](https://git-scm.com/docs) and the [npm CLI documentation](https://docs.npmjs.com/cli/) list the flags. They show where the savings are: large for detail views, diffs, raw API responses and dependency trees; small for a list that is already one line per item, where the gain comes from selecting rows, not from reformatting them.

| Question                            | Default command and bytes          | Targeted command and bytes                                                                                                              |
| ----------------------------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| Is this pull request merged?        | `gh pr view N`: 7,983              | `gh pr view N --json state,mergedAt --jq …`: under 80                                                                                   |
| One field of a pull request         | `gh api repos/O/R/pulls/N`: 25,223 | `… --jq .state`: 7                                                                                                                      |
| Which recent runs failed?           | `gh run list -L 20`: 3,075         | `--json databaseId,conclusion,workflowName --jq '.[] \| select(.conclusion == "failure") \| [.databaseId, .workflowName] \| @tsv'`: 144 |
| Which files did a commit change?    | `git show C`: 41,301               | `git show --name-only --format= C`: 256                                                                                                 |
| What changed in the last 3 commits? | `git diff HEAD~3`: 362,500         | `git diff --stat HEAD~3`: 4,536, then the diff of the files that matter                                                                 |
| Recent history                      | `git log -n 20`: 7,160             | `git log -n 20 --format='%h %s'`: 1,647                                                                                                 |
| Direct dependencies                 | `npm ls --all`: 14,892             | `npm ls --depth=0`: 388                                                                                                                 |
| Open issues                         | `gh issue list -L 30`: 1,899       | `--json number,title` as TSV: 1,440                                                                                                     |

**Guidelines:**

- MUST request detail, such as one file's diff, only for the items a summary form (`--stat`, `--name-only`, `--depth=0`) shows to matter.
- MUST pass an explicit limit (`-L`, `-n`, `--limit`) to a command that lists items, rather than relying on its default page size.

## Structured output and field selection

Ask the command itself for less: a field list, a summary form, or a machine-readable format to select from. `gh --jq` and `gh api --jq` filter with an engine built into gh that accepts jq syntax but not jq's command-line options such as `--arg`, `-n` or `-e`; pipe `--json` output to the standalone `jq` when a filter needs them.

| CLI      | Structured output                | Selection                                              |
| -------- | -------------------------------- | ------------------------------------------------------ |
| `gh`     | `--json FIELDS`                  | `--jq`, `--limit`                                      |
| `gh api` | JSON by default                  | `--jq`; with `--paginate` the filter runs on each page |
| `git`    | `--porcelain`, `--format=`, `-z` | `--name-only`, `--name-status`, `--stat`, pathspecs    |
| `npm`    | `--json`                         | `npm pkg get FIELD`, `npm view PKG FIELD`, `--depth`   |

`gh … --json` without field names prints the list of available fields, which is cheaper than fetching every field to find one.

**Example:**

```sh
gh pr view 123 --json state,mergedAt,title --jq '[.state, .mergedAt, .title] | @tsv'
gh pr checks 123 --json name,bucket --jq '.[] | select(.bucket != "pass") | .name'
gh api repos/OWNER/REPO/pulls/123/comments --paginate --jq '.[] | {path, line, body: .body[:200]}'
git status --porcelain
git log -n 20 --format='%h %s'
npm pkg get version
```

**Guidelines:**

- MUST request only the fields the task uses when a CLI takes a field list, and truncate free-text fields such as bodies and descriptions inside the filter.
- MUST NOT truncate or filter out part of a body, description or file that a later write-back, stored-body or plan-identity comparison, or byte comparison depends on, since the owning skill's fidelity rules govern it; read it in full, or save both sides to files and compare them with `cmp` or `shasum` without printing them.
- SHOULD prefer a filter the server applies (an API query parameter, a search qualifier, `--limit`) to one applied after the transfer.

## An exit status is an answer

When the question is yes or no, many commands answer with their exit status and print nothing. `git diff --quiet` exits 1 when there are differences; `gh run view ID --exit-status` exits non-zero when the run failed; `rg -q` exits 1 when nothing matches.

**Guidelines:**

- SHOULD use a command's quiet or exit-status mode for a yes-or-no question, and print its output only when the answer is the unexpected one.

## Tests, builds and CI logs

A test run or a build can print thousands of lines, most of them passing cases or progress. Redirect its output to a file, report the exit status, and query the file. A JSON reporter, where the runner has one, turns the failures into a filter. `gh run view ID --log-failed` prints only the log of failed steps in a GitHub Actions run, which is still often long enough to need the same treatment.

**Example:**

```sh
T=$(mktemp -d)
npm test > "$T/test.log" 2>&1; echo "exit=$?"; wc -l "$T/test.log"
rg -n -m 20 -M 300 --max-columns-preview 'FAIL|✗|Error' "$T/test.log"
tail -n 40 "$T/test.log" | cut -c1-300
gh run view 12345 --log-failed > "$T/ci.log"; rg -n -m 10 -i -M 300 --max-columns-preview 'error' "$T/ci.log"
```

Use the session's scratch or temporary directory for these files, not the repository.

**Guidelines:**

- MUST send the output of a test run, build or CI log of unknown length to a file and read it through its exit status, a search, its tail or a reporter's JSON, rather than printing it.
- SHOULD run only the failing test or target again, with its own output, once a full run has located the failure.
- MUST apply these rules in whichever actor reads the log: when the host hands a long log to a separate reader, that reader queries it the same way. Whether to delegate the read is the host's or the delegating practice's decision, not this skill's.

## Listings

A recursive listing of a repository can be larger than any file the task needs. Count before listing, and print a capped list.

**Example:**

```sh
git ls-files | wc -l; git ls-files -- 'src/*.ts' | head -n 50
rg --files -g '*.md' | wc -l
find . -maxdepth 2 -type d -not -path './.git*' -not -path './node_modules*'
```

**Guidelines:**

- MUST count a listing of unknown size before printing it, and cap the printed list.

## Commands that print only text

A command without a structured mode may still have a flag that selects fields or rows, or a quiet mode; when it has neither, select its lines with `rg` and bound the result.

**Guidelines:**

- SHOULD check a command's `--help` for a field-selecting, structured or quiet mode before parsing its text output.
