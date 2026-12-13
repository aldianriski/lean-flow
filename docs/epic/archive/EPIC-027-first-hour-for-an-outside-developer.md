---
epic: 027
slug: first-hour-for-an-outside-developer
owner: Maintainer
last_updated: 2026-12-13
status: closed
member_sprints: [SPRINT-188, SPRINT-189]
update_trigger: a member sprint closes, or a decision lands that changes the outcome
---

# EPIC-027 — The First Hour for an Outside Developer

> **Outcome:** a developer who has never used lean-flow finds what it is for on the README's first
> screen, installs a small plugin, and gets one useful result on their own repo within the first hour
> without the maintainer's help, shown by three outside developers.

## Why this, why now

Two independent reviews on 2026-12-01 (Codex and a Fable sub-agent, same brief; the owner asked for
"usage, easiness, branding") reached the same verdict: the gap is adoption, not capability. The evidence:
4 stars, 0 forks, 0 issues ever, 0 page views in 14 days, and no known user outside the maintainer's own
three repos, after 29 minor releases in six months. The README is 618 lines and opens with a list of
parts; Quickstart starts at line 119. A first feature needs three commands, a sprint and two sign-offs
before any code. A GitHub install, measured on 2026-12-01, puts 3,024 files and 57 MB in the plugin
cache (38 MB `node_modules`, the ledgers, evals and 186 sprints), while `skills/` is about 0.7 MB.

It spans sprints because the four conditions need different work: docs, a timed run, a packaging change,
and the owner's outreach.

## Scope

**In:** the README front door and one pitch sentence shared by GitHub and every manifest · one documented
short path to a first useful result, timed · a slim install · three outside trials with their friction
recorded and acted on.
**Out (explicitly not):** new skills, new governance machinery, or feature releases while this epic is
active (D1) · a rename · Codex and Kimi parity beyond their install text · EPIC-025's open condition,
which stays its own.

## Member sprints

| Sprint | Theme | Status | What it contributed to the outcome |
|---|---|---|---|
| [SPRINT-188](../sprint/archive/SPRINT-188-front-door-one-pitch-short-readme-tagged-release.md) | Front door: one pitch, a short README and a tagged release | closed · `09f0155d` | One benefit sentence is the README's first line, every manifest description and the GitHub About (with six topics); the README fell from 592 to 167 lines with the detail moved verbatim to GUIDE.md, and a fresh reader got who, what and one-skill-alone from the first 60 lines; v2.29.0 is the first tagged GitHub release, and every MINOR is now tagged |
| [SPRINT-189](../sprint/archive/SPRINT-189-short-path-and-slim-install.md) | Short path and slim install | closed · `2ef51e12` | Conditions 2 and 3: the Quickstart is one short path, timed at 4 min 54 s on a code-only repo; a GitHub install is 100 files and 0.8 MB (from 3,024 files and 57 MB) through the `dist` branch, released as v2.29.1 |

## Decisions

- **D1** — Freeze capability additions while this epic is active: no new skill, check or ledger, and no
  feature MINOR. Defect fixes and deletions stay open. Both reviews named this; it holds until the outside
  trials show a gap.
- **D2** — The quick fixes (GitHub About and topics, a tagged release, README contradictions on
  requirements, scaffolding and telemetry, the 33-vs-45 example) ride the front-door slice, so the pitch
  sentence is decided once and applied everywhere.
- **D3** — Closed 2026-12-13 by owner ruling after the v2.30.3 review: the outside-trial condition moves to
  EPIC-028 (The Second Session), which also carries D1's freeze. → `docs/research/second-session-review-prd.md`

## Open questions

- The pitch sentence. Candidates from the reviews: Codex "Reusable coding-agent workflows for solo
  developers: clarify the task, verify the change, and carry context into the next session. Start with
  one skill; adopt the full loop when needed." · Fable "Stops your coding agent saying 'Done' before it
  is true: you sign the scope and the design, and a failing test comes before the code." → owner ruling
  at the front-door task's G2.
- How a GitHub install can ship only the plugin (marketplace `source` pointing at a subdirectory or a
  release branch, or another mechanism) → a research spike opening the slim-install slice.
- Who the three outside developers are → owner action, after the front door and short path land. Carried to EPIC-028.

## Closed when

- [x] The README is about 200 lines or fewer, its first screen holds one benefit sentence and the
  Quickstart, and that same sentence is the GitHub About and every manifest description. The
  2026-12-01 contradictions are gone and the current release is tagged with a GitHub release.
  → TASK-707, TASK-708, TASK-709 · closed by SPRINT-188 (README 592 → 167 lines; v2.29.0 tagged and released)
- [x] One documented short path takes a fresh, code-only repo from install to a useful result in 30
  minutes or less, shown by a recorded, timed run. → TASK-710, TASK-711, TASK-714 · closed by SPRINT-189 (4 min 54 s on v2.29.0)
- [x] A GitHub install puts only what the plugin needs in the cache (no `node_modules`, ledgers, evals or
  sprint archive), measured by file count and size against the 2026-12-01 baseline of 3,024 files and
  57 MB. → TASK-712, TASK-713, TASK-714 · closed by SPRINT-189 (100 files, 798,366 bytes from GitHub)
- [x] Three outside developers each install from the README and finish one task on their own repo; their
  friction is recorded in a research note, and every blocking friction is fixed or filed.
  → moved to EPIC-028 by owner ruling D3 (2026-12-13): not met here; the outside-trials slice continues there
