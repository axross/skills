# Markdown

Apply this reference before reading a Markdown document or a tree of them — a README, a spec, an Agent Skill and its references, a documentation bundle whose concept documents carry YAML frontmatter — when you need one document, one section, one row or one link rather than everything. For a document whose rules you are to follow, such as a skill or one of its references, the read-in-full rule in this skill's entry decides how much to read; the queries here only locate that material. Use [treemd](https://github.com/Epistates/treemd) when `treemd --version` runs; otherwise use the `rg` searches and ranged reads in [Fallbacks](#fallbacks). Examples were run on treemd 0.12.0 and 0.13.0; its [query language](https://github.com/Epistates/treemd/blob/main/docs/QUERY_LANGUAGE.md) is the authority for the installed version.

**Guidelines:**

- MUST give treemd a mode (`-l`, `-s`, `-q`, `--at-line`): `treemd FILE` alone opens an interactive viewer on a terminal and prints the whole file otherwise.
- MUST treat an unknown-flag error from an older treemd as the tool being absent for that call, and use the [fallbacks](#fallbacks).
- MUST NOT read frontmatter with `yq --front-matter=extract` when treemd is absent; use the fallback search.

## Find which document answers a question

In a documentation tree whose concept documents carry a `description` in their frontmatter, the descriptions are the cheapest map: on a 113-file, 1.4 MB tree they printed 13 KB, one `path:description` line per document. treemd reads one file per call, so loop over the files in one shell call; nested `index.md` files without frontmatter drop out, and the root index's outline shows how the tree is organised.

**Example:**

```sh
(cd docs && find . -name '*.md' -exec sh -c 'for f; do d=$(treemd -q ".fm | .description" "$f" 2>/dev/null); [ -n "$d" ] && printf "%s:%s\n" "$f" "$d"; done' _ {} +) | head -c 20000   # count the files first; a cut list is incomplete
treemd -l -n docs/index.md
(cd docs && find . -name '*.md' -exec sh -c 'for f; do treemd -l -n --filter token "$f" 2>/dev/null | sed "s|^|$f:|"; done' _ {} +) | head -c 4000   # headings containing "token", case-insensitive
```

**Guidelines:**

- MUST run these loops from the root of the documentation tree, not from a repository root whose dependency and VCS directories `find` would walk.
- MUST confirm `treemd --version` succeeds first, since `2>/dev/null` makes a missing treemd look like a tree without descriptions.
- MUST prefix each description with its path, and skip empty results: treemd prints an empty line for a frontmatter without the field and nothing for a file without frontmatter, which is why this loop, unlike a presence test, may treat empty output as no description.
- MUST use `find -L` when the tree holds symlinked directories, as an Agent Skill root often does; plain `find` does not follow them.
- SHOULD read the descriptions of a tree before opening any of its documents when the question is which document covers a topic.

## See a document's structure

`treemd -l -n` lists every heading with its line range; a range covers the heading's subsections, so a section's own introduction ends one line before its first child. On a 43 KB document the outline printed 369 bytes.

**Example:**

```sh
treemd -l -n doc.md          # "## Releases [9-620]" for each heading
treemd -l -n -L 2 doc.md     # level-2 headings only
sed -n '9,40p' doc.md        # read part of a range
```

**Guidelines:**

- MUST list the outline of a long document before printing a section of it whose title, anchor or line range you do not already hold.
- SHOULD switch to a search or a table query when the outline shows a flat document, such as a 55 KB file with two headings that is one large table.

## Read one section, by title or by anchor

`treemd -s` prints a section exactly as it is in the source, subsections included. It matches the whole heading text, case-insensitively and with inline markup removed, and exits 1 with `Section '…' not found` when nothing matches. A link's `#anchor` is the heading's slug: replace each `-` with a space and ask for that title. This resolves every heading without punctuation; a heading with any other character, most often a `-` inside a word (`Post-push review`), `,` or `'`, fails with exit 1, and the outline then gives the exact title.

**Example:**

```sh
treemd -s 'Release Archive' doc.md
treemd -s 'retry policy' ref.md                                # from ref.md#retry-policy
treemd -l -n ref.md                                            # on exit 1: take the exact title or range
treemd -s 'Upgrades: Before and After' ref.md
```

**Guidelines:**

- MUST fall back to `treemd -l -n` when `-s` exits 1, and ask again with the exact title, or read the line range.
- MUST read a duplicated heading's later occurrence by its line range: `-s` returns the first match and only notes the duplicates on stderr. An anchor ending in `-1` or `-2` names the second or third heading with that slug.
- SHOULD query rows or columns of a section that holds a large table rather than read it with `-s`, which returns the table with all its padding.

## Read the section around a search hit

Locate the passage with `rg`, then ask treemd which section holds that line, and read only that section.

**Example:**

```sh
rg -n 'generate-jitconfig' docs/
treemd --at-line 150 docs/x.md                                            # "### Registration"
treemd -s "$(treemd --at-line 150 docs/x.md | sed -E 's/^#+ //')" docs/x.md
```

**Guidelines:**

- MUST strip the `#` markers from the `--at-line` result before passing it to `-s`, which rejects them.
- MUST read the line range from `treemd -l -n` instead of using `-s` when the heading `--at-line` returns is duplicated in the document, and read the lines around the hit directly when `--at-line` exits 1 because the hit precedes the first heading.

## Tables, links, frontmatter and code

**Example:**

```sh
treemd -q '.table[0].headers' doc.md                                                         # column names
treemd -q '.table[0].rows[][0]' doc.md                                                       # one column
treemd -q '.table[].rows[] | select(.[0] | contains("tokio"))' --query-output jsonl doc.md   # matching rows in any table
treemd -q '.link' index.md                                                                   # [text](target), to choose which link to follow
treemd -q '.link | url' index.md                                                             # targets only; not HTML anchors or images
treemd -q '.fm | .type' doc.md                                                               # one frontmatter field
treemd -q '.fm["user-invocable"]' doc.md                                                    # a key containing "-"
treemd -q '.fm | .type' doc.md | grep -q .                                                   # whether the field has a non-empty value
treemd -q '.code[bash]' doc.md                                                               # code blocks tagged exactly bash, not sh or shell
```

On a 55 KB document that was one padded table, the two matching rows printed about 580 bytes. Follow a chosen link with the section read above when its target names an `#anchor`.

**Guidelines:**

- MUST print table rows with `--query-output jsonl`: the default prints one cell per line with no row separator, so several rows cannot be told apart.
- MUST index each table (`.table[1]`) or iterate them all (`.table[]`) when a document may hold several: `.table[0]` reads only the first.
- MUST check the rows a `contains` filter returns, since it is a substring match (`tokio` also matches `tokio-rustls`).
- MUST test the presence of an exact heading with `treemd -s … > /dev/null`: `.h2[X]` is a case-insensitive substring match (`.h2[Install]` matches `## Reinstall`).
- MUST test a frontmatter field with `| grep -q .`, the one test treemd allows, since `-e` exits 0 for a missing key; it reports a missing key, an empty string, an empty list and `null` alike as unset.
- MUST write a frontmatter key that contains `-` in brackets (`.fm["user-invocable"]`): written bare, the rest of the key is read as a function name and the query fails.
- SHOULD discard `.link` results whose target appears only in the frontmatter when `treemd --version` is below 0.13.0, which also lists links written in frontmatter values.

## Fallbacks

Without treemd, `rg` stands in for the outline and the frontmatter map, and a ranged read prints the section.

**Example:**

```sh
rg -n '^#{1,6} ' doc.md
rg -U -o --no-heading -r '$1' '\A---\r?\n(?:(?:[^-\r\n]|-[^-\r\n]|--[^-\r\n])[^\n]*\n|\r?\n)*?description:[ \t]*([^\r\n]*)' -g '*.md' .
```

The second command reads each file's `description` only from a frontmatter block at the top of the file, so a `description:` line in the body or in a code block does not match.

**Guidelines:**

- SHOULD expect the fallback to keep a quoted value's quote characters.
- MUST read the frontmatter lines of a file whose fallback `description` value starts with `>`, `|` or an unclosed quote, or looks cut short: the search prints only the first line of a folded, block or multi-line value, and misses a value on the next line and TOML `+++` frontmatter.
- MUST check the lines around each section boundary taken from a heading search: it also matches `#` comment lines inside fenced code and headings inside HTML comments, and misses headings underlined with `===` or `---`.
- MUST NOT read a description with a plain `rg '^description:'`, which also matches lines in code blocks and in the bodies of files without frontmatter.
