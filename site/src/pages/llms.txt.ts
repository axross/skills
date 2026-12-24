import type { APIRoute } from "astro";
import { getSkills, installCommand } from "../skills";

export const GET: APIRoute = async () => {
  const lines = (await getSkills("en"))
    .filter((skill) => !skill.onGitHub)
    .map(
      (skill) =>
        `- [${skill.title}](${skill.href}): ${skill.description} Install: \`${installCommand(skill.id)}\``,
    );

  return new Response(
    [
      "# axross/skills",
      "",
      "> Open source Agent Skills that show a coding agent how to weigh a decision.",
      "",
      "## Skills",
      "",
      ...lines,
      "",
    ].join("\n"),
  );
};
