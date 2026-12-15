---
epic: 028
slug: the-second-session
owner: Maintainer
last_updated: 2026-12-15
status: active
member_sprints: [SPRINT-195, SPRINT-196]
update_trigger: a member sprint closes, or a decision lands that changes the outcome
---

# EPIC-028 — The Second Session

> **Outcome:** a developer can close the chat halfway through a change, open a new session, and name the
> approved scope, what passed, the check that still fails and the next safe edit. Lean-flow's first page
> promises exactly that, every supported host has a tested status, and three outside developers have
> finished a real task with it, with their reuse at day 7 counted.

## Why this, why now

The v2.30.3 outside review (2026-12-13, at `6d0a3b33`) found the release aligned and the seven earlier
regressions fixed. It named one new writer defect, a README promise the first command does not keep, two
first-run surprises and an ambiguous next step. It also argued that lean-flow's distinction is the record a
person can inspect when work changes hands, a hypothesis until users choose it twice. EPIC-027 delivered the
front door, short path and slim install, but stalled on its last condition (outside trials) for want of
testers. This epic takes that condition over and puts the fixes and a rehearsable demo ahead of it.
Findings, verdicts and the 30-day plan → [`second-session-review-prd.md`](../research/second-session-review-prd.md).

It spans sprints because the fixes, the outside trials and the day-7 reuse check happen at different
times, and the trials depend on people the owner has yet to find.

## Scope

**In:** the four review fixes (tick-box stamp, the first promise and command, unrelated `TODO.md`, the
finished-sprint next step) · the second-session demo in the repo · the host swap (Kimi out; Antigravity in;
DeepSeek Harness and Deep Code CLI as a skills-folder route) and a published host matrix · three outside trials and a
day-7 reuse check.
**Out (explicitly not):** new skills, checks or ledgers, and feature MINORs (D1) · building the Superpowers
experiments before a trial asks for them · a missing-note resume on a fresh clone (a later trial) · the
review's shell probe script (its cases live in the TS fixture harness).

## Member sprints

| Sprint | Theme | Status | What it contributed to the outcome |
|---|---|---|---|
| [SPRINT-195](../sprint/archive/SPRINT-195-the-second-session-first-slice.md) | The Second Session, first slice | closed · `ca3c8dba` | Conditions 1 and 2: the review's defects fixed, D2's line on every first surface, the demo in `examples/` with a recorded Trial B. Condition 3 in part: Kimi removed, Antigravity added, Claude Code and Codex rows observed; TASK-745 (headless default-to-yes) and TASK-746 (remaining hosts) carry the rest. |
| [SPRINT-196](../sprint/archive/SPRINT-196-the-request-is-not-the-sign-off.md) | The Request Is Not the Sign-Off | closed · `a9930f9d` | Condition 3 in part: Claude Code's headless denial fixed and proven (TASK-745: Trial A 0/5, Trial B 0/3, an approve reply still builds; Codex asks then builds); the one-off popup gained Stop here (TASK-747). TASK-746 (remaining host rows) still carries the rest, deprioritised by the owner. |

## Decisions

- **D1** — EPIC-027's capability freeze carries over: no new skill, check or ledger, and no feature MINOR.
  Defect fixes, deletions and docs stay open. Holds until the trials show a gap.
- **D2** — The pitch becomes the review's line: "Know what you approved, what passed, and what's left when
  you reopen your coding agent." It replaces the EPIC-027 D2 sentence in the README, the GitHub About and
  every manifest description at once (owner ruling, 2026-12-13).
- **D3** — EPIC-027 closes with its outside-trial condition moved here (owner ruling, 2026-12-13).
- **D4** — Host set: Claude Code, Codex, Google Antigravity and DeepSeek Harness, plus Deep Code CLI. DeepSeek
  Harness documents no plugin manifest (only a SKILL.md folder copied into its skills folder), so it shares Deep
  Code CLI's skills-folder route; only Antigravity gets a manifest. Kimi support ends now, with a CHANGELOG note (owner ruling, 2026-12-13).
  Adding a host's manifest is an owner-ruled exception to D1, not a precedent for new machinery.

## Open questions

- Who the three outside developers are (one frequent Claude Code user, one Superpowers user, one on another
  host) → owner action before the outside-trials slice.
- The release kind for SPRINT-195 (PATCH, or a MINOR that D1 would need waived for the host additions and the demo)
  → SPRINT-195's batch G2.

## Closed when

- [x] The first page and the first command agree, and the review's defects are gone: the README, GitHub About
  and every manifest carry D2's line and a fully qualified first command; `tick-box` refuses an empty,
  malformed or duplicate `sprint:` before writing; a lone root `TODO.md` is explained, with a standalone route,
  before any migrate offer; and prime advises closing a finished sprint before new work.
  → TASK-737, TASK-739, TASK-740, TASK-741 · closed by SPRINT-195
- [x] The orders demo ships in the repo outside the plugin payload, and a recorded same-machine run on it shows
  a fresh session naming the approved scope, what passed, the failing check and the next step without a
  re-brief. → TASK-742, TASK-744 · closed by SPRINT-195 (Trial B on Claude Code: 41 s, no re-brief, 4/4)
- [ ] Each supported host (D4) has a published row with version, date and the observed outcome for install,
  discovery, approval, denial, first commit and resume, and Kimi is gone from the shipped surface.
  → TASK-745, TASK-746 (SPRINT-195 removed Kimi, added the hosts and observed Claude Code and Codex; Antigravity,
  DeepSeek Harness and Deep Code CLI rows and Claude Code's headless denial remain; SPRINT-196 fixed the headless denial,
  TASK-745 done)
- [ ] Three outside developers each install from the README and finish one task on their own repo; their
  friction is recorded in a research note, and every blocking friction is fixed or filed (from EPIC-027).
  → next slice: outside trials
- [ ] The same three are asked once at day 7; independent second tasks are counted against the decision rule
  (two or more voluntary second uses), and the next iteration is ruled on that count. → next slice: reuse check
