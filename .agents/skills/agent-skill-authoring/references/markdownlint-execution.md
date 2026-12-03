# Protected Markdownlint Execution

Use the bundled `scripts/markdownlint/` package for actual YAML frontmatter
checks, explicit fence closure, local links and reference inventory. The
package runs AS001, AS010–AS013 and standard Markdown rules. The
[audit checklist](./audit-checklist.md) covers the remaining structure
validators, reports and network link-freshness audit.

## Install the bundled package

The private native-ESM package requires Node.js >=22 and these exact runtime
versions: [markdownlint-cli2 0.23.3](https://github.com/DavidAnson/markdownlint-cli2/tree/v0.23.3)
with its pinned markdownlint 0.41.1, [markdown-it 15.0.1](https://github.com/markdown-it/markdown-it/tree/15.0.1),
and [yaml 2.8.2](https://www.npmjs.com/package/yaml/v/2.8.2).
Later dependency versions are not qualified by this contract. The consumer's
own Node or dependency policy may be stricter.

This setup intentionally carries CLI2's complete runtime graph, including
markdownlint's micromark parser and CLI2 configuration loaders. It is not a
dependency-light replacement for the standard-library validators. The dependency
choices preserve these boundaries:

- CLI2 supplies the public custom-rule runner and warning-capable standard
  configuration. The older CLI2/markdownlint pair lacks this warning contract;
  markdownlint alone avoids runner dependencies but abandons this CLI2 foundation.
- yaml supplies decoded scalars and a source-aware AST with no runtime
  dependencies. Node built-ins or a hand-written scanner do not parse YAML 1.2;
  [js-yaml's object loader](https://github.com/nodeca/js-yaml/blob/4.1.0/README.md#api)
  does not supply the required scalar-style/source-range tree.
- markdown-it reuses CLI2's exact parser version without a second installation.
  [Micromark events](https://github.com/micromark/micromark/tree/4.0.2) are a viable,
  already-transitive alternative, but need a different shared-context adapter and
  closure qualification. Another parser adds a graph; hand-written scanning
  recreates list/blockquote semantics. A fence token alone is not proof of closure.

After installing or copying this skill, pack its bundled package and install
the resulting archive from your consumer project. Substitute the absolute path
to your copied skill; the archive is local, not a registry publication:

```bash
npm pack /absolute/path/to/copied-skill/scripts/markdownlint --ignore-scripts --pack-destination .
npm install --ignore-scripts ./agent-skill-markdownlint-0.0.0.tgz
node node_modules/agent-skill-markdownlint/cli.mjs --skill ./skills/example-skill
```

Installation can require network access; validation does not. Keep the consumer
lockfile and install dependencies before entering a network-disabled session.
A plain copied `.mjs` without its dependencies is not a supported setup. Do not
resolve runtime imports through the author's repository or an agent's global
skill directory. No `node_modules` belongs in the distributed skill.

## Declare inputs and scope

The CLI accepts repeatable `--skill DIR` for individual skills and
`--collection DIR` for collections. Every immediate directory in a collection,
including directory symlinks, requires a readable `SKILL.md`. It recursively
includes `references/**/*.md`; AS013 checks every discovered reference for flat placement.
Empty collections, zero selected documents, missing parents, invalid UTF-8,
read failures and reference-directory cycles fail preflight.

Reference directories, including `references` itself, must resolve inside the
canonical owning skill root. An external directory target fails preflight with
exit 2 before its contents are read; a prefix-sharing sibling is still external.
Internal directory links remain traversable, with cycle detection. Explicit
skill/collection-root links and existing reference-file/focused-file aliases
remain supported. This directory boundary is not a filesystem sandbox: file
aliases may still target external files.

`--file FILE` selects focused documents. Declared roots still undergo parent
preflight before that selection. A file within their inventory retains its
skill/reference kind; an unrelated file receives standard checks only.
`--rule AS001` selects a focused custom-rule set. Both options label the run
`partial`, never complete skill validation. `W1-full` means all selected root
documents, the bundled mandatory rules and the configured standard checks.
The existing structure gates still cover additional requirements. Output lists roots, document identities, rule scope
and the aggregate exit for completed runs. Infrastructure failures emit
diagnostics without a completion summary or `Checked` claims.

The supported exit contract is:

| Exit | Meaning                                                                    |
| ---- | -------------------------------------------------------------------------- |
| 0    | Successful declared-scope validation, including genuine warning advisories |
| 1    | Rule violations                                                            |
| 2    | Invocation, input, configuration, loading, runtime or coverage failure     |

**Guidelines:**

- MUST use declared skill or collection roots for mandatory checks, not a glob whose passing subset hides a missing `SKILL.md`.
- MUST retain the existing structure checks until the receiving project explicitly migrates their remaining responsibilities; `W1-full` alone does not satisfy them.
- MUST treat only exit 0 as success, and retain a focused run's partial scope in reports.

## Separate standard configuration from mandatory checks

`--config FILE` accepts an explicit JSON standard-rule object. Without it,
standard rules default to enabled. Their options, warning severity and inline
exceptions work through the public `markdownlint-cli2/markdownlint/promise`
API. For example, `{"default": false, "MD009": {"br_spaces": 0}}` selects only
the standard trailing-space check.

The public runner and CLI reject null, arrays, booleans, numbers and strings
with exit 2 before either rule pass. Omitted/undefined configuration retains
the enabled default; explicit configuration must be a non-null, non-array
object. This checks the existing object shape, not a separate deep schema.

The helper deliberately does not inherit parent/local CLI2 configuration,
globs, ignores, fixes or plugins. The mandatory custom pass hides configuration
discovery, supplies its rules directly, disables inline configuration and
frontmatter removal, and runs the selected mandatory rules at error severity. A standard
config setting `AS001: false`, an inline disable, or an inherited ignore cannot
suppress those mandatory checks. No document is auto-fixed.

CLI2 alone is not this guarantee: it converts rule exceptions to diagnostics,
so a crashed warning rule can exit successfully, even with its diagnostic
hidden by an inline exception. Standard execution uses
`handleRuleFailures: false`; custom execution records synchronous throws and
rejected promises independently of severity. Results must cover every selected
standard document, and successful custom callbacks witness every
document/rule pair. A coverage gap or exception overrides green sub-pass
results with exit 2. Completely disabled standard rules do not execute and
are not a runtime-failure control.

**Guidelines:**

- MUST use `runValidation` or the bundled CLI for the protected execution contract; directly loading `createRules` into an arbitrary CLI2 config supplies no preflight, coverage or failure-ledger guarantee.
- MUST pass standard configuration explicitly instead of relying on ambient CLI2 configuration discovery.
- MUST keep genuine advisories separate from infrastructure failures, even when both originate in warning rules.

## Consume the shared source context

The package's public ESM entries are:

```javascript
import { createRules, createConfiguration } from "agent-skill-markdownlint";
import { createContext } from "agent-skill-markdownlint/context";
import { runValidation } from "agent-skill-markdownlint/run";

const context = await createContext({ collections: ["./skills"] });
const result = await runValidation(context, {
  standardConfig: { default: true },
});
process.exitCode = result.code;
```

`createContext` accepts `skills`, `collections` and optional focused `files`.
It returns declared `roots`, `skillDirs`, a `documents` Map keyed by absolute
path, and `partial`. Each document carries `path`, `kind` (`skill`, `reference`
or `markdown`), owning `skillDir`, exact `bytes` and decoded `raw`, the leading
`frontmatter` block/boundary, `bodyOffset` in lines, and shared Markdown tokens.
Both passes use the captured strings, even if disk content changes afterward.
`params.lines` is preprocessed Markdown, not raw bytes. This contract does not
cover unsaved editor buffers.

`runValidation` accepts `additionalRules`, their explicit `ruleConfig`, and
optional focused `rules`. It returns `code`, `scope`, `roots`, `documents`,
`rules`, `findings` and `failures`. Standard and custom findings use the same
absolute paths listed in `documents`. Native separators are translated only at
the CLI2 input boundary; callbacks, coverage witnesses and POSIX-relative
formatter names map back to the original document keys. A POSIX filename's
literal backslashes are not separators. Windows path-dialect fixtures are
simulations, not native Windows execution evidence. Duplicate/unavailable identities, malformed
rules, runtime failures and disabled required execution fail rather than
silently disappearing. Consumers supply extensions directly; the helper does
not import configuration-discovered plugins.

## Interpret AS001 and AS010

AS001 parses only a leading, explicitly closed `---` YAML block using YAML 1.2
core, strict parsing and unique keys. One initial UTF-8 BOM immediately before
the opener is accepted without altering captured bytes/raw; misplaced or
repeated markers are not. BOMs inside scalars retain their decoded byte weight,
and LF/CRLF offsets remain original. The top level is a mapping. Required
`name` and `description` are nonempty decoded strings represented on one source
line. Names are
kebab-case, at most 64 characters, and match the owning directory. Descriptions
are at most 1,024 decoded UTF-8 bytes, not source spelling length.

Legal plain/single-quoted/double-quoted forms and YAML escapes are accepted.
Required fields reject plain inline-comment truncation, block/multiline forms,
aliases, anchors, explicit tags and non-string values. Optional metadata and
host extensions remain accepted as valid YAML; the check does not establish
that a receiving host supports them. Alias graphs are never expanded.
Parser errors and diagnostics retain original LF/CRLF source lines. See
[frontmatter-and-naming.md](./frontmatter-and-naming.md) for authoring choices.

AS010 uses body fence tokens from markdown-it. Only parser input gets normalized
line endings and a terminal newline: the raw snapshot stays untouched. That
newline retains an empty final list/blockquote content line. Fence maps and
content-line counts then distinguish an explicit matching closer from EOF or
container auto-closing, including empty fences without final newlines. Longer
matching markers close; shorter/wrong markers and over-indented closers do not.
Findings point to the original opener, including the frontmatter line offset.
Fenced YAML examples are not document frontmatter, and unrelated Markdown does
not receive skill rules.

## Interpret AS011–AS013

The [audit checklist](./audit-checklist.md) covers local paths, targets and
parent links. [Progressive disclosure](./progressive-disclosure.md) explains
the flat reference layout and leading-dot link convention.

**AS011 checks file paths.** In skill and reference bodies, write a local file
link with an explicit `./` or `../` prefix. Both the resolved path and its
symlink target must lie inside the owning skill directory. This also applies to
links to scripts and images used as ordinary link destinations. For a
non-Markdown destination only the boundary is checked, so a passing link
does not establish that the payload exists. URI and protocol-relative links
are skipped. The checker uses links parsed from Markdown, including used
reference definitions. Code, comments, HTML attributes, unused definitions
and text in a link title do not supply file destinations.

**AS012 checks Markdown targets and fragments.** A link to a `.md` file requires
a readable UTF-8 file with the exact directory and filename spelling. In a
searchable directory that cannot be listed, the checker uses metadata lookups
to verify spelling. An ambiguous spelling produces an AS012 finding.
Only directly linked targets are captured. A target
outside the declared inventory can supply headings without becoming a lint
input or contributing further links. A rejected path produces an AS011 finding.
An unavailable local Markdown target produces an AS012 availability finding,
even when the destination also names a fragment.

| Destination form                                          | Fragment lookup                                                                                                                                                                                                                                             |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `#topic`                                                  | Protected native MD051 on the captured document, including its HTML/custom anchors and line-number and top-of-file exceptions. Skill and reference inputs report these failures once under AS012. Unrelated Markdown follows the configured standard MD051. |
| `./topic.md#topic`, `./SKILL.md#topic`, `?view=raw#topic` | Heading lookup in the named document (or current document for a query alone). An empty fragment checks only the target.                                                                                                                                     |

File-qualified lookup splits the fragment and query before percent-decoding.
Thus `./file%23one.md?raw#install` checks the heading `install` in
`file#one.md`. Decode the path and fragment once each. Malformed UTF-8
escapes in the path produce AS011 and those in a qualified Markdown fragment
produce AS012. Native MD051 keeps its own comparison for bare fragments.

For a file-qualified fragment, the checker uses rendered text and inline code
in ATX and setext headings, including headings inside a list or blockquote.
It lowercases heading text, keeps Unicode letters, numbers and marks, ASCII
spaces, hyphens and underscores, and replaces each space with a hyphen.
Collisions take the next unused numeric suffix. Comparison is case-sensitive
and preserves Unicode normalization. HTML anchor attributes, images and
headings shown in code examples do not generate slugs.

**AS013 checks reference inventory.** Put each reference directly under
`references/` and link to it from the owning `SKILL.md`. A parent can use an
inline or reference-style link. An example in a code fence, an HTML comment
or an unused definition leaves the file orphaned. A real parent link with a
bad prefix or fragment still establishes reachability. A link to a nested
reference still produces a layout finding.

`context.declared` maps absolute paths to all declared parent and reference
snapshots. `context.targets` maps accepted direct Markdown paths to their
captured `bytes`, `raw` text and heading `anchors` set, or an `error` for
an unavailable target.

For extensions, `context.inventory` is a Map keyed by absolute reference
path. Its entries expose `path`, `parentPath`, `flat` and `reachable`.
A focused run retains the captured parent and full inventory while reporting
only selected documents. Different inventory paths keep separate entries
when they resolve to the same file.

AS013 establishes placement and reachability. The [audit checklist](./audit-checklist.md)
covers routing shape and attached normative content pending AS007 and AS008. The repository-wide link
checker also covers other Markdown and can report literal links in an
unclosed comment. The protected rules follow the Markdown parser for those
comments. Neither file validation nor heading lookup checks external URLs.
