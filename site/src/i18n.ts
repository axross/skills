/** Text of the site's own parts. Starlight translates its own parts. */
export type Lang = "en" | "ja";

export const toLang = (locale: string | undefined): Lang =>
  locale === "ja" ? "ja" : "en";

/** Root-relative URL prefix of a language. */
export const prefix = (lang: Lang) => (lang === "ja" ? "/ja" : "");

export const installPath = (lang: Lang) => `${prefix(lang)}/install/`;

const en = {
  skills: "Skills",
  skillsAndArticles: "Skills and articles",
  thinking: "Thinking",
  install: "Install",
  copyLine: "Copy this line: ",
  copiedLine: "Copied the line.",
  copyLineFailed: "Could not copy. The line is selected, so copy it yourself.",
  howToInstall: "How to install",
  allSkills: (count: number) => `All ${count} skills`,
  theme: "Switch between light and dark",
  invented:
    "An invented conversation that explains the difference. It is not a measured result.",
  inventedShort:
    "An invented conversation that explains the difference, with some steps left out. It is not a measured result.",
  copy: "Copy the command: ",
  copied: "Copied the command.",
  copyFailed: "Could not copy. The command is selected, so copy it yourself.",
  withoutSkill: "Without the skill",
  withSkill: "Better with the skill",
  commonExamples:
    "The left column shows common examples. It does not always happen.",
  /** The example conversation. Screen readers hear the names and the kinds. */
  terminal: {
    example: "Example conversation",
    tabs: "Show the conversation",
    request: "Request: ",
    message: "Message: ",
    question: "Question: ",
    answer: "Answer: ",
    agent: "Started a subagent: ",
    loadedSkill: "Loaded skill ",
    task: "Task",
    result: "Result",
    fix: "Fix",
    chosen: "Your answer: ",
  },
};

const ja: typeof en = {
  skills: "スキル",
  skillsAndArticles: "スキルと記事",
  thinking: "考え方",
  install: "インストール",
  copyLine: "この行をコピー：",
  copiedLine: "この行をコピーしました。",
  copyLineFailed:
    "コピーできませんでした。行を選択した状態にしたので、手でコピーしてください。",
  howToInstall: "インストール方法",
  allSkills: (count) => `${count}個のスキル`,
  theme: "明るい表示と暗い表示を切り替える",
  invented:
    "違いを説明するために作った会話です。実際に測った結果ではありません。",
  inventedShort:
    "違いを説明するために作った会話で、途中の手順は省いています。実際に測った結果ではありません。",
  copy: "コマンドをコピー：",
  copied: "コマンドをコピーしました。",
  copyFailed:
    "コピーできませんでした。コマンドを選択した状態にしたので、手でコピーしてください。",
  withoutSkill: "スキルなし",
  withSkill: "スキルで改善",
  commonExamples:
    "左の列は、起こりがちな例です。必ずそうなるわけではありません。",
  terminal: {
    example: "会話の例",
    tabs: "会話の表示",
    request: "依頼：",
    message: "途中の報告：",
    question: "質問：",
    answer: "回答：",
    agent: "サブエージェントを起動：",
    loadedSkill: "スキルを読み込み：",
    task: "指示",
    result: "結果",
    fix: "直し方",
    chosen: "あなたの回答：",
  },
};

export const ui = { en, ja };
