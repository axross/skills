import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { createContext } from "../../skills/agent-skill-authoring/scripts/markdownlint/context.mjs";
import { runValidation } from "../../skills/agent-skill-authoring/scripts/markdownlint/run.mjs";
import { tempDir, writeSkill } from "../helpers/fixtures.mjs";

const routingBoundaries = [
  ["literal unequal backticks", ["", "``x`"], false],
  ["independent paragraph", ["", " independent"], false],
  ["empty ATX heading", [" #"], false],
  ["list-contained heading", ["  ## Nested"], true],
  ["paragraph after contained heading", ["  ## Nested", "independent"], false],
  ["paragraph after deeper contained heading", ["    ## Nested", "independent"], false],
  ["paragraph still contained after heading", ["  ## Nested", "  nested"], true],
  ["independent plus item", ["+ independent"], false],
  ["independent asterisk item", ["* independent"], false],
  ["adjacent empty plus marker", ["+"], false],
  ["adjacent empty asterisk marker", ["*"], false],
  ["separated empty plus item", ["", "+"], false],
  ["separated empty asterisk item", ["", "*"], false],
  ["adjacent non-one ordered marker", ["2. continued"], false],
  ["adjacent non-one parenthesis marker", ["2) continued"], false],
  ["adjacent zero ordered marker", ["0. continued"], false],
  ["adjacent nine-digit ordered marker", ["999999999) continued"], false],
  ["adjacent empty number-one marker", ["1."], false],
  ["adjacent empty parenthesis marker", ["1) \t"], false],
  ["independent number-one item", ["1. independent"], false],
  ["independent parenthesis item", ["1) independent"], false],
  ["leading-zero number-one item", ["01. independent"], false],
  ["nine-digit number-one item", ["000000001) independent"], false],
  ["separated non-one item", ["", "2. independent"], false],
  ["separated zero item", ["", "0) independent"], false],
  ["separated empty item", ["", "1."], false],
  ["contained ordered item", ["  1) nested"], true],
  ["separated contained non-one item", ["", "  2. nested"], true],
  ["malformed ordered lookalike", ["1.No marker"], true],
  ["overlong ordered lookalike", ["0000000001. No marker"], true],
  ["paragraph after empty contained quote", ["  >", "independent"], false],
  ["paragraph after quoted HTML child", ["  > <div>", "independent"], false],
  ["paragraph after empty contained list", ["", "  +", "independent"], false],
  ["paragraph after empty contained dash list", ["", "  -", "independent"], false],
  ["paragraph after contained declaration", ["  <!DOCTYPE html>", "independent"], false],
  ["paragraph after contained processing instruction", ["  <?instruction ?>", "independent"], false],
  ["paragraph after contained CDATA", ["  <![CDATA[example]]>", "independent"], false],
  ["paragraph after multiline contained HTML", ["  <script>", "  raw", "  </script>", "independent"], false],
  ["contained paragraph after HTML", ["  <script>", "  raw", "  </script>", "  nested"], true],
  ["paragraph after separated contained HTML", ["  <div>", "  raw", "  </div>", "", "independent"], false],
  ["paragraph exits unterminated contained HTML", ["  <div>", "independent"], false],
  ["paragraph exits unterminated contained raw HTML", ["  <script>", "independent"], false],
  ["paragraph after a contained custom opening tag", ["", "  <custom>", "independent"], false],
  ["paragraph after a contained custom closing tag", ["", "  </custom>", "independent"], false],
  ["custom opening tag in an open paragraph", ["  <custom>", "continued"], true],
  ["custom closing tag in an open paragraph", ["  </custom>", "continued"], true],
  ["paragraph remains within unterminated HTML", ["  <div>", "  nested"], true],
  ["paragraph after indented code", ["", "      example", "independent"], false],
  ["paragraph after tab-indented code", ["", "  \t  example", "independent"], false],
  ["indented code cannot interrupt paragraph", ["      example", "continued"], true],
  ["contained paragraph after indented code", ["", "      example", "  nested"], true],
  ["lazy paragraph after nonempty quote", ["  > nested", "continued"], true],
  ["lazy paragraph after nonempty list", ["  + nested", "continued"], true],
  ["contained plus item", ["  + nested"], true],
  ["contained asterisk item", ["  * nested"], true],
  ["independent HTML block", ["<div>", "independent", "</div>"], false],
  ["independent raw HTML", ["<script>", "example", "</script>"], false],
  ["independent processing instruction", ["<?instruction ?>"], true],
  ["independent declaration", ["<!DOCTYPE html>"], true],
  ["independent CDATA", ["<![CDATA[example]]>"], true],
  ["contained HTML block", ["  <div>", "  nested", "  </div>"], true],
  ["non-interrupting inline HTML", ["<span>continued</span>"], true],
  ["independent lowercase declaration", ["<!doctype html>"], true],
  ["independent mixed-case declaration", ["<!dOcTyPe html>"], true],
  ["contained lowercase declaration", ["  <!doctype html>", "  nested"], true],
  ["nonletter declaration lookalike", ["<!1 html>"], true],
  ["multiline routing example", ["", "``", "See [topic.md](./references/topic.md) for:", "``"], false],
  ["code-leading plus-like continuation", ["`example` + continued"], true],
  ["code-leading HTML-like continuation", ["`example` <div>continued</div>"], true],
  ["under-indented quote", [" > Independent"], false],
  ["list-contained quote", ["  > Nested"], true],
  ["under-indented ordered item", [" 1. Independent"], false],
  ["list-contained ordered item", ["  1. Nested"], true],
  ["list-contained paragraph", ["", "  nested"], true],
  ["independent asterisk thematic break", ["***"], false],
  ["independent dash thematic break", ["---"], false],
  ["independent underscore thematic break", ["_ _ _"], false],
  ["under-indented spaced thematic break", [" *\t* * "], false],
  ["list-contained thematic break", ["  ***"], true],
  ["paragraph after list-contained thematic break", ["  ***", "independent"], false],
  ["paragraph after deeper thematic break", ["    ***", "independent"], false],
  ["over-indented thematic-break-like continuation", ["      ***", "continued"], true],
  ["short thematic-break-like text", ["**"], true],
  ["mixed thematic-break-like text", ["*-*"], true],
  ["inline thematic-break example", ["`***`"], true],
  ["code-leading lazy thematic-break-like text", ["`example` ***"], true],
  ["unindented lazy continuation", ["continued"], true],
  ["under-indented lazy continuation", [" continued"], true],
  ["code-leading lazy heading-like text", ["`example` ## still continuation"], true],
  ["code-leading lazy quote-like text", ["`example` > still continuation"], true],
  ["code-leading lazy ordered-item-like text", ["`example` 1. still continuation"], true],
  ["hash-leading lazy inline code", ["#`example` ## still continuation"], true],
  ["code-leading lazy fence-like text", ["`example` ```still continuation"], true],
  ["independent code-leading paragraph", ["", "`example` ## independent"], false],
  ["unmatched backticks", ["", "``x"], false],
  ["matched inline example", ["", "``x``"], false],
  ["different-length run inside code", ["", "``x`y``"], false],
  ["independent heading", [" ## Independent"], false],
  ["invisible reference definition", ["", "[label]: https://example.com"], true],
  ["invalid reference definition", ["", "[label]: two unquoted words"], false],
];

