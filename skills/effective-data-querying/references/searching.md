# Searching

Read this before searching a tree of files — which files mention a key, where a value appears, the matches in source, logs or Markdown — with [ripgrep](https://github.com/BurntSushi/ripgrep) (`rg`), or with its fallbacks where it does not run. Flags follow ripgrep 14.1 and later; confirm with `rg --help` on the installed version. A host search tool with the same output modes (files only, counts, per-file limits) falls under the same reasoning.

## Locations and counts before lines

A full match listing prints every matching line with its path; most searches first need only the files, or the hits per file, to decide what to read next. `rg -l` often prints a small fraction of the bytes of `rg -n` for the same pattern.

| Question                       | Command                              | Output            |
| ------------------------------ | ------------------------------------ | ----------------- |
| Which files mention it?        | `rg -l PATTERN .`                    | one path per file |
| How many lines per file?       | `rg -c PATTERN .`                    | `path:count`      |
| How many occurrences per file? | `rg --count-matches PATTERN .`       | `path:count`      |
| Is it anywhere at all?         | `rg -q PATTERN .`                    | exit status only  |
| Which files lack it?           | `rg --files-without-match PATTERN .` | one path per file |

When printing matching lines, `--heading` writes each path once instead of on every line, which piped output otherwise repeats.

## Bound each line and each file

One minified bundle, lockfile or generated file can put a multi-kilobyte line into a listing. `-M N --max-columns-preview` keeps the first N columns of such a line, which can cut the match itself off; a bounded regex around the pattern prints the match with a little context instead. Context flags (`-C`, `-A`, `-B`) multiply the output per match; `--trim` strips indentation.

```sh
rg -o -n '.{0,60}apiBaseUrl.{0,60}' .        # the match plus up to 60 characters each side
rg -n -M 200 --max-columns-preview 'TODO' .  # cap any line at 200 columns
rg -n -m 3 --heading 'TODO' src/             # at most 3 matches per file
rg -o -N -r '$1' '"version": "([^"]+)"' package.json
```

- MUST bound line width with `-M` or a bounded `-o` regex whenever the tree may hold minified, generated or single-line data files. Reason: one such line can be larger than everything else the search prints.

## What rg reads and skips

By default ripgrep skips files matched by `.gitignore` and similar ignore files, hidden files and directories, and binary files. Git ignore rules apply only inside a git repository (`.ignore` and `.rgignore` apply anywhere): outside one, or where no ignore rule covers them, dependency directories such as `node_modules` are searched too. It also skips `.github/` and other dot-directories, so a default search can answer "not found" for something that is there. `--sort` disables parallel search, and `--json` adds per-match metadata; neither helps an agent reader unless order or a consuming program needs it.

- MUST pass rg a path (`.` at the least), narrowed with a subdirectory, `-t TYPE` or `-g GLOB` when the relevant files are known. Reason: without one it reads standard input when that is a pipe or a file, and prints nothing or waits.
- MUST add `-L` to rg, and to `find`, when the tree holds symlinked directories, such as an Agent Skill root linked into a shared directory. Reason: neither follows them by default, so the search misses them silently.
- MUST add `--hidden -g '!.git'` when the question is exhaustive — "is this used anywhere" before a rename or removal. Reason: the default skips `.github/` and other dot-directories.
- MUST NOT add `-u`, `-uu` or `--no-ignore` unless the target is known to be ignored. Reason: the extra output grows with the ignored directories and can be hundreds of times larger.

## Without ripgrep

Inside a repository, `git grep` searches tracked files only and never follows symlinked directories. Elsewhere, `grep -rI --exclude-dir=.git --exclude-dir=node_modules`, with `-R` (GNU) or `-RS` (BSD and macOS) instead of `-r` where the tree holds symlinked directories; plain `grep -rn` walks every dependency directory. The files-first questions still apply: `git grep -l`, `-c` and `-q`, and `grep -rIl` and `-rIq`. Count files with `grep -rIl … | wc -l`, since `grep -rIc` prints a line for every file, `:0` included. `-M` exists only in ripgrep: bound lines with `| cut -c1-300` or a bounded `-o -E` regex.

## Hand off to a structured query

ripgrep finds files and lines; a structured query reads values. A text pre-filter can be wrong both ways: it matches a line where the string sits in another field, and misses a record serialised differently (`"level": "error"` with a space, escaped characters, another key order).

```sh
rg -l --null '"deprecated": true' -g 'package.json' . | xargs -0 -r jq -r 'select(.deprecated == true) | .name'
rg -F --no-filename '"level":"error"' app.jsonl | jq -cn '[limit(20; inputs | select(.level == "error") | {ts, msg: .msg[:200]})]'
```

- MUST re-test a pre-filter's condition in the structured query, and compare a sample count with an unfiltered run before trusting a pre-filter on data whose serialisation is not known. Reason: a pre-filter's misses never show up in its output.
