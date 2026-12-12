---
owner: Maintainer
last_updated: 2026-12-12
status: current
update_trigger: The revisit-if condition fires
---

# Out of scope — re-measure a probe whose subject has since changed (was TASK-402)

- date: 2026-12-12
- decision: out of scope (owner ruling at /triage)
- reason: A before/after probe means something only while it measures the same thing its baseline measured. Once that thing
  (here `/task-decomposer`) has changed many times, re-running the probe "unchanged" compares two different tools, so the
  result is confounded whatever it reads. The original verdict (EPIC-017: NOT demonstrated) stays on record.
- revisit-if: a new baseline is taken on the current subject, as its own task.
- prior-requests: TASK-402
