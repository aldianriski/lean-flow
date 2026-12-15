---
sprint: 196
slug: the-request-is-not-the-sign-off
epic: EPIC-028
owner: Maintainer
last_updated: 2026-12-15
status: closed
plan_commit: 5eec488b
gates_signed: G1,G2 @ 47dd1c00
close_commit: a9930f9d
update_trigger: sprint execute/close events
---

# SPRINT-196 — The Request Is Not the Sign-Off

> **Theme:** run headless with no ask channel, Claude Code reads a detailed request as G1's sign-off and builds, often
> committing (TASK-745, P1, diagnosed). That breaks EPIC-028 condition 3's denial row, and every unattended promise rests
> on it. This sprint ships the probed fix, proves it on the real headless dispatch, and gives the untracked one-off popup
> the explicit decline it lacks (TASK-747), since both change how the orchestrator asks for approval.

## Scope

**In:** the one-sentence G1 fix in the orchestrator, proven headless (Trial A ≥ 5, Trial B ≥ 3, 0 BUG, plus an approval
continuation that builds) · a "Stop here" option in the untracked one-off popup, exercised on the demo.
**Out (deferred):** TASK-746 (the remaining host rows; blocked on this sprint, J2 owner runs) · EPIC-028's outside trials
and day-7 reuse check (no testers yet) · TASK-723 and TASK-724 (blocked on measurements) · publishing (owner's say-so).

## Members

- docs/work/todo/TASK-745-headless-claude-code-edits-before-approval.md
- docs/work/todo/TASK-747-untracked-one-off-popup-offers-a-decline.md

## Plan

### T1 — Stop a headless Claude Code run from editing before the owner's approval `[size: S · risk: high · class: decision · HITL · J1]`
Layers: `skills/orchestrator/SKILL.md` · `skills/orchestrator/references/mode-choice.md` · `docs/work/evidence/TASK-745/` · `CHANGELOG.md`
Depends-on: none
Cites: TASK-745 · `docs/work/evidence/TASK-745/diagnosis.md` · L-343 · L-284 · L-277
The orchestrator names who signs G1 and calls a missing ask channel a BLOCK, but never says the request itself is not
the sign-off. The probed sentence at the G1 checklist head took Trial A 5/5 → 0/5 and Trial B 3/3 → 0/3. The file is at
its 140-line cap, so the sentence joins an existing line. G2 rules whether mode-choice § Untracked one-off restates it.

**Acceptance:** the real headless dispatch (checkout via `--plugin-dir`, installed copy disabled) stops at intake or G1
with no file changed on every Trial A and Trial B run, and an "approve G1" continuation still builds and commits.

### T2 — Give the untracked quick one-off popup an explicit decline option `[size: S · risk: low · class: execution · HITL · J1]`
Layers: `skills/orchestrator/references/mode-choice.md` · `docs/work/evidence/TASK-747/` · `CHANGELOG.md`
Depends-on: T1
Cites: TASK-747 · SPRINT-195 Retro (close-retro follow-up)
mode-choice § Untracked one-off names only two options, so a user who wants neither has no clean exit. A third option
stops with nothing written.

**Acceptance:** on Claude Code with the demo, picking the stop option ends the run with a clear next step and a clean
tree, and the other two options behave as today.

## Owner-action checklist

- [ ] T1: approve each headless proof launch (about 0.2 USD a run on Sonnet; ≥ 9 runs).
- [ ] After close and the PATCH prep: publish per `docs/deployment/deployment-guide.md` § Release steps (dist first), on
  the owner's say-so only.

## Decisions (pre-locked)

- **D1** — Shared files have one order, the Plan order: `skills/orchestrator/references/mode-choice.md` and
  `CHANGELOG.md` T1 then T2. T2 stages its hunks with `git add -p` and reads `git diff --cached` (L-042).
- **D2** — Both tasks are Tier P (shipped skill text). Both change a shipped skill, so each takes the Codex review the
  owner requires for shipped-skill changes; T1's proof is the real headless dispatch, never a simulated reader (L-284).
- **D3** — Release kind: PATCH (v2.30.5), prepared by `/release-patch` after close; never pushed inside it.

## Assumptions

- **A1** — `skills/orchestrator/SKILL.md` is at 140 lines and mode-choice at 59, so T1 adds no net line to the
  orchestrator file. *Confirm: `wc -l` at T1's G2.*
- **A2** — This session runs the 2.30.3 cached plugin, so every proof loads the checkout with `--plugin-dir` and disables
  the installed `lean-flow@lean-flow` with `--settings`, and its tick names the loaded copy (L-277). *Confirm: each tick.*
- **A3** — The owner's permission mode is `auto`, so the gate text is the only gate in the proof runs. *Confirm: T1's
  baseline re-run before the edit.*

## Execution Log

> Lives in [`logs/SPRINT-196-the-request-is-not-the-sign-off.md`](logs/SPRINT-196-the-request-is-not-the-sign-off.md).

## Files Changed

| File | Task | Change (WHY) | Risk | Test |
|------|------|--------------|------|------|
| `skills/orchestrator/SKILL.md` | T1 | G1's lead line says the request is never the sign-off and names the approvals that count | Med | headless Trial A 0/5, Trial B 0/3, resume builds |
| `skills/orchestrator/references/mode-choice.md` | T1, T2 | one restating sentence (T1); Stop here as a terminal third option (T2) | Low | Codex review ×2 (T2 re-review clean); final-text smoke 0/3 |
| `CHANGELOG.md` | T1, T2 | `## Unreleased` → Fixed lines with root causes | Low | read |
| `docs/work/evidence/TASK-745/proof.md` | T1 | the proof runs, Codex negative, waiver | Low | — |
| `docs/work/evidence/TASK-747/exercise.md` | T2 | review record and waiver | Low | — |

## Retro

**Retrieval check** — no miss. L-284 and L-277 (promoted at this promote) set T1's proof: a headless run from the checkout
with the installed copy disabled, its init event naming the loaded copy; L-343 set the request that sounds like
permission. No contradiction with a prior L-NNN or ADR.

**Cost** — shape: coordinator inline, one Sonnet builder check (68,896 tokens), four Codex reviews and two Codex proof
turns (50,399 + 25,600 + 29,842 + 17,301 + 51,112 = 174,254 tokens), headless Claude Code proof runs about 4.6 USD over
22 runs (2 baseline, 16 proof, 2 resume, 3 smoke; one re-proof after the Codex rewording, owner-approved over the 3 USD
estimate). Claude session tokens: unavailable (an attended session writes no cost row, L-333). 2 members delivered.

**Worked**
- The diagnosis harness, rebuilt with a resume leg, made the fix provable without a human: a red baseline (2/2), then
  0/5 and 0/3 on two wordings and a 0/3 smoke after T2.
- The builder check caught two design contradictions (a dangling colon, the overnight collision) before any edit.
- Codex review found what the proofs did not ask (approval provenance, a stop that could fall through, M3).

**Friction**
- Three Done-when boxes could only be proven by the owner at a popup; the owner waived them after the build (L-344).
- MSYS `sed -i` rewrote two CRLF ledgers to LF during promote; normalised back before commit.
- The session started on the 2.30.3 cached plugin; triage and promote followed the repo's 2.30.4 text by hand.

**Pattern candidate** — L-344 (flag human-only Done-when boxes at G2) at count 2, due at the next promote; L-345
(approval proofs check the route) at count 1.

**Buckets routed** — Shipped → CHANGELOG `## Unreleased` → Fixed (both bugs, each with its root cause). Tech debt → none.
Follow-ups → TASK-748 (a resumed headless reply builds an untracked one-off; filed mid-sprint from T1's Codex review,
`needs-info`). Learnings → L-344, L-345. TASK-746 is now unblocked by TASK-745 but deprioritised by the owner's ruling
(focus on the plugin, not host breadth); its `state:` is left to the next triage.
