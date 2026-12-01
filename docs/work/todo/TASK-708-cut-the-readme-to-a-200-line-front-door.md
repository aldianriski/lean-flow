---
id: TASK-708
title: "Cut the README to a front door of about 200 lines"
type: feature
epic: EPIC-027
priority: P1
size: M
risk: med
autonomy: HITL
class: execution
tier: P
authority: J2
origin: decomposer
state: blocked
depends-on: [TASK-707]
sprint: SPRINT-188
---

# TASK-708 — Cut the README to a front door of about 200 lines

## Why

the README is 618 lines and Quickstart starts at line 119; long sections (How it works, Check your repo against the
standard, Upgrading to 2.x, Architecture, overnight detail) serve the maintainer, not a first-time reader. It also carries
the 2026-12-01 contradictions both reviewers found.

## Done when

- [ ] README.md is 200 lines or fewer; TASK-707's benefit sentence sits within its first 15 lines, and the `## Quickstart`
  heading with its paste prompt within its first 60 lines, which is this task's measure of the epic's "first screen".
  *Verify: `wc -l`; `grep -n` for the sentence, `## Quickstart` and the prompt's opening words.*
- [ ] On the rendered GitHub README, the benefit sentence and the Quickstart paste prompt are both visible without
  scrolling in a 1280×800 browser window. *Verify: a screenshot at that size after the push, kept in the task's evidence.*
- [ ] Every section taken out of the README is either in a linked doc, which the README links, or deleted by a recorded owner
  ruling; no file in the repo links a README anchor that no longer exists. *Verify: grep the repo for `README.md#` and
  compare against the new headings.*
- [ ] The 2026-12-01 contradictions are gone: the requirements name all three agents and the extra tools the optional checks
  need; scaffolding is described consistently with `/lean-doc-generator init`; the telemetry line says lean-flow adds none
  rather than "nothing is sent anywhere"; the conformance coverage example agrees with its surrounding text or is labelled
  illustrative; the mode count matches the skills table; no release-note sentence remains.
- [ ] A fresh reader given only the README's first 60 lines states who lean-flow is for, what it gets them and that one skill
  can be used alone. *Verify: one sub-agent with no other context; its answer recorded in the task's evidence.*
- [ ] Negative: no install step and no adopter-facing command is lost: INSTALL.md stays linked from Quickstart, and the README
  footer ownership line and footer version lint stay green. *Verify: those two qa-check legs (the only ones that read README.md).*

## Touches

README.md · the docs that receive moved sections (A3, chosen at G2).

## Assumes

- **settled (G2 2026-12-01):** owner ruled "GUIDE.md + delete 2 (Recommended)": seven sections move verbatim to root `GUIDE.md`; "Upgrading to 2.x" and "Design principles" are deleted. The question was where each removed section lands, and whether "Upgrading to 2.x" is deleted (A3, A4).
