---
owner: Maintainer
last_updated: 2026-12-12
status: current
update_trigger: The revisit-if condition fires
---

# Out of scope — a Linux, Windows and macOS CI matrix for the gate (was TASK-507)

- date: 2026-12-12
- decision: out of scope (owner ruling at /triage, Codex review CLEAR)
- reason: New governance machinery under ADR-053 needs one of its five reasons, and none arrived in 48 days: no macOS consumer
  defect and no path-separator defect on record. TASK-717 (a CRLF defect both the VPS and Windows runs missed) was considered and
  does not qualify: a matrix with pinned line endings, as the task specified, would not have caught it either, and its own
  LF/CRLF/mixed fixtures now guard it. The repo has no CI today.
- revisit-if: a macOS consumer reports a defect, or a CRLF or path regression reaches a release that a pinned-line-ending matrix
  would have caught. Re-file as a new task whose `## Why` names that defect.
- prior-requests: TASK-507 (anti-slop adoption scan 2026-10-25, item 11)
