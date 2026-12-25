import type { APIRoute } from "astro";
import { getSkills, installCommand } from "../skills";

export const GET: APIRoute = async () => {
  const lines = (await getSkills("en")).map(
    (skill) =>
      `- [${skill.title}](${skill.href}): ${skill.description} Install: \`${installCommand(skill.id)}\``,
  );

  return new Response(
    [
      "# axross/skills",
      "",
      "> Open source Agent Skills that show a coding agent how to weigh a decision.",
      "",
      "## Install",
      "",
      "- [Install](/install/): Add one skill or all of them to Claude Code, Codex or another agent, then update or remove them.",
      "",
      "## Skills",
      "",
      ...lines,
      "",
    ].join("\n"),
  );
};
