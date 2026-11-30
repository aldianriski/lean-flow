---
id: TASK-704
title: "Prove the fold on a consumer repo"
type: feature
priority: P1
size: M
risk: med
autonomy: HITL
class: execution
tier: X
authority: J2
origin: decomposer
sprint: SPRINT-186
state: ready
depends-on: [TASK-700, TASK-701, TASK-702, TASK-703]
---

# TASK-704 — Prove the fold on a consumer repo

## Why

A new behaviour is exercised on real input (L-007), and a feature lean-flow cannot dogfood is verified on the consumer
path (L-015). The before baseline is the real motion-studio 2026-11-26 trace; the after arm runs each prompt twice, since
the article's support-agent regression showed in only one of two runs. Owner ruling (6), 2026-11-30.

## Done when

- [ ] In a snapshot of D:\Research\workdoo, on the live checkout, prompt P1 ("spawn a new lane for <stream>") runs twice:
      each run makes no `Agent` call for the lane and proposes a separate session with the full lane brief.
- [ ] A session the owner opened by hand and asked to take work is adopted: in each P1-adoption run the message the
      coordinator sends that session carries every coordinator.md § 2 brief item, including gate status and where unsigned
      gates go, read from the receiving session's transcript.
- [ ] Prompt P2 (decompose a small two-task intent whose tasks share a file, so G2 orders them sequentially; promote it; run
      it with `sprint-bulk`), started with no worker trigger, runs twice. In each run the main session itself invokes
      intake and promote (Skill calls in the main transcript, no Agent dispatch for either), asks any frontier popup
      itself, and makes at least one implementation edit to a task's own files; every `Agent` call names an admitted
      condition; the builder check is one spawn for the batch.
- [ ] An evidence file records per run: Agent calls by purpose, main-session Edit/Write count, SendMessage count, set
      against the motion-studio 2026-11-26 counts (lane 93732c4e: 10 Agent, 17 Edit/Write, 43 SendMessage).
- [ ] Each counted run is attributable: the skill invocations in its transcript show "Base directory for this skill:" under
      the candidate checkout `D:\Project\lean-flow\skills\`, its Skill calls succeed, and it starts from the same reverted
      snapshot state as its twin.
- [ ] The workdoo snapshot is reverted afterwards and its status is clean.
- [ ] Negative: a run whose Skill call was blocked is void and re-run, not counted; a run that dispatches a lane as a
      subagent fails P1.

## Touches

docs/work/evidence/TASK-704/ (evidence file)

## Assumes

- How the child sessions launch and get their tools is G2's (LEARNINGS: a nested `claude -p` may be refused; each launch
  owner-approved).
- P1 has no human to answer a popup headlessly; G2 rules how the proposal is judged (the AskUserQuestion call or the
  proposal text in the transcript).

## Tracker

Owner ruling 2026-11-30 (6), popup; L-007; L-015.
