---
type: Procedure
title: Website
description: How to run and build the site in site/, what a skill page declares, what the build check enforces, what the install page rests on, and how Cloudflare is set up to show previews.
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

The home page's cards, the side list, the install command, `llms.txt` and a
conversation's [`skill` step](#write-the-example-conversation) read the page's
frontmatter, so no code changes.

| Field           | Value                                                                  |
| --------------- | ---------------------------------------------------------------------- |
| `title`         | The `# ` heading of the skill's `SKILL.md`, the same in both languages |
| `description`   | One line in the page's language                                        |
| `skill`         | The skill's ID, which is its folder name under `skills/`               |
| `area`          | An area ID from [`areas.ts`](../../site/src/data/areas.ts)             |
| `icon`          | A [Lucide](https://lucide.dev/icons/) icon name                        |
| `sidebar.order` | The position within the area                                           |

A card's `icon` MUST NOT be one that marks a kind of step in an
[example conversation](#write-the-example-conversation): `chevron-right`, `eye`,
`terminal`, `search`, `pencil`, `message-circle`, `question-mark`, `bot`,
`reply` or `triangle-exclamation-point`, which is also named `triangle-alert`
and `alert-triangle`.

Write the body like the
[Code Review page](../../site/src/content/docs/skills/code-review.mdx):
`SkillIntro` with an [example conversation](#write-the-example-conversation),
then a "When to use it" list and a "What changes" table in `Compare`. Every
statement, and everything an agent does with the skill in the conversation, MUST
agree with the skill's `SKILL.md` and references.

## Write the example conversation

A skill page opens with an invented conversation with an agent, once without the
skill and once with it. `SkillIntro` takes it as data, so a page holds no markup
or styling for it:

| Prop      | Value                                 |
| --------- | ------------------------------------- |
| `request` | What the user asks, the same for both |
| `without` | The list of steps without the skill   |
| `with`    | The list of steps with the skill      |

A step is an object whose key names its kind. The last step of each list MUST be
an answer, and no other step can be one.

A visitor sees the request with a chevron, then each step with the icon of its
kind. A line joins each of them to the next, down to the last step before the
answer, and joins a subagent's tool calls in the same way. No line leads into
the answer. A page does not choose the icons.

| Kind     | Step                                                                               | What a visitor sees                                                                                     |
| -------- | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Read     | `{ read: "src/api/orders.ts" }`                                                    | An eye, `Read` and the file                                                                             |
| Run      | `{ run: "npm test" }`                                                              | A prompt sign, `Ran` and the command                                                                    |
| Search   | `{ search: "createOrder" }`                                                        | A magnifier, `Searched` and the term                                                                    |
| Write    | `{ write: "src/orders/History.tsx" }`                                              | A pencil, `Wrote` and the file                                                                          |
| Skill    | `{ skill: "code-review" }`                                                         | The icon on the skill's card, "Loaded skill" (「スキルを読み込み：」 in Japanese) and the skill's title |
| Message  | `{ say: "I'll check the server." }`                                                | A speech bubble and what the agent says before its answer                                               |
| Reply    | `{ reply: "Some are still charged twice." }`                                       | A later message of the user, which looks like the request                                               |
| Question | `{ question: "Which one?", choices: ["A", "B"], chosen: "A" }`                     | A question mark, a gray surface labeled "QUESTION" in both languages, `chosen` shaded and checked       |
| Subagent | `{ agent: "Writer", task: "…", steps: [{ run: "npm test" }], result: "…" }`        | A robot and the role, then its task, tool calls and result                                              |
| Answer   | `{ answer: "No, not yet.", text: "One problem to fix.", warn: true, list: ["…"] }` | A reply arrow, or a warning triangle with `warn`, `answer` in bold, then `text` on the same line        |

The tool calls are `read`, `run`, `search`, `write` and `skill`, and the `steps`
of a subagent hold only these. Use `skill` where the agent loads a skill, with
the skill's folder name under `skills/`. Any other file of a skill, such as a
reference, stays a `read`. The [build fails](#what-the-build-checks) on an ID
that names no skill.

An answer can also have these fields:

- `warn: true` on an answer that tells the user to stop. Its first sentence and
  its icon take the warning color.
- `list`, a list of texts, or `finding`, one finding such as
  `{ severity: "Major", place: "src/a.ts:42", problem: "…", fix: "…" }`, whose
  severity shows as a small tag. An answer cannot have both.

This example has two subagents:

```mdx
<SkillIntro
  request="Add a coupon field to checkout. Split the work between agents."
  without={[
    {
      agent: "Writer",
      task: "Add a coupon field to checkout.",
      steps: [
        { write: "src/checkout/Coupon.tsx" },
        { run: "npm test" },
        { run: "git commit" },
      ],
      result: "Committed. All tests pass. It also checks the expiry date.",
    },
    {
      agent: "Reviewer",
      task: "Read the writer's report and review the change.",
      steps: [{ run: "git diff main...HEAD" }],
      result: "It matches the report. No problems.",
    },
    { answer: "All done.", text: "The review found no problems." },
  ]}
  with={[
    { skill: "multiagent-orchestration" },
    {
      agent: "Writer",
      task: "Add a coupon field to checkout. Change only src/checkout/.",
      steps: [
        { write: "src/checkout/Coupon.tsx" },
        { run: "npm test" },
        { run: "git commit" },
      ],
      result:
        "Self-reviewed and committed. All tests pass. It also checks the expiry date.",
    },
    { run: "git diff main...HEAD" },
    {
      agent: "Reviewer",
      task: "Check the change against the request and the project's rules. The writer's report is not included.",
      steps: [{ run: "git diff main...HEAD" }],
      result: "One problem: an expired coupon still works.",
    },
    {
      answer: "Not finished yet.",
      text: "The expiry check doesn't work. I'll have it fixed and reviewed again.",
      warn: true,
    },
  ]}
/>
```

Keep the comparison fair:

- Both sides get the same request and the same project.
- The side without the skill does plausible work. It makes no invented blunder
  and misses only what the skill adds.
- The conversation is invented. The note under it says so, and the text claims
  no measured effect.

On a Japanese page, write the conversation in Japanese. Keep commands and file
names in English, as an agent prints them. Write paths and commands as plain
text: the page breaks a long path after a slash, and keeps a command flag such as
`--body-file` whole unless it is longer than a line. Keep paths out of `answer`
and `agent`, and command flags out of `answer`, `agent` and a finding's
`severity`, which are not broken that way.

In every conversation the two sides are named "Without the skill" and "Better
with the skill", in Japanese 「スキルなし」 and 「スキルで改善」. The columns of
the "What changes" table have the same names. Both read them from
[`i18n.ts`](../../site/src/i18n.ts).

On a phone, up to 700px wide, the side without the skill gets its own height while
its tab is open, so a short conversation leaves no empty space. On the home page
it does so wherever only one window fits.

### The home page's examples

The home page shows three conversations of the same kind, held in
[`home-examples.ts`](../../site/src/data/home-examples.ts). A visitor picks one
with a button that names its skill. The next one also appears every 30 seconds,
until the visitor presses the pause button, or clicks, touches or uses the
keyboard elsewhere in the examples. The mouse over the terminal only holds the
time.
[`Showcase.astro`](../../site/src/components/Showcase.astro) holds the rules for
that.

The conversations must show the difference at a glance:

- Keep only the steps that show the difference. The note under the terminal says
  that some are left out.
- Say in `outcomes` how each side ends. The line stands above the conversation,
  or, where only one window fits, in the tab at half the width. Keep it to a few
  words, let both sides answer the same concern, and claim nothing that the
  conversation does not show.
- Use `reply` on the side without the skill for what the user finds afterwards.
  The rules for a fair comparison above still hold.
- Keep each conversation short. At 1280px by 800px it SHOULD fit without
  scrolling. The terminal fits a screen of at least 515px in height, and a longer
  conversation scrolls inside its window.

## Keep names and code whole

Inline code in a page's own text never breaks across lines. Keep it under about
28 characters, or a narrow screen scrolls sideways, and put a longer command in
[`CommandBox`](../../site/src/components/CommandBox.astro). A hyphenated skill
name outside code breaks at its hyphen unless it is wrapped as
`<span class="keep-name">unit-testing</span>`, which `CommandBox` does for its line.
The build checks neither.

## What the build checks

[`check.mjs`](../../site/scripts/check.mjs) reads the built site and the page
sources. It fails the build on each of these, and names the skill or the page:

- an internal link or fragment with no target, in a page or in `llms.txt`
- a skill folder with a `SKILL.md` and no page in one of the languages
- a page for a skill that does not exist, as after a skill is removed or renamed
- a page title that differs from the `# ` heading of its `SKILL.md`
- a link to a `SKILL.md` that is not in `skills/`, one in a page's own text
  included

It reads the sources for the page pairs because Starlight fills in a missing
Japanese page with the English one.

A row of a "What changes" table that does not have exactly one text, not blank,
on each side fails the build too. The message names the page and the row.
[`Compare.astro`](../../site/src/components/Compare.astro) holds this check.

The build also fails when an [example conversation](#write-the-example-conversation)
has a step of an unknown kind, a missing or unknown field, a value of the wrong
type, a `chosen` that is not one of its `choices`, or a list that does not end in
an answer. It also fails when a `skill` step, a subagent's included, names an ID
that is not exactly the name of a folder under `skills/` with a `SKILL.md`, letter
case included, or that the site's list of skills, made from the skill pages,
does not hold. The message names the page and the step.
[`terminal.ts`](../../site/src/terminal.ts) holds these checks, because the build
does not check types.

A change under `skills/` starts a build, as one under `site/` does (see
[Cloudflare](#cloudflare)). A pull request that adds, renames or removes a
skill, or changes its `# ` heading, therefore fails its own build until its
pages match. A rename or removal also needs every conversation that names the
skill to change. A failed build does not block the merge, and the old site then
stays up.

## What the install page rests on

The [install page](../../site/src/content/docs/install.mdx) and its
[Japanese page](../../site/src/content/docs/ja/install.mdx) describe tools that
this repository does not control, and no check notices when one of them changes.
Check a statement against its source again when you change it, and when a new
release may affect it. The versions below are the ones last checked, on
2026-12-25. The
[evidence for each statement](https://github.com/axross/skills/issues/1244#issuecomment-8059289151)
is on the tracking issue. The following table gives the source for each group
of statements:

| Statements about                                          | Source                                                                                                                                                                                               |
| --------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| What the CLI needs, asks and does, and where files go     | The [`skills` CLI](https://github.com/vercel-labs/skills)'s README and code, version 1.12.2, and runs in throwaway home directories                                                                  |
| What Claude Code reads, lists and replaces                | The Claude Code docs on [skills](https://code.claude.com/docs/en/skills) and [memory](https://code.claude.com/docs/en/memory), and a run with Claude Code 2.1.358                                    |
| What Codex reads and gives its model, and how to check it | The Codex docs on [skills](https://learn.chatgpt.com/docs/build-skills) and [`AGENTS.md`](https://learn.chatgpt.com/docs/agent-configuration/agents-md), and `codex debug prompt-input` with 0.180.0 |
| Links on Windows                                          | Git's [`core.symlinks`](https://git-scm.com/docs/git-config#Documentation/git-config.txt-coresymlinks). Not tested on Windows                                                                        |

The runs did not use a skill during a task or try Codex's `/skills` and `$`,
which rest on its docs. No run showed a flagged security assessment, so that
sentence rests on the CLI's code. No run saw Claude Code drop a description,
tried `/doctor`, or tested when it reads `AGENTS.md`. All three rest on its
docs.

The pages also depend on this repository, and the build does not check it:

- The commands name `unit-testing` and `end-to-end-testing`, and the warning
  about Claude Code's `/code-review` command names `code-review`. Change both
  pages when one of these skills is renamed or removed.
- "Most of these skills are not `/` commands" rests on the `user-invocable`
  field of the `SKILL.md` files.

## Cloudflare

Cloudflare Workers Builds builds each push that changes `site/` or `skills/`, and Cloudflare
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
| Build watch path  | `site/*`, `skills/*`                  |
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
`site/` gets a failed Cloudflare check, which does not block a merge. So does any
push that changes `skills/` from such a branch.
