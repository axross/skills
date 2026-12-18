# Command Output

Read this before running a command whose output enters your context and may be long: a version-control or hosting CLI, a package manager, a test run, a build. Most CLIs can print structured data and select fields from it, which turns a page of report into the one line the task needs.

## Where the savings are

Measured in one repository with gh 2.106, git 2.54 and npm 11.21; the [gh manual](https://cli.github.com/manual/), the [git documentation](https://git-scm.com/docs) and the [npm CLI documentation](https://docs.npmjs.com/cli/) list the flags. The savings are large for detail views, diffs, raw API responses and dependency trees, and small for a list that is already one line per item, where the gain comes from selecting rows, not reformatting them.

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

- MUST pass an explicit limit (`-L`, `-n`, `--limit`) to a command that lists items. Reason: default page sizes differ between commands and releases, so an unbounded list is an unknown size.

## Structured output and field selection

| CLI      | Structured output                | Selection                                              |
| -------- | -------------------------------- | ------------------------------------------------------ |
| `gh`     | `--json FIELDS`                  | `--jq`, `--limit`                                      |
| `gh api` | JSON by default                  | `--jq`; with `--paginate` the filter runs on each page |
| `git`    | `--porcelain`, `--format=`, `-z` | `--name-only`, `--name-status`, `--stat`, pathspecs    |
| `npm`    | `--json`                         | `npm pkg get FIELD`, `npm view PKG FIELD`, `--depth`   |

Request only the fields the task uses, and truncate free-text fields such as bodies inside the filter (`.body[:200]`), since a field list does not bound a field's size. `gh … --json` without field names prints the list of available fields, which is cheaper than fetching every field to find one. `gh --jq` and `gh api --jq` filter with an engine built into gh that accepts jq syntax but not jq's command-line options such as `--arg`, `-n` or `-e`; pipe `--json` output to the standalone `jq` when a filter needs them ([jq.md](./jq.md) lists what else the built-in engine lacks).

```sh
gh pr view 123 --json state,mergedAt,title --jq '[.state, .mergedAt, .title] | @tsv'
gh pr checks 123 --json name,bucket --jq '.[] | select(.bucket != "pass") | .name'
gh api repos/OWNER/REPO/pulls/123/comments --paginate --jq '.[] | {path, line, body: .body[:200]}'
git status --porcelain
git log -n 20 --format='%h %s'
npm pkg get version
```

A filter the server applies (an API query parameter, a search qualifier, `--limit`) saves the transfer as well as the context. Save the output of a slow, paid or rate-limited command once to a file in the session's scratch or temporary directory, not the repository, and query that file as often as needed. A command without a structured mode may still have a field-selecting or quiet flag in its `--help`; failing that, select its lines with `rg` and bound them.

## An exit status is an answer

`git diff --quiet` exits 1 when there are differences; `gh run view ID --exit-status` exits non-zero when the run failed; `rg -q` exits 1 when nothing matches. For a yes-or-no question, print output only when the answer is the unexpected one.

## Tests, builds and CI logs

A test run or build can print thousands of lines, most of them passing cases or progress. Send the output to a file in the session's scratch or temporary directory (not the repository), report the exit status, and query the file; a JSON reporter, where the runner has one, turns the failures into a filter. `gh run view ID --log-failed` prints only the failed steps of a GitHub Actions run, which is still often long enough to need the same treatment.

```sh
T=$(mktemp -d)
npm test > "$T/test.log" 2>&1; echo "exit=$?"; wc -l "$T/test.log"
rg -n -m 20 -M 300 --max-columns-preview 'FAIL|✗|Error' "$T/test.log"
tail -n 40 "$T/test.log" | cut -c1-300
gh run view 12345 --log-failed > "$T/ci.log"; rg -n -m 10 -i -M 300 --max-columns-preview 'error' "$T/ci.log"
```

Once a full run has located the failure, run only the failing test or target again, with its own output.

Reading a log through a file and a query holds in whichever actor reads it: when the host hands a long log to a separate reader, that reader queries it the same way. Whether to delegate the read is the host's or the delegating practice's decision, not this skill's.

## Listings

A recursive listing of a repository can be larger than any file the task needs.

```sh
git ls-files | wc -l; git ls-files -- 'src/*.ts' | head -n 50
rg --files -g '*.md' | wc -l
find . -maxdepth 2 -type d -not -path './.git*' -not -path './node_modules*'
```
