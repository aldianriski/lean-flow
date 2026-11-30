---
id: TASK-701
title: "Run intake and promote inline by default"
type: feature
priority: P1
size: S
risk: low
autonomy: HITL
class: execution
tier: P
authority: J2
origin: decomposer
sprint: SPRINT-186
state: ready
depends-on: [TASK-700]
---

# TASK-701 — Run intake and promote inline by default

## Why

The worker route relays every frontier round through SendMessage, so each handoff loses detail (the article's
"telephone game"; motion-studio lane 93732c4e sent 43 SendMessage calls). EPIC-024 row 2 read drop when bundled and landed
by owner exception D12. Owner ruling (2), 2026-11-30.

## Done when

- [x] task-decomposer SKILL.md and lean-doc-generator SKILL.md say intake and promote run inline in the session by ✓ task-decomposer + lean-doc-generator SKILL.md line 15: inline by default, worker route gated on capability then trigger; 6724a5ea, 75ff3b4b
      default; the worker route fires only when the session already carries a compaction summary or the owner / a
      coordinator brief asks for a worker.
- [x] intake-brief.md and promote-brief.md are kept for that case; each opens with the same trigger. ✓ intake-brief.md and promote-brief.md open with the same trigger line; 6724a5ea, 75ff3b4b
- [x] Inline, the session asks each frontier round itself as an AskUserQuestion popup; no shipped text sends an owner ✓ inline path asks its own popups; SendMessage relays appear only inside the two briefs (grep over skills/task-decomposer, skills/lean-doc-generator)
      answer to an intake or promote worker except under the worker trigger.
- [x] The opt-in intake draft check in dispatch.md § Kept cell fires on a completed draft from either route (inline or ✓ dispatch.md § Kept cell: 'once the draft is complete, whether inline intake or its worker wrote it'; 6724a5ea
      worker), before the owner's `approve`, with its existing cross-model and channel-availability rules.
- [x] CHANGELOG `[Unreleased]` names the change. ✓ CHANGELOG [Unreleased] T2 entry, e265ee91
- [x] Negative: the triggered worker route still needs attended mode, `Agent` and resumable subagents; a host without them ✓ capability gate first in all four places (Codex re-review CLEAR); unattended inline + promote park text unchanged; brief bodies unchanged below line 3
      runs inline, and unattended intake and promote still read inline and park as before; a triggered route runs the
      unchanged brief (only its trigger line differs).

## Touches

skills/task-decomposer/SKILL.md · skills/task-decomposer/references/intake-brief.md · skills/lean-doc-generator/SKILL.md ·
skills/lean-doc-generator/references/promote-brief.md · skills/orchestrator/references/dispatch.md (§ Kept cell) · CHANGELOG.md

## Assumes

- mode-choice.md § Offer and return "Delegated intake/promote" stays as written: it governs the worker case.

## Tracker

Owner ruling 2026-11-30 (2), popup; trigger ruled by popup the same day (compaction summary or explicit ask); EPIC-024 row 2 verdict.
