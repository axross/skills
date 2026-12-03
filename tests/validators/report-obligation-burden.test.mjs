// contract for the obligation-burden reporter.
//
// unlike every other script in this suite, this one has no pass/fail semantics:
// its documented contract is exit 0 on every valid invocation regardless of the
// numbers, and 2 only on a bad invocation. so the cases below assert two things
// the other validator tests never have to — that a large, alarming number still
// exits 0, and that the report says out loud it defines no threshold.
//
// the counts are asserted against fixtures whose obligation count is known by
// construction, so a case fails when the tool miscounts rather than when the
// corpus changes. the two figures that are pinned to the real corpus — the
// mandated set's floor and ceiling — are pinned deliberately: they are the
// numbers the tracking issue records, and a silent drift in them is exactly what
// a reader of this report would want to be told about.
//
// the definition itself is tested in tests/unit/guidelines.test.mjs. what this
// file adds is the claim that the reporter and check-skill-body.mjs read that shared
// definition consistently — see the partition case.

import { access, readdir } from "node:fs/promises";

import { describe, expect, it } from "vitest";

import { estimateTokens } from "../../skills/agent-skill-authoring/scripts/token-estimate.mjs";
import { tempDir, writeSkill } from "../helpers/fixtures.mjs";
import { repoPath, SCRIPTS, validator } from "../helpers/run.mjs";

const report = validator(SCRIPTS.reportObligationBurden);
const checkSkill = validator(SCRIPTS.checkSkillBody);

/** the always-on set, mirroring the script's own MANDATED_SKILLS. */
const MANDATED_SKILLS = [
  "professional-behavior",
  "software-development",
  "loop-engineering",
];

/** a skill body stating `count` obligations under one Guidelines block. */
function bodyWithObligations(count, { heading = "Topic" } = {}) {
  const bullets = Array.from(
    { length: count },
    (_, index) => `- MUST hold rule number ${index + 1}.`,
  );
  return [
    `# Fixture`,
    "",
    `## ${heading}`,
    "",
    "Prose that demonstrates the topic before stating rules.",
    "",
    "**Guidelines:**",
    "",
    ...bullets,
    "",
  ].join("\n");
}

/** parse the report's `total` row into its six numbers. */
function totalsOf(stdout) {
  const row = stdout
    .split("\n")
    .find((line) => line.startsWith("total"));
  if (!row) throw new Error(`No total row in report:\n${stdout}`);
  const numbers = row
    .slice("total".length)
    .trim()
    .split(/\s+/)
    .map((cell) => Number(cell.replace(/,/g, "")));
  const [floorObligations, floorBytes, floorTokens, ceilingObligations, ceilingBytes, ceilingTokens] =
    numbers;
  return {
    floorObligations,
    floorBytes,
    floorTokens,
    ceilingObligations,
    ceilingBytes,
    ceilingTokens,
  };
}

/**
 * the cumulative tier rows `--mandated` prints, keyed by their condition.
 *
 * parsed from the block's own rows rather than recomputed from the per-skill
 * table, so a case fails when the tiering breaks rather than when the corpus
 * moves the figures it happens to sum to.
 */
function tiersOf(stdout) {
  const lines = stdout.split("\n");
  const start = lines.findIndex((line) => line.startsWith("Cumulative by session kind"));
  if (start === -1) throw new Error(`No tier block in report:\n${stdout}`);
  const rule = lines.findIndex((line, index) => index > start && /^-{3,}$/.test(line));
  const rows = [];
  for (let index = rule + 1; index < lines.length && lines[index].trim() !== ""; index += 1) {
    const cells = lines[index].trim().split(/\s{2,}/);
    const numbers = cells.slice(-4).map((cell) => Number(cell.replace(/,/g, "")));
    rows.push({
      condition: cells.slice(0, -4).join(" ").trim() || cells[0].trim(),
      floorObligations: numbers[0],
      floorTokens: numbers[1],
      ceilingObligations: numbers[2],
      ceilingTokens: numbers[3],
    });
  }
  return rows;
}

/**
 * the skill directory names directly under a repository skill root, read from
 * disk.
 *
 * an oracle for the selection cases below, independent of the code under test:
 * this answers only "what is on disk", while the reporter owns argument
 * resolution, cross-root dedup, ordering, and measurement. deriving the
 * expectation rather than writing the count as a literal is what keeps those
 * cases failing when selection breaks instead of when a skill is added.
 */
async function skillNamesUnder(root) {
  const names = [];
  for (const entry of await readdir(repoPath(root), { withFileTypes: true })) {
    // a symlinked entry counts: `.claude/skills` mirrors `.agents/skills`
    // by symlink, and `isDirectory()` is false for one. the SKILL.md
    // test below stats through the link and does the real filtering.
    if (!entry.isDirectory() && !entry.isSymbolicLink()) continue;
    const holdsSkillFile = await access(
      repoPath(root, entry.name, "SKILL.md"),
    ).then(
      () => true,
      () => false,
    );
    if (holdsSkillFile) names.push(entry.name);
  }
  return names.sort();
}

