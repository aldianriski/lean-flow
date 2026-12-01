---
sprint: 187
slug: readme-before-after-and-install-by-prompt
owner: Maintainer
last_updated: 2026-12-01
status: closed
plan_commit: 67b0b04f
gates_signed: G1,G2 @ 8fb7a1d3
close_commit: 438a3cb0
update_trigger: sprint execute/close events
---

# SPRINT-187 — README Before/After and Install by Prompt

> **Theme:** Two reference ideas from the ayghri/i-have-adhd scan (`docs/research/i-have-adhd-adaptation.md`), both
> ruled in by the owner on 2026-12-01. An adopter landing on the README should see what lean-flow changes before
> reading 84 lines, and should be able to install it by pasting one prompt into their agent.

## Scope

**In:** TASK-705 and TASK-706: one before/after example above Quickstart · a copy-paste install prompt backed by one install-steps file for Claude Code, Codex and Kimi, proved in a fresh session.
**Out (deferred):** README restructuring beyond the two insertions · translated READMEs · a plugin-load CI check (needs a measured load failure first, ADR-053) · a version bump, tag or push

## Members

- docs/work/todo/TASK-705-add-a-before-after-example-to-the-readme.md
- docs/work/todo/TASK-706-install-lean-flow-by-pasting-one-prompt.md

## Plan

### T1 — Add a before/after example of a gated session to the README `[size: S · risk: low · class: execution · HITL · J2]`
Layers: `README.md`
Depends-on: none
Cites: TASK-705 · `docs/research/i-have-adhd-adaptation.md`
The README shows no concrete example of what the loop changes before its Quickstart. HITL because the owner picks the scenario at G1.

**Acceptance:** an adopter sees one short before/after example above Quickstart, and everything in its "after" side exists in a shipped skill.

### T2 — Let an adopter install lean-flow by pasting one prompt `[size: S · risk: low · class: execution · HITL · J2]`
Layers: `README.md` · `INSTALL.md` · `docs/work/evidence/TASK-706/`
Depends-on: T1
Cites: TASK-706 · `AGENTS.md` · `.claude/CLAUDE.md` · `.claude-plugin/plugin.json` · `.codex-plugin/plugin.json` · `.kimi-plugin/plugin.json`
Three harness manifests ship, but every install path is a manual command sequence. The `Depends-on: T1` is a shared-file sequence on `README.md`, not a logical one. G2 rules `AGENTS.md` section vs `INSTALL.md`; the unused path is dropped from `Layers:` by a logged correction.

**Acceptance:** a prompt pasted into a fresh Claude Code session in a scratch repo installs lean-flow, and `/prime` runs there.

## Owner-action checklist

- [ ] T2's real-input proof installs from GitHub, so it sees the pushed version; push before the proof or install from the local checkout (G2 rules which).

## Decisions (pre-locked)

- **D1** — Waves: W1 T1 · W2 T2 (shared `README.md`; T1 commits first). Every blocker joins, so no state change.
- **D2** — CHANGELOG is coordinator-written at close; neither task touches it.

## Assumptions

- **A1** — `AGENTS.md` is at 11 of its 12-line §2 cap, so install steps placed there must fit in one line or move to `INSTALL.md`. *Confirm: `bun scripts/lib/check-doc-caps.ts` after T2's write.*
- **A2** — `AGENTS.md` addresses agents working in this repo; install steps for adopters must not tell an installing agent to follow lean-flow's own maintainer rules (TASK-706 Negative). *Confirm: T2's G2.*

## Execution Log

> **Lives in its own file** — [`logs/SPRINT-187-readme-before-after-and-install-by-prompt.md`](logs/SPRINT-187-readme-before-after-and-install-by-prompt.md),
> created at promote, its first entry the `promote` / `plan locked` record. Append there, never here.

## Files Changed

| File | Task | Change (WHY) | Risk | Test |
|------|------|--------------|------|------|
| `README.md` | T1 | a before/after table above Quickstart, so an adopter sees what the loop changes first | Low | grep placement · Codex R2 CLEAR |
| `INSTALL.md` | T2 | new: the per-agent install steps, so one file can be handed to an installing agent | Low | move diff · grep spellings · Codex R1 CLEAR |
| `README.md` | T2 | Quickstart opens with the paste prompt and links INSTALL.md | Low | Codex R1 CLEAR · install proof PASS |
| `docs/work/evidence/TASK-706/install-proof.md` | T2 | the real-input install proof | Low | two headless sessions, transcripts named |

## Retro

**Retrieval check** — yes. The intake scan of ayghri/i-have-adhd answered "already implemented?" before searching `docs/research/`, and only later found `adhd-adaptation.md` (a different repo, uditakhourii/adhd, so the scan stood) → L-334.

**Cost** — inline in one session, coordinator plus one Sonnet builder-check reader (~73k tokens). Codex: 2 rounds on the intake draft, 2 on T1 (one more launch failed before running), 1 on T2. The install proof cost 0.46 USD across two headless sessions. Off-host gate twice. Session token total unavailable. Per unit delivered: 2 members, 8 of 8 boxes.

**Worked**
- The builder check caught the "after" side quoting output no skill prints, and the README section being read as an install-steps file; both were settled before the build.
- The STANDARD §2 `AGENTS.md` row settled where install steps may live without asking the owner.
- Codex on the shipped README cleared T2 in one round once the brief held the full moved text and section.
- The install proof ran on the consumer path after a real push, and it replaced the owner's stale 2.28.0 install.

**Friction**
- `cut -c` cut a multi-byte character in a Codex brief; the launch failed on invalid UTF-8 → L-295 count 2.
- The off-host gate launcher, run in the background, was stopped by the low-memory reaper while the session sat idle; the VPS result was read back instead of rerun → L-303 count 2.
- The first builder-check lines undercounted the reader's questions (0 and 2 against 2 and 3); fixed before commit.
- The gate reads 239 pass where SPRINT-186's system-verify read 241, with no FAIL and no budget skip; the cause was not looked into.

**Pattern candidate**
- L-303 and L-295 reach count 2 and come up for promotion at the next promote; L-334 is new (count 1).
