---
id: TASK-707
title: "Decide one benefit sentence and put it everywhere an adopter first meets lean-flow"
type: feature
epic: EPIC-027
priority: P1
size: S
risk: low
autonomy: HITL
class: decision
tier: P
authority: J2
origin: decomposer
state: ready
depends-on: []
sprint: SPRINT-188
---

# TASK-707 — Decide one benefit sentence and put it everywhere an adopter first meets lean-flow

## Why

the GitHub About says "Eleven standalone skills … No hooks", the manifests say "Twelve …" or a different sentence,
and the README hero opens with a parts list. Both reviewers asked for one outcome-led sentence used everywhere.

## Done when

- [x] One owner-approved benefit sentence opens the README (the first prose line under the title) and is, verbatim, the ✓ grep -cF of the sentence: 1 hit each in README.md (line 8), .claude-plugin/plugin.json, .claude-plugin/marketplace.json, .codex-plugin/plugin.json, .kimi-plugin/plugin.json; Codex R1 CLEAR
  `description` of `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`'s plugin entry, `.codex-plugin/plugin.json`
  and `.kimi-plugin/plugin.json`. *Verify: grep the sentence in all five files → 5 hits.*
- [x] The GitHub About is that sentence and the repo carries topics naming the agents and kind of plugin (at least ✓ gh repo view: description = the sentence; topics agent-skills, claude-code, claude-code-plugin, codex, developer-tools, tdd; homepageUrl empty
  `claude-code`, `claude-code-plugin`, `agent-skills`); the homepage stays empty. *Verify: `gh repo view --json
  description,repositoryTopics,homepageUrl`.*
- [x] Neither the sentence nor the About names a skill count or an absence ("no hooks", "agent-free"). ✓ judgment: the sentence names no skill count and no absence; Codex R1 CLEAR
- [x] Negative: no manifest `version` changes and every manifest still parses as JSON. *Verify: the manifest-lockstep leg of ✓ json.load ok on all four manifests; every version still 2.29.0; diff touches only description lines
  qa-check and a JSON parse of each file.*

## Touches

README hero · the four manifests · GitHub repo settings (via `gh repo edit`, public).

## Assumes

- **settled (G2 2026-12-01):** owner ruled "Fable's (Recommended)": "Stops your coding agent saying 'Done' before it is true: you sign the scope and the design, and a failing test comes before the code." The question was the sentence (A5); candidates: Codex "Reusable coding-agent workflows for solo developers: clarify the
task, verify the change, and carry context into the next session. Start with one skill; adopt the full loop when needed." ·
Fable "Stops your coding agent saying 'Done' before it is true: you sign the scope and the design, and a failing test comes
before the code." Settled at G2.
