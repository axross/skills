import type { AreaId } from "./areas";

/**
 * Temporary. The facts of the skills that have no page yet, so the site can
 * list all of them. A page for a skill takes precedence over its entry here, so
 * adding a page needs no edit to this file. Remove the file once every skill
 * has its pages.
 */
export const pendingSkills: {
  id: string;
  area: AreaId;
  icon: string;
  /** Position within the area. */
  order: number;
  title: string;
  en: string;
  ja: string;
}[] = [
  {
    id: "technical-grilling",
    area: "investigate",
    icon: "flame",
    order: 1,
    title: "Technical Grilling",
    en: "Test claims against evidence and bring hidden decisions to the surface.",
    ja: "思い込みを根拠で確かめ、決めるべきことを洗い出します。",
  },
  {
    id: "adaptive-communication",
    area: "investigate",
    icon: "messages-square",
    order: 2,
    title: "Adaptive Communication",
    en: "Ask and report in a way the reader can act on.",
    ja: "相手が判断しやすい形で、質問し、報告します。",
  },
  {
    id: "effective-data-querying",
    area: "investigate",
    icon: "list-filter",
    order: 3,
    title: "Effective Data Querying",
    en: "Pull only the facts a task needs from files and command output.",
    ja: "ファイルや実行結果から、必要な情報だけを取り出します。",
  },
  {
    id: "goal-driven-development",
    area: "deliver",
    icon: "goal",
    order: 1,
    title: "Goal-Driven Development",
    en: "Define success first, and advance only on evidence.",
    ja: "成功の条件を先に決め、根拠を見ながら進めます。",
  },
  {
    id: "multiagent-orchestration",
    area: "deliver",
    icon: "network",
    order: 2,
    title: "Multiagent Orchestration",
    en: "Give each agent the right work, material and limits.",
    ja: "どのエージェントに何を任せるかを決め、結果を確かめます。",
  },
  {
    id: "product-requirement-document-authoring",
    area: "deliver",
    icon: "clipboard-list",
    order: 3,
    title: "Product Requirement Document Authoring",
    en: "Turn a need into a plan whose result can be checked.",
    ja: "要望を、できたかどうか確かめられる計画にします。",
  },
  {
    id: "software-development",
    area: "deliver",
    icon: "code",
    order: 4,
    title: "Software Development",
    en: "Keep a change focused and prove what it preserves.",
    ja: "変更を小さく保ち、壊していないことを確かめます。",
  },
  {
    id: "github-operation",
    area: "deliver",
    icon: "git-pull-request",
    order: 5,
    title: "GitHub Operation",
    en: "Read and write on GitHub, then verify what was stored.",
    ja: "GitHubを操作し、正しく保存されたかまで確かめます。",
  },
  {
    id: "quality-assurance",
    area: "review",
    icon: "badge-check",
    order: 2,
    title: "Quality Assurance",
    en: "Decide whether a check could really catch the failure.",
    ja: "その確認で本当に失敗を見つけられるかを判断します。",
  },
  {
    id: "unit-testing",
    area: "review",
    icon: "test-tube",
    order: 3,
    title: "Unit Testing",
    en: "Test the behavior callers see, not private details.",
    ja: "内部の作りではなく、使う側から見える動きをテストします。",
  },
  {
    id: "end-to-end-testing",
    area: "review",
    icon: "route",
    order: 4,
    title: "End-to-End Testing",
    en: "Walk a real user journey against a real build.",
    ja: "実際に動くものを使い、利用者の操作を通しで試します。",
  },
  {
    id: "declarative-component-ui",
    area: "build",
    icon: "component",
    order: 2,
    title: "Declarative Component UI",
    en: "Build components and screens that stay correct in use.",
    ja: "使っている間も表示が崩れない画面部品を作ります。",
  },
  {
    id: "code-maintainability",
    area: "build",
    icon: "wrench",
    order: 3,
    title: "Code Maintainability",
    en: "Keep code easy to change and failures easy to see.",
    ja: "直しやすく、失敗に気づきやすいコードに保ちます。",
  },
  {
    id: "application-security",
    area: "build",
    icon: "shield-check",
    order: 4,
    title: "Application Security",
    en: "Write and review code with safe boundaries.",
    ja: "入力や権限の境目を守る、安全なコードを書きます。",
  },
  {
    id: "software-instrumentation",
    area: "build",
    icon: "activity",
    order: 5,
    title: "Software Instrumentation",
    en: "Choose logs and metrics that answer real questions.",
    ja: "知りたいことに答えられる記録と計測を選びます。",
  },
  {
    id: "technical-writing",
    area: "write",
    icon: "file-text",
    order: 1,
    title: "Technical Writing",
    en: "Write software documents that readers can use.",
    ja: "読む人の役に立つ、ソフトウェアの文書を書きます。",
  },
  {
    id: "agent-skill-authoring",
    area: "write",
    icon: "puzzle",
    order: 2,
    title: "Agent Skill Authoring",
    en: "Write skills that work beyond one project.",
    ja: "ほかのプロジェクトでも役立つスキルを書きます。",
  },
  {
    id: "agent-skill-management",
    area: "write",
    icon: "package-search",
    order: 3,
    title: "Agent Skill Management",
    en: "Find out which skill an agent really loads.",
    ja: "エージェントがどのスキルを読んでいるかを突き止めます。",
  },
];
