import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { analyzeBody } from "../../skills/agent-skill-authoring/scripts/markdownlint/body.mjs";
import { proseFindings } from "../../skills/agent-skill-authoring/scripts/markdownlint/advisory-prose.mjs";
import { createParser } from "../../skills/agent-skill-authoring/scripts/markdownlint/links.mjs";
import { createContext } from "../../skills/agent-skill-authoring/scripts/markdownlint/context.mjs";
import { runValidation } from "../../skills/agent-skill-authoring/scripts/markdownlint/run.mjs";
import { tempDir, writeFileIn, writeSkill } from "../helpers/fixtures.mjs";

function check(id, lines, { rules = [id], auditMissingGuidelines = false } = {}) {
  const doc = { tokens: createParser().parse(lines.join("\n"), {}), kind: "skill", bodyOffset: 4 };
  return proseFindings(id, doc, analyzeBody(doc), {}, { rules: new Set(rules), auditMissingGuidelines });
}

describe("advisory prose checks", () => {
  it("shares placement ownership with AS006 and keeps malformed labels with AS004", () => {
    const body = ["# Sample", "", "- MUST move this list.", "", "Guidelines:", "", "- MUST retain this location."];
    expect(check("AS103", body)).toEqual([{ lineNumber: 7, detail: expect.stringMatching(/outside/) }]);
    expect(check("AS103", body, { rules: ["AS006", "AS103"], auditMissingGuidelines: true })).toEqual([]);
    expect(check("AS103", body, { rules: ["AS103"], auditMissingGuidelines: true })).toHaveLength(1);
  });

  it("recognizes short prose fences and counts only authored lines in the outer bullet", () => {
    const body = [
      "```text", "Too broad: use for code.", "```", "",
      "```text", "src/components/App", "```", "",
      "**Guidelines:**", "",
      "- MUST open the file", "  and check the name", "  then close it.", "",
      "  - SHOULD keep its examples", "    close to the subject.", "",
      "  ```text", "  $ ls --all", "  ```", "",
      "- MUST use a second file", "  and check its name", "  before reading it", "  and closing it.",
    ];
    expect(check("AS103", body)).toEqual([
      { lineNumber: 5, detail: expect.stringMatching(/text fence/) },
      { lineNumber: 26, detail: expect.stringMatching(/4 source prose lines/) },
    ]);
  });

  it("recognizes adjacent hedges, objectless actions and nested rules outside illustrative content", () => {
    const body = [
      "A demonstration.", "", "**Guidelines:**", "",
      "- **SHOULD** generally use the previous value.",
      "- MUST NOT attempt a restore.",
      "- MUST manage.",
      "- MUST support the recorded release.",
      "- MUST handle `target`.",
      "  - MAY remove stale files.",
      "  - `MUST` is part of the sample.",
      "  - “MUST remove” quotes the old rule.",
      "", "  > - SHOULD usually attempt recovery.",
      "", "- MUST validate the operation.", "", "  ```md", "  - MUST generally stop.", "  ```",
    ];
    expect(check("AS104", body)).toEqual([
      { lineNumber: 9, detail: expect.stringMatching(/SHOULD generally/) },
      { lineNumber: 11, detail: expect.stringMatching(/Vague action/) },
      { lineNumber: 14, detail: expect.stringMatching(/Nested normative/) },
    ]);
  });

  it("checks routing gestures, exempts actual names and naming instruction, and bounds bare See also", () => {
    const body = [
      "## Topic", "", "See [detail.md](./references/detail.md) for:", "",
      "- the limits to apply",
      "- naming the limits to apply",
      "- identify the flag, limit, or rule by name",
      "- the flag `--all`",
      "- the options for GitHub",
      "- the file-notation set",
      "", "See also [Guide for authors](./other.md).", "",
      "See also [other](./other.md) when changing the package.", "",
      "> See also [quoted](./other.md).",
    ];
    expect(check("AS105", body)).toEqual([
      { lineNumber: 9, detail: expect.stringMatching(/the limits/) },
      { lineNumber: 16, detail: expect.stringMatching(/Bare/) },
    ]);
  });

  it("defers malformed route shape and attached normative content to their active rules", () => {
    const malformed = ["## Topic", "", "See [wrong label](./references/detail.md) for:", "", "- the limits to apply"];
    expect(check("AS105", malformed)).toHaveLength(1);
    expect(check("AS105", malformed, { rules: ["AS007", "AS105"] })).toEqual([]);
    const normative = ["## Topic", "", "See [detail.md](./references/detail.md) for:", "", "- the limits authors MUST remember"];
    expect(check("AS103", normative, { rules: ["AS008", "AS103"] })).toEqual([]);
    expect(check("AS105", normative, { rules: ["AS008", "AS105"] })).toEqual([]);
  });

  it("maps verification and ordinary links after multiline syntax to their original source lines", () => {
    const body = [
      "Earlier `an", "illustration` and [another](./other.md", "  \"title\").",
      "**Verified against** SDK 4 and `https://sample.invalid`.",
      "Verified against [the actual upstream guide][upstream].",
      "Verified against SDK 6.", "",
      "[upstream]: https://vendor.example/guide", "", "Use version 7.",
    ];
    expect(check("AS106", body)).toEqual([
      { lineNumber: 8, detail: expect.stringMatching(/SDK 4/) },
      { lineNumber: 10, detail: expect.stringMatching(/SDK 6/) },
    ]);
    const children = createParser().parse(body.join("\n"), {}).find(token => token.type === "inline").children;
    expect(children.filter(token => token.type === "link_open").map(token => token.map[0])).toEqual([1, 4]);
  });

  it("requires a non-RFC upstream URL outside illustrative content for a version pin", () => {
    const body = [
      "This requires SDK 57.",
      "Read [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119).", "",
      "Ignore the inline `https://tutorial.invalid` and <code>https://demo.invalid</code>.", "",
      "> [Sample](https://quoted.invalid).", "",
      "```sh", "curl https://example.invalid", "```",
    ];
    expect(check("AS106", body)).toEqual([{ lineNumber: 5, detail: expect.stringMatching(/SDK 57/) }]);
    expect(check("AS106", [...body, "", "See https://vendor.example/sdk."])).toEqual([]);
    expect(check("AS106", ['For example, write “version 12”.', "", "`SDK 9` is illustrative."])).toEqual([]);
  });

  it("accepts an RFC citation on a verification line and still requires a vendor URL for a version pin", () => {
    const claim = "Verified against [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110).";
    expect(check("AS106", [claim])).toEqual([]);
    expect(check("AS106", [claim, "", "Use version 8."])).toEqual([
      { lineNumber: 7, detail: expect.stringMatching(/version 8/) },
    ]);
  });

  it("excludes quoted prose links and bare URLs while keeping document and verification locations", () => {
    const quoted = [
      "Use version 8.", "",
      'For example, “see [a guide](https://sample.example "Sample")',
      "and https://another.example in the guide”.",
    ];
    expect(check("AS106", quoted)).toEqual([{ lineNumber: 5, detail: expect.stringMatching(/version 8/) }]);
    expect(check("AS106", [...quoted, "Actual source: [“Guide”](https://vendor.example)."])).toEqual([]);
    expect(check("AS106", [
      'Verified against "[sample](https://sample.example)" only.',
      "Verified against “some",
      "wrapped [guide](https://example.com)”.",
      'Verified against [the "real" guide](http://vendor.example "link title").',
      'Verified against “quoted https://example.com”, per [source](https://real.example).',
    ])).toEqual([
      { lineNumber: 5, detail: expect.stringMatching(/Verification states/) },
      { lineNumber: 6, detail: expect.stringMatching(/Verification states/) },
    ]);
    expect(check("AS106", ["The text “use", "version 8” is a quotation."])).toEqual([]);
  });

  it.each([
    ["‘don’t", "rely on [this guide](https://example.invalid)’."],
    ["'don't", "rely on [this guide](https://example.invalid)'."],
  ])("keeps contractions inside the quotation that contains a link: %s", (start, end) => {
    const body = ["Use version 8.", "", "For example, " + start, end];
    expect(check("AS106", body)).toEqual([{ lineNumber: 5, detail: expect.stringMatching(/version 8/) }]);
    expect(check("AS106", [...body, "Don't omit [the source](https://vendor.example)."])).toEqual([]);
  });

  it("accepts authored HTML anchor destinations while excluding other attributes, literal code and quotations", () => {
    expect(check("AS106", [
      'Verified against <A CLASS="test" HrEf="https://vendor.example/docs">the official release guide</A>.',
      "Verified against <a href='http://vendor.example/' >help</a>.",
      'Verified against <a title="the source" href=https://vendor.example>details</a>.',
      'Verified against <a data-href="https://wrong.example">an unlinked title</a>.',
      `Verified against <a title='href="https://wrong.example"' href="./local">details</a>.`,
      'Verified against <span href="https://wrong.example">an example</span>.',
      'Verified against <code><a href="https://wrong.example">the literal</a></code>.',
      'Verified against “try <a href="https://wrong.example">the guide</a>”.',
      'Verified against “an example”, per <a href="https://vendor.example">“The guide”</a>.',
    ])).toEqual([8, 9, 10, 11, 12].map(lineNumber => ({ lineNumber, detail: expect.stringMatching(/Verification/) })));
  });

  it("accepts a verification citation in either cell of its own physical table row", () => {
    const rows = [
      "| Check | Source |", "| --- | --- |",
      "| Verified against SDK 8 | [release](https://vendor.example) |",
      "| [release](https://vendor.example) | Verified against SDK 9 |",
      "| Verified against SDK 10 | no source |",
      "| Another topic | <a href=https://vendor.example>guide</a> |",
      "| Verified against SDK 11 | Verified against SDK 12 |",
    ];
    expect(check("AS106", rows)).toEqual([
      { lineNumber: 9, detail: expect.stringMatching(/SDK 10/) },
      { lineNumber: 11, detail: expect.stringMatching(/SDK 11/) },
    ]);
  });

  it("excludes hidden inline links and their descendants with or without an unrelated HTML block", () => {
    const hidden = '<a hidden href="https://vendor.example">guide</a>';
    const wrapped = '<span inert>[guide](https://vendor.example)</span>';
    const visible = '<a href="https://vendor.example">guide</a>';
    for (const extra of [[], ["", "<div>Other content.</div>"]]) {
      expect(check("AS106", ["Verified against " + hidden + ".", ...extra])).toEqual([
        { lineNumber: 5, detail: expect.stringMatching(/without an upstream URL/) },
      ]);
      expect(check("AS106", ["Use SDK 8.", "", "See " + wrapped + ".", ...extra])).toEqual([
        { lineNumber: 5, detail: expect.stringMatching(/Version pin/) },
      ]);
      expect(check("AS106", ["Verified against " + visible + ".", ...extra])).toEqual([]);
    }
  });

  it("counts a visible link in a multiline HTML block and maps its verification to a physical line", () => {
    const body = [
      "Use version 8.", "", "<section>", "<p>Verified against SDK 8.</p>",
      '<a href="https://vendor.example/docs">the official guide</a>', "</section>",
    ];
    expect(check("AS106", body)).toEqual([{ lineNumber: 8, detail: expect.stringMatching(/SDK 8/) }]);
    body[3] = "<p>Release notes</p>";
    expect(check("AS106", body)).toEqual([]);
    body[4] = '<p>Verified against <a href="https&#x3A;//vendor.example/docs">the guide</a>.</p>';
    expect(check("AS106", body)).toEqual([]);
  });

  it("keeps an HTML newline entity on its physical source line", () => {
    const body = [
      "<section>", "Other text&#10;and the same line.",
      "Verified against SDK 8.", '<a href="https://vendor.example">the guide</a>', "</section>",
    ];
    expect(check("AS106", body)).toEqual([{ lineNumber: 7, detail: expect.stringMatching(/SDK 8/) }]);
    body[2] += ' &#10;<a href="https://vendor.example">a citation on this line</a>.';
    expect(check("AS106", body)).toEqual([]);
  });

  it("ignores quoted, inert, hidden and illustrative HTML destinations, including across blank lines", () => {
    const link = '<a href="https://sample.example/">guide</a>';
    const body = [
      "Use version 8.", "", "<div>",
      '<div hidden>', "", link, "", '</div>',
      '<span aria-hidden="true">' + link + '</span>',
      '<div style="display: none">' + link + '</div>',
      '<div inert>' + link + '</div>',
      '<template>' + link + '</template>',
      '<script>' + link + '</script>',
      '<style>p { background: url(https://sample.example/) }</style>',
      '<blockquote>' + link + '</blockquote>',
      '<pre><code>' + link + '</code></pre>',
      '<!-- ' + link + ' -->',
      'For example, “read ' + link + '”.',
      '</div>', '', '```html', link, '```', '',
      '**Examples:**', '', '<div>', link, '</div>',
    ];
    expect(check("AS106", body)).toEqual([{ lineNumber: 5, detail: expect.stringMatching(/version 8/) }]);
    expect(check("AS106", [...body, "", "## Release", "", "<div>", link, "</div>"])).toEqual([]);
  });

  it("excludes both inline and following example bodies as sources of pins and citations", () => {
    expect(check("AS106", ["**Examples:** Use version 9.", "", "Verified against SDK 5."])).toEqual([]);
    expect(check("AS106", [
      "Use version 8.", "", "**Examples:** See [guide](https://example.com/one).", "",
      "[Another guide](https://example.com/two).", "", "## Requirements", "",
      "Verified against SDK 8.",
    ])).toEqual([{ lineNumber: 13, detail: expect.stringMatching(/Verified against SDK 8/) }]);
    expect(check("AS106", ["Use version 8.", "", "**Examples:** See [guide](https://example.com)."])).toEqual([
      { lineNumber: 5, detail: expect.stringMatching(/version 8/) },
    ]);
    expect(check("AS106", [
      "Use version 8.", "", "**Examples:** See [guide](https://example.com).", "", "## Requirements", "",
      "The actual vendor URL is https://vendor.example/docs.",
    ])).toEqual([]);
  });

  it("gives basename advice only to flat reachable references on the public runner", async () => {
    const dir = await writeSkill(await tempDir(), "sample", {
      body: "# Sample\n\n[snapshot](./references/Snapshot.md) and [nested](./references/deep/Other.md)\n",
      references: { "Snapshot.md": "# Snapshot", "Unlinked.md": "# Unlinked" },
    });
    await writeFileIn(dir, "references/deep/Other.md", "# Other");
    const context = await createContext({ skills: [dir] });
    const analyze = async rules => {
      const result = await runValidation(context, { rules, standardConfig: { default: false } });
      expect(result.failures).toEqual([]);
      return result.findings.filter(f => f.ruleNames.includes("AS105"));
    };
    const expected = [expect.objectContaining({ severity: "warning", path: join(dir, "references", "Snapshot.md"), lineNumber: 1, errorDetail: expect.stringMatching(/basename "Snapshot.md"/) })];
    expect(await analyze(["AS013", "AS105"])).toEqual(expected);
    expect(await analyze(["AS105", "AS013"])).toEqual(expected);
  });
});
