# Reading and Changing Files

Read this before opening a file whose size or layout you do not know, or one you need only part of, and before changing part of a file whose rest you do not need to see. Opening a file with `cat` puts all of it into context, and so does a host's file-read tool up to whatever limit that host applies; some read tools also add a line-number prefix to every line, so the cost is higher than the file's size.

## Size, then a range

`wc -c -l` gives both numbers in one call; fold it into the same shell call as the first query when you expect to need one. A host read tool with an offset and a limit reads a range the same way as `sed -n`. Find the range first — `rg -n` for a symbol, an outline for Markdown ([markdown.md](./markdown.md)) — rather than reading from the top until the target appears.

```sh
wc -c -l package-lock.json                 # 2,842 lines, 97,797 bytes: query it
wc -c -l dist/app.min.js                   # 400 KB on 3 lines: never print a line whole
sed -n '120,168p' src/server.ts            # one range of a large source file
head -c 2000 response.json; echo           # the start of a one-line file, bounded in bytes
```

A ranged read does not help with minified or generated content, since one line of it can be the whole file; `head -c` and `cut -c` are the byte bounds for it.

## Lockfiles, manifests and dumps

Lockfiles, generated manifests and API dumps are large and mostly irrelevant to any one question. In one repository, `cat package.json` printed 994 bytes and `jq -r '.scripts | keys[]' package.json` printed 45; at that size either is fine. The lockfile beside it printed 97,797 bytes whole and 6 bytes for one version through `jq`. When the schema is unknown, probe the shape (top-level keys, an array's length, the keys of its elements) in one bounded call before writing an extraction; [jq.md](./jq.md) has the probes.

```sh
jq -r '.packages["node_modules/prettier"].version' package-lock.json
jq -c '{type: type, keys: (if type == "object" then [limit(50; keys_unsorted[])] else null end)}' dump.json
```

Without a query tool for the format, and for formats that have none (XML, HTML, CSV), locate the part with `rg -n` and read only that range.

## Logs

A log is read for its end, its first error, or the frequency of its messages, almost never whole. Locate first, then widen to the lines around the hit; summarise a JSON Lines log with counts or grouped values before printing any record.

```sh
wc -l app.log; tail -n 50 app.log | cut -c1-300
rg -n -m 1 -i -M 300 --max-columns-preview 'error|exception' app.log   # the first error and its line number
sed -n '4810,4840p' app.log | cut -c1-300                    # the lines around it
jq -cn '[limit(5; inputs | select(.level == "error") | {ts, msg: .msg[:200]})]' app.jsonl
jq -r '.level' app.jsonl | sort | uniq -c                    # counts by level
```

## Changing part of a file

Printing a whole file to change one line spends its full size, and again if it is printed back to check. A structured file can be changed by naming the path to the value; the tool that owns the file is the safest editor, since it keeps the file's format and any derived state such as a lockfile.

| File                        | Command                                                     | Notes                                                                                   |
| --------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `package.json`              | `npm pkg set scripts.lint="eslint ."`, `npm pkg delete KEY` | the package manager keeps the format                                                    |
| YAML, TOML                  | `yq -i '.image.tag = "1.4.2"' values.yaml`                  | keeps comments; drops blank lines and re-wraps multi-line scalars; see [yq.md](./yq.md) |
| JSON without an owning tool | `jq '…' f.json > f.json.tmp && mv f.json.tmp f.json`        | re-serialises; see [jq.md](./jq.md)                                                     |

For a text edit, a host edit tool needs the exact surrounding text, not the whole file: find the line with a search, or a Markdown section's range with `treemd -l -n`, read a small range around it, and edit that. Where the host's edit tool accepts only text read through its own read tool, read the range with that tool's offset and limit rather than with `sed -n`.

```sh
rg -n 'retryLimit' src/config.ts             # line 214
sed -n '205,225p' src/config.ts              # the context the edit needs
```

- MUST read only the range around an edit in a large file, located with a search or an outline, unless the change depends on the rest of the file. Reason: the rest costs its full size and the edit tool does not need it.
- SHOULD prefer the owning tool's command to a generic query tool, and a query tool to rewriting by hand, except for hand-formatted YAML such as a CI workflow, where a text edit of the located range keeps unrelated lines intact. Reason: the owning tool keeps format and derived state; yq reformats a whole file on any edit ([yq.md](./yq.md#editing-in-place)).
- MUST preview a command edit where the tool can (`yq` without `-i` piped to `diff`, bounded with `| head -n 40`), and fall back to a text edit of the located range when the preview shows changes outside the edited key. Reason: a hand-formatted file such as a CI workflow can come back with dozens of unrelated lines rewritten.
- SHOULD check an edit through `git diff -- FILE` or the edited range, not by printing the whole file again.
