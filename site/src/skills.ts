import { getCollection } from "astro:content";
import { areas, type AreaId } from "./data/areas";
import { pendingSkills } from "./data/pending-skills";
import type { Lang } from "./i18n";

export interface Skill {
  id: string;
  title: string;
  description: string;
  area: AreaId;
  icon: string;
  order: number;
  href: string;
  /** No page yet, so `href` leads to the `SKILL.md` on GitHub. */
  onGitHub: boolean;
}

export const skillMdUrl = (id: string) =>
  `https://github.com/axross/skills/blob/main/skills/${id}/SKILL.md`;

export const installCommand = (id: string) =>
  `npx skills add axross/skills --skill ${id}`;

/**
 * Every skill in one language. A page's frontmatter wins over the entry in
 * `pending-skills.ts`, and a Japanese page wins over its English one.
 */
export async function getSkills(lang: Lang): Promise<Skill[]> {
  const skills = new Map<string, Skill>(
    pendingSkills.map(({ en, ja, ...facts }) => [
      facts.id,
      {
        ...facts,
        description: lang === "ja" ? ja : en,
        href: skillMdUrl(facts.id),
        onGitHub: true,
      },
    ]),
  );

  const pages = await getCollection(
    "docs",
    (page) => page.data.skill !== undefined,
  );
  const english = pages.filter((page) => !page.id.startsWith("ja/"));
  const japanese =
    lang === "ja" ? pages.filter((page) => page.id.startsWith("ja/")) : [];

  for (const { id: pageId, data } of [...english, ...japanese]) {
    const { skill, title, description, area, icon, sidebar } = data;
    if (!skill || !description || !area || !icon) {
      throw new Error(
        `${pageId}: a skill page needs skill, description, area and icon`,
      );
    }
    const path = pageId.replace(/^ja\//, "");
    skills.set(skill, {
      id: skill,
      title,
      description,
      area,
      icon,
      order:
        sidebar.order ?? skills.get(skill)?.order ?? Number.MAX_SAFE_INTEGER,
      href: lang === "ja" ? `/ja/${path}/` : `/${path}/`,
      onGitHub: false,
    });
  }

  return [...skills.values()].sort(
    (a, b) => a.order - b.order || a.title.localeCompare(b.title),
  );
}

export async function getSkillsByArea(lang: Lang) {
  const skills = await getSkills(lang);
  return areas.map((area) => ({
    id: area.id,
    label: area[lang],
    skills: skills.filter((skill) => skill.area === area.id),
  }));
}