/**
 * the per-skill row names of a report, in printed order.
 *
 * rows sit between the two dashed rules, and the `total` row follows the
 * second — so slicing between them drops the total without matching its name.
 */
function rowNamesOf(stdout) {
  const lines = stdout.split("\n");
  const rules = [];
  lines.forEach((line, index) => {
    if (/^-{3,}$/.test(line)) rules.push(index);
  });
  if (rules.length < 2) throw new Error(`No row block in report:\n${stdout}`);
  return lines.slice(rules[0] + 1, rules[1]).map((line) => line.split(/\s+/)[0]);
}

/** the skill count the report's headline states. */
function headlineCountOf(stdout) {
  const match = stdout.match(/^Obligation burden for (\d+) skill\(s\)/m);
  if (!match) throw new Error(`No headline in report:\n${stdout}`);
  return Number(match[1]);
}

describe("report-obligation-burden.mjs", () => {
  describe("counting", () => {
    it("counts the obligations a single skill's SKILL.md states", async () => {
      const root = await tempDir();
      await writeSkill(root, "alpha-skill", { body: bodyWithObligations(4) });

      const result = report(`${root}/alpha-skill`);

      expect(result).toPassCleanly();
      expect(totalsOf(result.stdout).floorObligations).toBe(4);
    });

    it("sums the obligations across every selected skill", async () => {
      const root = await tempDir();
      await writeSkill(root, "alpha-skill", { body: bodyWithObligations(4) });
      await writeSkill(root, "beta-skill", { body: bodyWithObligations(3) });

      const result = report(root);

      expect(result).toPassCleanly();
      expect(totalsOf(result.stdout).floorObligations).toBe(7);
    });

    it("excludes reference obligations from the floor and includes them in the ceiling", async () => {
      const root = await tempDir();
      await writeSkill(root, "alpha-skill", {
        body: `${bodyWithObligations(2)}\nSee [detail.md](./references/detail.md) for:\n\n- the detail\n`,
        references: { "detail.md": bodyWithObligations(5) },
      });

      const totals = totalsOf(report(`${root}/alpha-skill`).stdout);

      expect(totals.floorObligations).toBe(2);
      // the ceiling always contains the floor rather than sitting beside it.
      expect(totals.ceilingObligations).toBe(7);
    });

    it("counts every references/*.md, not only the first", async () => {
      const root = await tempDir();
      await writeSkill(root, "alpha-skill", {
        body: bodyWithObligations(1),
        references: {
          "one.md": bodyWithObligations(2),
          "two.md": bodyWithObligations(3),
        },
      });

      expect(totalsOf(report(`${root}/alpha-skill`).stdout).ceilingObligations).toBe(6);
    });

    it("reports a floor equal to the ceiling for a skill with no references", async () => {
      const root = await tempDir();
      await writeSkill(root, "alpha-skill", { body: bodyWithObligations(3) });

      const totals = totalsOf(report(`${root}/alpha-skill`).stdout);

      expect(totals.floorObligations).toBe(3);
      expect(totals.ceilingObligations).toBe(3);
    });

    it("counts zero for a skill that states no rules", async () => {
      const root = await tempDir();
      await writeSkill(root, "alpha-skill", {
        body: "# Fixture\n\nProse only, routing to nothing.\n",
      });

      const result = report(`${root}/alpha-skill`);

      expect(result).toPassCleanly();
      expect(totalsOf(result.stdout).floorObligations).toBe(0);
    });

    it("derives the token estimate from the byte count it reports", async () => {
      const root = await tempDir();
      await writeSkill(root, "alpha-skill", { body: bodyWithObligations(2) });

      const totals = totalsOf(report(`${root}/alpha-skill`).stdout);

      // the reader is told they can redo the division from the bytes shown; this
      // holds the report's two columns to that. derived through the shared
      // estimator rather than a literal divisor, so re-calibrating the proxy —
      // which its own header invites — moves this assertion with it instead of
      // failing it.
      expect(totals.floorTokens).toBe(estimateTokens(totals.floorBytes));
    });
  });

  describe("selection", () => {
    it("selects the mandated set from --mandated with no skill named", async () => {
      const result = report("--mandated");

      expect(result).toPassCleanly();
      // not "the always-on set": two of the three mandated skills carry a
      // condition (the session touches the project, or changes something),
      // so only `professional-behavior` applies unconditionally.
      expect(result.stdout).toMatch(/the human-facing driver baseline/);
      expect(result.stdout).not.toMatch(/always-on/);
      for (const name of MANDATED_SKILLS) {
        expect(result.stdout).toMatch(new RegExp(`^${name}\\s`, "m"));
      }
    });

    it("resolves a skill by bare name", async () => {
      const result = report("code-review");

      expect(result).toPassCleanly();
      expect(result.stdout).toMatch(/^code-review\s/m);
    });

    it("resolves a skill by path", async () => {
      const result = report("skills/code-review");

      expect(result).toPassCleanly();
      expect(result.stdout).toMatch(/^code-review\s/m);
    });

    it("expands a directory whose subdirectories are skills", async () => {
      // the claim is that the expansion is complete — every skill under the
      // root, not merely the first one found. a literal count said that only
      // until the corpus next changed size, which is how this suite went red on
      // main; the oracle says it for any corpus.
      const expected = await skillNamesUnder("skills");

      const result = report("skills");

      expect(result).toPassCleanly();
      expect(rowNamesOf(result.stdout)).toEqual(expected);
      expect(headlineCountOf(result.stdout)).toBe(expected.length);
    });

    it("combines --mandated with further named skills", async () => {
      const result = report("--mandated", "code-review", "quality-assurance");

      expect(result).toPassCleanly();
      expect(result.stdout).toMatch(/Obligation burden for 5 skill\(s\)/);
    });

    it("counts a skill once when it is selected twice", async () => {
      const both = report("--mandated", "loop-engineering");
      const once = report("--mandated");

      expect(totalsOf(both.stdout)).toEqual(totalsOf(once.stdout));
    });

    it("reports every skill in the repository when given no arguments", async () => {
      // "Every skill" is the deduplicated union of the two roots, and that is
      // what this asserts — not a total, which a broken union and a broken
      // dedup could both produce by coincidence. the installed root holds a copy
      // of every distributable skill, so a missing `seen` guard reports each one
      // twice, and that is the tooth this case still has.
      //
      // it used to have a second one: while some skill lived only under the
      // installed root, `union.length > sourceTier.length` caught a root left
      // unscanned. no skill is repository-local any more — every skill is
      // authored under `skills/` and installed — so the two roots hold the same
      // names and no assertion over them can tell "scanned both" from "scanned
      // one". that tooth is therefore gone rather than weakened, and it returns
      // on its own the moment a repository-local skill is added back. the
      // previous assertion is deleted instead of relaxed to `>=`, which would
      // have left a line reading as a guard that guards nothing.
      const sourceTier = await skillNamesUnder("skills");
      const installedTier = await skillNamesUnder(".claude/skills");
      const union = [...new Set([...sourceTier, ...installedTier])].sort();

      const result = report();

      expect(result).toPassCleanly();
      expect(rowNamesOf(result.stdout)).toEqual(union);
      expect(headlineCountOf(result.stdout)).toBe(union.length);
      // keeps the dedup tooth sharp: both roots must actually be populated and
      // overlapping, or "reports each one twice" is not a failure mode here.
      expect(sourceTier.length).toBeGreaterThan(0);
      expect(installedTier).toEqual(expect.arrayContaining(sourceTier));
    });

    it("resolves every mandated skill name to a real skill", async () => {
      // the one mechanical pin available on MANDATED_SKILLS: CLAUDE.md's prose
      // owns the set, and a prose parse cannot see all three (software-development
      // is never named by its skill name there), so a rename or deletion is what
      // this catches. `--mandated` exits 2 when a name resolves to nothing.
      const result = report("--mandated");

      expect(result).toExitWith(0);
      expect(result.stdout).toMatch(/Obligation burden for 3 skill\(s\)/);
    });
  });

  describe("report content", () => {
    it("labels the two figures a floor and a ceiling", async () => {
      const result = report("--mandated");

      expect.soft(result.stdout).toMatch(/^Floor\s+\(SKILL\.md bodies alone\):/m);
      expect.soft(result.stdout).toMatch(/^Ceiling\s+\(every reference read too\):/m);
    });

    it("shows raw bytes alongside each token estimate and names the proxy uncertainty", async () => {
      const result = report("--mandated");

      expect.soft(result.stdout).toMatch(/bytes/);
      expect.soft(result.stdout).toMatch(/~tokens/);
      expect.soft(result.stdout).toMatch(/±5%/);
      expect.soft(result.stdout).toMatch(/4\.76/);
    });

    it("states that it defines no threshold", async () => {
      // the recorded risk is that a number with no threshold invites someone to
      // invent one informally; the report saying so is the mitigation.
      expect(report("--mandated").stdout).toMatch(/No threshold is defined/);
    });

    it("reports per-skill rows as well as a total", async () => {
      const stdout = report("--mandated").stdout;

      for (const name of MANDATED_SKILLS) {
        expect.soft(stdout).toMatch(new RegExp(`^${name}\\s+\\d`, "m"));
      }
      expect.soft(stdout).toMatch(/^total\s+\d/m);
    });

    it("produces byte-identical output across runs", async () => {
      // "Stable enough to diff between runs" is a stated requirement, so nothing
      // checkout-dependent — a timestamp, an absolute path — may leak in.
      expect(report("--mandated").stdout).toBe(report("--mandated").stdout);
    });

    it("orders per-skill rows by name", async () => {
      const names = report("--mandated")
        .stdout.split("\n")
        .filter((line) => MANDATED_SKILLS.some((name) => line.startsWith(name)))
        .map((line) => line.split(/\s+/)[0]);

      expect(names).toEqual([...names].sort());
    });
  });

  describe("the mandated set's recorded figures", () => {
    it("reproduces the floor and ceiling the tracking issue records", async () => {
      const totals = totalsOf(report("--mandated").stdout);

      // both figures are pinned to a live measurement of this repository's
      // own mandated skills, not computed — see this file's header for why.
      // when a change moves them, the fix is to re-run the reporter against
      // the merged base and update the pinned value here, not to compute a
      // new one from a diff.
      //
      // two branches moved these figures independently, and the merge
      // combines both additions rather than deduplicating them:
      //
      // ours gave `loop-engineering`'s plan-document.md reference its own
      // Beneficiary Framing section (two new RFC-2119 bullets, both in the
      // reference rather than SKILL.md) plus a routing bullet in SKILL.md's
      // own "See plan-document.md for:" list — a descriptive bullet, not a
      // Guidelines one, so it adds floor bytes without a floor obligation —
      // and later reworded plan-document.md's Todo bullet in place, widened
      // its Beneficiary Framing rule to a second exception and then to the
      // fuller forbidden-noun list its sibling capability states, and
      // extended the SKILL.md routing bullet to name both exceptions (no
      // obligation count moved by any of those, only floor- and
      // ceiling-token bytes).
      //
      // `main` independently added a CI-and-review-tail teardown rule to
      // the same skill's references/independent-review.md: one prose
      // paragraph plus two new RFC-2119 bullets, with no bullet touching
      // SKILL.md itself.
      //
      // both land in `loop-engineering`'s references/*.md, so both are
      // ceiling-only: the floor, read from SKILL.md bodies alone, carries
      // only our own SKILL.md routing-bullet bytes. the ceiling obligation
      // count carries both additions together — four more than the pre-round
      // base, not two — and the ceiling token count carries both sides'
      // prose. figures re-derived by running the reporter against the
      // merged tree, per this file's own header comment, rather than summed
      // by hand from either side.
      //
      // a later change (the SKILL.md routing-block rule, issue #517) reshaped
      // two of `loop-engineering`'s Guidelines blocks so each routing list's
      // own block carries only its read obligation, moving the block's other
      // rules into a block of their own before the routing list. no bullet
      // moved skill or reference, so neither obligation count changed — the
      // extra `**Guidelines:**` label and blank lines, split out of a block
      // that used to carry both, add 36 bytes to `loop-engineering`'s
      // SKILL.md alone (no reference file moved).
      //
      // `main` independently added a "Who the Description Is For" section to
      // `software-development`'s pull-request-descriptions.md reference: six
      // new Guidelines bullets there, plus one descriptive routing bullet in
      // SKILL.md's own "See pull-request-descriptions.md for:" list — again
      // a descriptive bullet, not a Guidelines one, so it moves floor bytes
      // without a floor obligation.
      //
      // so the merged ceiling obligation count carries `main`'s six and none
      // of ours, the floor obligation count carries neither, and both token
      // totals carry both sides' bytes. figures re-derived by running the
      // reporter against the merged tree, per this file's own header comment,
      // rather than summed by hand from either side.
      //
      // a later round rewrote `loop-engineering`'s references/pre-flight-review.md
      // Review Package section: the "review policy and skills read at the
      // merge base" instruction — ambiguous about how a subagent locates
      // "skills," and unsafe to resolve by hard-naming a companion skill's
      // file path, since a project may install `loop-engineering` without
      // one — became a self-contained baseline review directive plus generic
      // language for the installing project's own review-policy and
      // working-agreement files. Two Guidelines bullets were net added (five
      // became seven: the two rewritten bullets stayed one each, and two new
      // MUST NOT / MAY bullets were introduced), all in the reference rather
      // than SKILL.md, so this is ceiling-only again — the floor is
      // unchanged.
      // issue #569 makes executor self-review evidence explicit across three
      // loop reference files. its four new Guidelines bullets and added prose
      // are also ceiling-only; these values are the reporter's measured result.
      // issue #545 separates portable loop contracts from host mechanics;
      // issue #567 then adds one descriptive routing bullet and widens one
      // read obligation in loop-engineering's SKILL.md, moving floor bytes but
      // not floor obligations. its run-state and resumption references add
      // seven Guidelines bullets, so ceiling obligations move by seven. these
      // values are the reporter's new measured corpus, not estimates.
      // issue #587 restores ten rules the Amp restructuring left unowned and
      // relocates the host-precedence claim into `CLAUDE.md`. Its floor moves in
      // both dimensions, which is unusual: `loop-engineering`'s SKILL.md takes
      // back the four-bullet turn-boundary rule under the unconditional-scope
      // carve-out, and gives up two Phase Progression bullets its own pre-flight
      // review found were already stated in the references that govern them — so
      // floor obligations move by two, not four, and floor tokens still rise
      // because the carve-out's justification prose outweighs the two bullets
      // removed. The ceiling moves by twenty-four: four in
      // `professional-behavior`'s asking-the-human.md (five bullets added for
      // the question-route policy, one merged away) and twenty across
      // `loop-engineering` — five net in subagent-delegation.md (seven added for
      // read routing and the investigator return contract, two removed as
      // duplicates of SKILL.md's carve-out), five for model-and-effort certainty
      // and the settled-arrangement record, three for the pre-flight
      // reproduction accounting, three for the visual-approval ladder, two for
      // the wait-mechanism resolution and teardown, and two net from SKILL.md
      // itself. Figures re-derived by running the reporter against this tree,
      // per this file's own header comment.
      // issue #592 restores five further rules the same restructuring left
      // unowned, which #587 did not reach. Three land in loop references, one
      // in a `github-operation` reference and one in a project document, so no
      // capability's SKILL.md body gains a rule and floor obligations do not
      // move at all; floor
      // tokens still rise by the bytes `loop-engineering`'s `description`
      // takes back for its hand-off to a project's own change loop, which is
      // frontmatter rather than a rule. The ceiling moves by three, all in
      // `loop-engineering` — one in phase-progression.md for that same
      // deference, and two in writer-ownership-and-recovery.md for the
      // permission-request triage. The reporting half of that same triage was
      // folded into an existing implementation-package.md bullet rather than
      // added beside it, so it moves no figure either, and the secret-handling
      // rule landed in `github-operation`, which is not in the mandated set.
      // issue #594 carries the acceptance criteria a review is checked against
      // onto the delivery target itself. Floor obligations again do not move —
      // every rule lands in a reference — while floor tokens rise by the four
      // bytes a reworded `software-development` routing bullet takes. The
      // ceiling moves by five, measured against this branch's own base
      // rather than against an earlier draft of it: three in
      // `software-development`, where pull-request-descriptions.md trades one
      // verification bullet for three criteria bullets and Template Usage
      // gains one; and two in `loop-engineering`, one in plan-document.md for
      // the projection's staleness and one net in phase-progression.md's
      // Deliver and Address, which still gains a bullet overall even after
      // the reviewer's-source rule was folded into the projection rule to
      // hold that section at its bullet target. The rules added to `code-review`, `quality-assurance`,
      // `REVIEW.md` and this repository's own documents are outside the
      // mandated set and move nothing here.
      // issue #602 adds a `Comment Subject` H3 between `Admissibility` and
      // `Doc-Comments` in `software-development`'s code-quality.md
      // reference, separating a comment about the code from a comment about
      // the work that produced it. It also rewords, in place, that
      // reference's `Outside the Code` destination-check bullet and this
      // capability's own SKILL.md routing bullet (:47) — neither reword adds
      // a bullet. No SKILL.md bullet is added, so floor obligations do not
      // move; floor tokens rise by the routing bullet's extra bytes. The
      // ceiling moves by six, all in `software-development`: the six new
      // Guidelines bullets the new section carries.
      // issue #614 makes Ready Gate satisfaction sufficient warrant for the
      // ready transition, instead of a blocked operation-grant effect. Floor
      // obligations do not move: the one `SKILL.md` edit extends an existing
      // `independent-review.md` routing bullet's trigger list — "or
      // publishing the ready transition" — rather than adding a new bullet,
      // so only floor tokens rise, by that bullet's added bytes. The ceiling
      // moves by one: a new Guidelines bullet in `independent-review.md`'s
      // Ready Gate states the gate is itself sufficient warrant to publish
      // the transition. The accompanying edits in `phase-progression.md`
      // (narrowing the Advance-or-Stop prohibition and turning Deliver and
      // Address's "only after" into "as soon as") and `run-state-and-reporting.md`
      // (dropping readiness publication from the operation-grant list) reword
      // existing bullets rather than adding new ones, so they move ceiling
      // tokens without moving the ceiling obligation count further. The two
      // issues touch disjoint sections (`software-development`'s
      // code-quality.md versus `loop-engineering`'s three references), so
      // their deltas simply add.
      // issue #617 makes delegation the default executor for change-work
      // implementation, replacing the undefined "inappropriate" escape hatch
      // with a stated unavailable-or-disallowed fact. It rewords, in place,
      // three existing passages — `SKILL.md`'s carve-out sentence and its
      // Phase Progression Guidelines bullet, and `subagent-delegation.md`'s
      // Executor Selection opening paragraph — and adds or removes no
      // Guidelines bullet anywhere, so obligation counts do not move at all.
      // Floor tokens rise by the two reworded `SKILL.md` passages' added
      // bytes. The ceiling rises further still, by `subagent-delegation.md`'s
      // own reworded paragraph, which is reference-only and does not touch
      // the floor.
      // The professional-behavior inference rule adds three reference
      // obligations and widens the existing SKILL.md read condition. Its
      // discovery rewrite changes floor tokens, not floor obligations.
      // issue #628 lets a standing grant recorded in project guidance count
      // as authorization. Floor obligations do not move: `loop-engineering`'s
      // `SKILL.md` edits reword an existing bullet and a read condition, so
      // only floor tokens rise. The ceiling moves by three: two new bullets in
      // `run-state-and-reporting.md`'s Scoped Operation Grants (what a
      // standing grant must name, and how one is verified) and one in
      // `professional-behavior`'s asking-the-human reference. The rewording of that section's
      // compare-and-carry and exclusion bullets, and the edits to
      // `phase-progression.md` and `implementation-package.md`, move ceiling
      // tokens only. `github-operation` is outside the mandated set.
      // The professional-behavior response-language rule adds five SKILL.md
      // obligations to the floor, one bullet per new rule. The ceiling rises
      // by four: those five, less one net in `reporting.md`, whose Response
      // Language guidelines drop the no-language-signal and explicit-request
      // bullets that SKILL.md's prose now defines and gain a MAY note on a
      // host's language reminder. The rest of its `reporting.md` elaboration
      // is prose and adds no obligation. The rules stay in SKILL.md rather
      // than behind a read obligation, so the floor tokens rise by the added
      // SKILL.md prose and bullets.
      // issue #627 makes every clarifying interview a grilling in
      // `professional-behavior`: frontier rounds replace branch-at-a-time
      // traversal, a lookup still running holds back only its own
      // dependents, and every owed interview stress-tests the work. Floor
      // obligations do not move — every rule lands in a reference — while
      // floor tokens rise by the bytes of the routing bullets reworded or
      // added in `SKILL.md` to describe the interview. The ceiling moves by
      // nine, all in `professional-behavior`: seven in clarifying-interview.md
      // (six in the new Stress-Testing section, whose unraised-decision rule
      // is split into an enumerate bullet and an ask-or-settle bullet, and one
      // completeness-over-brevity bullet in the restatement; the traversal and
      // restatement rewrites otherwise trade bullet for bullet, so the frontier
      // rule and the self-settled-items MUST move no count), none net in
      // asking-the-human.md (the recommendation-reason bullet is added, and the
      // recomputation bullet is dropped there because clarifying-interview.md
      // owns it; the MAY on independent decisions became a MUST and moves
      // nothing), and two in uncertainty-triage.md (the Lookups Still Running
      // bullets; the owed interview points at the stress test in prose, which
      // moves no count).
      // the ceiling includes three external-verification planning rules and
      // three posted-review completion rules in loop references, not the floor.
      // token bounds cover prose and routing too, not only obligation deltas;
      // code-review is outside this mandated set.
      // descriptive-only routing removes 7, 3, and 10 read obligations from
      // the three bodies, leaving their references unchanged. floor bytes
      // fall from 34,267 to 31,510; ceiling bytes fall by the same 2,757.
      // issue #652 rewords Loop's completion contract, handoff finding shape
      // and routing without adding obligations. An independent UTF-8 recount
      // agrees with the reporter: 31,572 floor bytes and 221,833 ceiling bytes.
      // Clarifying Loop's host-entry authority boundary adds 155 body bytes,
      // not obligations.
      // runtime verification adds a Device Checks subsection to
      // `software-development`'s verification.md (three Guidelines bullets)
      // and, in `loop-engineering`, two plan-document.md bullets plus one net
      // run-state-and-reporting.md bullet (the manual-steps bullet becomes
      // two). Both SKILL.md edits are descriptive routing bullets, so floor
      // obligations do not move and floor tokens rise by their bytes. The
      // ceiling moves by six: three in each skill.
      // issue #748 adds releasing a finished change's recorded resources and
      // claiming shared runtime targets. `loop-engineering`'s SKILL.md widens
      // its `description` and opening sentence and adds three descriptive
      // routing bullets; `software-development`'s adds one. No SKILL.md
      // bullet is a Guidelines one, so floor obligations do not move and
      // floor tokens rise by their bytes. The ceiling moves by seventeen: fourteen in
      // `loop-engineering` (seven in phase-progression.md's new Release a
      // Finished Change section, five in writer-ownership-and-recovery.md's
      // Shared Runtime Targets, two in run-state-and-reporting.md; the grant
      // carve-out and the implementation-package.md contracts extend existing
      // bullets) and three in `software-development`'s Device Checks.
      // issue #754 rewords Loop's same-turn preamble and adds one Guidelines
      // bullet to that SKILL.md rule, so the floor moves by one; the ceiling
      // moves by two, adding one reporting.md bullet in
      // `professional-behavior`, which also lifts the every-session tier; its
      // SKILL.md routing bullet widens by bytes, not obligations.
      // issue #769 leaves the floor obligations unchanged; the token rise comes
      // from the asking-the-human prose, the professional-behavior routing
      // bullet and, in `loop-engineering`, three descriptive SKILL.md routing
      // bullets (one added, two widened), which move bytes only. Its added
      // unchecked-scope rule adds four Guidelines bullets to
      // post-push-review.md's Review Completion Evidence, so the ceiling
      // moves by four to 623; the two lighter tiers keep their obligation
      // counts (their token pins moved). The review-workflow.md,
      // run-state-and-reporting.md and post-push-review.md scope-class edits
      // extend existing bullets, so they move bytes only, as do the later
      // rewordings of existing bullets and one reference sentence.
      // totals: 30,500 floor bytes and 310,643 ceiling bytes.
      // the pinned figures cover the comment conventions' single verdict on
      // whether a comment is owed. `software-development`'s code-quality.md
      // gains five Guidelines bullets: two in Admissibility (remedy first and
      // the recoverability scope), one in Doc-Comments (a project rule that
      // governs presence), and two in the subsection for tests identified by a
      // title or a function name (the summary and title, and throws). Its
      // coverage, throws and deletion-protection bullets are reworded in place.
      // Its `SKILL.md` Code Quality routing gains one bullet and rewords two,
      // so floor tokens rise and floor obligations do not. `code-maintainability`
      // is outside the mandated set.
      // totals: 30,990 floor bytes and 326,669 ceiling bytes.
      // the pull request size guideline adds `software-development`'s
      // pull-request-size.md with nineteen Guidelines bullets, and the
      // Right-Sizing section's two bullets give way to a pointer, so the
      // ceiling moves by seventeen, from 628 to 645. The floor obligations stay
      // at twenty-two: the new SKILL.md routing section and the widened
      // discovery description move bytes only. The Issue Linking bullet is
      // extended in place. `code-maintainability`'s Change Size gains two
      // bullets but is outside the mandated set.
      // totals: 31,623 floor bytes and 335,890 ceiling bytes.

      expect.soft(totals.floorObligations).toBe(22);
      expect.soft(totals.floorTokens).toBe(6_643);
      expect.soft(totals.ceilingObligations).toBe(645);
      expect.soft(totals.ceilingTokens).toBe(70_565);
    });

    it("reports cumulative tiers for the human-facing driver", async () => {
      const tiers = tiersOf(report("--mandated").stdout);

      // each tier is a driver responsibility the project entry names,
      // from the lightest a session can be to the heaviest — an ordinary
      // question-answering session carries only the first.
      expect(tiers.map((tier) => tier.condition)).toEqual([
        "human-facing session",
        "+ task touches the project",
        "+ task changes something",
      ]);

      // obligation counts alone miss changes to prose or to placement between
      // bodies and references, so each tier needs its token bounds pinned too.
      expect.soft(tiers[0].floorObligations).toBe(9);
      expect.soft(tiers[0].floorTokens).toBe(1_807);
      expect.soft(tiers[0].ceilingObligations).toBe(185);
      expect.soft(tiers[0].ceilingTokens).toBe(16_751);

      expect.soft(tiers[1].floorObligations).toBe(13);
      expect.soft(tiers[1].floorTokens).toBe(3_871);
      expect.soft(tiers[1].ceilingObligations).toBe(368);
      expect.soft(tiers[1].ceilingTokens).toBe(41_204);

      expect.soft(tiers[2].floorObligations).toBe(22);
      expect.soft(tiers[2].floorTokens).toBe(6_643);
      expect.soft(tiers[2].ceilingObligations).toBe(645);
      expect.soft(tiers[2].ceilingTokens).toBe(70_565);

      // the last tier is the total, by construction. asserting it rather than
      // trusting it is what would catch a tiering that silently dropped a skill
      // — and it is the one assertion here that survives any corpus drift.
      const totals = totalsOf(report("--mandated").stdout);
      expect(tiers[2].ceilingObligations).toBe(totals.ceilingObligations);
      expect(tiers[2].floorObligations).toBe(totals.floorObligations);
      expect(tiers[2].ceilingTokens).toBe(totals.ceilingTokens);
      expect(tiers[2].floorTokens).toBe(totals.floorTokens);
    });

    it("keeps the tiers to the mandated set when further skills are selected", async () => {
      const stdout = report("--mandated", "code-review").stdout;

      // `--mandated code-review` answers "what does a review round carry" in
      // its total, and "what does the mandated set cost a session of each kind"
      // in its tiers. folding the extra selector into the tiers would destroy
      // the second answer, which is the one the tiers exist for.
      const mandatedCeiling = tiersOf(stdout)[2].ceilingObligations;
      expect(mandatedCeiling).toBe(645);
      expect(totalsOf(stdout).ceilingObligations).toBeGreaterThan(mandatedCeiling);
    });

    it("prints no tier block without --mandated", async () => {
      // the tiers describe the mandated set's own scoping, so they would be
      // meaningless over an arbitrary selection — a non-mandated invocation
      // prints no tier block at all.
      expect(report("code-review").stdout).not.toContain("Cumulative by session kind");
      expect(report().stdout).not.toContain("Cumulative by session kind");
    });
  });

  describe("exit-code contract", () => {
    it("exits 0 on the whole repository, where the numbers are largest", async () => {
      const result = report();

      // a four-figure obligation count is an alarming number and still not a
      // failure: this tool has no threshold to cross. stated as a magnitude
      // rather than the figure of the day, which drifts with every skill added.
      expect(result).toExitWith(0);
      expect(totalsOf(result.stdout).ceilingObligations).toBeGreaterThan(1_000);
    });

    it("exits 0 on a skill with no obligations at all", async () => {
      const root = await tempDir();
      await writeSkill(root, "alpha-skill", { body: "# Fixture\n\nProse only.\n" });

      expect(report(`${root}/alpha-skill`)).toExitWith(0);
    });

    it("exits 0 for --help and prints usage", async () => {
      const result = report("--help");

      expect(result).toExitWith(0);
      expect(result.stdout).toMatch(/Usage: report-obligation-burden\.mjs/);
    });

    it.each([
      { label: "an unknown flag", args: ["--bogus"] },
      { label: "an unknown skill name", args: ["no-such-skill-anywhere"] },
      { label: "a path holding no skill", args: ["tests"] },
    ])("exits 2 on $label", async ({ args }) => {
      expect(report(...args)).toExitWith(2);
    });

    it("never exits 1", async () => {
      // the documented contract is 0 or 2 only. a 1 would mean a threshold crept
      // in, which is the one thing this tool must not grow.
      for (const args of [[], ["--mandated"], ["skills"], ["code-review"]]) {
        expect.soft(report(...args).code).not.toBe(1);
      }
    });
  });

  describe("agreement with check-skill-body.mjs", () => {
    it("partitions the same bullets the structure validator does", async () => {
      // three readings of one definition, over a fixture built so each lands:
      //   2 in-block bullets with a keyword     → obligations
      //   1 in-block bullet without one         → a `guidelines:` failure
      //   1 out-of-block bullet with a keyword  → a `placement:` warning
      // If the reporter and the validator ever disagreed about where a block
      // starts or ends, these three counts would stop adding up.
      const root = await tempDir();
      await writeSkill(root, "alpha-skill", {
        body: [
          "# Fixture",
          "",
          "## Topic",
          "",
          "Prose that demonstrates the topic.",
          "",
          "- MUST sit outside any Guidelines block.",
          "",
          "**Guidelines:**",
          "",
          "- MUST be counted as an obligation.",
          "- SHOULD be counted as an obligation.",
          "- Consider this one, which opens with no keyword.",
          "",
        ].join("\n"),
      });
      const dir = `${root}/alpha-skill`;

      const reported = totalsOf(report(dir).stdout);
      const structure = checkSkill(dir);

      const guidelineFailures = (structure.output.match(/^\s*- guidelines: /gm) ?? []).length;
      const placementWarnings = (structure.output.match(/- placement: /g) ?? []).length;

      expect.soft(reported.floorObligations).toBe(2);
      expect.soft(guidelineFailures).toBe(1);
      expect.soft(placementWarnings).toBe(1);
      // the partition: every in-block bullet is either an obligation or a
      // `guidelines:` failure, and nothing is both.
      expect(reported.floorObligations + guidelineFailures).toBe(3);
    });

    it("agrees with the structure validator across a fence", async () => {
      // the edge the shared boundary exists for: a fenced block is continuation,
      // so a rule after it is still in the block — and an example inside it is
      // not a rule at all. both readers must see that identically.
      const root = await tempDir();
      await writeSkill(root, "alpha-skill", {
        body: [
          "# Fixture",
          "",
          "## Topic",
          "",
          "Prose that demonstrates the topic.",
          "",
          "**Guidelines:**",
          "",
          "- MUST be counted before the fence.",
          "",
          "```markdown",
          "- MUST NOT be counted: this is an example.",
          "```",
          "",
          "- MUST be counted after the fence.",
          "",
        ].join("\n"),
      });
      const dir = `${root}/alpha-skill`;

      expect(totalsOf(report(dir).stdout).floorObligations).toBe(2);
      // still inside the block after the fence, so no bullet is misread as a
      // stray keyword bullet outside one.
      expect(checkSkill(dir).output).not.toMatch(/placement:/);
    });
  });
});
