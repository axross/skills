# yq

Apply this reference when writing a yq expression to read or change part of a YAML or TOML file — a configuration file, a CI workflow, a `Cargo.toml` — without printing the file. Use [mikefarah yq](https://mikefarah.gitbook.io/yq/) v4; without it, locate the key with a search and read that range. Behaviour below was run with yq 4.54.3 and 4.55.1.

## Which yq

Two unrelated programs install as `yq`, with different syntax. mikefarah yq's version output names `mikefarah`; a filter written for it can fail, or mean something else, in the other.

**Guidelines:**

- MUST read `yq --version` before writing a yq expression, and treat `yq` as absent, falling back to a search and a ranged read, when the output does not name mikefarah.

## Read values, counts and outlines

**Example:**

```sh
yq -o=json -I0 'keys' .github/workflows/ci.yaml           # top-level keys
yq '.jobs.build."runs-on"' .github/workflows/ci.yaml       # one value; quote a key containing "-"
yq '.jobs.build.steps | length' .github/workflows/ci.yaml  # a count
yq '.jobs | has("deploy")' .github/workflows/ci.yaml                     # presence: true or false
yq '.jobs.build.steps[:5][].name' .github/workflows/ci.yaml               # a bounded list
yq '.. | path | select(length <= 2) | join(".")' .github/workflows/ci.yaml   # the shape, two levels deep
yq -o=json -I0 'keys' Cargo.toml                           # a TOML structure, as compact JSON
yq 'select(document_index == 1) | .metadata.name' all.yaml # one document of a multi-document file
```

yq keeps comments attached to the keys they precede. On a 25 KB workflow with a long header comment, `yq 'keys'` printed 8,560 bytes, and `yq -o=json -I0 'keys'` printed 54. For a `.toml` file, output defaults to TOML, which cannot print a list at the top level: `yq 'keys' Cargo.toml` fails with exit status 1.

**Guidelines:**

- MUST add `-o=json -I0` to any query whose answer is a list or a mapping, rather than a single scalar.
- MUST NOT read absence from `null`: a missing key prints `null` with exit status 0. Test with `has()`, or `-e`, which exits 1 on `null` or `false` and writes an error to stderr.
- MUST select a document of a multi-document file with `select(document_index == N)`, or a `select(…)` on a field such as `.kind` placed at the top level of the expression; an expression otherwise runs once per document and prints each result between `---` separators.
- MUST keep stderr out of the answer (no `2>&1`): yq writes warnings there, such as one per call when an expression reads through a merge key (`<<: *anchor`) and one per call when `-p toml` is passed without `-o`.
- SHOULD print a scalar without `-o=json` when its exact source text matters: yq prints `012` and `1.10` as written, and `-o=json` converts `012` to `12`.

## Editing in place

yq edits keep comments, but even a one-key edit drops blank lines and re-wraps multi-line and folded scalars across the whole file; on a hand-formatted workflow of a few hundred lines one edit changed dozens of unrelated lines. Pass outside values through the environment with `strenv()` (a string) or `env()` (parsed as YAML).

**Example:**

```sh
yq '.image.tag = "1.4.2"' values.yaml | diff values.yaml - | head -n 40
yq -i '.image.tag = "1.4.2"' values.yaml
NAME="$RELEASE" yq -i '.metadata.name = strenv(NAME)' deploy.yaml
```

The first line previews the edit as a diff, which [editing.md](./editing.md) requires before writing; when it shows lines other than the edited key, edit the range as text instead.

## Markdown frontmatter

yq can read the frontmatter of a Markdown file with `--front-matter=extract`, but on a file with no frontmatter it parses the whole file as YAML and can print a line of the body with exit status 0.

**Guidelines:**

- MUST NOT read Markdown frontmatter with `yq --front-matter=extract`; [markdown.md](./markdown.md) gives the remedy with treemd and without it.
