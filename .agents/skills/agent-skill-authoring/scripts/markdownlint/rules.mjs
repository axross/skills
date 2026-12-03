import { basename } from "node:path";

import { lint } from "markdownlint-cli2/markdownlint/promise";
import { isAlias, isMap, isScalar, LineCounter, parseDocument } from "yaml";

import { analyzeBody, bodyChecks } from "./body.mjs";

/** validate actual YAML and required discovery scalars without expanding alias graphs. */
function frontmatter(document, onError) {
  const block = document.frontmatter;
  if (!block) {
    onError({ lineNumber: 1, detail: "Missing or unclosed leading YAML frontmatter block" });
    return;
  }
  const lineCounter = new LineCounter();
  const yaml = parseDocument(block.source, {
    version: "1.2", schema: "core", strict: true, uniqueKeys: true, keepSourceTokens: true, lineCounter,
  });
  let errorCount = 0;
  let name;
  const report = (detail, offset = 0) => {
    errorCount++;
    onError({ lineNumber: lineCounter.linePos(offset).line + 1, detail });
  };
  if (yaml.errors.length) {
    for (const error of yaml.errors) report(`Invalid YAML (${error.code}): ${error.message.split("\n")[0]}`, error.pos[0]);
    return;
  }
  if (!isMap(yaml.contents)) {
    report("Frontmatter must be a mapping");
    return;
  }
  for (const key of ["name", "description"]) {
    const errorsBefore = errorCount;
    const pair = yaml.contents.items.find((pair) => isScalar(pair.key) && pair.key.value === key);
    if (!pair) { report(`Missing required ${key}`); continue; }
    const value = pair.value;
    const offset = value?.range?.[0] ?? pair.key.range[0];
    if (isAlias(value) || value?.anchor || value?.tag) {
      report(`${key}: aliases, anchors and explicit tags are not supported`, offset);
      continue;
    }
    if (!isScalar(value) || typeof value.value !== "string") {
      report(`${key}: must be a nonempty string, not null, numeric, mapping or sequence`, offset);
      continue;
    }
    if (value.type === "BLOCK_LITERAL" || value.type === "BLOCK_FOLDED" || /[\r\n]/.test(value.srcToken?.source ?? "")) {
      report(`${key}: block and multiline scalars are not supported`, offset);
      continue;
    }
    if (value.type === "PLAIN" && value.comment) {
      report(`${key}: inline comment truncates a plain scalar; quote the value`, offset);
      continue;
    }
    if (!value.value.trim()) { report(`${key}: must be a nonempty string`, offset); continue; }
    if (key === "name") {
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(value.value)) report("name: must be kebab-case", offset);
      if (value.value.length > 64) report("name: exceeds 64 characters", offset);
      if (value.value !== basename(document.skillDir)) report(`name: does not match directory ${basename(document.skillDir)}`, offset);
      if (errorCount === errorsBefore) name = value.value;
    } else if (Buffer.byteLength(value.value, "utf8") > 1024) {
      report("description: exceeds 1,024 decoded UTF-8 bytes", offset);
    }
  }
  return name;
}

/** use untouched markdown-it maps under the context's terminal-newline invariant. */
function fences(document, onError) {
  for (const token of document.tokens) {
    if (token.type !== "fence") continue;
    const contentLines = token.content === "" ? 0 : token.content.split("\n").length - 1;
    if (token.map[1] - token.map[0] !== contentLines + 2) {
      onError({ lineNumber: token.map[0] + document.bodyOffset + 1, detail: "Unclosed fenced code block; explicit closing marker required" });
    }
  }
}

/**
 * bind public custom rules to the captured source context, not normalized params.lines.
 * @throws during execution when a document has no explicit context
 */
export function createRules(context) {
  const bodies = new WeakMap();
  const rule = (id, description, check, applicable) => ({
    names: [id], tags: ["agent-skills"], description, parser: "none",
    function(params, onError) {
      const document = context?.documents?.get(params.name);
      if (!document) throw new Error(`Missing source context: ${params.name}`);
      if (applicable(document)) return check(document, onError, params.config);
    },
  });
  const authored = (doc) => doc.kind !== "markdown";
  return [
    rule("AS001", "Agent skill frontmatter", frontmatter, (doc) => doc.kind === "skill"),
    ...Object.entries(bodyChecks).map(([id, check]) => rule(id, {
      AS002: "Skill title", AS003: "RFC interpretation declaration", AS004: "Skill labels",
      AS005: "Guidelines keyword", AS006: "Rule section anatomy", AS007: "Reference route shape",
      AS008: "Reference route content", AS009: "Good/Bad example group",
    }[id], (document, onError, options) => {
      if (!bodies.has(document)) bodies.set(document, analyzeBody(document));
      const report = (node, detail) => onError({ lineNumber: (node?.token.map?.[0] ?? 0) + document.bodyOffset + 1, detail });
      check(bodies.get(document), report, options, id === "AS002" ? frontmatter(document, () => {}) : undefined);
    }, (doc) => ["AS002", "AS003", "AS007", "AS008"].includes(id) ? doc.kind === "skill" : doc.kind !== "markdown")),
    rule("AS010", "Explicit fence closure", fences, authored),
    rule("AS011", "Skill-local file destination", (doc, onError) => {
      for (const link of context.links.get(doc.path)) {
        if (link.boundaryError) onError({ lineNumber: link.lineNumber, detail: `${link.boundaryError}: ${link.href}` });
      }
    }, authored),
    {
      ...rule("AS012", "Readable Markdown target and fragment", async (doc, onError) => {
        for (const link of context.links.get(doc.path)) {
          if (link.boundaryError || !link.path.endsWith(".md")) continue;
          if (link.requiresDirectory) {
            onError({ lineNumber: link.lineNumber, detail: `Directory spelling cannot identify a Markdown file: ${link.href}` });
            continue;
          }
          const target = context.targets.get(link.path);
          let detail = target.error;
          if (!detail && link.fragment) {
            try {
              if (!target.anchors.has(decodeURIComponent(link.fragment))) detail = "Markdown heading fragment does not exist";
            } catch (error) {
              if (!(error instanceof URIError)) throw error;
              detail = "Invalid UTF-8 in Markdown fragment";
            }
          }
          if (detail) onError({ lineNumber: link.lineNumber, detail: `${detail}: ${link.href}` });
        }
        const native = await lint({
          strings: { [doc.path]: doc.raw }, config: { default: false, MD051: true },
          noInlineConfig: true, handleRuleFailures: false,
        });
        for (const error of native[doc.path]) {
          onError({ lineNumber: error.lineNumber, detail: error.errorDetail ?? error.ruleDescription, context: error.errorContext });
        }
      }, authored),
      asynchronous: true,
    },
    rule("AS013", "Flat reference linked by its parent", (doc, onError) => {
      const entry = context.inventory.get(doc.path);
      if (!entry.flat) onError({ lineNumber: 1, detail: "Nested Markdown reference must be directly under references/" });
      if (!entry.reachable) onError({ lineNumber: 1, detail: "Reference has no parsed link from its parent SKILL.md" });
    }, (doc) => doc.kind === "reference"),
  ];
}

/** create the protected CLI2 options; these are not a guarantee without runner preflight and coverage. */
export function createConfiguration(context) {
  const customRules = createRules(context);
  return {
    config: { default: false, ...Object.fromEntries(customRules.map((rule) => [rule.names[0], true])) },
    customRules, frontMatter: "(?!)", noInlineConfig: true,
    fix: false, globs: [], ignores: [], gitignore: false, overrides: [], markdownItPlugins: [],
  };
}