const linkBoundaries = [
  ["unequal", ["``[gone](#missing)`"], 8],
  ["equal", ["``[gone](#missing)``"], null],
  ["internal single run", ["``x`[gone](#missing)``"], null],
  ["multiline code", ["before ``", "[gone](#missing)", "`` after"], null],
  ["multiline comment example", ["before ``", "literal <!--", "`` after", "", "[gone](#missing)", "-->"], 12],
  ["separate paragraphs", ["before ``", "", "[gone](#missing)", "`` after"], 10],
  ["independent heading", ["before ``", "## Independent", "[gone](#missing)", "`` after"], 10],
  ["separate list items", ["- before ``", "- [gone](#missing)", "  `` after"], 9],
  ["fenced boundary", ["before ``", "~~~", "hidden", "~~~", "[gone](#missing)", "`` after"], 12],
  ["closed HTML block", ["<script>``</script>", "[gone](#missing) ``"], 9],
  ["multiline HTML block", ["<script>``", "</script>", "[gone](#missing) ``"], 10],
  ["indented code boundary", ["    example ``", "[gone](#missing) ``"], 9],
  ["actual comment boundary", ["before ``", "<!-- comment -->", "[gone](#missing) ``"], 10],
  ["raw HTML attribute", ["<span title=\"``\">text</span>", "[gone](#missing) ``"], 9],
  ["HTML container ends", ["> <script>", "`[gone](#missing)`"], null],
  ["completed reference definition", ["[id]: /target``", "[gone](#missing) ``"], 9],
  ["HTML first list child", ["- <script>``</script>", "[gone](#missing) ``"], 9],
  ["escaped code opener", ["before \\`", "[gone](#missing) \\`"], 9],
  ["inline destination", ["[first](https://example.com/a``)", "[gone](#missing) ``"], 9],
  ["multiline inline title", ["[first](https://example.com/a \"title ``", "continued\")", "[gone](#missing) ``"], 10],
  ["URI autolink", ["<https://example.com/a``>", "[gone](#missing) ``"], 9],
  ["unordered definition", ["- [id]: /target``", "  [gone](#missing) ``"], 9],
  ["quoted multiline definition", ["> - [id]: /target", ">   \"title ``", ">   continued\"", ">   [gone](#missing) ``"], 11],
  ["lowercase declaration", ["before ``", "<!doctype html>", "[gone](#missing) ``"], 10],
  ["label code precedence", ["[first``](https://example.com/a)", "[gone](#missing) ``"], null],
];

