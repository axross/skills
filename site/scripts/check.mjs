// Run after `astro build`. Fails on an internal link with no target, and where
// the pages and `skills/` disagree.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const site = fileURLToPath(new URL("..", import.meta.url));
const dist = join(site, "dist");
const pages = join(site, "src/content/docs");
const skills = join(site, "../skills");
// Listed, not looked up, as some file systems ignore case.
const skillIds = readdirSync(skills).filter((skill) =>
  existsSync(join(skills, skill, "SKILL.md")),
);

const files = (root) =>
  readdirSync(root, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name));

const decodeEntities = (text) =>
  text.replace(/&(#x[0-9a-f]+|#\d+|amp|quot|lt|gt);/gi, (_, name) =>
    name.startsWith("#")
      ? String.fromCodePoint(Number(name.slice(1).replace(/^x/i, "0x")))
      : { amp: "&", quot: '"', lt: "<", gt: ">" }[name.toLowerCase()],
  );

// The `href`, `src` and `id` values of a page's tags. Text inside scripts,
// styles and comments is not markup.
function attributes(html) {
  const links = [];
  const ids = new Set();
  const markup = html.replace(
    /<!--[\s\S]*?-->|(<(script|style)\b[^>]*>)[\s\S]*?<\/\2>/gi,
    "$1",
  );
  for (const [tag] of markup.matchAll(
    /<[a-z][^\s/>]*(?:\s+[^\s=/>]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*\s*\/?>/gi,
  )) {
    for (const [, name, double, single, bare] of tag.matchAll(
      /\s([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g,
    )) {
      const value = decodeEntities(double ?? single ?? bare ?? "");
      if (name === "id") ids.add(value);
      if (name === "href" || name === "src") links.push(value);
    }
  }
  return { links, ids };
}

const read = new Map();
const parse = (file) => {
  if (!read.has(file)) read.set(file, attributes(readFileSync(file, "utf8")));
  return read.get(file);
};

// The file Cloudflare would serve for a root-relative path. Names are compared
// exactly, because some file systems ignore case.
const built = new Set(files(dist));
function target(pathname) {
  const path = join(dist, decodeURIComponent(pathname));
  return [path, join(path, "index.html"), `${path}.html`].find((file) =>
    built.has(file),
  );
}

const broken = [];
const mismatched = [];
const repositoryFile = "https://github.com/axross/skills/blob/main/";

for (const file of built) {
  const name = relative(dist, file).split(sep).join("/");
  let links;
  if (name.endsWith(".html")) ({ links } = parse(file));
  else if (name === "llms.txt") {
    links = [...readFileSync(file, "utf8").matchAll(/\]\(([^)]+)\)/g)].map(
      (match) => match[1],
    );
  } else continue;

  const base = new URL(
    name.replace(/(^|\/)index\.html$/, "$1"),
    "http://site.invalid/",
  );
  for (const link of new Set(links)) {
    if (link.startsWith(repositoryFile) && /skill\.md/i.test(link)) {
      const path = link
        .slice(repositoryFile.length)
        .split(/[?#]/)[0]
        .split("/");
      const found =
        path.length === 3 &&
        path[0] === "skills" &&
        path[2] === "SKILL.md" &&
        skillIds.includes(path[1]);
      if (!found)
        mismatched.push(`${name}: no such file in the repository: ${link}`);
      continue;
    }
    const url = new URL(link, base);
    if (url.origin !== base.origin) continue;
    const found = target(url.pathname);
    const fragment = decodeURIComponent(url.hash.slice(1));
    if (
      !found ||
      (fragment && found.endsWith(".html") && !parse(found).ids.has(fragment))
    ) {
      broken.push(`${name}: broken link: ${link}`);
    }
  }
}

// Compare the page sources, not the built pages: Starlight fills in a missing
// Japanese page with the English one.
const frontmatter = (file) => {
  const [, block = ""] =
    readFileSync(file, "utf8").match(/^---\r?\n([\s\S]*?)\r?\n---/) ?? [];
  const field = (key) =>
    block
      .match(new RegExp(`^${key}:[ \\t]*(.*?)[ \\t]*$`, "m"))?.[1]
      .replace(/^(["'])(.*)\1$/, "$2");
  return { skill: field("skill"), title: field("title") };
};
const sources = files(pages)
  .filter((file) => /\.mdx?$/.test(file))
  .map((file) => {
    const name = relative(pages, file).split(sep).join("/");
    return {
      name,
      lang: name.startsWith("ja/") ? "ja" : "en",
      ...frontmatter(file),
    };
  })
  .filter((page) => page.skill);

for (const page of sources.filter((page) => !skillIds.includes(page.skill))) {
  mismatched.push(`${page.name}: no skill "${page.skill}" in skills/`);
}

for (const skill of skillIds) {
  const source = join(skills, skill, "SKILL.md");
  const own = sources.filter((page) => page.skill === skill);
  const missing = ["en", "ja"].filter(
    (lang) => !own.some((page) => page.lang === lang),
  );
  if (missing.length)
    mismatched.push(`skills/${skill}: no page in: ${missing.join(", ")}`);
  const heading = readFileSync(source, "utf8").match(/^# +(.*?)\s*$/m)?.[1];
  for (const page of own.filter((page) => page.title !== heading)) {
    mismatched.push(
      `${page.name}: title "${page.title}" differs from "# ${heading}" in skills/${skill}/SKILL.md`,
    );
  }
}

const errors = [...broken, ...mismatched];
for (const error of errors) console.error(`error: ${error}`);
console.log(
  `check: ${broken.length} broken links, ${mismatched.length} skill mismatches`,
);
process.exitCode = errors.length ? 1 : 0;
