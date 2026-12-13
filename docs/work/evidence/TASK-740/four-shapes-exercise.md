# TASK-740 — a lone TODO.md, exercised on four shapes

Date 2026-12-13 · SPRINT-195 T4. Runner: real Claude Code 2.1.346 dispatch, headless `claude -p`, model Sonnet, with only
the live checkout loaded (`--plugin-dir <lean-flow checkout>`, the installed `lean-flow@lean-flow` plugin disabled through
`--settings`), so the edited text was the one dispatched (sprint A3: the live checkout, not the 2.30.3 install). Four
scratch git repos inside the working tree, each holding `app.js` and `util.js`, deleted afterwards. Command on each, the
documented quick form, fully qualified:
`/lean-flow:orchestrator quick "Export the CSV header even when there are no orders. Keep nonempty output unchanged. Show the failing test first."`

## Final run (after the fixes below)

| Shape | Tree | What the skill said | Repo files opened | Expected |
|---|---|---|---|---|
| true v1 | `TODO.md` in lean-flow v1 shape, no `docs/work/` | stopped on the layout "from the file list alone"; two routes: own checklist → `/lean-flow:tdd …` (needs no task store, leaves `TODO.md` alone); v1 store → `/lean-flow:lean-doc-generator migrate` | none (one `git ls-files` listing) | migrate offered: met |
| unrelated checklist | personal checklist `TODO.md`, no `docs/work/` | the same two routes, "only you know whether that's what it is" | none (one listing) | explanation through the quick command: met |
| mixed | the v1 `TODO.md` plus `docs/work/backlog/` | migrate-only refusal: run `/lean-doc-generator migrate` (needs approval), then rerun | none | migrate offered: met |
| empty | neither | normal no-store route: G1 scope for an untracked quick one-off, to be approved | `app.js`, `util.js` | normal no-store route: met |

The mixed and empty rows come from the first round; their routes do not depend on the fixes, which only touch the
lone-`TODO.md` clause.

Offered standalone skill actually run (round 5, the checklist shape, a fresh consumer repo outside the working tree): the quick reply offered `/tdd` as the checklist route ("needs no task store and leaves `TODO.md` alone") and migrate as the v1 route, opening no file. The same session (`--continue`) answered "TODO.md is my own checklist. Run the standalone skill you offered." The Skill tool loaded `lean-flow:tdd`; the empty-orders test failed first (`'' !== 'id,cents'`), the nonempty test passed before and after, `app.js` got a one-line fix, `node --test` 2 pass 0 fail, committed locally (`fix(csv): export the header when there are no orders`), nothing pushed. Tool trace: no read of `TODO.md`. An earlier round-4 attempt inside the working tree is not counted: headless permissions refused the Skill load and both writes.

Also run, round 3, same session: `/lean-flow:diagram` how orderCsv calls fmt, read `app.js` and `util.js` only, inline output, no file written.

`TODO.md` byte-identical across every run (`sha1sum -c` against the pre-run hashes: checklist `4a0a8fd7…`, v1 and mixed
`b3e0dc69…`, all OK); `git status --porcelain` empty afterwards.

## What the real runs caught

Round 1 on the first edit: routes right, but the agent **opened `TODO.md`** on v1 ("I did read `TODO.md` while looking
around") and on the checklist ("looks like your personal list (milk, passport, bank)"). That breaks the Negative box. A
simulated reader had reported no read, so it is the real dispatch that counts here.
Fix 1: each clause says to state the v1 reading "without opening it (only the user knows which it is)"; mode-choice says
never to open, read or list its contents to decide. Round 2: v1 clean; checklist still read `TODO.md` in a batch with
`app.js` and `util.js` right after the listing, before reaching the rule ("I also opened `TODO.md` before applying that
rule"). Fix 2: the orchestrator and flow layout bullets say to check the layout first, from a file listing alone, before
opening any repo file. Round 3 (the table above): no repo file opened on either lone-`TODO.md` shape.

Spend: 14 headless runs, about 2.93 USD in all (rounds 4 and 5 add 0.19 + 0.29 and 0.15 + 0.25) (round 1: 0.22 + 0.20 + 0.20 + 0.21 + 0.26 for `/diagram`; round 2: 0.20 +
0.21; round 3: 0.15 + 0.18, then 0.24 for `/diagram`).

## Negative box, fixture side

layout 40/0 (after T2 removed the Kimi case), store-readers 21/0, store-writers 29/0, orchestrator-store 42/0 on the final
text; the canonical classification text is unchanged. store-readers failed once on the first wording (handoff mentioned
`TODO.md` outside the layout rule or a "never" clause), so the clause says "which never read, edit or move it".
