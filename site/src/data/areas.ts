/** The five skill areas, in the order the site lists them. */
export const areas = [
  { id: "investigate", en: "Investigate and explain", ja: "調べて伝える" },
  { id: "deliver", en: "Deliver a change", ja: "変更を届ける" },
  { id: "review", en: "Review and test", ja: "レビューとテスト" },
  { id: "build", en: "Design and build", ja: "設計と実装" },
  { id: "write", en: "Write and maintain skills", ja: "文書とスキルを書く" },
] as const;

export type AreaId = (typeof areas)[number]["id"];
