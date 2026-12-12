---
owner: Maintainer
last_updated: 2026-12-12
status: current
update_trigger: The revisit-if condition fires
---

# Out of scope — blind behaviour cases on stage-skill boundaries (was TASK-523)

- date: 2026-12-12
- decision: out of scope (owner ruling at /triage, Codex review CLEAR)
- reason: Governance machinery under the ADR-053 freeze, admitted only on recorded evidence. In 47 days no stage skill was seen
  crossing its own Do-not-use boundary (`/prototype` building the real thing, `/triage` creating tasks). A sighting is an event to
  record, not a measurement that accumulates by waiting (L-094), so keeping the task blocked gave no assurance. The design stays in
  `docs/research/codex-run-project-pipeline.md`, finding (4).
- revisit-if: a stage skill is recorded crossing its Do-not-use boundary (an `L-NNN` sighting). Re-file from finding (4) with that
  sighting in `## Why`.
- prior-requests: TASK-523
