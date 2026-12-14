# Searching

Apply this reference before searching a tree of files rather than reading one document — locating which files mention a key, finding where a value appears, or reading matches in source, logs or Markdown — with [ripgrep](https://github.com/BurntSushi/ripgrep) (`rg`), or with its fallbacks where it does not run. Ask it for locations and counts before matching lines. Flags follow ripgrep 14.1 and later; confirm with `rg --help` on the installed version. A host search tool that offers the same output modes (files only, counts, per-file limits) falls under the same discipline.

## Ask for locations and counts first

A full match listing prints every matching line with its path. Most searches first need only the files, or the number of hits per file, to decide what to read next. `rg -l` often prints a small fraction of the bytes of `rg -n` for the same pattern.

| Question                       | Command                              | Output            |
| ------------------------------ | ------------------------------------ | ----------------- |
| Which files mention it?        | `rg -l PATTERN .`                    | one path per file |
| How many lines per file?       | `rg -c PATTERN .`                    | `path:count`      |
| How many occurrences per file? | `rg --count-matches PATTERN .`       | `path:count`      |
| Is it anywhere at all?         | `rg -q PATTERN .`                    | exit status only  |
| Which files lack it?           | `rg --files-without-match PATTERN .` | one path per file |

**Guidelines:**

- MUST start a search over an unfamiliar tree with `-l`, `-c` or `-q`, and print matching lines only for the files that matter.
- SHOULD print matching lines grouped with `--heading`, which writes each path once instead of on every line; piped output otherwise repeats the path on every match.

## Bound each line and each file

One minified bundle, lockfile or generated file can put a multi-kilobyte line into a listing. `-M N --max-columns-preview` keeps the first N columns of such a line, which can cut the match itself off. A bounded regex around the pattern prints the match with a little context instead.

**Example:**

```sh
rg -o -n '.{0,60}apiBaseUrl.{0,60}' .        # the match plus up to 60 characters each side
rg -n -M 200 --max-columns-preview 'TODO' .  # cap any line at 200 columns
rg -n -m 3 --heading 'TODO' src/             # at most 3 matches per file
rg -o -N -r '$1' '"version": "([^"]+)"' package.json
```

**Guidelines:**

- MUST bound line width with `-M` or a bounded `-o` regex whenever the tree may hold minified, generated or single-line data files.
- SHOULD print only the matched text (`-o`, or a captured part with `-o -r '$1'`) when the surrounding line is not needed.
- SHOULD request context lines (`-C`, `-A`, `-B`) sparingly, since each multiplies the output per match, and strip indentation with `--trim`.

## Scope the input, and know what it skips

By default ripgrep skips files matched by `.gitignore` and similar ignore files, hidden files and directories, and binary files, and it searches in parallel. Git ignore rules apply only inside a git repository (`.ignore` and `.rgignore` apply anywhere): outside one, or where no ignore rule covers them, dependency directories such as `node_modules` are searched too. It also skips `.github/` and other dot-directories, so a default search can answer "not found" for something that is there.

**Guidelines:**

- MUST pass rg a path (`.` at the least), since without one it searches standard input when that is a pipe or a file, and prints nothing or waits, and narrow it with a subdirectory, `-t TYPE` or `-g GLOB` when the relevant files are known.
- MUST add `-L` to rg, and `-L` to `find`, when the tree holds symlinked directories, such as an Agent Skill root linked into a shared directory; neither follows them by default.
- MUST add `--hidden -g '!.git'` when the question is exhaustive — "is this used anywhere" before a rename or removal — since the default skips dot-directories such as `.github/`.
- MUST NOT add `-u`, `-uu` or `--no-ignore` unless the target is known to be ignored; the extra output grows with the size of the ignored directories and can be hundreds of times larger.
- SHOULD NOT pass `--sort`, which disables parallel search, unless order matters to the answer, and SHOULD NOT use `--json`, which adds per-match metadata, unless a program consumes the result.
- SHOULD fall back to `git grep` inside a repository when ripgrep is missing, remembering that it searches tracked files only, and otherwise to `grep -rI --exclude-dir=.git --exclude-dir=node_modules`, using `-R` (GNU) or `-RS` (BSD and macOS) instead of `-r` where the tree holds symlinked directories, which `git grep` never follows; plain `grep -rn` walks every dependency directory.
- MUST keep the files-first and width-bounding rules with the fallbacks: `git grep -l`, `-c` and `-q` and `grep -rIl` and `-rIq` answer which, how many and whether (count with `grep -rIl … | wc -l`, since `grep -rIc` prints a line for every file, `:0` included), and `| cut -c1-300` or a bounded `-o -E` regex bounds the lines, since `-M` exists only in ripgrep.

## Hand off to a structured query

ripgrep finds files and lines; a structured query reads values. A text pre-filter can be wrong in both directions: it can match a line where the string sits in another field, and it can miss a record serialised differently (`"level": "error"` with a space, escaped characters, another key order). Re-test the condition on the parsed value, and use a pre-filter only when the serialisation is known.

**Example:**

```sh
rg -l --null '"deprecated": true' -g 'package.json' . | xargs -0 -r jq -r 'select(.deprecated == true) | .name'
rg -F --no-filename '"level":"error"' app.jsonl | jq -cn '[limit(20; inputs | select(.level == "error") | {ts, msg: .msg[:200]})]'
```

**Guidelines:**

- MUST switch to `jq`, `yq` or a Markdown query tool once the question is about a value, a field or a section, rather than reading it from a match line.
- MUST re-test a pre-filter's condition in the structured query, and compare a sample count with an unfiltered run before trusting a pre-filter on data whose serialisation is not known.
