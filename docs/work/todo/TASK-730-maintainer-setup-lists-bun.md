---
id: TASK-730
title: "Document what a maintainer actually needs to run the gate"
priority: P3
size: S
risk: low
autonomy: AFK
class: execution
tier: P
authority: J1
sprint: SPRINT-194
origin: decomposer
state: ready
depends-on: []
---

# TASK-730 — Document what a maintainer actually needs to run the gate

## Why

The maintainer setup doc says there is no Node or package manager and no install step; package.json declares Bun ≥1.3.0
and qa-check fails without the installed TypeScript checker. Codex review §4.

## Done when

- [ ] The maintainer setup doc lists git, POSIX sh (Git Bash on Windows), Bun at the package.json engine version,
      `bun install --frozen-lockfile`, and the gate commands; the "no Node / no install step" claims are gone there and
      in the security policy's matching "dependency-free POSIX sh, no lockfile" line.
- [ ] A clean clone that follows only the doc reaches a green bare gate.
- [ ] Negative: consumer install instructions (README · INSTALL) are untouched; the maintainer path stays separate.

## Touches

The maintainer setup doc · the security policy's dependency line.

## Assumes

- none

## Tracker

Codex review 2026-12-13 §4 "Quick mode and setup", bullet 2
