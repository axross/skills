import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { createContext } from "../../skills/agent-skill-authoring/scripts/markdownlint/context.mjs";
import { runValidation } from "../../skills/agent-skill-authoring/scripts/markdownlint/run.mjs";
import { tempDir, writeFileIn, writeSkill } from "../helpers/fixtures.mjs";
import { runScript } from "../helpers/run.mjs";

const CLI = "skills/agent-skill-authoring/scripts/markdownlint/cli.mjs";
const COMPACT = "The RFC 2119 keywords in this document are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).";
const FULL = 'The key words "MUST", "MUST NOT", "REQUIRED", "SHALL", "SHALL NOT", "SHOULD", "SHOULD NOT", "RECOMMENDED", "MAY", and "OPTIONAL" in this document are to be interpreted as described in [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html).';
const RULE_SECTION = "## Rules\n\nThis section demonstrates its purpose.\n\n**Guidelines:**\n\n- SHALL preserve output.\n";
const ROUTE = "## Topic\n\nSee [topic.md](./references/topic.md) for:\n\n";

/** exercise a selected public contract using actual captured Markdown and protected CLI2 execution. */
async function check(id, body, { eol = "\n", name = "fixture-skill", ruleConfig = {}, standardConfig = { default: false } } = {}) {
  const dir = await writeSkill(await tempDir(), name, {
    raw: `---\nname: ${name}\ndescription: A body contract fixture.\nwhen_to_use: In the validator tests.\n---\n\n${body}`.replaceAll("\n", eol),
    references: { "topic.md": "# Topic\n\nA substantive reference.\n".replaceAll("\n", eol) },
  });
  const result = await runValidation(await createContext({ skills: [dir] }), { rules: [id], ruleConfig, standardConfig });
  expect(result.failures).toEqual([]);
  expect(result.scope).toBe("partial");
  return result;
}

describe("AS002 title profile", () => {
  it.each([
    ["fixture-skill", "Fixture Skill", 0],
    ["fixture-skill", "Fixture Skill Rules", 1],
    ["end-to-end-testing", "End-to-End Testing", 0],
    ["high-fidelity-ui-design", "High-Fidelity UI Design", 0],
    ["github-operation", "GitHub Operation", 0],
    ["github-operation", "Github Operation", 1],
    ["next-app-development", "Next.js App Development", 0],
    ["tanstack-query-development", "TanStack Query Development", 0],
    ["working-with-api-v2", "Working with API V2", 0],
    ["working-with-api-v2", "Working With Api v2", 1],
    ["review-of", "Review Of", 0],
    ["weekend-to-end", "Weekend to End", 0],
    ["rfc-2119-json-yaml-cli", "RFC 2119 JSON YAML CLI", 0],
    ["constructor-skill", "Constructor Skill", 0],
    ["constructor-skill", "constructor Skill", 1],
    ["fixture-skill", "[Fixture Skill](https://example.com)", 1],
    ["fixture-skill", "![Fixture Skill](https://example.com/image.png)", 1],
    ["fixture-skill", "<span>Fixture Skill</span>", 1],
    ["fixture-skill", "`Fixture Skill`", 1],
    ["fixture-skill", "**Fixture** _Skill_", 0],
  ])("renders %s as %s", async (name, title, code) => {
    const result = await check("AS002", `# ${title}\n`, { name });
    expect(result.code).toBe(code);
    if (code) expect(result.findings).toContainEqual(expect.objectContaining({ ruleNames: ["AS002"], lineNumber: 7 }));
  });

  it("does not mistake quoted/fenced headings for the missing parent title", async () => {
    expect((await check("AS002", "> # Fixture Skill\n\n```markdown\n# Fixture Skill\n```\n")).code).toBe(1);
    expect((await check("AS002", "# **Fixture** Skill\n")).code).toBe(0);
  });

  describe.each(["\n", "\r\n"])("metadata prerequisites under %j", (eol) => {
    describe.each([["AS002"], ["AS001", "AS002"]])("with selected rules %j", (...rules) => {
      it.each([
        ["missing", "", 1],
        ["null", "description: null", 1],
        ["numeric", "description: 42", 1],
        ["empty", "description: ''", 1],
        ["oversized", "description: " + "é".repeat(513), 1],
        ["byte boundary", "description: " + "é".repeat(512), 0],
      ])("checks the title independently of a %s description", async (_kind, description, descriptionErrors) => {
        const dir = await writeSkill(await tempDir(), "fixture-skill", {
          raw: `---\nname: fixture-skill\n${description}\n---\n\n# Wrong Title\n`.replaceAll("\n", eol),
        });
        const result = await runValidation(await createContext({ skills: [dir] }), { rules, standardConfig: { default: false } });
        expect(result).toMatchObject({ code: 1, scope: "partial", failures: [], rules });
        expect(result.findings.filter(f => f.ruleNames[0] === "AS002")).toEqual([
          expect.objectContaining({ lineNumber: 6, errorDetail: "Expected root H1 title: Fixture Skill" }),
        ]);
        expect(result.findings.filter(f => f.ruleNames[0] === "AS001")).toHaveLength(rules.includes("AS001") ? descriptionErrors : 0);
      });

      it.each([
        ["missing title", "A paragraph, not a title.\n", 1],
        ["valid title", "# Fixture Skill\n", 0],
      ])("preserves %s checking when description is invalid", async (_kind, body, titleErrors) => {
        const dir = await writeSkill(await tempDir(), "fixture-skill", {
          raw: `---\ndescription: null\nname: fixture-skill\n---\n\n${body}`.replaceAll("\n", eol),
        });
        const result = await runValidation(await createContext({ skills: [dir] }), { rules, standardConfig: { default: false } });
        expect(result.failures).toEqual([]);
        expect(result.findings.filter(f => f.ruleNames[0] === "AS002")).toHaveLength(titleErrors);
        expect(result.findings.filter(f => f.ruleNames[0] === "AS001")).toEqual(rules.includes("AS001") ? [
          expect.objectContaining({ lineNumber: 2, errorDetail: expect.stringContaining("description:") }),
        ] : []);
        expect(result.code).toBe(titleErrors || (rules.includes("AS001") ? 1 : 0));
      });

      it.each([
        ["invalid YAML", "name: fixture-skill\ndescription: [unterminated"],
        ["non-mapping YAML", "- fixture-skill"],
        ["missing name", "description: text"],
        ["invalid name", "name: Bad-name\ndescription: null"],
        ["mismatched directory", "name: other-skill\ndescription: text"],
      ])("does not infer a title from %s", async (_kind, metadata) => {
        const dir = await writeSkill(await tempDir(), "fixture-skill", {
          raw: `---\n${metadata}\n---\n\n# Wrong Title\n`.replaceAll("\n", eol),
        });
        const result = await runValidation(await createContext({ skills: [dir] }), { rules, standardConfig: { default: false } });
        expect(result.failures).toEqual([]);
        expect(result.findings.filter(f => f.ruleNames[0] === "AS002")).toEqual([]);
        expect(result.code).toBe(rules.includes("AS001") ? 1 : 0);
      });
    });
  });
});