async function validate(skills, rule) {
  const context = await createContext({ skills });
  const result = await runValidation(context, { rules: [rule], standardConfig: { default: false } });
  expect(result.failures).toEqual([]);
  expect(result.scope).toBe("partial");
  expect(result.code).toBe(result.findings.length ? 1 : 0);
  return result.findings.map(({ path, lineNumber, ruleNames }) => [path, lineNumber, ruleNames]);
}

describe.each(["\n", "\r\n"])("authored Markdown boundaries with %j endings", (eol) => {
  it.each(routingBoundaries)("locates the attached routing label and directive across %s", async (_name, separator, attached) => {
    const root = await tempDir();
    const skills = [];
    const expected = [];
    for (const [name, tail] of [["directive", ["- MUST preserve output."]], ["label", ["**Guidelines:**", "", "- MUST preserve output."]]]) {
      const lines = [
        "---", `name: ${name}`, "description: Exercises routing boundaries.", "---", "",
        "# Routing", "", "## Scope", "", "See [topic.md](./references/topic.md) for:", "", "- condition",
        ...separator, "", ...tail, "",
      ];
      const dir = await writeSkill(root, name, { raw: lines.join(eol), references: { "topic.md": ["# Topic", "", "Detail.", ""].join(eol) } });
      skills.push(dir);
      if (attached) {
        expected.push([join(dir, "SKILL.md"), 14 + separator.length, ["AS008"]]);
        if (name === "label") expected.push([join(dir, "SKILL.md"), 16 + separator.length, ["AS008"]]);
      }
    }
    expect(await validate(skills, "AS008")).toEqual(expected);
  });

  it("checks links between indented code blocks while ignoring unclosed comments, literal code and malformed syntax", async () => {
    const root = await tempDir();
    const dir = await writeSkill(root, "link-examples", {
      raw: [
        "---", "name: link-examples", "description: Checks rendered links.", "---", "", "# Link Examples", "",
        "    ```", "[hidden](./missing.md)", "    ```", "",
        "`[literal](./missing.md)`", "", "[malformed](./missing.md", "",
        '[external](https://example.com "`](../outside.md#bad)`")', "", "[real](../outside.md#bad)", "",
        "<!--", "[hidden](./missing.md)", "",
      ].join(eol),
    });
    expect(await validate([dir], "AS012")).toEqual([[join(dir, "SKILL.md"), 9, ["AS012"]]]);
    expect(await validate([dir], "AS011")).toEqual([[join(dir, "SKILL.md"), 18, ["AS011"]]]);
  });

  it.each(linkBoundaries)("locates actual links across %s", async (_name, body, line) => {
    const dir = await writeSkill(await tempDir(), "wrapped-link", {
      raw: ["---", "name: wrapped-link", "description: Exercises links.", "---", "", "# Wrapped Link", "", ...body, ""].join(eol),
    });
    const expected = line === null ? [] : [[join(dir, "SKILL.md"), line, ["AS012"]]];
    expect(await validate([dir], "AS012")).toEqual(expected);
  });
});
