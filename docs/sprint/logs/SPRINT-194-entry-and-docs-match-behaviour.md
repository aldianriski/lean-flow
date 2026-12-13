---
sprint: 194
slug: entry-and-docs-match-behaviour
owner: Maintainer
last_updated: 2026-12-13
status: active
update_trigger: an Execution Log entry is appended
---

# SPRINT-194 — Execution Log

> Append-only companion to [`../SPRINT-194-entry-and-docs-match-behaviour.md`](../SPRINT-194-entry-and-docs-match-behaviour.md). Uncapped by design:
> this file grows with the work done, which is exactly why it is not inside the Plan's 400-line
> budget (STANDARD §9). **Never edit a past entry** — correct it with a new one.
>
> Rendered at promote, in the same commit as `plan locked`; its first entry is the `promote` entry
> carrying the signed governance checklist.
>
> The Plan is frozen at promote. A mid-sprint pivot that shifts scope is logged here as a
> `scope-change` entry — what broke · impact · re-confirm G2 — **before** § Plan is edited.
> Its heading names every `Tn` it changes, and every path the entry names sits in one of those tasks' `Layers:` or `Cites:`.

<!-- Newest entries at the BOTTOM. Event is one of: promote · progress · surprise · scope-change · park · blocker ·
     run-complete · close · handoff. -->

### 2026-12-13 | promote | plan locked, 6 members: TASK-730 to TASK-735 (6 plan steps), no epic
Owner rulings (popups): L-339 "Merge into edit-safety (Recommended)"; L-219 "Keep (Recommended)"; members "All six
(Recommended)". Promote ran inline from the 2.30.1 cache in the session that published v2.30.2 (installed copy updated, not
yet loaded); the one promote change in 2.30.2, T6 of SPRINT-193 (`retain` never defers a count-2 learning), was applied.
Promote governance checklist, signed by the owner by popup:
- ☑ L-promotion: one candidate, L-339 at count 2, which a second selector agrees on. Promoted, disposition merge, as a new
  line under § Durable rules › edit-safety beside trap (c); no CLAUDE.md line (at its 80-line cap).
- ☑ Re-checks (§10): L-219, promoted, a failed sighting at SPRINT-193 (its third since promotion). Ruled keep and recorded
  on its pointer line. L-261's open `disposition re-check: TASK-725` mark closed: TASK-725 is in done/. No other promoted
  entry has a sighting since its review.
- ☑ TD aging: 122 open (119 at SPRINT-193 promote, plus TD-332 to TD-335, minus TD-282), none `severity: high`; nothing
  escalates.
- ☑ doc-aging, §11 and §2 caps: `check-doc-caps.ts` 0 FAIL; token budget 11,014 of 11,021. CHANGELOG rotation current. The
  10 resolved debt rows were all resolved on 2026-12-12, short of the three-sprint deletion age.
- ☑ epic rollup currency and coverage: EPIC-027 current; 1 open condition, covered by `next slice:`. This sprint advances
  no epic.
- ☑ roadmap coverage: none (no roadmap file). Handoff ledger: none live.
Sprint number: 194, the maximum in use plus one (newest SPRINT-193, archived; filename and frontmatter parses agree).
Composition: 6 members, no epic, no stream, all size S, no dependencies, 23 open Done-when boxes. All are `origin:
decomposer`, intake reviewed with Sprint A's batch, so G1 takes the fast-path confirm. Members moved in 669b1d2c.
G2 notes: (1) D1's shared-file order; (2) T2 and T6 add no net line to a SKILL.md at its cap (A1); (3) T6's census is
taken at execution and cross-checked by a second selector; (4) T3's 54afb06d exercise reads that commit's tree.
G1 and G2 are not yet signed; `gates_signed` is omitted from the frontmatter until both are signed.
