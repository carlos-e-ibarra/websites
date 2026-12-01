---
name: pocock-loop
description: Token-lean design loop. Grills the user to alignment, writes a short brief, bar and checklist, slices the goal into tracer-bullet issues, then runs a Ralph-style loop of fresh builder plus automated checks plus cheapest-first fresh critics until each issue wins. Triggers on "/pocock-loop", "pocock loop", "design loop, the cheap way".
---

# Pocock Loop

Workflow adapted from Matt Pocock, "Full Walkthrough: Workflow for AI Coding" (AI Engineer). Same bar as /design-loop: fresh critics, binary verdicts, all three must pass, the user is the brake. Spends far fewer tokens.

Two rules drive everything:
- **Smart zone.** Every context degrades past ~100k tokens. Keep what is always loaded tiny. Clear, never compact.
- **Memento.** Agents forget. State lives in files, never in a conversation. Any agent can restart from the files alone.

Six phases. Do not build during phases 1 to 4. If you are invoked as `resume <run folder>`, read that folder's `brief.md`, `issues/` and `progress.md`, then go straight to Phase 5.

## Phase 1: Grill (human in the loop)

Interview relentlessly, one question at a time (AskUserQuestion), walking each branch until nothing is open. Recommend an answer for each question. Answer anything the files can answer yourself. Cover:
- the goal, its size, and the pieces the user cares about;
- the bar: one specific page, file or video. Push once if vague. If they skip, propose three and take the hardest;
- the input files (design system, brand doc, draft);
- **facts that must not be invented**: prices, what is included, contacts, policies. Unknowns stay unknown on the page;
- what is fixed and must not count against us (for example, photos that cannot be reshot);
- a cost ceiling or checkpoint, if any.

## Phase 2: Preflight

Report in one block:
- the bar was fetched and rendered;
- our output renders (screenshots, frames or PDF);
- the generation tools needed are connected;
- the input files exist.

Name **which critic goes blind** for anything missing. Never carry on quietly.

## Phase 3: Destination docs

Write these once, into a run folder. Each one is short, because every agent loads it. Show them to the user, then never re-explain them in prompts: point to the files.

- `brief.md` is the PRD: the goal, the audience, the page's job, the facts from the grill, the judging rules, and what is not a defect (capture edges, sticky bars, fixed photos). At most 40 lines.
- `bar.md` holds 5 to 7 mechanisms from the reference that a critic can check by eye. Mechanisms, not adjectives.
- `checklist.md` holds 8 to 12 checkable rules distilled from the design system. Critics get this, never the full brand doc.
- `check.js` is the **feedback loop**: deterministic checks that cost almost no tokens, run in the rendered page before any critic. Start from `templates/check.js` and fill its config from the brief and checklist (protected text and data, fonts, palette, radius, links, overflow, console). Feedback-loop quality is the ceiling on output quality, so anything a critic could catch mechanically belongs here.

Templates live in `templates/`.

## Phase 4: Issues as tracer bullets

Slice the goal into 3 or 4 issues: `issues/NN-name.md`, using `templates/issue.md`. Each issue holds its scope, the files it touches, acceptance criteria phrased as the critics will judge them, and a `blocked-by:` line.

**Issue 01 is the tracer bullet.** Run it end to end with the user watching. Tune the builder and critic prompts from what goes wrong, then confirm with the user before running the rest unattended.

## Phase 5: The loop

The orchestrator stays thin. Each iteration:

1. **Pick** the first issue in `issues/` that is not done and not blocked.
2. **Build.** Spawn a fresh builder (`model: sonnet`) and never resume one. Give it only paths: the issue file, `brief.md`, `progress.md` and the target files. It backs up the target, edits only what the issue or the fail note names (no global find/replace), and appends a summary of at most 3 lines to `progress.md`. Small CSS or copy fixes the orchestrator may make directly.
3. **Check.** Render at `scale: 0.5`, only the viewports the issue touches, and run `check.js`. Any failed check goes straight back to the builder. No critic runs on a page that fails its own checks.
4. **Judge.** Use fresh critics, cheapest first, and stop at the first FAIL. Critics see renders and their one doc, never the code.
   - The **brief critic** (`sonnet`) gets `brief.md` and the renders. Does it do the job?
   - The **system critic** (`sonnet`) gets `checklist.md` and the renders.
   - The **craft critic** (`opus`) gets `bar.md` and a blind set: two reference captures and two of ours, shuffled, labels stripped. Which is better, and what is the single biggest gap?

   A critic that has passed is skipped on later rounds of this issue. Once all three have passed, run all three together once. **The issue wins only when all three pass in that same confirm round.** Verdicts are PASS or FAIL, never scores. Outputs are capped at 200 words.
5. **Record.** Append the verdicts to `progress.md` and update the progress page once per round.
6. **Fail note.** The next builder gets the single biggest gap plus at most 2 other concrete items. No redesign instructions: say what is wrong, not how to lay it out.
7. **Checkpoint.** After 3 consecutive fails on one issue, ask the user: lock it, give input, or keep looping. If a fail needs a fact or asset only the user has, ask at once.

Between issues, the orchestrator re-reads the files instead of carrying the run in its memory. If its context nears ~100k, write `progress.md` and tell the user to start a fresh session with `/pocock-loop resume <run folder>`.

Run issues in parallel only when they touch different files, each in its own worktree. For a single-file target, run them in sequence.

## Phase 6: Human QA

The user reviews the live result. Report each issue's outcome, what changed in data or facts, the backups, and anything still open.

## Cost

There are no self-reported token numbers. Show rounds and critic calls per issue. If the user named a ceiling, it is a checkpoint, and the real brake is the user watching.

## What breaks this

- A vague bar.
- A thin grill, which leads to invented facts and rounds wasted on them.
- A weak `check.js`, which makes critics catch typos at 70k tokens each.
- A bloated always-loaded context or a resumed builder, which puts the work in the dumb zone.
- A soft critic, scores, or a fixed round count.
- Fix notes that dictate layout, which cause regressions.

## Field notes (from the Creations By Marcy run, creations-by-marcy/_build/)

- Tell every critic the renders are 0.5 scale ("every pixel = 2 CSS px") and list which checklist rules `check.js` already enforces, so they do not re-judge numbers by eye.
- Before rejecting or forwarding a critic's biggest gap, verify it by measurement when it is measurable (gaps, widths, alignment). Critics hallucinate unevenness.
- Disable `scroll-behavior: smooth` before scripted screenshots, or captures land mid-scroll and the critics judge the wrong section.
- State in the brief that reviews, counts and guarantees must not be invented, or critics demand "trust sections".
- Hide sticky navs in section captures; critics fixate on them.
- `templates/section-shots.js` and `templates/blind-set.sh` produce the section renders and the shuffled blind set.
