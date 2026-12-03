import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { budgetFindings } from "../../skills/agent-skill-authoring/scripts/markdownlint/advisory-budget.mjs";
import { analyzeBody } from "../../skills/agent-skill-authoring/scripts/markdownlint/body.mjs";
import { createContext } from "../../skills/agent-skill-authoring/scripts/markdownlint/context.mjs";
import { tempDir, writeSkill } from "../helpers/fixtures.mjs";

function parent(description = "Routing prose.", name = "check-budget") {
  return `---\nname: ${name}\ndescription: ${description}\n---\n`;
}

async function findings(id, { raw = parent(), name = "check-budget", reference } = {}) {
  const dir = await writeSkill(await tempDir(), name, {
    raw, references: reference === undefined ? {} : { "route.md": reference },
  });
  const context = await createContext({ skills: [dir] });
  const document = context.documents.get(join(dir, reference === undefined ? "SKILL.md" : "references/route.md"));
  return budgetFindings(id, document, analyzeBody(document));
}

describe("AS101 bounded framing signals", () => {
  it.each(["guidelines", "best-practices", "principles", "conventions", "rules", "requirements"])("names the -%s suffix on the name line", async (suffix) => {
    const name = `fixture-${suffix}`;
    expect(await findings("AS101", { name, raw: parent("Routing prose.", name) })).toEqual([
      { lineNumber: 2, detail: expect.stringContaining(`"-${suffix}"`) },
    ]);
  });

  it.each(["This skill", "This document", "These guidelines", "A collection of", "Guidelines for", "Rules for", "Instructions for", "Information about", "The ability to"])("reports the decoded %s opener", async (opener) => {
    expect(await findings("AS101", { raw: parent(`"${opener} work."`).replaceAll("\n", "\r\n") })).toEqual([
      { lineNumber: 3, detail: expect.stringContaining(`"${opener}"`) },
    ]);
  });

  it.each(["This skillet heats evenly.", "Use the ability to route prompts.", "Rules format decisions."])("leaves %s to human review", async (description) => {
    expect(await findings("AS101", { raw: parent(description) })).toEqual([]);
  });
});

describe("AS102 raw and decoded size budgets", () => {
  it.each([23799, 23800, 23801])("compares %i raw bytes before rounding the token estimate", async (size) => {
    const raw = parent().padEnd(size - 2, "a") + "é";
    expect(Buffer.byteLength(raw)).toBe(size);
    const result = await findings("AS102", { raw });
    expect(result).toEqual(size <= 23800 ? [] : [
      { lineNumber: 1, detail: expect.stringMatching(/23801 UTF-8 bytes.*~5000 estimated tokens/) },
    ]);
  });

  it.each([799, 800, 801, 1025])("measures %i decoded UTF-8 bytes in YAML", async (size) => {
    const raw = parent(`"${"a".repeat(size - 3)}\\u754C"`);
    expect(await findings("AS102", { raw })).toEqual(size <= 800 ? [] : [
      { lineNumber: 3, detail: expect.stringContaining(`${size} decoded UTF-8 bytes`) },
    ]);
  });

  it.each([499, 500, 501])("counts %i logical parent lines including the YAML and an unterminated last line", async (count) => {
    const raw = parent().replaceAll("\n", "\r\n") + Array(count - 4).fill("text").join("\r\n");
    expect(await findings("AS102", { raw })).toEqual(count <= 500 ? [] : [
      { lineNumber: 1, detail: expect.stringContaining("501 logical lines") },
    ]);
  });

  it.each([0, 29, 30, 499, 500, 501])("counts %i reference lines without a trailing phantom line", async (count) => {
    const result = await findings("AS102", { reference: "x\r".repeat(count) });
    expect(result).toEqual(count >= 30 && count <= 500 ? [] : [
      { lineNumber: 1, detail: expect.stringContaining(`${count} logical lines`) },
    ]);
  });

  it.each([7, 8, 10, 11])("counts %i top-level Guidelines items across list boundaries", async (count) => {
    const items = ["- MUST obey.\n  - Nested detail.", ...Array(count - 1).fill("+ SHOULD comply.")];
    const raw = parent() + "## Rules\n\n**Guidelines:**\n\n" + items.join("\n") + "\n";
    const result = await findings("AS102", { raw });
    expect(result).toEqual(count === 7 ? [] : [
      { lineNumber: 5, detail: expect.stringContaining(`${count} top-level Guidelines items, ${count > 10 ? "exceeds ten" : "above the target of about seven"}`) },
    ]);
  });

  it("counts two Guidelines blocks under one heading and starts a new count at its subheading", async () => {
    const block = "**Guidelines:**\n\n" + "- MUST obey.\n".repeat(4) + "\n";
    const raw = parent() + "## Combined\n\n" + block + "More details.\n\n" + block + "### Separate\n\n" + block;
    expect(await findings("AS102", { raw })).toEqual([
      { lineNumber: 5, detail: expect.stringContaining("8 top-level Guidelines items") },
    ]);
  });
});
