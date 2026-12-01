---
id: TASK-706
title: "Let an adopter install lean-flow by pasting one prompt into their agent"
type: feature
priority: P3
size: S
risk: low
autonomy: AFK
class: execution
tier: P
authority: J2
origin: manual
state: ready
depends-on: []
sprint: SPRINT-187
---

# TASK-706 — Let an adopter install lean-flow by pasting one prompt into their agent

## Why

Reference idea I2 from `docs/research/i-have-adhd-adaptation.md` (owner ruling 2026-12-01). ayghri/i-have-adhd
installs with one line the adopter pastes into their agent ("install X from <repo>, follow AGENTS.md"). lean-flow
ships three harness manifests (Claude Code · Codex · Kimi) but each install path is a manual command sequence in
README § Quickstart; nothing an agent can follow end to end.

## Done when

- [x] README § Quickstart opens with one copy-paste install prompt that works in Claude Code, Codex and Kimi, pointing the agent at a single install-steps file. ✓ README Quickstart line 121 opens with the paste prompt naming INSTALL.md; Claude Code exercised in box 3, Codex and Kimi a judgment tick from their written steps (G2 A6); Codex R1 CLEAR
- [x] That install-steps file gives each harness's install commands and its skill-invocation spelling (`/prime` · `$lean-flow:prime` · `/skill:prime`), matching README § Quickstart (one source; the README section points to it or the two are verified equal). ✓ INSTALL.md holds all three harnesses' commands and spellings (grep: /prime 3, $lean-flow:prime 2, /skill:prime 1); README Quickstart links it; the move diff differs only by the planned wording fix
- [x] Exercised on real input: the prompt is pasted into a fresh Claude Code session in a scratch repo, the agent installs lean-flow, and `/prime` runs there. ✓ docs/work/evidence/TASK-706/install-proof.md: headless session e41168d8 ran the two claude plugin commands from INSTALL.md (2.29.0 enabled); new session 322ced17 loaded lean-flow 2.29.0 and /prime printed its banner; 0.46 USD
- [x] Negative: the install-steps file contains no maintainer instruction (no `.claude/CLAUDE.md` working rules), so an agent installing the plugin is not told to follow lean-flow's own repo rules. ✓ grep INSTALL.md for .claude/CLAUDE.md, CONTEXT.md, LEARNINGS: 0 hits; Codex R1 CLEAR

## Touches

`README.md` · `INSTALL.md` (G2 ruled; `AGENTS.md` untouched)

## Assumes

- **settled (G2 2026-12-01):** owner ruled "New INSTALL.md" at the root; STANDARD §2 keeps `AGENTS.md` a thin pointer, so it is not touched. The question was: where the install steps live. `AGENTS.md` today addresses agents *working in this repo* (maintainers); upstream puts install steps there, but mixing audiences may misdirect a contributor's agent. G2 rules between an `AGENTS.md` section and a separate `INSTALL.md`.
