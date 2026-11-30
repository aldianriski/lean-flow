---
owner: Maintainer
last_updated: 2026-11-30
status: current
update_trigger: rotated out of the root CHANGELOG at a new MINOR (STANDARD §11)
---

# lean-flow — Changelog v2.27.x (rotated)

> Rotated verbatim from the root `CHANGELOG.md` at the **v2.29.0 release** (2026-11-30). §11 keeps the
> current and previous minor inline (2.29.x and 2.28.x), so cutting v2.29.0 pushed v2.27.x out.

## v2.27.0 — shorter skill descriptions and bodies, same behaviour (2026-11-21)

**MINOR** — no new skill; the roster stays at 16, and the standard is spec 0.21.0. Restart the session after installing.
Released on a Codex review of the shipped diff since v2.26.0 (R1 CLEAR, no findings) and the off-host gate. SPRINT-184
(TASK-684 to TASK-693) carries the before/after evidence; each trimmed skill was run on real input before and after the trim.

- **`/humanizer`: the inline commit-message path now reads the optional host glossary for Indonesian infra terms too; an absent glossary leaves the catalog defaults in use (TASK-688).**
- **`/council` and `/lean-doc-generator`: shorter descriptions, with every trigger kept (TASK-690).**
- **`/task-decomposer`, `/triage` and `/prime`: shorter skill bodies with unchanged behaviour; `/triage` now keeps its rejection procedure in its own `references/out-of-scope.md` (TASK-691).**
- **`/lean-doc-generator`: shorter skill body with unchanged behaviour; promote and close approval stops, retention rules and template requirements stay in place (TASK-693).**
