/** The steps of an example conversation, as a page's author writes them. */
export type ToolStep =
  | { read: string }
  | { run: string }
  | { search: string }
  | { write: string }
  | { skill: string };

/** how each side of a short example ends, in a few words. */
export interface Outcomes {
  without: string;
  with: string;
}

export interface AnswerStep {
  /** The first sentence, shown in bold. */
  answer: string;
  /** What follows on the same line. */
  text: string;
  /** Set on an answer that tells the user to stop. */
  warn?: boolean;
  list?: string[];
  finding?: { severity: string; place: string; problem: string; fix: string };
}

export type Step =
  | ToolStep
  | { say: string }
  | { reply: string }
  | { question: string; choices: string[]; chosen: string }
  | { agent: string; task: string; steps: ToolStep[]; result: string }
  | AnswerStep;

// The build does not check types, so `checkConversation` checks the data.

// the names of the folders under `skills/` that hold a `SKILL.md`. they are
// listed, not looked up, as a file system that ignores case would find a
// mistyped one. `?raw` keeps the Markdown unparsed.
const skillFolders = new Set(
  Object.keys(import.meta.glob("../../skills/*/SKILL.md", { query: "?raw" }))
    .map((path) => path.split("/").at(-2)),
);

interface Field {
  expected: string;
  ok: (value: unknown) => boolean;
  optional?: boolean;
}
type Shape = Record<string, Field>;

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const text: Field = {
  expected: "text that is not empty",
  ok: (value) => typeof value === "string" && value.trim() !== "",
};
const texts: Field = {
  expected: "a list of texts",
  ok: (value) =>
    Array.isArray(value) && value.length > 0 && value.every(text.ok),
};
const flag: Field = {
  expected: "true or false",
  ok: (value) => typeof value === "boolean",
};

const tools: Record<string, Shape> = {
  read: { read: text },
  run: { run: text },
  search: { search: text },
  write: { write: text },
  skill: { skill: text },
};
const kinds: Record<string, Shape> = {
  ...tools,
  say: { say: text },
  reply: { reply: text },
  question: {
    question: text,
    choices: {
      expected: "a list of different texts",
      ok: (value) =>
        texts.ok(value) &&
        new Set(value as string[]).size === (value as string[]).length,
    },
    chosen: text,
  },
  agent: {
    agent: text,
    task: text,
    steps: {
      expected: "a list of tool calls",
      ok: (value) => Array.isArray(value) && value.length > 0,
    },
    result: text,
  },
  answer: {
    answer: text,
    text,
    warn: { ...flag, optional: true },
    list: { ...texts, optional: true },
    finding: { expected: "an object", ok: isObject, optional: true },
  },
};
const finding: Shape = { severity: text, place: text, problem: text, fix: text };

/** Throws, naming the page, when the data is not a conversation. */
export function checkConversation(
  page: string,
  request: unknown,
  sides: { without: unknown; with: unknown },
  /** the site's list of skills, by ID. */
  skills: ReadonlyMap<string, unknown>,
) {
  const fail = (where: string, problem: string): never => {
    throw new Error(
      `Example conversation on ${page}: ${where}: ${problem}. See docs/operations/website.md.`,
    );
  };

  const checkFields = (
    value: Record<string, unknown>,
    shape: Shape,
    where: string,
  ) => {
    for (const key of Object.keys(value)) {
      if (!Object.hasOwn(shape, key)) fail(where, `unknown field "${key}"`);
    }
    for (const [key, { expected, ok, optional }] of Object.entries(shape)) {
      if (value[key] === undefined) {
        if (!optional) fail(where, `missing field "${key}"`);
      } else if (!ok(value[key])) {
        fail(where, `field "${key}" must be ${expected}`);
      }
    }
  };

  // Returns the kind of a step after checking its fields.
  const checkStep = (
    step: unknown,
    allowed: Record<string, Shape>,
    where: string,
  ) => {
    if (!isObject(step)) return fail(where, "a step must be an object");
    const names = Object.keys(allowed);
    const kind =
      names.find((name) => Object.hasOwn(step, name)) ??
      fail(
        where,
        `unknown kind of step with "${Object.keys(step).join('", "')}". Use one of ${names.join(", ")}`,
      );
    checkFields(step, allowed[kind], where);
    if (kind === "skill") {
      const id = step.skill as string;
      if (!skillFolders.has(id) || !skills.has(id)) {
        fail(
          where,
          `unknown skill "${id}". Use the name of a folder under skills/ that has a SKILL.md and is in the site's list of skills`,
        );
      }
    }
    return kind;
  };

  if (!text.ok(request)) fail("request", `must be ${text.expected}`);

  for (const [side, steps] of Object.entries(sides)) {
    if (!Array.isArray(steps) || steps.length === 0) {
      fail(`"${side}"`, "must be a list of steps that ends in an answer");
      continue;
    }
    steps.forEach((step, index) => {
      const where = `"${side}" step ${index + 1}`;
      const kind = checkStep(step, kinds, where);
      const last = index === steps.length - 1;
      if (last !== (kind === "answer")) {
        fail(
          where,
          last
            ? "the list must end in an answer"
            : "only the last step can be an answer",
        );
      }
      if (kind === "question" && !step.choices.includes(step.chosen)) {
        fail(where, 'field "chosen" must be one of "choices"');
      }
      if (kind === "agent") {
        step.steps.forEach((call: unknown, i: number) =>
          checkStep(call, tools, `${where}, subagent step ${i + 1}`),
        );
      }
      if (kind === "answer" && step.finding) {
        if (step.list) fail(where, 'use "list" or "finding", not both');
        checkFields(step.finding, finding, `${where}, finding`);
      }
    });
  }
}
