---
sprint: 192
slug: crlf-safe-index-metadata
owner: Maintainer
last_updated: 2026-12-12
status: active
update_trigger: an Execution Log entry is appended
---

# SPRINT-192 — Execution Log

> Append-only companion to [`../SPRINT-192-crlf-safe-index-metadata.md`](../SPRINT-192-crlf-safe-index-metadata.md). Uncapped by design:
> this file grows with the work done, which is exactly why it is not inside the Plan's 400-line
> budget (STANDARD §9). **Never edit a past entry** — correct it with a new one.
>
> Rendered at promote, in the same commit as `plan locked`; its first entry is the `promote` entry
> carrying the signed governance checklist.
>
> The Plan is frozen at promote. A mid-sprint pivot that shifts scope is logged here as a
> `scope-change` entry — what broke · impact · re-confirm G2 — **before** § Plan is edited.
> Its heading names every `Tn` it changes, and every path the entry names sits in one of those tasks' `Layers:` or `Cites:`.

### 2026-12-12 | promote | plan locked, 1 member: TASK-717 (1 plan step), no epic
Owner rulings, verbatim. Next sprint: "Promote SPRINT-192 with TASK-717 (Recommended)". L-170: "Re-promote to its real home
(Recommended)". L-332: "Promote: automate-into-check (Recommended)". Re-checks: "Keep both (Recommended)". Checklist: "Sign (Recommended)".
Promote ran inline in the coordinator session, from the 2.29.1 cache; the repo is at 2.30.0, released this session.
Promote governance checklist, signed by the owner by popup:
- ☑ L-promotion: candidates L-170 (count 3), L-255 (count 2), L-332 (count 2), by the entry parse (count ≥ 2, promoted: no).
  L-170 → re-promoted to `.claude/CLAUDE.md` § Behavioral Guidelines, cross-check bullet; disposition retain. It was genuinely
  promoted at c52496fd, the commit that pasted its pointer onto 97 others, so SPRINT-191 T2 reset it wrongly (research note
  and CHANGELOG Fixed line record the correction). L-332 → promoted, disposition automate-into-check (record-line precheck class c).
  L-255 → retain, no new sighting.
- ☑ Re-checks (§10, spec 0.22.0, first real use): L-108 seen held, ruled keep; L-251 seen failed, ruled keep (the gate caught
  it). Each review is noted on its promoted line; no re-check task, no open re-check mark.
- ☑ TD aging: 119 open, none `severity: high`, nothing escalates; TD-330 and TD-331 are new at SPRINT-191's close.
- ☑ doc-aging, §11 and §2 caps: `check-doc-caps.ts` 0 FAIL or WARN. 9 TD rows resolved at /triage today, clock not due. CHANGELOG
  rotated at v2.30.0 (v2.28.0 out).
- ☑ epic rollup currency and coverage: EPIC-027 current; 1 open condition, covered by `next slice:`. This sprint advances no epic.
- ☑ roadmap coverage: none (no roadmap file). Handoff ledger: none live.
Census after the rulings: 140 promoted of 315 headers (two anchored selectors agree).
Sprint number: 192, the maximum in use plus one (newest SPRINT-191, archived; filename and frontmatter parses agree).
Composition: 1 member, no epic, no stream. TASK-717 `state: ready`, size S, origin triage-bug (G1 takes the full checklist, not
the fast-path). Member moved in d78f94ea.
G2 notes: (1) reproduce before fixing (D1); (2) the fixture runner must still supply check-corpus-refs.ts for the topic-corpus
cases (SPRINT-191 T5); (3) "pass on Windows" needs this host's run recorded beside the VPS gate.
G1 and G2 are not yet signed; `gates_signed` is omitted from the frontmatter until both are signed.
