---
type: Procedure
title: Website
description: How to run and build the site in site/, what a skill page declares, what the build check enforces, and how Cloudflare is set up to show previews.
---

# Website

`site/` holds the website that introduces the skills. It is a separate
[Starlight](https://starlight.astro.build/) project with its own `package.json`
and lockfile, so the repository root gains no dependency. English pages are at
the site root and Japanese pages are under `/ja/`.

## Run and build

Run these in `site/` with the Node major that the root
[`package.json`](../../package.json) declares.

| Command           | What it does                                                                                       |
| ----------------- | -------------------------------------------------------------------------------------------------- |
| `npm ci`          | Installs from the committed lockfile.                                                              |
| `npm run dev`     | Serves the pages with live reload. Search works only in a built site.                              |
| `npm run build`   | Builds into `site/dist/`, then runs [`check.mjs`](../../site/scripts/check.mjs) on the result.     |
| `npm run preview` | Serves the built site. It does not answer a missing page the way Cloudflare does.                  |
| `npm audit`       | Reports known problems in the installed packages. It SHOULD report none when a pull request opens. |

`npm ci` can warn that some install scripts, such as those of `esbuild` and
`workerd`, are not approved. The build does not need them approved.

The `overrides` in `site/package.json` hold `css-select`, `css-what` and
`domutils`, which `astro` depends on through `svgo`, at versions without known
problems. `css-select` and `css-what` are one major version above what `svgo`
declares, so check the build after updating Astro. Remove an override once `npm audit` reports nothing without it.

No page loads anything from another site, sets a cookie or measures visits.
Keep it that way.

## Add a skill's pages

Add one page per language, named after the skill's ID:

- `site/src/content/docs/skills/<id>.mdx`
- `site/src/content/docs/ja/skills/<id>.mdx`

The home page's cards, the side list, the install command and `llms.txt` read
the page's frontmatter, so no code changes.

| Field           | Value                                                                  |
| --------------- | ---------------------------------------------------------------------- |
| `title`         | The `# ` heading of the skill's `SKILL.md`, the same in both languages |
| `description`   | One line in the page's language                                        |
| `skill`         | The skill's ID, which is its folder name under `skills/`               |
| `area`          | An area ID from [`areas.ts`](../../site/src/data/areas.ts)             |
| `icon`          | A [Lucide](https://lucide.dev/icons/) icon name                        |
| `sidebar.order` | The position within the area                                           |

Write the body like the
[Code Review page](../../site/src/content/docs/skills/code-review.mdx):
`SkillIntro` with an invented example exchange, then a "When to use it" list and
a "What changes" table in `Compare`. Every statement MUST agree with the skill's
`SKILL.md`.

[`pending-skills.ts`](../../site/src/data/pending-skills.ts) is temporary. It
holds the same facts for the skills that have no page yet, and their entries
link to `SKILL.md` on GitHub. A page takes precedence over its entry, so adding
a page needs no edit to the file.

## What the build checks

[`check.mjs`](../../site/scripts/check.mjs) reads the built site and the page
sources.

- **Fails the build:** an internal link or fragment with no target, in a page or
  in `llms.txt`. The message names the page and the link.
- **Prints a warning:** a skill folder without a page in both languages, a link
  to a `SKILL.md` that is not in `skills/`, and a page title that differs from
  the `# ` heading of its `SKILL.md`.

It reads the sources for the page pairs because Starlight fills in a missing
Japanese page with the English one.

## Cloudflare

Cloudflare Workers Builds builds each push that changes `site/`, and Cloudflare
Workers serves the result. A push to a branch other than the production branch
updates that branch's preview address, which Cloudflare also posts on the pull
request. The address is on `workers.dev`, where Cloudflare
[sends a `noindex` header](https://developers.cloudflare.com/workers/previews/),
so search engines leave previews out.

The production `workers.dev` address stays off and there is no domain. Preview
addresses stay on, and turning the production address off
[does not turn off](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/)
the address of an individual version, so anyone who has one can open it.

[`wrangler.jsonc`](../../site/wrangler.jsonc) declares static files only, no
route, `workers_dev` off, `preview_urls` on, an empty `previews` block and the
`404-page` handling of missing pages. Cloudflare then answers with the nearest
`404.html`, and the build writes one for each language.

On a preview, only a browser's page load gets that `404.html`. Any other request,
such as `curl`, gets a plain `Not found`. Send `Sec-Fetch-Mode: navigate` to test
it from the command line.

The dashboard holds the rest. Changing it needs the maintainer's account.

| Setting           | Value                                 |
| ----------------- | ------------------------------------- |
| Worker name       | `skills`                              |
| Repository        | `axross/skills`                       |
| Production branch | `main`                                |
| Root directory    | `site`                                |
| Build command     | `npm run build`                       |
| Deploy command    | `npx wrangler deploy`                 |
| Preview command   | `npx wrangler preview`                |
| Preview builds    | On                                    |
| Build watch path  | `site/*`                              |
| Build token       | The one Cloudflare creates by default |
| Build variable    | `NODE_VERSION` set to `26`            |

`NODE_VERSION` is a Cloudflare setting because the root `package.json` is the
only committed Node version source. Change both together.

### Set it up

1. Create a Worker named `skills` from Cloudflare's starter. Turn off its
   `workers.dev` address and turn on its preview addresses.
2. Give the Cloudflare GitHub App access to `axross/skills`.
3. Connect the repository to the Worker with the settings above. While `main`
   does not hold `site/`, set the production branch to the branch that does.
4. Push a commit, because connecting alone builds nothing. Confirm that the
   build and deployment succeeded and that the `workers.dev` address serves
   nothing.
5. Where step 3 used another production branch, set it back to `main`.

### What the connection grants

The GitHub App asks for write access to code, administration, pull requests,
checks and deployments of each repository it is given. The default build token
can edit Workers, KV, R2 and the routes of every domain in the account. Code in
any pushed branch, and in the site's packages, runs in a build with that token,
so review a dependency change with that in mind.

Cloudflare [ignores the watch path](https://developers.cloudflare.com/workers/ci-cd/builds/build-watch-paths/)
for a push with no file changes, with 20 or
more commits, or with 3,000 or more files. Such a push to a branch without
`site/` gets a failed Cloudflare check, which does not block a merge.
