/** Text of the site's own parts. Starlight translates its own parts. */
export type Lang = "en" | "ja";

export const toLang = (locale: string | undefined): Lang =>
  locale === "ja" ? "ja" : "en";

/** Root-relative URL prefix of a language. */
export const prefix = (lang: Lang) => (lang === "ja" ? "/ja" : "");

const en = {
  skills: "Skills",
  allSkills: (count: number) => `All ${count} skills`,
  theme: "Switch between light and dark",
  onGitHub: " (SKILL.md on GitHub)",
  invented:
    "An invented conversation that explains the difference. It is not a measured result.",
  copy: "Copy the command",
  copied: "Copied the command.",
  copyFailed: "Could not copy. The command is selected, so copy it yourself.",
  withoutSkill: "Without the skill",
  withSkill: "With the skill",
  commonExamples:
    "The left column shows common examples. It does not always happen.",
};

const ja: typeof en = {
  skills: "スキル",
  allSkills: (count) => `${count}個のスキル`,
  theme: "明るい表示と暗い表示を切り替える",
  onGitHub: "（GitHubのSKILL.md）",
  invented:
    "違いを説明するために作った会話です。実際に測った結果ではありません。",
  copy: "コマンドをコピー",
  copied: "コマンドをコピーしました。",
  copyFailed:
    "コピーできませんでした。コマンドを選択した状態にしたので、手でコピーしてください。",
  withoutSkill: "スキルなし",
  withSkill: "スキルを使う",
  commonExamples:
    "左の列は、起こりがちな例です。必ずそうなるわけではありません。",
};

export const ui = { en, ja };
