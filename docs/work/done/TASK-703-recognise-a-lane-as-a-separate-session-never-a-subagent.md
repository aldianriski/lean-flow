---
id: TASK-703
title: "Recognise a lane as a separate session, never a subagent"
type: feature
priority: P1
size: S
risk: med
autonomy: HITL
class: execution
tier: P
authority: J2
origin: decomposer
sprint: SPRINT-186
state: ready
depends-on: [TASK-700]
---

# TASK-703 — Recognise a lane as a separate session, never a subagent

## Why

In motion-studio (2026-11-26, plugin 2.28.0) the owner's "can we continue in spawn new lane?" became an `Agent` subagent
named "Governance repairs lane", because coordinator.md loads only once more than one session runs. Sessions the owner
opened by hand got a short SendMessage handoff without the lane rules, so they followed default-spawn. Owner ruling (4), 2026-11-30.

## Done when

- [x] orchestrator SKILL.md and coordinator.md § 1 say that when the owner asks for a lane or a new session, or opens a ✓ SKILL.md line 79 + coordinator.md opening and § 1: lane / new-session / owner-opened-session request loads it with one session; lane = session, never Agent subagent; a1960db9
      session and asks to delegate to it, coordinator.md applies even though only one session is running yet; a lane is a
      separate Claude session per stream, never an `Agent` subagent.
- [x] coordinator.md § 2: a requested lane goes through the existing popup proposal and `claude --bg` launch; a session ✓ coordinator.md § 2: requested lane via popup (reason + full brief) and claude --bg; owner-opened session found with ListAgents, sent the full brief in one SendMessage; a1960db9, Codex re-review CLEAR
      the owner opened by hand is adopted by sending it the full lane brief, every § 2 item, never a short handoff.
- [x] The lane brief carries the work rule: routine work inline, dispatch only on dispatch.md's admitted conditions, and ✓ § 2 brief item 'work rule' (routine inline, dispatch.md admitted conditions, own popups); § 9 points to the same list; a1960db9
      the lane asks its own owner popups rather than relaying a worker's.
- [x] README's lane paragraph and CHANGELOG `[Unreleased]` reflect it. ✓ README lane paragraph + CHANGELOG [Unreleased] T4 entry, 4d4581a0
- [x] Negative: in a single-stream repo with no lane request, nothing starts a coordinator, an id booking or a lane ✓ § 1 'A single-stream repo with no lane request needs none of this'; negative census: no line labels an Agent dispatch as a lane (4 hits, each a distinction or history)
      (§ 1's single-stream rule holds), and no `Agent` dispatch is described or labelled as a lane.

## Touches

skills/orchestrator/references/coordinator.md · skills/orchestrator/SKILL.md · README.md · CHANGELOG.md

## Assumes

- The lane brief cites TASK-700's admitted-dispatch list by pointer, not a copy.

## Tracker

Owner ruling 2026-11-30 (4), popup; motion-studio trace 2026-11-26 (sessions 7dda1538, 43c84d0d, 93732c4e).
