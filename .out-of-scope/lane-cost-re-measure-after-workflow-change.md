---
owner: Maintainer
last_updated: 2026-12-12
status: current
update_trigger: The revisit-if condition fires
---

# Out of scope — re-measure lane token cost against the 2026-11-14/15 baseline (was TASK-668)

- date: 2026-12-12
- decision: out of scope (owner ruling at /triage, Codex review CLEAR; same reasoning as `re-measure-superseded-probe.md`)
- reason: TASK-666 and TASK-667 shipped a 200k lane ceiling and a bulky-output worker rule, but SPRINT-186 changed the lane workflow
  again two weeks later. A census of the next multi-lane run would measure all three changes at once against the old baseline, which
  the task's own Negative box already scored inconclusive. No multi-lane run happened in 26 days. The ceiling and the worker rule are
  unmeasured, not disproved.
- revisit-if: a multi-lane run is planned. Take a new baseline on the current lane workflow as its own task; the 2026-11-14/15 census
  method is in TASK-668's Done-when.
- prior-requests: TASK-668
