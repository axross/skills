# Interpreting Authoring Advisories

The [protected workflow](./markdownlint-execution.md) runs AS101–AS106 on skill documents. Warnings alone allow exit 0. Mandatory violations give 1, crashes or incomplete requested measurements give 2. Each document warning names its rule, source path, original line and matched phrase or measurement.

**Guidelines:**

- SHOULD weigh warnings in context and revise or explain exceptions.

## Trace a legacy warning

Plain Guidelines and Example labels used to draw warnings. They now fail AS004.

| Legacy signal                          | Rule  | Evidence                                                                           |
| -------------------------------------- | ----- | ---------------------------------------------------------------------------------- |
| Frontmatter name or description opener | AS101 | `-guidelines`, document voice or “The ability to”                                  |
| Parent size or section length          | AS102 | Raw bytes or top-level items                                                       |
| Normative bullet outside Guidelines    | AS103 | AS006 owns explicit lists it flags in opt-in audits. AS008 owns normative routing. |
| Plain Guidelines or Example(s) label   | AS004 | Mandatory format                                                                   |
| Fenced `text` example                  | AS103 | Prose or layout                                                                    |
| Adverb after keyword                   | AS104 | “MUST NOT attempt” names the prohibited action.                                    |
| Empty route                            | AS105 | AS007 owns malformed routes and AS008 normative routing.                           |
| “Verified against” or version pin      | AS106 | Illustrative code URLs do not count.                                               |

The protected checks also flag long guideline bullets (more than three source
prose lines, AS103), objectless vague actions and nested rule candidates
(AS104), and bare “See also” routing (AS105). AS105 checks the basename of
flat, parent-linked reference files against the ASCII kebab-case convention.
AS013 owns nested or orphaned reference diagnostics. A matching phrase or
filename is a prompt to inspect the authoring choice.

**Guidelines:**

- MUST map each old signal and its source location to the current rule.
- MUST assess the named activity and concrete trigger for AS101. Check Trigger, Identity, Boundary and Coverage.
- MUST compare AS102 measurements with the budgets below.
- MUST check section boundaries for AS103 and distinguish AS006 and AS008.
- MUST fix plain labels under AS004.
- SHOULD consider a blockquote for short prose. A snippet that depends on verbatim layout can keep its fence.
- MUST read AS104 verbs in context.
- MUST name the fact or decision a route supplies. Prose explaining the pattern can be valid.
- MUST check verification lines for a URL and documents with recognized version pins for non-RFC documentation URLs. Verify that the source supports the claim.

## Budget measurements

AS102 counts unterminated final lines. Description bytes measure decoded YAML, excluding quotes and escape overhead.

| Measure                                | Advisory boundary                                                       |
| -------------------------------------- | ----------------------------------------------------------------------- |
| Parent or reference lines              | Over 500 lines. Below 30, check whether a reference needs its own file. |
| Parent file size                       | Over 23,800 raw UTF-8 bytes (5,000 tokens at 4.76 bytes per token).     |
| Top-level guideline items in a section | Near seven.                                                             |
| One parent's description               | Over 800 decoded bytes. AS001 enforces 1,024.                           |
| Mean description size for a collection | Over 640 decoded bytes for a requested complete measurement.            |

**Guidelines:**

- SHOULD target about seven top-level guidelines per section and weigh splits at 8–10.
- MUST split or explain why the exception is necessary at 11 or more.

In Node, import `estimateTokens` from `scripts/token-estimate.mjs`. Calling it with rawBytes returns the displayed estimate, `Math.round(rawBytes / 4.76)`. A 23,801-byte parent warns even at 5,000 estimated tokens. On 29 source parents at `7259ba3` versus `o200k_base`, signed errors spanned −15.71% to +10.30% (18 within ±5%, mean absolute error 4.54%). Text and tokenizer matter.

## Measure a collection

Pass repeatable collection roots and opt in to the report. From a project
with the [package and sample configuration installed](./markdownlint-setup.md):

```bash
./node_modules/.bin/agent-skill-markdownlint --collection skills --corpus --config .markdownlint.json
```

To make the same selection in JavaScript, save this module as
`measure-skills.mjs` in the project and run `node measure-skills.mjs` from the
project root. Both `./skills` and the configuration path resolve from that
working directory.

```javascript
import { readFile } from "node:fs/promises";

try {
  const { createContext } = await import("agent-skill-markdownlint/context");
  const { runValidation } = await import("agent-skill-markdownlint/run");
  const standardConfig = JSON.parse(
    await readFile(".markdownlint.json", "utf8"),
  );
  const context = await createContext({ collections: ["./skills"] });
  const result = await runValidation(context, { corpus: true, standardConfig });
  for (const collection of result.collections) {
    console.log(
      collection.root,
      collection.parentCount,
      collection.meanDescriptionBytes,
    );
  }
  for (const failure of result.failures) {
    console.error(failure);
  }
  process.exitCode = result.code;
} catch (error) {
  console.error(error?.message ?? error);
  process.exitCode = 2;
}
```

Each CLI `Corpus:` record and API `collections` entry identifies the root,
absolute parent paths, parent count, total decoded description bytes and
arithmetic mean. Each distinct declared collection is measured separately,
including when two roots point to the same underlying files. Descriptions of
400 and 900 bytes give a total of 1,300 and a mean of 650. The 900-byte file
gets an individual warning, and the collection gets one mean-size warning.

Corpus mode requires whole collections. Individual skill inputs, focused file
or rule selections, empty collections, missing or invalid descriptions, and
incomplete membership prevent a complete report and yield exit 2. Each
measurement uses the same captured parent text as document validation.
