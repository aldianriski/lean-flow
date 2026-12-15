---
sprint: 196
slug: the-request-is-not-the-sign-off
owner: Maintainer
last_updated: 2026-12-15
status: active
update_trigger: an Execution Log entry is appended
---

# SPRINT-196 — Execution Log

> Append-only companion to [`../SPRINT-196-the-request-is-not-the-sign-off.md`](../SPRINT-196-the-request-is-not-the-sign-off.md).
> Uncapped by design: this file grows with the work done, which is exactly why it is not inside the Plan's 400-line
> budget (STANDARD §9). **Never edit a past entry** — correct it with a new one.
>
> The Plan is frozen at promote. A mid-sprint pivot that shifts scope is logged here as a `scope-change` entry — what
> broke · impact · re-confirm G2 — **before** § Plan is edited.

### 2026-12-15 | promote | plan locked, 2 members: TASK-745 and TASK-747 (2 plan steps), EPIC-028
Source: the 2026-12-14 handoff (`HANDOFF-LEDGER.md`, live), resumed this session. Triage set TASK-745 and TASK-747
`ready` and TASK-746 `blocked` on TASK-745 in 8af37169 (owner `y` by popup). Retention applied in 9b800854; members moved
in 04428234.
Promote governance checklist, signed by the owner by popup:
- ☑ L-promotion: L-284 and L-277 at count 2, `promoted: no`; a second selector (count line before the promoted line)
  agrees. Promoted here, both `disposition: merge`: L-277 → § Durable rules › plugin-cache (`--plugin-dir` alone does not
  settle which copy runs); L-284 → § Durable rules › spec-only (a skill change is proven by a headless run from a pinned
  clone; a simulated reader is not a run), placed there because CLAUDE.md's always-loaded spec-only line points to it.
  Re-checks (§10): L-261's `disposition re-check: TASK-725` mark names a task in done/; no promoted entry carries a
  sighting since SPRINT-195 promote. L-343 is at count 1.
- ☑ TD aging: 123 open, none `severity: high`; nothing escalates. 123 open plus 11 resolved equals the 134 rows.
- ☑ doc-aging, §11 and §2 caps: §11 TD deletion — 9 rows resolved before SPRINT-191 plan lock (5 closes ago) deleted
  (TD-094, 134, 180, 227, 245, 277, 283, 287, 329; 134 → 125 rows); TD-282 (3 closes) and TD-328 (2) kept. §11 task-file
  prune — 33 deleted: 32 done/ files with `sprint:` ≤ 192 and TASK-489 (cancelled before SPRINT-191), none cited live
  (a scripted census and a per-id `git grep` agree, 32 of 32 at 0); 9 done/ files with no `sprint:` (TASK-596 to 699) left,
  the rule covering only cancel/ for unscheduled files. `check-doc-caps.ts`: 110 PASS, 0 FAIL; token budget 11,014 of
  11,021; every soft breach retained by an earlier ruling.
- ☑ epic rollup currency and coverage: EPIC-028's SPRINT-195 row carries `ca3c8dba`, `last_updated` 2026-12-14 matches
  that close; 3 open conditions, 0 uncovered (3 → TASK-745, TASK-746; 4 and 5 → `next slice:`).
- ☑ roadmap coverage: none (no roadmap file). Handoff ledger: one `live` entry (2026-12-14, TASK-745 fix sprint),
  resumed by this sprint; reconciled at its close.
Sprint number: 196, the maximum in use plus one (newest SPRINT-195, archived).
Composition: 2 members, epic EPIC-028, no stream; both size S, none L. TASK-745 is `origin: manual` and TASK-747
`origin: close-retro`, so neither takes G1's fast-path; both get the full G1 checklist.
G2 notes: (1) whether mode-choice § Untracked one-off restates T1's sentence — the handoff recommends one restating line,
because the one-off popup is where the self-approval happened; (2) T1's proof uses the checkout with the installed copy
disabled (A2); (3) both tasks take Codex review (D2).
G1 and G2 are not yet signed; `gates_signed` is omitted from the frontmatter until both are signed.
