---
sprint: 193
slug: checks-fail-when-they-should
owner: Maintainer
last_updated: 2026-12-13
status: active
update_trigger: an Execution Log entry is appended
---

# SPRINT-193 — Execution Log

> Append-only companion to [`../SPRINT-193-checks-fail-when-they-should.md`](../SPRINT-193-checks-fail-when-they-should.md). Uncapped by design:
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

### 2026-12-13 | promote | plan locked, 6 members: TASK-725 to TASK-729 and TASK-736 (6 plan steps), no epic
Owner rulings, verbatim. Hand-off: "Promote Sprint A now (Recommended)". Checklist: "Sign (Recommended)". L-255: "why we have
option retain? if promote will be proper and useable ? i need proper verdict for this, from codex also", then the matcher
"Ride the must-FAIL tick (Recommended)". L-261: "this also same", then "Re-check: TASK-725 (Recommended)". The SOP fix: "makesure
that sop for promote learning we can improve like that", filed as TASK-736 and approved by typed `approve`.
Promote ran inline in the coordinator session from the 2.30.1 cache; the repo is at 2.30.1, and dist was republished at
2.30.1 earlier this session (c625bc7f, v2.30.0 tagged).
Promote governance checklist, signed by the owner by popup:
- ☑ L-promotion: one candidate by the entry parse (count ≥ 2, promoted: no), L-255, count 2, which a second selector agrees on.
  It sat unpromoted through eight promotes, SPRINT-185 to SPRINT-192, under `disposition: retain`. Session and Codex verdicts
  matched: §10 never lets a second occurrence pass unpromoted, and `retain` names where a promoted rule stays, not a deferral.
  L-255 → promoted, disposition merge, into `.claude/CLAUDE.md` § Anti-Patterns, spec-only line (a retained fixture or sample is
  first run red on the unchanged code, and its tick shows that run); matcher: the must-FAIL tick evidence. Listed in the
  spec-only durable rule's learnings. TASK-736 fixes the procedure that let it slip.
- ☑ Re-checks (§10): L-261, promoted, count 9, seen at SPRINT-190 system verify after its SPRINT-190 review. Ruled
  `disposition re-check: TASK-725`: TASK-722 put its class into `record-line precheck`, but precheck reads the working copy.
  No other promoted entry has a sighting since its review; no other open re-check mark.
- ☑ TD aging: 119 open, none `severity: high`, nothing escalates.
- ☑ doc-aging, §11 and §2 caps: `check-doc-caps.ts` 0 FAIL, 0 WARN. Token budget 11,014 of 11,021 after the L-255 merge, 7
  tokens of headroom: the next rule placed in CLAUDE.md or CONTEXT.md must replace text (TD-006's dedup pass). CHANGELOG
  rotation current.
- ☑ epic rollup currency and coverage: EPIC-027 current; 1 open condition, covered by `next slice:`. This sprint advances no epic.
- ☑ roadmap coverage: none (no roadmap file). Handoff ledger: none live.
Census after the rulings: 141 promoted of 318 headers by the anchored `[status: promoted]` header parse. The pointer-line
parse reconciles to it: 137 `**L-NNN → promoted` lines plus L-144's `promoted: yes` form make 138, and the other 3 (L-111,
L-142, L-143) carry a promoted header over a body `promoted: no`, a mismatch that predates this sprint, left for close to file.
Sprint number: 193, the maximum in use plus one (newest SPRINT-192, archived; filename and frontmatter parses agree).
Composition: 6 members, no epic, no stream, none size L. TASK-725 to TASK-729 and TASK-736 are `origin: decomposer`, intake
reviewed (Fable and blind Codex, then Codex R2 CLEAR; TASK-736 by Fable and blind Codex, both CLEAR), so G1 takes the
fast-path confirm. Members moved in c6c0ea5a and 73cbd2d5.
G2 notes: (1) reproduce first, per D3; (2) the shared-file order in D1; (3) T2's reclassification needs no checked reason
(owner ruling at intake); (4) T4's binding (an end-of-run marker or another rule) is open at G2.
G1 and G2 are not yet signed; `gates_signed` is omitted from the frontmatter until both are signed.
Each task's consequence line is written at its G2, when review depth is decided; the expected classes are material and high
for T1 to T4, so each owes an independent review.
