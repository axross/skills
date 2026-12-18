# Editing Without Reading Everything

Apply this reference when a task changes part of a file whose rest you do not need to see: one value in a manifest or config, one section of a document, a few lines of a long source file. Printing the whole file to change one line spends its full size in tokens, and again if the edited file is printed back to check it.

## Change a value with a command

A structured file can be changed by naming the path to the value. The tool that owns the file is the safest editor, since it keeps the file's format and any derived state such as a lockfile.

| File                        | Command                                                     | Notes                                                                                   |
| --------------------------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| `package.json`              | `npm pkg set scripts.lint="eslint ."`, `npm pkg delete KEY` | the package manager keeps the format                                                    |
| YAML, TOML                  | `yq -i '.image.tag = "1.4.2"' values.yaml`                  | keeps comments; drops blank lines and re-wraps multi-line scalars; see [yq.md](./yq.md) |
| JSON without an owning tool | `jq '…' f.json > f.json.tmp && mv f.json.tmp f.json`        | re-serialises; see [jq.md](./jq.md)                                                     |

**Guidelines:**

- MUST preview a command edit before writing it where the tool can (`yq` without `-i` piped to `diff`), and check the diff, not the whole file, afterwards (`git diff -- FILE`).
- SHOULD prefer the owning tool's command to a generic query tool, and a query tool to rewriting the file by hand, except for hand-formatted YAML such as a CI workflow, where a text edit of the located range keeps unrelated lines intact.
- MUST bound the preview (`| head -n 40`) and fall back to a text edit when it shows changes outside the edited key.

## Locate before a text edit

A text editor or a host edit tool needs the exact surrounding text, not the whole file. Find the line with a search, or a Markdown section's range with `treemd -l -n`, read a small range around it, and edit that. Where the host's edit tool accepts only text read through the host's own read tool, read the range with that tool's offset and limit rather than with `sed -n`.

**Example:**

```sh
rg -n 'retryLimit' src/config.ts             # line 214
sed -n '205,225p' src/config.ts              # the context the edit needs
```

**Guidelines:**

- MUST read only the range around an edit in a large file, located with a search or an outline, unless the change depends on the rest of the file.
- SHOULD verify an edit by reading its diff or the edited range, not by printing the whole file again.