describe.each(["\n", "\r\n"])("body contracts under %j", (eol) => {
  it.each([
    [COMPACT, 0], [FULL, 0],
    [FULL.replace(/"([^"]+)"/g, '“$1”').replace(' in this', '\n in this'), 0],
    [FULL.replace('"MUST", "MUST NOT"', '"MUST NOT", "MUST"').replace('"SHALL",', '"SHALL", "NOT RECOMMENDED",').replace('https:', 'http:'), 0],
    [FULL.replace('"MUST"', '**"MUST"**'), 0],
    [COMPACT.replace('[RFC 2119]', '[RFC   2119]'), 0],
    [FULL.replace('[RFC 2119]', '[RFC\n  2119]'), 0],
    [COMPACT.replace('[RFC 2119]', '[**RFC 2119**]'), 0],
    ['The [RFC 2119](https://www.rfc-editor.org/rfc/rfc2119.html) keywords in this document are to be interpreted as described in RFC 2119.', 1],
    [COMPACT.replace('RFC 2119 keywords', 'RFC ![](pixel.png)2119 keywords'), 1],
    [FULL.replace('key words', 'key <span></span>words'), 1],
    [COMPACT.replace('[RFC 2119]', '[RFC <span></span>2119]'), 1],
    [COMPACT.replace('[RFC 2119]', '[RFC 2118]'), 1],
    [FULL.replaceAll(', ', ' '), 1],
    [COMPACT.replace('www.rfc-editor.org/rfc/rfc2119.html', 'datatracker.ietf.org/doc/html/rfc2119'), 0],
    [COMPACT.replace('RFC 2119 keywords', 'RFC keywords'), 1],
    [FULL.replace('"SHALL NOT", ', ''), 1],
    [COMPACT + "\n\n" + FULL, 1],
    ["> " + COMPACT, 1],
    ["```markdown\n" + COMPACT + "\n```", 1],
    [COMPACT + "\n\nAnother introductory paragraph.", 1],
    [COMPACT + "\n\n**<!-- invisible -->**", 0],
    [COMPACT + "\n\n[**<!-- invisible -->**](https://example.com)", 0],
    [COMPACT + "\n\n<span> </span>", 0],
    [COMPACT + "\n\n*<span></span>*", 0],
    [COMPACT + "\n\n<!-- invisible -->", 0],
    [COMPACT + "\n\n[topic]: https://example.com", 0],
    [COMPACT + "\n\n`introductory code`", 1],
    [COMPACT + "\n\n![](diagram.svg)", 1],
    [COMPACT + "\n\n<div>Independent introduction.</div>", 1],
    [COMPACT + '\n\n<img src="diagram.svg">', 1],
    [COMPACT + '\n\n<svg><path d="M0 0 L1 1" /></svg>', 1],
    [COMPACT + "\n\n<div> </div>", 0],
    ["<div>Independent introduction.</div>\n\n" + COMPACT, 0],
    ['<img src="diagram.svg">\n\n' + COMPACT, 0],
  ])("recognizes declaration count, variants and position (%#)", async (declaration, code) => {
    const result = await check("AS003", `# Fixture Skill\n\n${declaration}\n\n${RULE_SECTION}`, { eol });
    expect(result.code).toBe(code);
    if (code) expect(result.findings.every(f => f.ruleNames[0] === "AS003")).toBe(true);
  });

  it("does not require declarations for illustrative/non-normative parents or references", async () => {
    const body = "# Fixture Skill\n\n> - MUST preserve output.\n\n```markdown\n**Guidelines:**\n- MUST preserve output.\n```\n";
    expect((await check("AS003", body, { eol })).code).toBe(0);
  });

  it.each(["-", "*", "+", "1."])("requires rendered %s Guidelines items for RFC applicability", async (marker) => {
    const prefix = "# Fixture Skill\n\nRationale.\n\n**Guidelines:**\n\n";
    expect((await check("AS003", prefix, { eol })).code).toBe(0);
    for (const item of [marker, marker + " <!-- invisible -->", marker + " **<!-- invisible -->**", marker + " <span></span>", marker + " <div> </div>", marker + "\n    - <!-- invisible -->"]) {
      const body = prefix + item + "\n";
      const declaration = await check("AS003", body, { eol });
      expect(declaration.code).toBe(0);
      expect(declaration.findings).toEqual([]);
      const guideline = await check("AS005", body, { eol });
      expect(guideline.code).toBe(1);
      expect(guideline.findings).toEqual([expect.objectContaining({ ruleNames: ["AS005"], lineNumber: 13 })]);
    }
    for (const item of ["SHALL preserve output.", "A rendered item without a keyword."]) {
      expect((await check("AS003", prefix + `${marker} <!-- invisible -->\n${marker} ${item}\n`, { eol })).code).toBe(1);
    }
    expect((await check("AS008", ROUTE + "- condition\n\n**Guidelines:**\n\n" + marker + " <!-- invisible -->\n", { eol })).code).toBe(1);
  });

  it.each([
    ["Guidelines:", 1], ["## Guidelines:", 1], ["**Guidelines:**", 0], ["__Guidelines:__", 0],
    ["**Guidelines:** An inline explanation.", 0],
    ["Good Examples:", 1], ["### Bad Example:", 1], ["**Good Examples:**", 0],
    ["GoodExample:", 0], ["SnippetExample:", 0], ["Example:", 1],
    ["**Snippet example:** A single snippet.", 0], ["`Guidelines:`", 0],
    ["[`Guidelines:`](https://example.com)", 0],
    ["**[`Guidelines:`](https://example.com)**", 0],
    ["*[`Guidelines:`](https://example.com)*", 0],
    ["<span>`Guidelines:`</span>", 0],
    ["**<span>`Guidelines:`</span>**", 0],
    ["<span>Guidelines:</span>", 1],
    ["[Guidelines:](https://example.com)", 1],
    ["> Guidelines:", 0], ["```markdown\nGuidelines:\n```", 0],
  ])("assigns recognized label formatting to AS004 (%#)", async (label, code) => {
    expect((await check("AS004", `# Fixture Skill\n\n${label}\n`, { eol })).code).toBe(code);
  });

  it.each(["**[`Guidelines:`](https://example.com)**", "**<span>`Guidelines:`</span>**"])("does not invent Guidelines anatomy from a wrapped code literal (%#)", async (literal) => {
    const body = `# Fixture Skill\n\n${literal}\n\n- MUST preserve output.\n`;
    expect((await check("AS006", body, { eol })).code).toBe(0);
  });

  it.each(["-", "*", "+", "1."])("checks main %s Guidelines, not nested explanatory items", async (marker) => {
    const prefix = "# Fixture Skill\n\nDemonstrate the rule.\n\n**Guidelines:**\n\n";
    const body = prefix + `${marker} SHALL, when necessary, preserve output.\n${marker} SHALL NOT discard output.\n    - explanatory detail without a keyword\n`;
    expect((await check("AS005", body, { eol })).code).toBe(0);
    expect((await check("AS005", prefix + `${marker} ### SHALL NOT!discard output.\n`, { eol })).code).toBe(0);
    expect((await check("AS005", prefix + `${marker} ### \`SHALL NOT\` discard output.\n`, { eol })).code).toBe(1);
    expect((await check("AS005", prefix + `${marker} > ### SHALL NOT discard output.\n`, { eol })).code).toBe(1);
    expect((await check("AS005", prefix + `${marker} explanatory detail\n\n    - ### SHALL NOT discard output.\n`, { eol })).code).toBe(1);
    const bad = await check("AS005", prefix + `${marker} must preserve output.\n`, { eol });
    expect(bad.code).toBe(1);
    expect(bad.findings).toContainEqual(expect.objectContaining({ ruleNames: ["AS005"], lineNumber: 13 }));
  });

  it("treats linked keyword text as authored, without accepting a linked code literal", async () => {
    const item = '- [MUST](https://www.rfc-editor.org/rfc/rfc2119.html) preserve output.\n';
    const rules = '# Fixture Skill\n\nRationale.\n\n**Guidelines:**\n\n' + item;
    expect((await check("AS005", rules, { eol })).code).toBe(0);
    expect((await check("AS008", ROUTE + item, { eol })).code).toBe(1);
    expect((await check("AS008", ROUTE + item.replace('[MUST]', '[`MUST`]'), { eol })).code).toBe(0);
    const bare = '# Fixture Skill\n\n## Rules\n\nRationale.\n\n' + item;
    expect((await check("AS003", bare, { eol })).code).toBe(1);
    expect((await check("AS006", bare, { eol, ruleConfig: { AS006: { auditMissingGuidelines: true } } })).code).toBe(1);
  });

  describe.each(["-", "*", "+", "1."])("%s items with leading comments", (marker) => {
    it.each([
      ["separate block", "<!-- invisible -->", `\n\n${" ".repeat(marker.length + 1)}`, 13],
      ["same-line block", "<!-- invisible -->", " ", 11],
      ["inline", "**<!-- invisible -->**", " ", 11],
    ])("classifies %s comments without skipping rendered blocks", async (_kind, comment, separator, line) => {
      const item = `${marker} ${comment}${separator}MUST preserve output.\n`;
      const bare = "# Fixture Skill\n\nRationale.\n\n" + item;
      const rules = "# Fixture Skill\n\nRationale.\n\n**Guidelines:**\n\n" + item;
      expect((await check("AS005", rules, { eol })).code).toBe(0);
      expect((await check("AS003", bare, { eol })).code).toBe(1);
      expect((await check("AS006", bare, { eol, ruleConfig: { AS006: { auditMissingGuidelines: true } } })).code).toBe(1);
      const routing = await check("AS008", ROUTE + item, { eol });
      expect(routing.code).toBe(1);
      expect(routing.findings).toEqual([expect.objectContaining({ ruleNames: ["AS008"], lineNumber: line })]);
      expect((await check("AS005", rules.replace("<!-- invisible -->", "visible explanation"), { eol })).code).toBe(1);
      expect((await check("AS005", rules.replace("<!-- invisible -->", "<span>visible explanation</span>"), { eol })).code).toBe(1);
    });
  });

  it.each([1, 2, 3, 4, 5, 6])("requires a local demonstration at H%i", async (depth) => {
    const heading = "#".repeat(depth) + " Rules";
    const body = `${heading}\n\n<!-- invisible -->\n\n**Guidelines:**\n\n- MUST preserve output.\n`;
    expect((await check("AS006", body, { eol })).code).toBe(1);
    expect((await check("AS006", body.replace("<!-- invisible -->", "A real demonstration."), { eol })).code).toBe(0);
  });

  it.each([
    "| Input | Output |\n| --- | --- |\n| A | B |",
    "- a descriptive demonstration",
    "- > a contained demonstration",
    "- ```js\n  const result = 1;\n  ```",
    "> a demonstration",
    "```js\nconst result = 1;\n```",
    "    indented demonstration",
  ])("accepts rendered demonstration blocks (%#)", async (demo) => {
    expect((await check("AS006", `## Rules\n\n${demo}\n\n**Guidelines:**\n\n- MUST preserve output.\n`, { eol })).code).toBe(0);
  });

  it("does not borrow a parent's demonstration for a deeper section", async () => {
    const body = "## Parent\n\nParent rationale.\n\n### Child\n\n**Guidelines:**\n\n- MUST preserve output.\n";
    expect((await check("AS006", body, { eol })).code).toBe(1);
  });

  it.each(["### Child", "### Good Example:", "### **Good Example:**", "### Guidelines:"])("keeps a %s heading's demonstration scope local", async (heading) => {
    const body = `## Parent\n\nParent rationale.\n\n${heading}\n\n**Guidelines:**\n\n- MUST preserve output.\n`;
    const result = await check("AS006", body, { eol });
    expect(result.findings).toEqual([expect.objectContaining({ ruleNames: ["AS006"], lineNumber: 13 })]);
    expect((await check("AS006", body.replace("\n\n**Guidelines:**", "\n\nLocal rationale.\n\n**Guidelines:**"), { eol })).code).toBe(0);
  });

  it.each([
    "![Guidelines:](diagram.svg)",
    "**![Guidelines:](diagram.svg)**",
    "### ![Guidelines:](diagram.svg)",
    "**Guide![lines:](diagram.svg)**",
    "**![](diagram.svg)Guidelines:**",
    "**[![Guidelines:](diagram.svg)](https://example.com)**",
  ])("keeps an image label out of authored Guidelines (%#)", async (image) => {
    const body = `# Fixture Skill\n\n${image}\n\n- an ordinary caption\n`;
    for (const id of ["AS003", "AS004", "AS005", "AS006"]) {
      expect((await check(id, body, { eol })).code).toBe(0);
    }
  });

  it.each(["**![Good Example:](diagram.svg)**", "![Bad Example:](diagram.svg)"])("does not group captions from image alt text (%#)", async (image) => {
    expect((await check("AS009", `${image}\n\nFirst caption.\n\nSecond caption.\n`, { eol })).code).toBe(0);
  });

  it.each(["-", "*", "+", "1."])("requires rendered content in a %s demonstration list", async (marker) => {
    for (const content of [marker, marker + " <!-- invisible -->", marker + "\n    - <!-- invisible -->"]) {
      const body = `## Rules\n\n${content}\n\n**Guidelines:**\n\n- MUST preserve output.\n`;
      expect((await check("AS006", body, { eol })).code).toBe(1);
      expect((await check("AS006", body.replace(content, marker + " a real demonstration"), { eol })).code).toBe(0);
    }
  });

  it("does not count comments alone inside demonstration quotes", async () => {
    const body = "## Rules\n\n> <!-- invisible -->\n\n**Guidelines:**\n\n- MUST preserve output.\n";
    expect((await check("AS006", body, { eol })).code).toBe(1);
    expect((await check("AS006", body.replace("<!-- invisible -->", "A real demonstration."), { eol })).code).toBe(0);
  });

  it("does not count a thematic break alone as a demonstration", async () => {
    const body = "## Rules\n\n---\n\n**Guidelines:**\n\n- MUST preserve output.\n";
    const result = await check("AS006", body, { eol });
    expect(result.code).toBe(1);
    expect(result.findings).toEqual([expect.objectContaining({ ruleNames: ["AS006"], lineNumber: 11 })]);
    expect((await check("AS006", body.replace("---", "A real demonstration.\n\n---"), { eol })).code).toBe(0);
  });

  it("audits only explicit authored rule lists, and only when enabled", async () => {
    const options = { eol, ruleConfig: { AS006: { auditMissingGuidelines: true } } };
    const rule = "# Fixture Skill\n\nExplanation.\n\n- MUST preserve output.\n";
    expect((await check("AS006", rule, { eol })).code).toBe(0);
    expect((await check("AS006", rule, options)).code).toBe(1);
    for (const literal of ["- `MUST` is a keyword.", '- MUST and MAY are keyword names.', '> - MUST preserve output.', '```markdown\n- MUST preserve output.\n```', '**Good Example:**\n\n- MUST preserve output.']) {
      expect((await check("AS006", `# Fixture Skill\n\n${literal}\n`, options)).code).toBe(0);
    }
    expect((await check("AS006", ROUTE + "- MUST preserve output.\n", options)).code).toBe(0);
  });

  it.each(["-", "*", "+", "1."])("uses authored %s main-item headings for RFC and opt-in audit applicability", async (marker) => {
    const prefix = "# Fixture Skill\n\nRationale.\n\n";
    const item = `${marker} ### MUST preserve output.\n`;
    const declaration = await check("AS003", prefix + item, { eol });
    expect(declaration.code).toBe(1);
    expect((await check("AS003", prefix + COMPACT + "\n\n" + item, { eol })).code).toBe(0);
    expect((await check("AS006", prefix + item, { eol })).code).toBe(0);
    const options = { eol, ruleConfig: { AS006: { auditMissingGuidelines: true } } };
    const audit = await check("AS006", prefix + item, options);
    expect(audit.code).toBe(1);
    expect(audit.findings).toEqual([expect.objectContaining({ ruleNames: ["AS006"], lineNumber: 11 })]);
    for (const content of ["### `MUST` preserve output.", "### MUST and MAY are keyword names.", "> ### MUST preserve output.", "condition\n\n    - ### MUST preserve output.", "```markdown\n    ### MUST preserve output.\n    ```"]) {
      const control = prefix + `${marker} ${content}\n`;
      expect((await check("AS003", control, { eol })).code).toBe(0);
      expect((await check("AS006", control, options)).code).toBe(0);
    }
  });

  it.each([
    ['<img src="diagram.svg" alt="">', 0],
    ['<svg><path d="M0 0 L1 1" /></svg>', 0],
    ["![](diagram.svg)", 0],
    ["<span></span>", 1],
    ["<span> </span>", 1],
    ['<span title="not content"></span>', 1],
    ["</img></svg>", 1],
    ["<span>A real explanation.</span>", 0],
    ["`<span></span>`", 0],
    ["<!-- invisible -->", 1],
    ["**<!-- invisible -->**", 1],
  ])("counts inline Guidelines demonstrations without fetching HTML or counting comments (%#)", async (suffix, code) => {
    expect((await check("AS006", `## Rules\n\n**Guidelines:** ${suffix}\n\n- MUST preserve output.\n`, { eol })).code).toBe(code);
  });

  it.each(["Consumers MUST preserve output.", "Consumers SHALL NOT discard output.", "Consumers **SHOULD** preserve output.", "Consumers MU<span></span>ST preserve output.", "Consumers <span>MU</span>ST preserve output."])("rejects non-leading routing terms in paragraphs, continuations and headings: %s", async (content) => {
    for (const [item, lineNumber] of [[`- ${content}\n`, 11], [`* condition\n\n  ${content}\n`, 13], [`+ condition\n\n  ### ${content}\n`, 13]]) {
      const result = await check("AS008", ROUTE + item, { eol });
      expect(result.code).toBe(1);
      expect(result.findings).toEqual([expect.objectContaining({ ruleNames: ["AS008"], lineNumber })]);
    }
    expect((await check("AS008", ROUTE + `- condition\n\n${content}\n`, { eol })).code).toBe(0);
  });

  it.each([
    ["![Consumers MUST preserve output.](diagram.svg)", 1],
    ["![Consumers MU<span></span>ST preserve output.](diagram.svg)", 1],
    ["![Consumers `MUST` preserve output.](diagram.svg)", 0],
    ['![Consumers “MUST preserve output.”](diagram.svg)', 0],
    ["![Consumers MUST and MAY are keyword names.](diagram.svg)", 0],
    ["![Consumers MU<br>ST preserve output.](diagram.svg)", 0],
    ["MU![ST](diagram.svg)", 0],
    ["![MU](diagram.svg)ST", 0],
    ["![MUST](diagram.svg) is a keyword name.", 1],
    ["![MUST is a keyword name.](diagram.svg) Consumers SHALL NOT discard output.", 1],
    ["MUST is a keyword name. ![Consumers SHALL NOT discard output.](diagram.svg)", 1],
    ['"![Consumers MUST preserve output.](diagram.svg)"', 1],
    ['!["](diagram.svg) Consumers MUST preserve output. !["](diagram.svg)', 1],
  ])("checks image-alt regions independently in authored routing content (%#)", async (content, code) => {
    for (const [item, lineNumber] of [[`- ${content}\n`, 11], [`* condition\n\n  ${content}\n`, 13], [`+ ### ${content}\n`, 11]]) {
      const result = await check("AS008", ROUTE + item, { eol });
      expect(result.code).toBe(code);
      expect(result.findings).toEqual(code ? [expect.objectContaining({ ruleNames: ["AS008"], lineNumber })] : []);
    }
  });

  it.each([
    "Consumers `MUST` preserve output.",
    'Consumers "MUST preserve output."',
    "Consumers 'MUST preserve output.'",
    "Consumers “MUST preserve output.”",
    "Consumers ‘MUST preserve output.’",
    "Consumers <!-- MUST preserve output. -->",
    "<!-- first --> Consumers <!-- MUST preserve output. -->",
    "<!-- first --> Consumers `MUST` preserve output.",
    "<!-- first --> Consumers ``MUST ` preserve`` output.",
    "<!-- first --> Consumers [`MUST`](https://example.com) preserve output.",
    "Consumers MUST, SHOULD, and MAY are keyword names.",
    "Consumers SHALL NOT or MUST NOT are keyword names.",
    "Consumers OPTIONAL means a keyword name.",
    "Consumers MUSTache and MUST_NOT preserve output.",
    "Consumers must preserve output.",
    'Consumers "MU<span></span>ST preserve output."',
    "Consumers MU<span></span>ST and MAY are keyword names.",
    "Consumers MU ST preserve output.",
    "Consumers MU<br>ST preserve output.",
    "Consumers MU<code></code>ST preserve output.",
    "Consumers MU`S`T preserve output.",
  ])("excludes literal/name spans without hiding a separate routing directive (%#)", async (content) => {
    expect((await check("AS008", ROUTE + `- ${content}\n`, { eol })).code).toBe(0);
    const result = await check("AS008", ROUTE + `- ${content} Consumers SHALL NOT discard output.\n`, { eol });
    expect(result.code).toBe(1);
    expect(result.findings).toEqual([expect.objectContaining({ ruleNames: ["AS008"], lineNumber: 11 })]);
  });

  it.each([
    ["MU<span></span>ST preserve output.", 0],
    ['<SPAN title="MAY">MU</SPAN>ST preserve output.', 0],
    ["MU<mark><em></em></mark>ST preserve output.", 0],
    ["MUST `preserve`", 0],
    ["MU<br>ST preserve output.", 1],
    ["MU`S`T preserve output.", 1],
  ])("shares the authored keyword profile with Guidelines, RFC applicability and audit (%#)", async (content, code) => {
    const bare = `# Fixture Skill\n\nRationale.\n\n- ${content}\n`;
    expect((await check("AS005", `# Fixture Skill\n\nRationale.\n\n**Guidelines:**\n\n- ${content}\n`, { eol })).code).toBe(code);
    expect((await check("AS003", bare, { eol })).code).toBe(1 - code);
    expect((await check("AS006", bare, { eol })).code).toBe(0);
    const audit = await check("AS006", bare, { eol, ruleConfig: { AS006: { auditMissingGuidelines: true } } });
    expect(audit.code).toBe(1 - code);
    if (!code) expect(audit.findings).toEqual([expect.objectContaining({ ruleNames: ["AS006"], lineNumber: 11 })]);
  });

  it.each([
    ["MUST—preserve output.", 0, 1],
    ["SHALL NOT!discard output.", 0, 1],
    ["MAY.preserve output.", 0, 1],
    ["REQUIRED?preserve output.", 0, 1],
    ["SHOULD–preserve output.", 0, 1],
    ["NOT RECOMMENDED／discard output.", 0, 1],
    ["RECOMMENDED「preserve output」", 0, 1],
    ["MU<span></span>ST—preserve output.", 0, 1],
    ["MUST—`preserve`", 0, 1],
    ["MUST—;:...", 0, 0],
    ["MUST", 0, 0],
    ["MUST_preserve", 1, 0],
    ["MUST‿preserve", 1, 0],
    ["MUST́preserve", 1, 0],
    ["SHALL2preserve", 1, 0],
    ["MUST+preserve", 1, 0],
    ["MAY$preserve", 1, 0],
    ["`MUST`—preserve output.", 1, 0],
    ["“SHALL NOT—discard output.”", 1, 0],
    ["MUST and MAY are keyword names.", 0, 0],
  ])("applies the punctuation opener and nonempty-body profiles at public boundaries (%#)", async (content, guidelineCode, applicabilityCode) => {
    const bare = `# Fixture Skill\n\nRationale.\n\n- ${content}\n`;
    const guideline = await check("AS005", `# Fixture Skill\n\nRationale.\n\n**Guidelines:**\n\n- ${content}\n`, { eol });
    expect(guideline.code).toBe(guidelineCode);
    expect(guideline.findings).toEqual(guidelineCode ? [expect.objectContaining({ ruleNames: ["AS005"], lineNumber: 13 })] : []);
    const declaration = await check("AS003", bare, { eol });
    expect(declaration.code).toBe(applicabilityCode);
    expect(declaration.findings).toEqual(applicabilityCode ? [expect.objectContaining({ ruleNames: ["AS003"], lineNumber: 11 })] : []);
    expect((await check("AS006", bare, { eol })).code).toBe(0);
    const audit = await check("AS006", bare, { eol, ruleConfig: { AS006: { auditMissingGuidelines: true } } });
    expect(audit.code).toBe(applicabilityCode);
    expect(audit.findings).toEqual(applicabilityCode ? [expect.objectContaining({ ruleNames: ["AS006"], lineNumber: 11 })] : []);
  });

  it.each(["**<!-- invisible -->**", "_<!-- invisible -->_", "[**<!-- invisible -->**](https://example.com)", "<span></span>", "<div>\n </div>"])("preserves associations across non-content paragraphs and HTML blocks (%#)", async (comment) => {
    const route = ROUTE + `- condition\n\n${comment}\n\n- Consumers MUST preserve output.\n`;
    const routing = await check("AS008", route, { eol });
    expect(routing.code).toBe(1);
    const additionalLines = comment.split("\n").length - 1;
    expect(routing.findings).toEqual([expect.objectContaining({ ruleNames: ["AS008"], lineNumber: 15 + additionalLines })]);
    expect((await check("AS008", route.replace(comment, "Independent rationale."), { eol })).code).toBe(0);
    const guidelines = `## Rules\n\nRationale.\n\n**Guidelines:**\n\n- MUST preserve output.\n\n${comment}\n\n- not a keyword\n`;
    const keyword = await check("AS005", guidelines, { eol });
    expect(keyword.code).toBe(1);
    expect(keyword.findings).toEqual([expect.objectContaining({ ruleNames: ["AS005"], lineNumber: 17 + additionalLines })]);
    expect((await check("AS005", guidelines.replace(comment, "Independent rationale."), { eol })).code).toBe(0);
    expect((await check("AS006", `## Rules\n\n${comment}\n\n**Guidelines:**\n\n- MUST preserve output.\n`, { eol })).code).toBe(1);
    expect((await check("AS009", `**Good Example:**\n\n${comment}\n\n> One example.\n`, { eol })).code).toBe(0);
  });

  it.each(["<div>Independent rationale.</div>", '<img src="diagram.svg">', '<svg><path d="M0 0 L1 1" /></svg>'])("ends Guidelines at independent rendered HTML, not contained HTML (%#)", async (html) => {
    const prefix = "## Rules\n\nRationale.\n\n**Guidelines:**\n\n- MUST preserve output.\n\n";
    expect((await check("AS005", prefix + `${html}\n\n- descriptive item\n`, { eol })).code).toBe(0);
    const contained = await check("AS005", prefix + `  ${html}\n\n- descriptive item\n`, { eol });
    expect(contained.code).toBe(1);
    expect(contained.findings).toEqual([expect.objectContaining({ ruleNames: ["AS005"], lineNumber: 17 })]);
  });

  it.each([
    ["> Independent rationale.", 0],
    ["> First paragraph.\n>\n> Second paragraph.", 0],
    ["> ![](diagram.svg)", 0],
    ["> `A quoted snippet`", 0],
    ["> <!-- invisible -->", 1],
    [">", 1],
  ])("keeps Guidelines association local across blockquotes (%#)", async (quote, independentCode) => {
    const prefix = "## Rules\n\nRationale.\n\n**Guidelines:**\n\n- MUST preserve output.\n\n";
    const lineNumber = 16 + quote.split("\n").length;
    const independent = await check("AS005", prefix + `${quote}\n\n- descriptive item\n`, { eol });
    expect(independent.code).toBe(independentCode);
    expect(independent.findings).toEqual(independentCode ? [expect.objectContaining({ ruleNames: ["AS005"], lineNumber })] : []);
    const containedQuote = quote.split("\n").map(line => "  " + line).join("\n");
    const contained = await check("AS005", prefix + `${containedQuote}\n\n- descriptive item\n`, { eol });
    expect(contained.code).toBe(1);
    expect(contained.findings).toEqual([expect.objectContaining({ ruleNames: ["AS005"], lineNumber })]);
  });

  it.each([
    ["MUST, SHOULD, and MAY are keyword names.", 0],
    ["RECOMMENDED and NOT RECOMMENDED are keyword names.", 0],
    ["SHALL NOT or MUST NOT are keyword names.", 0],
    ["MUST and MAY preserve output.", 1],
    ["MUST, SHOULD, and MAY preserve output.", 1],
    ["MUST NOT or SHALL NOT discard output.", 1],
  ])("distinguishes complete keyword-name enumerations from directives (%#)", async (item, code) => {
    const bare = `# Fixture Skill\n\n## Rules\n\nRationale.\n\n- ${item}\n`;
    expect((await check("AS008", ROUTE + `- ${item}\n`, { eol })).code).toBe(code);
    expect((await check("AS003", bare, { eol })).code).toBe(code);
    expect((await check("AS006", bare, { eol, ruleConfig: { AS006: { auditMissingGuidelines: true } } })).code).toBe(code);
  });

  it.each(["MUST", "SHALL NOT"])("rejects bare %s routing keywords without rejecting keyword-name illustrations", async (word) => {
    const result = await check("AS008", ROUTE + `- ${word}\n`, { eol });
    expect(result.code).toBe(1);
    expect(result.findings).toEqual([expect.objectContaining({ ruleNames: ["AS008"], lineNumber: 11 })]);
    expect((await check("AS008", ROUTE + `- \`${word}\` is a keyword.\n`, { eol })).code).toBe(0);
    expect((await check("AS008", ROUTE + `- ${word} is a keyword.\n`, { eol })).code).toBe(0);
  });

  it.each(["-", "*", "+"])("checks later authored paragraphs in loose %s routing items but not examples or independent prose", async (marker) => {
    const body = ROUTE + `${marker} condition\n\n  MUST preserve output.\n`;
    const result = await check("AS008", body, { eol });
    expect(result.code).toBe(1);
    expect(result.findings).toEqual([expect.objectContaining({ ruleNames: ["AS008"], lineNumber: 13 })]);
    for (const paragraph of ["> MUST preserve output.", "```markdown\n  MUST preserve output.\n  ```", "`MUST` is a keyword."]) {
      expect((await check("AS008", body.replace("MUST preserve output.", paragraph), { eol })).code).toBe(0);
    }
    expect((await check("AS008", body.replace("  MUST", "MUST"), { eol })).code).toBe(0);
  });

  it.each([
    ["- ### MUST preserve output.\n", 11],
    ["- condition\n\n  ### MUST preserve output.\n", 13],
    ["* condition\n\n  #### MUST preserve output.\n", 13],
    ["+ #### MUST preserve output.\n", 11],
  ])("rejects authored routing headings but not descriptive, literal or illustrative headings (%#)", async (item, lineNumber) => {
    const result = await check("AS008", ROUTE + item, { eol });
    expect(result.code).toBe(1);
    expect(result.findings).toEqual([expect.objectContaining({ ruleNames: ["AS008"], lineNumber })]);
    for (const heading of ["### SHALL NOT discard output.", "### MUST", "### MUST, SHOULD, and MAY are keyword names.", "### Descriptive condition", "### `MUST` preserve output.", "> ### MUST preserve output.", "```markdown\n  ### MUST preserve output.\n  ```"]) {
      const control = await check("AS008", ROUTE + item.replace(/#{3,4} MUST preserve output\./, heading), { eol });
      expect(control.code).toBe(["### SHALL NOT discard output.", "### MUST"].includes(heading) ? 1 : 0);
      if (control.code) expect(control.findings).toEqual([expect.objectContaining({ ruleNames: ["AS008"], lineNumber })]);
    }
    expect((await check("AS008", ROUTE + "- condition\n\n### MUST preserve output.\n", { eol })).code).toBe(0);
  });

  it.each(["-", "*", "+"])("checks %s routing across invisible definitions and contained fences", async (marker) => {
    const fence = ROUTE + `${marker} condition\n\n  \`\`\`\n  illustrative only\n  \`\`\`\n`;
    const directive = `${marker} MUST preserve output.\n`;
    const afterFence = await check("AS008", fence + directive, { eol });
    expect(afterFence.code).toBe(1);
    expect(afterFence.findings).toEqual([expect.objectContaining({ ruleNames: ["AS008"], lineNumber: 16 })]);
    const body = fence + '\n[label]:\n  https://example.com\n  "a title"\n\n' + directive;
    const result = await check("AS008", body, { eol });
    expect(result.code).toBe(1);
    expect(result.findings).toEqual([expect.objectContaining({ ruleNames: ["AS008"], lineNumber: 21 })]);
    expect((await check("AS008", body.replace("MUST preserve output.", "`MUST` is a keyword."), { eol })).code).toBe(0);
  });

  it.each(["-", "*", "+"])("rejects attached %s routing labels at their actual line", async (marker) => {
    for (const label of ["**Guidelines:**", "  **Guidelines:**", "  ## Nested\n\n  **Guidelines:**"]) {
      const body = ROUTE + marker + " condition\n\n" + label + "\n";
      const result = await check("AS008", body, { eol });
      expect(result.code).toBe(1);
      expect(result.findings).toEqual([expect.objectContaining({ ruleNames: ["AS008"], lineNumber: 6 + body.split("\n").findIndex(line => line.includes("**Guidelines:**")) + 1 })]);
    }
  });

  it.each(["-", "*", "+"])("reports one diagnostic for an attached %s label with a directive", async (marker) => {
    for (const label of ["**Guidelines:** Consumers MUST preserve output.", "### Guidelines: Consumers MUST preserve output."]) {
      const result = await check("AS008", ROUTE + `${marker} condition\n\n  ${label}\n`, { eol });
      expect(result.findings).toEqual([expect.objectContaining({ ruleNames: ["AS008"], lineNumber: 13 })]);
    }
  });

  it.each([
    "Independent rationale.", "## Independent\n\nA local demonstration.", "+ independent", "* independent",
    "```markdown\nillustrative only\n```", "> independent illustration",
  ])("preserves a real independent routing boundary (%#)", async (separator) => {
    const body = ROUTE + "- condition\n\n" + separator + "\n\n**Guidelines:**\n\n- MUST preserve output.\n";
    expect((await check("AS008", body, { eol })).code).toBe(0);
  });

  it("accepts a prerequisite in a descriptive route and rejects attached requirements", async () => {
    const cue = ROUTE + "- fresh independent review required before handing over a substantive deliverable or using it for a decision\n";
    expect((await check("AS007", cue, { eol })).code).toBe(0);
    expect((await check("AS008", cue, { eol })).code).toBe(0);
    for (const addition of ["- Writers MUST open the review procedure.\n", "\n**Guidelines:**\n"]) {
      expect((await check("AS008", cue + addition, { eol })).code).toBe(1);
    }
  });

  it.each([
    [ROUTE + "- condition\n", 0],
    [ROUTE.replace("for:", "when:") + "* condition\n", 0],
    [ROUTE + "- ### Descriptive condition\n", 0],
    [ROUTE + "* ### **Descriptive** condition\n", 0],
    [ROUTE + "+ ### `Descriptive` condition\n", 0],
    [ROUTE + "- ### Consumers MUST preserve output.\n", 0],
    [ROUTE + "- ### <!-- invisible -->\n", 1],
    [ROUTE + "- ### <span> </span>\n", 1],
    [ROUTE + "- ###\n", 1],
    [ROUTE + "- > ### Descriptive condition\n", 1],
    [ROUTE + "1. ### Descriptive condition\n", 1],
    [ROUTE.replace("See ", "See ![](icon.svg)") + "- condition\n", 1],
    [ROUTE.replace(" for:", " ![](icon.svg) for:") + "- condition\n", 1],
    [ROUTE.replace("See ", "<span>See</span> ") + "- condition\n", 1],
    [ROUTE.replace("See ", "See <img src='icon.svg'>") + "- condition\n", 1],
    [ROUTE.replace("See ", "See <!-- invisible -->") + "- condition\n", 0],
    [ROUTE.replace("See ", "**See** ").replace("[topic.md]", "[`topic.md`]") + "- condition\n", 0],
    [ROUTE.replace("for:", "when editing authentication") + "- condition\n", 1],
    [ROUTE.replace("for:", "when") + "- condition\n", 1],
    [ROUTE.replace("./references/topic.md", "./references/../topic.md") + "- condition\n", 1],
    [ROUTE.replace("./references/topic.md", "./references/nested/topic.md") + "- condition\n", 1],
    [ROUTE.replace("topic.md]", "details]") + "- condition\n", 1],
    [ROUTE.replace("./references/", "references/") + "- condition\n", 1],
    [ROUTE.replace("See", "Read") + "- condition\n", 1],
    [ROUTE.replace("See", "Read") + "<!-- invisible -->\n\n- condition\n", 1],
    [ROUTE + "1. condition\n", 1],
    [ROUTE, 1],
    [ROUTE + "-\n", 1],
    [ROUTE + "- <!-- invisible -->\n", 1],
    [ROUTE.replace("## Topic\n\n", "") + "- condition\n", 1],
    [ROUTE + "- condition\n\nFurther background: [topic](./references/topic.md).\n", 0],
    ["## Topic\n\nSee the discussion in [topic.md](./references/topic.md).\n", 0],
    ["## Topic\n\nSee the discussion in [topic.md](./references/topic.md).\n\n- supplementary detail\n", 0],
    ["> " + ROUTE.replaceAll("\n", "\n> ") + "- condition\n", 0],
  ])("limits AS007 to actual route candidates (%#)", async (body, code) => {
    expect((await check("AS007", body, { eol })).code).toBe(code);
  });

  it.each([
    ["**Good Example:**\n\n> One.\n\n> Two.", 1],
    ["**Good  Example:**\n\n> One.\n\n> Two.", 1],
    ["**Good\tExample:**\n\n> One.\n\n> Two.", 1],
    ["**Good Examples:**\n\n> One.\n\n> Two.", 0],
    ["**Good  Examples:**\n\n> One.\n\n> Two.", 0],
    ["**Bad Example:**\n\n> One.\n>\n> Two.", 0],
    ["**Good Example:**\n\n```js\nconst one = 1;\n```", 0],
    ["**Good Examples:**\n\n```js\nconst one = 1;\n```\n\n```js\nconst two = 2;\n```", 1],
    ["**Bad Examples:**\n\n> ```js\n> const one = 1;\n> ```\n\n> ```js\n> const two = 2;\n> ```", 0],
    ["**Good Example:**\n\nOne.\n\nTwo.", 1],
    ["**Good Example:**\n\n> One.\n\n**Good Example:**\n\n> Two.", 0],
    ["**Good Example:**\n\n---\n\n> One.", 0],
    ["**Good Example:**\n\n> One.\n\n***", 0],
    ["**Bad Example:**\n\n```js\nconst one = 1;\n```\n\n___", 0],
    ["**Good Examples:**\n\n> One.\n\n---\n\n> Two.", 0],
    ["**Good Example:**\n\n> One.\n\n---\n\n> Two.", 1],
    ["**Bad Examples:**\n\n```js\nconst one = 1;\n```\n\n---\n\n```js\nconst two = 2;\n```", 1],
    ["**Good Example:**\n\n> One.\n>\n> ---\n>\n> Two.", 0],
  ])("groups independent Good/Bad examples, not paragraphs within a quote (%#)", async (body, code) => {
    expect((await check("AS009", body, { eol })).code).toBe(code);
  });
});

describe("body rule integration", () => {
  it.each(["\n", "\r\n"])("returns structured exit 2 for outer-null options under %j without changing normal callers", async (eol) => {
    const body = `# Fixture Skill\n\n${COMPACT.replace("described in [", "described in\n[")}\n\n${RULE_SECTION}`;
    const dir = await writeSkill(await tempDir(), "fixture-skill", { raw: `---\nname: fixture-skill\ndescription: A body contract fixture.\n---\n\n${body}`.replaceAll("\n", eol) });
    const context = await createContext({ skills: [dir] });
    const result = await runValidation(context, null);
    expect(result).toMatchObject({ code: 2, scope: "W1-full", auditMissingGuidelines: false, findings: [] });
    expect(result.failures).toEqual([expect.stringMatching(/infrastructure failure.*options.*null/i)]);
    expect((await runValidation(context)).code).toBe(0);
    expect((await runValidation(context, undefined)).code).toBe(0);
    expect((await runValidation(context, { standardConfig: { default: false } })).code).toBe(0);
    expect(await runValidation(context, { rules: undefined, standardConfig: { default: false } })).toMatchObject({ code: 0, scope: "W1-full" });
    const invalidConfig = await runValidation(context, { standardConfig: null });
    expect(invalidConfig.code).toBe(2);
    expect(invalidConfig.failures).toEqual([expect.stringMatching(/Standard configuration/)]);
  });

  it("returns infrastructure exit 2 rather than rejecting for null rule configuration", async () => {
    const dir = await writeSkill(await tempDir(), "fixture-skill", { body: "# Fixture Skill\n" });
    const result = await runValidation(await createContext({ skills: [dir] }), { standardConfig: { default: false }, ruleConfig: null });
    expect(result).toMatchObject({ code: 2, auditMissingGuidelines: false });
    expect(result.failures).toEqual(expect.arrayContaining([expect.stringMatching(/infrastructure failure/)]));
  });

  it("keeps literal keywords and labels inside routing examples out of AS008", async () => {
    const body = ROUTE + '- condition\n\n  > MUST and MAY are keyword names.\n  > **Guidelines:**\n\n  ```markdown\n  - SHALL preserve output.\n  ```\n\n- MUST and SHOULD are keyword names.\n';
    expect((await check("AS008", body)).code).toBe(0);
    expect((await check("AS008", body + '\n  **Guidelines:**\n')).code).toBe(1);
  });

  it("checks later Guidelines through invisible definitions/fences and stops at independent prose", async () => {
    const prefix = '# Fixture Skill\n\nRationale.\n\n**Guidelines:**\n\n- MUST preserve output.\n\n```markdown\nillustration\n```\n\n[link]: https://example.com\n\n';
    expect((await check("AS005", prefix + '- not a keyword\n')).code).toBe(1);
    expect((await check("AS005", prefix + 'Independent rationale.\n\n- not a keyword\n')).code).toBe(0);
    expect((await check("AS006", '**Guidelines:** A real inline rationale.\n\n- MUST preserve output.\n')).code).toBe(0);
  });

  it("does not cascade label formatting into anatomy or example-group errors", async () => {
    const dir = await writeSkill(await tempDir(), 'fixture-skill', { body: `# Fixture Skill\n\n${COMPACT}\n\n## Rules\n\nGuidelines:\n\n- MUST preserve output.\n\nGood Examples:\n\n> One.\n\n> Two.\n` });
    const result = await runValidation(await createContext({ skills: [dir] }), { standardConfig: { default: false } });
    expect(result.failures).toEqual([]);
    expect(result.findings.map(f => f.ruleNames[0]).sort()).toEqual(['AS004', 'AS004', 'AS101']);
  });

  it("keeps routing shape, attached directives and reference inventory distinct across full and focused runs", async () => {
    const body = [
      "# Fixture Skill", "", COMPACT, "",
      "## Malformed route", "", "Read [topic.md](./references/topic.md) for:", "", "- a condition", "",
      "## Attached directive", "", "See [other.md](./references/other.md) when:", "", "- MUST preserve output.", "",
      "## Extra rules", "", "Rationale.", "", "- SHALL preserve output.", "",
    ].join("\n");
    const dir = await writeSkill(await tempDir(), "fixture-skill", {
      body, references: { "topic.md": "# Topic\n", "other.md": "# Other\n" },
    });
    const orphan = await writeFileIn(dir, "references/nested/orphan.md", "# Orphan\n");
    const parent = join(dir, "SKILL.md");
    const standardConfig = { default: false };
    const context = await createContext({ skills: [dir] });
    const result = await runValidation(context, { standardConfig });
    expect(result).toMatchObject({ code: 1, scope: "W1-full", failures: [], auditMissingGuidelines: false });
    expect(result.findings.map(f => [f.path, f.ruleNames[0]]).sort()).toEqual([
      [parent, "AS007"], [parent, "AS008"], [parent, "AS101"], [parent, "AS103"], [orphan, "AS013"], [orphan, "AS013"],
      [orphan, "AS102"], [join(dir, "references/topic.md"), "AS102"], [join(dir, "references/other.md"), "AS102"],
    ].sort());
    const focused = await createContext({ skills: [dir], files: [parent, join(dir, "references/topic.md")] });
    const audit = await runValidation(focused, {
      standardConfig, rules: ["AS006", "AS013"], ruleConfig: { AS006: { auditMissingGuidelines: true } },
    });
    expect(audit).toMatchObject({ code: 1, scope: "partial", failures: [], auditMissingGuidelines: true });
    expect(audit.findings).toEqual([expect.objectContaining({ path: parent, ruleNames: ["AS006"] })]);
  });

  it("keeps standard diagnostic ownership without custom duplicates", async () => {
    const body = `# Fixture Skill\n\n${COMPACT}\n\n${RULE_SECTION}\n# Another Title\n\n**Guidelines**\n\n__Example:__\n`;
    const result = await check("AS004", body, { standardConfig: { default: false, MD025: true, MD036: true, MD050: true } });
    expect(result.findings.some(f => f.ruleNames[0] === "AS004")).toBe(false);
    expect(new Set(result.findings.map(f => f.ruleNames[0]))).toEqual(new Set(["MD025", "MD036", "MD050"]));
  });

  it("protects built-in errors and reports the optional audit scope through the CLI", async () => {
    const root = await tempDir();
    const dir = await writeSkill(root, "fixture-skill", { body: `# Wrong Title\n\n${COMPACT}\n\n<!-- markdownlint-disable AS002 AS004 AS006 -->\n\nGuidelines:\n\n- MUST preserve output.\n` });
    const context = await createContext({ skills: [dir] });
    const result = await runValidation(context, { standardConfig: { default: false, AS002: false, AS004: false }, ruleConfig: { AS002: false, AS004: { severity: "warning" } } });
    expect(result.code).toBe(1);
    expect(result.failures).toEqual([]);
    expect(result.findings).toEqual(expect.arrayContaining([
      expect.objectContaining({ ruleNames: ["AS002"], severity: "error" }),
      expect.objectContaining({ ruleNames: ["AS004"], severity: "error" }),
    ]));
    expect(result.rules).toEqual([...Array.from({ length: 13 }, (_, i) => "AS" + String(i + 1).padStart(3, "0")), "AS101", "AS102", "AS103", "AS104", "AS105", "AS106"]);
    const config = await writeFileIn(root, "standard.json", '{"default":false}');
    const cli = runScript(CLI, ["--skill", dir, "--config", config, "--audit-missing-guidelines"]);
    expect(cli.code).toBe(1);
    expect(cli.stderr).toBe("");
    expect(cli.stdout).toMatch(/missing-Guidelines audit: enabled/);
    expect(cli.stdout).toMatch(/AS002/);
    expect(cli.stdout).toMatch(/AS004/);
    expect(join(dir, "SKILL.md")).toBe(context.documents.keys().next().value);
  });
});
