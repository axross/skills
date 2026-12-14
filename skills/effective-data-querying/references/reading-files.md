# Reading Files

Apply this reference before opening a file whose size or layout you do not know, or one you need only part of. Opening a file with `cat` puts all of it into context, and so does a host's file-read tool up to whatever limit that host applies; some read tools also add a line-number prefix to every line, so the cost is higher than the file's size.

## Size first, then the smallest read that answers

Bytes and lines together tell you what kind of read fits. Many bytes on few lines means minified or generated content, where even a ranged read can print megabytes. Fold the check into the same shell call as the first query when you expect to need one.

**Example:**

```sh
wc -c -l package-lock.json                 # 2,842 lines, 97,797 bytes: query it
wc -c -l dist/app.min.js                   # 400 KB on 3 lines: never print a line whole
sed -n '120,168p' src/server.ts            # one range of a large source file
head -c 2000 response.json; echo           # the start of a one-line file, bounded in bytes
```

A host read tool with an offset and a limit reads a range the same way as `sed -n`. Locate the range first, with `rg -n` for a symbol, or an outline for Markdown, rather than reading from the top until the target appears.

**Guidelines:**

- MUST locate a range with a search or an outline before reading it, rather than reading from the top until the target appears.
- MUST NOT print a line of a file whose bytes per line show it is minified or generated; bound it with `head -c` or `cut -c`, or query it.
- SHOULD read a small file (a few kilobytes) whole when the task touches several parts of it, rather than spending turns on several queries.

## Lockfiles, manifests and dumps

Lockfiles, generated manifests and API dumps are large and mostly irrelevant to any one question. In one repository, `cat package.json` printed 994 bytes and `jq -r '.scripts | keys[]' package.json` printed 45; at that size either is fine. The lockfile beside it printed 97,797 bytes whole and 6 bytes for one version through `jq`. The syntax for each format is in [jq.md](./jq.md), [yq.md](./yq.md) and [markdown.md](./markdown.md).

**Example:**

```sh
jq -r '.packages["node_modules/prettier"].version' package-lock.json
jq -c '{type: type, keys: (if type == "object" then [limit(50; keys_unsorted[])] else null end)}' dump.json
```

**Guidelines:**

- MUST query a lockfile, generated manifest or API dump for the entries the task names rather than reading it.
- SHOULD probe the shape of an unknown structured file (its top-level keys, an array's length and the keys of its elements) in one bounded call before writing an extraction, unless its schema is already known.

## Without a query tool

When no tool in a format's route runs, and for formats without one (XML, HTML, CSV), locate the part you need with `rg -n` and read only that range.

## Logs

A log file is read for its end, its first error, or the frequency of its messages, almost never whole. Print those with a bound.

**Example:**

```sh
wc -l app.log; tail -n 50 app.log | cut -c1-300
rg -n -m 1 -i -M 300 --max-columns-preview 'error|exception' app.log   # the first error and its line number
sed -n '4810,4840p' app.log | cut -c1-300                    # the lines around it
jq -cn '[limit(5; inputs | select(.level == "error") | {ts, msg: .msg[:200]})]' app.jsonl
jq -r '.level' app.jsonl | sort | uniq -c                    # counts by level
```

**Guidelines:**

- MUST read a long log through its tail, a search for the first or last failure, or counts, and widen to the surrounding range only after locating it.
- SHOULD summarise JSON Lines logs with counts or grouped values before printing any record.
