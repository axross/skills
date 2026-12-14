# jq

Apply this reference when writing a jq filter: for a JSON or JSON Lines file, an API response, or a command's `--json` output, and, for the filter syntax only, inside `gh --jq`, whose built-in engine does not take jq's command-line options, lacks some built-ins such as `keys_unsorted` (use `keys`, or pipe `gh api` output to `jq`), and prints `null` as an empty line. Examples were run against jq 1.7.1 and 1.8.2. The [jq manual](https://jqlang.org/manual/) is the authority for the installed version; macOS ships an older `/usr/bin/jq`, and many Linux distributions still ship jq 1.6.

## Probe in one bounded call

One probe replaces a series of guessed paths, and one invocation parses the input once. Ask for the shape, not the content, and bound the probe itself: on a large document with many small leaves, building every leaf path before slicing it takes seconds, and bounding it with `limit` takes a fraction of one.

**Example:**

```sh
wc -c < data.json; jq -c '{type: type, size: (if type == "boolean" then null else length end), keys: (if type == "object" then [limit(50; keys_unsorted[])] else null end)}' data.json
jq -c '.items | {n: length, keys: ([limit(1000; .[] | keys_unsorted[])] | unique), first: (.[0] | map_values(type))}' runs.json
jq -r '[limit(200; paths(type != "object" and type != "array") | map(if type == "number" then "[]" else . end) | join(".") | .[:80])] | unique[:40][]' runs.json
```

The first line works on any document. The second adapts it to an array found at `.items`: the union of keys across its first elements catches fields that the first element lacks. The path listing stops after 200 leaves, so it can miss a field that appears only late in the array. Its predicate tests the type, because `paths(scalars)` drops every path whose value is `null` or `false`. On a map keyed by data, such as a lockfile's packages, a path listing mostly prints those keys; use the first two probes there.

**Guidelines:**

- MUST bound a path or key enumeration at its source with `limit`, not only by slicing its result.
- MUST keep filters to built-ins that jq 1.7 has: the `jq` that runs may be an older system copy, on which 1.8 additions such as `trim`, `add(f)` and `have_decnum` fail as not defined.
- SHOULD take the union of keys across elements rather than trusting the first element, unless the array is known to be uniform.

## Value, count and presence

**Example:**

```sh
jq -r '.packages["node_modules/prettier"].version' package-lock.json   # a value, unquoted
jq '.packages | length' package-lock.json                              # a count
jq -e '.packages | has("node_modules/prettier")' package-lock.json > /dev/null   # presence, as exit status 0 or 1
```

**Guidelines:**

- SHOULD print a string with `-r`, since without it the value is JSON-quoted and a comparison against the bare value fails.

## Where early exit actually happens

Neither `limit` nor `| head` saves parsing a single JSON document: jq reads the whole value before evaluating the filter. On JSON Lines and other multi-value input, only one form stops reading early everywhere.

| Form on JSON Lines                                  | Stops reading early?   | Why                                                                                          |
| --------------------------------------------------- | ---------------------- | -------------------------------------------------------------------------------------------- |
| `jq -cn '[limit(20; inputs \| select(…))]' f.jsonl` | yes                    | one filter consumes the input stream and stops                                               |
| `jq -c 'select(…)' f.jsonl \| head -20`             | depends on environment | jq has no SIGPIPE handling; it dies early only if it inherits the default disposition        |
| `jq -c 'limit(20; select(…))' f.jsonl`              | no                     | the filter runs once per input value, so each value gets a fresh limit and all matches print |

A launcher can leave SIGPIPE ignored for jq; a tool-version manager's shim did so on one machine. There, `| head` let jq scan the whole file, and jq finished with `writing output failed: Broken pipe` and exit status 2. That message means jq did not stop early. Silencing stderr to hide it would also hide parse and type errors.

**Example:**

```sh
jq -cn '[limit(3; inputs | select(.level == "error") | .msg)]' app.jsonl
jq -cn 'first(inputs | select(.level == "error"))' app.jsonl
jq -c '.items[] | select(.status == "failed") | .log |= .[:200]' runs.json | head -c 4000
```

`head -c` in the last line bounds the bytes printed; it is not relied on to stop the work.

To count or group a small or medium JSON Lines file without loading it, fold the stream with `reduce inputs`, or extract one field and count it with `sort | uniq -c`.

```sh
jq -cn 'reduce inputs as $r ({}; .[$r.level // "none"] += 1)' app.jsonl
jq -r '.level' app.jsonl | sort | uniq -c
```

**Guidelines:**

- MUST use `-n` with `inputs` and `limit` or `first` when a multi-value run should stop early, rather than relying on `| head`.
- SHOULD NOT use `-s`/`--slurp` to count, search or stop early in JSON Lines larger than a few megabytes: it loads every value before the filter starts, so use `inputs` with `reduce`, `first` or `limit`. Sorting or grouping a small file with `-s` is fine.
- SHOULD truncate long string fields inside the query, since projection alone does not bound a large field value.

## Streaming for memory, not speed

`--stream` emits `[path, leaf]` events instead of building the document, so peak memory stays near the size of the largest rebuilt element. It is several times slower, by a factor that grows with the number of leaves, while using a fraction of the memory. Its clear win is an early match, where `first(inputs | …)` exits as soon as it finds one.

**Example:**

```sh
jq -cn --stream 'first(inputs | select(length == 2 and .[0][-1] == "id") | .[1])' big.json
jq -cn --stream 'fromstream(1 | truncate_stream(inputs | select(.[0][0] == "items") | .[0] |= .[1:]))' big.json
```

The second example yields the elements of `.items` one at a time.

**Guidelines:**

- SHOULD use `--stream` when a normal parse would not fit in memory, or when one early match answers the question; otherwise parse normally.
- MUST NOT collect a stream back into one array, which restores the memory cost streaming avoided.

## Arguments and compact output

Pass shell values into a filter as variables rather than splicing them into the filter text, which breaks on quotes and lets the value change the query. Print one compact value per line for an agent reader; pretty-printed JSON spends most of its bytes on indentation.

**Example:**

```sh
jq -c --arg id "$RUN_ID" '.items[] | select(.id == $id) | {id, status}' runs.json      # string ids
jq -c --argjson id "$RUN_ID" '.items[] | select(.id == $id) | {id, status}' runs.json  # numeric ids
jq -c --argjson min 100 '.items[] | select(.created_at >= $min) | .id' runs.json | head
```

**Guidelines:**

- MUST pass shell values with `--arg` (string) or `--argjson` (number, boolean or other JSON value); a string never equals a number, so `--arg` against a numeric field matches nothing.
- MUST test presence with a filter that yields `true` or `false` (`has`, `any`) under `jq -e`: a filter that prints nothing exits 4, not 1, and `null` and `false` both exit 1.
- SHOULD emit a list of uniform records as `@tsv` with one header row, which repeats no keys; on uniform records it took a third to three quarters of the bytes of `-c` objects, depending on how long the keys are relative to the values.
- SHOULD use `-c` for records of varying shape, and `-r` for bare strings, whenever an agent reads the result.

```sh
jq -r '["id", "status"], (.items[:200][] | [.id, .status]) | @tsv' runs.json
```

## Editing JSON

jq has no in-place mode and always re-serialises. Key order is kept, but whitespace changes and some numbers are respelled: `1e3` becomes `1E+3`.

**Guidelines:**

- MUST write an edit to a temporary file and move it over the original only after jq exits successfully; when the call sits in a script, the project's shell-scripting guidance owns failure propagation and cleanup.
- SHOULD prefer the tool that owns a file (a package manager command for a manifest, for example) and review the diff of any hand-maintained JSON after a jq edit.
