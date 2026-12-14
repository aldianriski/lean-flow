---
owner: Maintainer
last_updated: 2026-12-14
update_trigger: Tech debt filed (Sprint Close), aged (Sprint Promote), or resolved
status: current
---

# lean-flow — Tech Debt Ledger

> Filed automatically by the Sprint Close Retro (`TD-NNN` rows) · aged at Sprint Promote
> (unaddressed ≥ 3 sprints → re-review; `severity: high` → auto-escalate to a P1 task in `docs/work/backlog/`) ·
> resolved → `status: resolved → TASK-NNN`; **≥ 3 sprints later the row is deleted outright** (§11).
> A row may also resolve **without** a task — `status: resolved → accepted (no task)`, the cost weighed
> and knowingly kept — which runs the same deletion clock. Acceptance is a decision and carries its
> reasoning plus a **Re-file fresh if** condition in the row; a row closed with neither is a silent drop.
> The delay is deliberate — a just-resolved debt is still context at the next promote — and the
> substance survives in `CHANGELOG.md`, the sprint archive and git, so what goes is a breadcrumb, not a
> record. **IDs stay monotonic: a deleted row never frees its id.** `severity` ∈ trivial · minor · medium · high.
>
> A row's **`Mitigation:` line is the filer's hypothesis, not a plan** — written while the cost was being
> felt, and after a few re-reads it starts to read as settled. Cite the evidence for the *problem*;
> re-derive the *fix* before a DoD is built on it (L-091 → DOCS_Guide §10). The same goes for a row's
> Summary: TD-036's was false the day it was filed.
>
> **A row naming where cost goes accuses the component that is *legible*, never the one that dominates** —
> L-091's sibling, explaining why that particular hypothesis got reached for. An enumerable list you can
> read, count and point at can have a hypothesis phrased *about* it; an unnamed, uncounted blob beside it
> cannot be accused at all, so it is never suspected. TD-046 blamed fourteen nameable eval harnesses
> (measured: ~34%) while the eleven unnamed inline sections (~66%) had never been measured by anyone —
> wrong in both directions, unchallenged for two sprints, and invisible to every re-read. **Force the
> arithmetic before the diagnosis:** subtract the suspect from the total and say out loud what the
> remainder is (L-107 ×2).

---

## Tech Debt

> **From SPRINT-134 on, each promote's TD aging sweep is recorded only in that sprint's promote log entry.** No more notes are
> added here. The notes below are history. The custom was named by no procedure and was skipped three times (L-242, owner
> ruling at the SPRINT-134 promote).
>
> **Aging sweep — SPRINT-133 promote (2026-10-20).** **103 of 106 open rows** are ≥3 sprints unaddressed, counted against
> sprint 133. Second route: 109 rows − 3 resolved = 106 open; the 3 not aged are TD-259 · 260 (filed at 131) and TD-261 (132).
> **Newly aged:** none, because no row was filed at 130. The SPRINT-132 promote aged the ledger in its log but wrote no sweep here.
> No open row is `high`. **§11 deletion** (owner-approved): TD-135 · 154 · 167 (resolved at 130); their ids stay retired.
>
> **Aging sweep — SPRINT-131 promote (2026-10-19).** **103 of 103 open rows** are ≥3 sprints unaddressed, counted against
> sprint 131. Second route: 126 rows − 23 resolved = 103 open, every one filed at 128 or earlier. **Newly aged, named for the
> first time:** TD-253 · TD-254 (filed at 127, aged at 130) and TD-255 · 256 · 257 · 258 (filed at 128). The SPRINT-129 and
> SPRINT-130 promotes wrote no sweep here — a miss, caught at this promote, which is why TD-253 · 254 are named late. No open row
> is `high`. **§11 deletion** (owner-approved): the 20 rows resolved at 128 (TD-045 · 049 · 119 · 131 · 138 · 142 · 145 · 151 · 177
> · 178 · 185 · 186 · 188 · 189 · 190 · 198 · 199 · 205 · 215 · 248); their ids stay retired. TD-135 · 154 · 167 (resolved at 130) are
> due for deletion at 133.
>
> **Aging sweep — SPRINT-128 promote (2026-10-18).** **112 of 114 open rows** are ≥3 sprints unaddressed, counted against
> sprint 128. Second route: 122 open − 8 closed at this promote = 114, of which 2 were filed at 127 (TD-253 · TD-254) = 112. **Newly
> aged since the SPRINT-127 sweep:** TD-251 · TD-252 (filed at 125). No open row is `high`. **§11 deletion** (owner-approved): the 15
> rows resolved at 125 (TD-078 · 093 · 100 · 118 · 137 · 160 · 161 · 176 · 187 · 214 · 217 · 220 · 229 · 230 · 243); their ids stay
> retired. **Closed at this promote** (owner-approved, evidence on each row): TD-142 · 119 · 145 already fixed; TD-189 · 151 · 185 ·
> 186 census zero; TD-045 retained by design. They are due for deletion at 131.
>
> **Aging sweep — SPRINT-127 promote (2026-10-18).** **118 of 120 open rows** are ≥3 sprints unaddressed, counted against
> sprint 127. Second route: 120 open − 2 filed at 125 (TD-251 · TD-252) = 118. **Newly aged since the SPRINT-126 sweep, named for
> re-review:** TD-249 · TD-250 (filed at 124). No open row is `high`. **§11 deletion** (owner-approved): TD-168, resolved at
> SPRINT-124 (TASK-404) and now 3 sprints on. Its id stays retired. The 15 rows resolved at 125 are due at 128.
>
> **Aging sweep — SPRINT-126 promote (2026-10-18).** **116 of 120 open rows** are ≥3 sprints unaddressed, counted against
> sprint 126. Second route: 120 open − 2 filed at 124 (TD-249 · TD-250) − 2 filed at 125 (TD-251 · TD-252) = 116. **Newly aged since
> the SPRINT-125 sweep: none** — nothing was filed at sprint 123. No open row is `high`. No §11 deletion is due (TD-168, resolved at
> 124, is due at 127; the 15 rows resolved at 125 are due at 128).
>
> **Aging sweep — SPRINT-125 promote (2026-10-18).** **131 of 133 open rows** are ≥3 sprints unaddressed, counted against
> sprint 125. Second route: 133 open − 2 filed at 124 (TD-249 · TD-250) = 131; nothing was filed at 123. **Newly aged since the
> SPRINT-124 sweep, named for re-review:** TD-247 · TD-248 (filed at 122). No open row is `high`. Re-reviewed by routing: eleven
> rows ride SPRINT-125 (EPIC-022 S1) — TD-078 · 093 · 118 · 137 · 160 · 187 · 214 · 217 · 220 · 229 · 230 — and four close as
> stale or moved (TD-100 · 161 · 176 · 243). No §11 deletion is due (TD-168 resolved at 124; due at 127).
>
> **Aging sweep — SPRINT-124 promote (2026-10-11).** **130 of 132 open rows** are ≥3 sprints unaddressed, counted against
> sprint 124. Second route: 132 open − 2 filed at 122 (TD-247 · TD-248) = 130. **Newly aged since the SPRINT-121 sweep, named for
> re-review:** TD-237 · TD-238 · TD-239 · TD-240 · TD-241 · TD-242 (filed at 120) · TD-243 · TD-244 · TD-245 · TD-246 (filed at
> 121). The one `high` row, TD-168, is a member of SPRINT-124 through TASK-404. **§11 deletion** (owner-approved): TD-206, resolved
> at SPRINT-120 and now 4 sprints on. Its id stays retired.
>
> **Aging sweep — SPRINT-121 promote (2026-10-10).** **120 of 126 open rows** are ≥3 sprints unaddressed, counted against
> sprint 121. Second route: 126 open − 6 filed at 120 (TD-237..242) = 120; nothing was filed at 119. **Newly aged since the
> SPRINT-120 sweep, named for re-review:** TD-231 · TD-232 · TD-233 · TD-234 · TD-235 · TD-236 (filed at 118). The other 114
> aged rows are named in the sweeps below. The one `high` row, TD-168, stays routed to TASK-404, now split so its profile runs
> first as TASK-421. Bulk disposition of aged rows is ranked work (Codex review 2026-10-10, capped), not part of this sweep.
> **§11 deletion** (owner-approved): TD-122 and TD-124, resolved at SPRINT-118 and now 3 sprints on. Their ids stay retired.
>
> **Aging sweep — SPRINT-120 promote (2026-10-09).** **115 of 121 open rows** are ≥3 sprints unaddressed, counted against
> sprint 120. Second route: 121 open − 6 filed at 118 = 115. The one `high` row, TD-168, stays routed to TASK-404. **§11 deletion**
> (owner-approved): the 25 rows resolved at SPRINT-116 (12 at its promote sweep, 13 accepted at its close). Census: 27 resolved = 25
> + TD-122/124 (resolved at 118, not yet due). Their ids stay retired. The store prune at the same promote confirmed **TD-206**: 6 of 42
> retention-due task files are still cited by live files, which the engine reports as "nothing live names it".
> **Named for re-review** (corrected the same day: the sweep first gave only the count, and `S10.TDAGING` reads names, not counts):
> the 37 aged rows no earlier sweep names: TD-188 · TD-189 · TD-190 · TD-191 · TD-192 · TD-193 · TD-194 · TD-195 · TD-196 ·
> TD-197 · TD-198 · TD-199 · TD-200 · TD-201 · TD-202 · TD-204 · TD-205 · TD-207 · TD-208 · TD-210 · TD-212 · TD-213 · TD-214 ·
> TD-215 · TD-216 · TD-217 · TD-218 · TD-219 · TD-220 · TD-221 · TD-222 · TD-223 · TD-226 · TD-227 · TD-228 · TD-229 · TD-230.
> The other 78 aged rows (115 − 37) are named in the sweeps below.
>
> **Aging sweep — SPRINT-116 promote (2026-10-06).** **130 of 138 open rows** are ≥3 sprints unaddressed, counted against
> sprint 116. Second route: 138 open − 8 filed at 114/115 = 130. The 42 oldest (filed ≤ Sprint-090) were re-checked against the
> current repo and **12 resolved** (owner-approved): TD-082 → TASK-384 · TD-063 · TD-106 (fixed; commit cited) · TD-051 · TD-069 ·
> TD-096 · TD-107 (no longer occur) · TD-050 · TD-066 · TD-071 → merged into TD-090 · TD-053 · TD-095 → merged into TD-100. The other
> 30 stay open; 14 of them turn on TASK-399's cut-or-finish ruling. The one `high` row, TD-168, lost its owner (TASK-357 done) and is
> re-routed through SPRINT-116 T1. **§11 deletion:** TD-209 (resolved at SPRINT-113); its id stays retired.
>
> **Aging sweep — SPRINT-111 promote (2026-09-30).** **106 of 128 open rows** are ≥3 sprints unaddressed, counted against
> sprint 111: the 105 named in earlier sweeps plus **1** newly aged, TD-186 (low, Sprint-108), as a re-review prompt. Second route:
> 128 open − 22 filed at 109/110 = 106. All 7 `high` rows are owned (TD-143 → 348 · TD-150 → 345 · TD-090/117/128/168 → 357 ·
> TD-174 → 384). TASK-345/348/357 moved to the store (`docs/work/backlog/`) with TASK-380.
>
> **Aging sweep — SPRINT-110 promote (2026-09-29).** **105 of 115 open rows** are ≥3 sprints unaddressed, counted
> against sprint 110: the 99 named below, plus **6** newly aged, all `low` and filed at SPRINT-107, as re-review prompts:
> TD-180 · TD-181 · TD-182 · TD-183 · TD-184 · TD-185. Second route: 115 open − 10 filed at 108/109 = 105. Seven `high` rows,
> all owned: TD-143 → `TASK-348` · TD-150 → `TASK-345` · TD-090/117/128/168 → `TASK-357` · TD-174 → `TASK-384`.
> TD-179 (resolved at SPRINT-107) deleted under §11; its citations resolve through git.
>
> **Aging sweep — SPRINT-109 promote (2026-09-28).** **99 of 107 open rows** are ≥3 sprints unaddressed,
> counted against sprint 109. 69 of them are named in the SPRINT-098 sweep below. The **30** it could not name
> (filed after it) are named here, as re-review prompts: TD-142 · TD-144 · TD-145 · TD-147 · TD-148 · TD-149 · TD-151 · TD-152 · TD-153 · TD-154 · TD-155 · TD-156 · TD-158 · TD-159 · TD-160 · TD-161 · TD-162 · TD-163 · TD-164 · TD-165 · TD-166 · TD-167 · TD-168 · TD-171 · TD-172 · TD-173 · TD-174 · TD-176 · TD-177 · TD-178.
> 69 + 30 = 99, which matches a direct age filter over all open rows. That filter was run separately, as the second query.
>
> **Escalation.** Seven open rows are `severity: high`. Four have a live owner: TD-143 → `TASK-348` · TD-150 →
> `TASK-345` · TD-168 → `TASK-357` · TD-174 → `TASK-364` + `TASK-384`. Three had none: TD-090 and TD-117
> cited `TASK-349`, which was never filed, and TD-128 cited `TASK-329`, which has left the Backlog. All three
> are re-routed to `TASK-357` (owner, this promote; see each row).
>
> **§11 deletion.** TD-157 · TD-169 · TD-170 · TD-175 were resolved ≥3 sprints ago and are deleted (their ids stay
> retired; the substance is in `CHANGELOG.md`). The `S11.TDDELETE` leg had reported them as not due, and that
> finding is **TD-187**.

> **Aging sweep — SPRINT-098 promote (2026-09-11).** **72 of 84 open rows** are ≥3 sprints unaddressed
> (72 aged + 12 unaged = 84, reconciled against the row-header count). Derived at this promote, never
> read from a previous sweep — the figure moves with every close (L-097 · L-130). Written here rather
> than only in the promote checklist because `check-td-aging` reads **this file**: the SPRINT-098 gate
> FAILed `td-row-aged-unreviewed` on TD-138/139/140 while the governance review had correctly
> reported "72 of 81 aged" in its own checklist — the review named the number and the ledger named
> nobody, which is L-151 in miniature (a finding recorded where its reader cannot reach it).
>
> Aged, oldest first: TD-138 (3) · TD-139 (3) · TD-140 (3) · TD-137 (4) · TD-117 (7) · TD-126 (6) · TD-127 (6) · TD-134 (4) · TD-135 (4) · TD-136 (4) · TD-133 (4) · TD-130 (4) · TD-131 (4) · TD-129 (4) · TD-128 (6) · TD-125 (5) · TD-124 (5) · TD-122 (6) · TD-121 (6) · TD-120 (7) · TD-119 (7) · TD-118 (7) · TD-115 (7) · TD-116 (7) · TD-114 (7) · TD-106 (10) · TD-108 (10) · TD-107 (10) · TD-105 (11) · TD-104 (11) · TD-103 (11) · TD-102 (11) · TD-100 (11) · TD-099 (11) · TD-098 (11) · TD-097 (11) · TD-096 (11) · TD-095 (12) · TD-093 (13) · TD-094 (13) · TD-086 (14) · TD-087 (14) · TD-088 (14) · TD-089 (14) · TD-090 (14) · TD-083 (15) · TD-082 (15) · TD-081 (16) · TD-080 (17) · TD-078 (17) · TD-076 (18) · TD-075 (18) · TD-074 (19) · TD-067 (22) · TD-068 (22) · TD-069 (21) · TD-071 (20) · TD-072 (20) · TD-070 (21) · TD-066 (23) · TD-063 (24) · TD-062 (25) · TD-061 (26) · TD-060 (27) · TD-059 (28) · TD-053 (35) · TD-052 (36) · TD-051 (37) · TD-050 (38) · TD-049 (39) · TD-047 (41) · TD-045 (42)
>
> **Nothing is escalated by age alone.** The `severity: high` rows are what the rule escalates, and all
> five are already routed: TD-090 · TD-117 · TD-128 → `TASK-329`; TD-143 → `TASK-344`; TD-150 →
> `TASK-345` (the last two filed at this promote). The remaining 67 are re-review prompts, not work.

> **Aging sweep — SPRINT-078 promote (2026-08-21).** **14 of 19 open rows** are ≥3 sprints unaddressed:
> TD-065 (3) · TD-066 (3) · TD-063 (4) · TD-062 (5) · TD-061 (6) · TD-060 (7) · TD-059 (8) ·
> TD-053 (15) · TD-052 (16) · TD-051 (17) · TD-050 (18) · TD-049 (19) · TD-047 (21) · TD-045 (22).
> **All held; none is `severity: high`, so nothing auto-escalates to Backlog P1.** Not aged (5):
> TD-064 · TD-067 · TD-068 (2 each) · TD-069 · TD-070 (1 each). Reconciled: 14 + 5 = 19 open, plus the
> two closed below = 21 rows on file.
> **The standing concern the last sweep flagged was taken, not deferred a fifth time.** TD-048 and
> TD-057 — the matcher pair, priced together in SPRINT-076's § Out — are **closed as accepted** at this
> promote, each carrying its reasoning and a *Re-file fresh if* condition (see the rows). Deletion due
> at Sprint-081 under §11's three-sprint clock.
> **Correction to the previous sweep's arithmetic:** SPRINT-077's note claimed *"13 of 19"* while
> listing **14** ids. The list was right and the count was wrong — recorded here rather than silently
> repaired, since a census that miscounts its own enumeration is the failure L-108 tracks, and this one
> survived a full sprint unread.
>
> **Close-time reconciliation — SPRINT-078 close (2026-08-23).** The sweep above is a *promote-time*
> record and is left as written; the file has moved since. **TD-065 resolved** (T1 migrated §13 into
> the engine, which is what let the register's counts close), and **TD-071** (the gate's cost scaling
> with coverage) and **TD-072** (two readers for one §3 footer shape) were filed at this close. The
> ledger now holds **23 rows — 20 open, 3 not-open** (TD-048 · TD-057 accepted at promote, TD-065
> resolved this sprint). Recorded here rather than by editing the sweep, so the next promote ages
>
> **Close-time reconciliation — SPRINT-079 close (2026-08-23).** **TD-073** and **TD-074** filed (the
> sprint-family harness's cost, and `S10.FOURBUCKETS`'s deliberately weak assertion). Three existing
> rows moved rather than being duplicated: **TD-069** gains `conformance-coverage.md` at 126/130 and
> the epic at 215/200, **TD-070** gains a *sixth* §2 parser, **TD-071** gains a fifth eval harness.
> The ledger now holds **25 rows — 22 open, 3 not-open**. Nothing was resolved this sprint.
> against a census that matches the file instead of re-deriving one that does not.
>
> **Aging sweep — SPRINT-080 promote (2026-08-23).** **16 of 22 open rows** are ≥3 sprints
> unaddressed: TD-064 (4) · TD-067 (4) · TD-068 (4) · TD-066 (5) · TD-063 (6) · TD-062 (7) ·
> TD-061 (8) · TD-060 (9) · TD-059 (10) · TD-053 (17) · TD-052 (18) · TD-051 (19) · TD-050 (20) ·
> TD-049 (21) · TD-047 (23) · TD-045 (24). **All held; none is `severity: high`, so nothing
> auto-escalates to Backlog P1.** Not aged (6): TD-069 · TD-070 · TD-071 · TD-073 · TD-074 (1 each) ·
> TD-072 (2). Reconciled: 16 + 6 = 22 open, plus the three not-open = 25 rows on file.
> **Deletion clock:** TD-048 · TD-057 · TD-065 all closed at Sprint-078, so 2 sprints — due at
> **Sprint-081**, not this promote.
>
> **Aging sweep — SPRINT-081 promote (2026-08-23).** **17 of 24 open rows** are ≥3 sprints
> unaddressed: TD-045 (25) · TD-047 (24) · TD-049 (22) · TD-050 (21) · TD-051 (20) · TD-052 (19) ·
> TD-053 (18) · TD-059 (11) · TD-060 (10) · TD-061 (9) · TD-062 (8) · TD-063 (7) · TD-066 (6) ·
> TD-064 (5) · TD-067 (5) · TD-068 (5) · TD-072 (3). **All held; none is `severity: high`, so
> nothing auto-escalates to Backlog P1** — the strongest row on file is `medium` (TD-051 · TD-052 ·
> TD-061 · TD-062). Not aged (7): TD-069 · TD-070 · TD-071 · TD-074 (2 each) · TD-075 · TD-076 ·
> TD-077 (1 each). Reconciled: 17 + 7 = 24 open, plus TD-073 not-open = **25 rows on file**.
> **TD-064 is aged and is being addressed in this sprint** (TASK-257) — the first aged row in some
> time to leave by being fixed rather than by being held.
> **Deletion clock EXECUTED:** TD-048 · TD-057 · TD-065 were all closed at Sprint-078 and are three
> sprints old at this promote, so the three rows are **deleted here** (§11 · `S11.TDDELETE`) — 174
> lines. Their substance lives in `CHANGELOG.md`, the sprint archive and git, which is the whole
> reason §11 deletes rather than tombstones. **Ids stay monotonic: 048 · 057 · 065 are not reused.**
> Next clock: TD-073 (closed Sprint-080) is due at **Sprint-083**, not before.
> **New this promote: TD-077**, filed by a pre-EPIC-005 audit rather than by a sprint close — §6's
> Base tier doc-set has no way to declare a *reasoned* exemption, which is what caps this
> repository's own conformance level at `none` alongside TD-064's sixteen headers.

> **Aging sweep — SPRINT-083 promote (2026-08-24).** **22 of 25 open rows** are ≥3 sprints
> unaddressed: TD-045 (27) · TD-047 (26) · TD-049 (24) · TD-050 (23) · TD-051 (22) · TD-052 (21) ·
> TD-053 (20) · TD-059 (13) · TD-060 (12) · TD-061 (11) · TD-062 (10) · TD-063 (9) · TD-066 (8) ·
> TD-067 (7) · TD-068 (7) · TD-069 (6) · TD-070 (6) · TD-071 (5) · TD-072 (5) · TD-074 (4) ·
> TD-075 (3) · TD-076 (3). **All held — note-and-carry, owner sign-off at this promote. None is
> `severity: high`, so nothing auto-escalates to Backlog P1**; the strongest aged row is `medium`
> (TD-051 · TD-052 · TD-061 · TD-062). Not aged (3): TD-078 · TD-080 (2 each) · TD-081 (1, and the
> only other `medium` on file). Reconciled: 22 + 3 = **25 open**, plus 3 resolved-not-yet-deleted
> = **28 rows on file**.
> **The aged fraction is now 88% and has climbed every sweep** — 14/19 (S-078) → 16/22 (S-080) →
> 17/24 (S-081) → 22/25. Held again is a defensible call each time and the trend is not a finding
> anyone has taken; it is named here so the next sweep inherits the number rather than the habit.
> **Deletion clock EXECUTED:** TD-073 (closed Sprint-080) is three sprints old at this promote and
> its row is **deleted here** (§11 · `S11.TDDELETE`) — 40 lines. Its substance lives in
> `CHANGELOG.md`, the sprint archive and git. **Ids stay monotonic: 073 is not reused.**
> Next clock: TD-064 · TD-077 · TD-079 (all closed Sprint-081) are due at **Sprint-084**, not before.
> **New this promote: TD-082**, filed against a §2 soft-cap breach that has no exemption route by
> design — the ledger row *is* the reasoned carry, because ADR-015 rule 2 forbids the alternative.
>
> **Aging sweep — SPRINT-084 promote (2026-08-24).** **24 of 28 open rows** are ≥3 sprints
> unaddressed: TD-045 (28) · TD-047 (27) · TD-049 (25) · TD-050 (24) · TD-051 (23) · TD-052 (22) ·
> TD-053 (21) · TD-059 (14) · TD-060 (13) · TD-061 (12) · TD-062 (11) · TD-063 (10) · TD-066 (9) ·
> TD-067 (8) · TD-068 (8) · TD-069 (7) · TD-070 (7) · TD-071 (6) · TD-072 (6) · TD-074 (5) ·
> TD-075 (4) · TD-076 (4) · TD-078 (3) · TD-080 (3). **All held — note-and-carry, owner sign-off at
> this promote.** Not aged (4): TD-081 (2) · TD-082 · TD-083 · TD-084 (1 each). Reconciled:
> 24 + 4 = **28 open**, and with the three deletions below **28 rows on file** — the ledger now
> carries no resolved row at all.
> **`severity: high` — TD-084 does not hold.** It is the ledger's only `high`, and the auto-escalation
> the aging rule prescribes had already happened at SPRINT-083's close (Backlog P1, `TASK-272`). That
> task is promoted as **this sprint's T1**, so the row is being worked rather than carried. The
> strongest *held* row remains `medium` (TD-051 · TD-052 · TD-061 · TD-062, plus the unaged TD-081).
> **The aged fraction is 86% (24/28)** — 14/19 (S-078) → 16/22 (S-080) → 17/24 (S-081) → 22/25
> (S-083) → 24/28. It fell two points only because three rows were *filed*, not because any was
> addressed; the aged **count** rose 22 → 24. The last sweep asked that the next one inherit the
> number rather than the habit, so: the trend is unbroken, and no sweep since S-078 has closed an
> aged row.
> **Deletion clock EXECUTED:** TD-064 · TD-077 · TD-079 (all closed Sprint-081) are three sprints old
> at this promote and their rows are **deleted here** (§11 · `S11.TDDELETE`) — 104 lines. Their
> substance lives in `CHANGELOG.md`, the sprint archive and git. **Ids stay monotonic: 064 · 077 · 079
> are not reused.** Next clock: **none pending** — no row on file is `status: resolved`, so the clock
> restarts at whichever row resolves next.
> **New this promote: none.** The §2 soft-cap breach is still TD-082's reasoned carry; its evidence
> line quotes 3,039 lines and `check-doc-caps.sh` now prints **3,050** — the doc grew 11 lines since
> the row froze. Recorded, not re-litigated: the carry ruling is unaffected by the drift.

> **Aging sweep — SPRINT-086 promote (2026-08-25).** **27 of 37 open rows** are ≥3 sprints
> unaddressed: TD-083 (3) · TD-082 (3) · TD-081 (4) · TD-080 (5) · TD-078 (5) · TD-076 (6) ·
> TD-075 (6) · TD-074 (7) · TD-071 (8) · TD-072 (8) · TD-069 (9) · TD-070 (9) · TD-067 (10) ·
> TD-068 (10) · TD-066 (11) · TD-063 (12) · TD-062 (13) · TD-061 (14) · TD-060 (15) · TD-059 (16) ·
> TD-053 (23) · TD-052 (24) · TD-051 (25) · TD-050 (26) · TD-049 (27) · TD-047 (29) · TD-045 (30).
> **Owner ruling: recorded and carried, no per-row re-review this promote** — a 27-row litigation
> would be larger than the sprint standing behind it. Recorded rather than skipped, because an aging
> sweep that stops being written is indistinguishable from one with nothing to report.
> **Escalated instead: all four `severity: high` rows**, by the ledger's own rule and not by
> preference — TD-090 · TD-091 · TD-092 · TD-085 → `TASK-284` · `TASK-285` · `TASK-286` (TD-092 and
> TD-085 are one surface and take one task; splitting them would put two tasks in one file).
> Next clock: **TD-084** resolved at Sprint-084, deletable at Sprint-087 — not yet due.
> **§2 soft-cap breach unchanged** — `docs/research/LEAN-FLOW-PRE-EPIC-FOUNDATION-HARDENING-V3.md`
> at **3050 > 130**, still TD-082's reasoned carry; the figure moved 3,050 → 3,050 since the last
> sweep, so the carry ruling is unaffected.
>
> **Aging sweep — SPRINT-087 close (2026-08-26).** Run at **close**, not promote: 087's promote
> predates this session and the gate named **TD-086 · TD-087 · TD-088 · TD-089** as ≥3 sprints
> unaddressed with no sweep naming them. Reviewed individually rather than tallied, and one finding
> came out of doing so.
> **All four are one cohort** — every one created at Sprint-084, all `severity: minor`, and three of
> the four (086 · 087 · 088) are findings from **Sprint-084 T2's independent review**. They are the
> un-actioned output of a single review pass, carried three sprints as a block. That is worth naming:
> the review did its job and nothing consumed the result.
> **TD-087 and TD-097 are the same script, and should be fixed together.** TD-087 is
> `check-verify-reaches.sh`'s **REACHES** half (a plain `grep -qF` substring test that certifies
> targets it never reaches, and cannot model a two-method `Verify:` clause); TD-097, filed this sprint,
> is its **EXISTS** half (a bare basename resolved against CWD, so a present script reports absent).
> Two defects in one checker, filed three sprints apart, neither aware of the other until this sweep.
> Whoever takes one should take both — and note the archive exemption means a fixture placed under
> `*/archive/*` is never examined.
> **Disposition: all four carried, none escalated.** All are `minor`, none blocks EPIC-014, and none
> has a re-raise condition that has fired. TD-086 · TD-087 · TD-089 are checker-accuracy defects in the
> same family as TD-097/TD-105 — a cluster now large enough that a single "gate accuracy" task would
> serve better than four separate fixes, which is a decomposition question for the owner rather than a
> sweep ruling.

> **Aging sweep — SPRINT-094 promote (2026-08-31).** **56 of 63 open rows** are ≥3 sprints
> unaddressed. Derived, then cross-checked against a second query that agrees: 63 open − 5 filed at
> Sprint-092 − 2 filed at Sprint-093 = 56. Trend, unbroken: 14/19 (S-078) → 16/22 (S-080) →
> 17/24 (S-081) → 22/25 (S-083) → 24/28 (S-084) → 27/37 (S-086) → **56/63 (S-094)**. The count has
> risen every sweep and **no sweep since S-078 has closed a row by fixing it**.
> **This sweep is the first to close aged rows — and it closed them by READING THE TREE, not the
> ledger.** Two `severity: high` rows escalated on their status field alone and were both already
> fixed: **TD-101** (`status: open`, age 7) was closed by SPRINT-091 T1 under ADR-037 three sprints
> ago, and **TD-113** (`status: open`, age 3) by SPRINT-093 T2 on both legs. Each row's *Summary* —
> the sentence a sweep reads to judge severity — is **false against the current tree**, and neither
> could be caught by re-reading the row, only by re-deriving its claim. That is not a bookkeeping
> slip: an aging sweep that reads status fields measures the ledger's staleness and reports it as the
> repository's debt, which inflates every figure above and escalates work that is done. Filed as
> **`TASK-324`**'s motivating class, alongside the epic-header drift it was opened for.
> **Escalation after verification: 2 rows, not 4.** `severity: high` **and** aged **and** confirmed
> live → **TD-090** (gate leg 12 is the dominant cost, 396.3s of a 492s run; updated by SPRINT-092 T4
> with what the §4 conversion did and did not buy) and **TD-117** (under concurrent load the gate
> exceeds its own budget and silently SKIPS six eval harnesses — and per **TD-128**,
> `qa-budget-default` cannot see it, because it compares the *configured* budget to the ceiling
> rather than the actual runtime). Both to Backlog P1.
> **Deletion clock — the note below is corrected here.** The S-083 sweep recorded *"Next clock: none
> pending — no row on file is `status: resolved`"*, which was true when written and is not now: five
> rows resolved at Sprint-093 (**TD-109 · TD-110 · TD-111 · TD-112 · TD-123**) plus the two resolved
> in this sweep (**TD-101 · TD-113**). None is three sprints old, so **nothing is deleted here**; the
> 093 cohort becomes deletable at the **SPRINT-096** promote and the two verified here at
> **SPRINT-097**. Ids stay monotonic either way.
> **§2 cap breaches (sourced from `check-doc-caps.sh`, never restated from a list):** 76 PASS · 0 FAIL
> · 3 soft over-cap — `TODO.md` · `docs/research/adlc-epic-sequencing.md` ·
> `docs/research/LEAN-FLOW-PRE-EPIC-FOUNDATION-HARDENING-V3.md` (TD-082's reasoned carry, not
> re-litigated).

> **Aging sweep — SPRINT-096 promote (2026-09-08).** **61 of 74 open rows** are ≥3 sprints
> unaddressed. Derived, then cross-checked against a second query that agrees: 74 open − 9 filed at
> Sprint-094 − 4 filed at Sprint-095 = 61. Both figures are anchored to the `^- **TD-NNN**` row
> header, never a bare `grep 'status: open'` — the rows quote their own status strings in prose and
> a substring count returns a different, wrong number (L-108). Trend, unbroken: 14/19 (S-078) →
> 16/22 (S-080) → 17/24 (S-081) → 22/25 (S-083) → 24/28 (S-084) → 27/37 (S-086) → 56/63 (S-094) →
> **61/74 (S-096)**. The count has risen at every sweep since S-078.
> **Escalation: 5 `severity: high` open rows, and all five already carry a Backlog entry** — TD-141
> → `TASK-331` · TD-132 → `TASK-328` · TD-128 + TD-117 → `TASK-329` (merged at the 2026-09-07
> decompose) · TD-090 → `TASK-322`. Nothing new escalates. **One row is flagged rather than
> escalated: `TD-132` is still `status: open` although its tracker `TASK-328` shipped at
> SPRINT-095.** Not closed here — S-094's own lesson was that a sweep must close a row by reading
> the tree, and this sweep did not re-derive TD-132's claim.
> **Deletion clock — executed on schedule.** The S-094 sweep recorded that the 093 cohort becomes
> deletable at the SPRINT-096 promote; five rows are deleted here: **TD-109 · TD-110 · TD-111 ·
> TD-112 · TD-123**. **`TD-101` and `TD-113` stay** — the same note puts them at **SPRINT-097**,
> because their clock runs from the S-094 sweep that verified them, not from the sprint that fixed
> them. Ids stay monotonic: none of the five is ever reused. Ledger 81 → 76 rows (2760 → 2566 lines);
> id set diffed before and after, and the `- Summary:` count fell 81 → 76 in step, so no neighbouring
> row was fused by the deletion (L-009).
> **§2 cap breaches (sourced from `check-doc-caps.sh`, never restated from a list):** 76 PASS · 0 FAIL
> · 3 soft over-cap — `TODO.md` · `docs/research/adlc-epic-sequencing.md` ·
> `docs/research/LEAN-FLOW-PRE-EPIC-FOUNDATION-HARDENING-V3.md` (TD-082's reasoned carry). The
> `TODO.md` prune was offered at this promote and **not taken** — it stays 551 against a 320 soft cap.

> **Aging sweep — SPRINT-097 promote (2026-09-10).** **70 of 76 open rows** are ≥3 sprints
> unaddressed. Derived, then cross-checked against a second query that agrees: 70 aged + 6 unaged =
> 76 open; and independently, S-096's 61 aged + the 9 rows filed at Sprint-094 (which age to 3 here)
> = 70. Both anchored to the `^- **TD-NNN**` row header, never a bare `grep 'status: open'` (L-108).
> The first derivation of this figure was WRONG and is recorded rather than smoothed: a `sed
> 's/[*-]//g'` in the extraction turned `Sprint-096` into `Sprint096`, so every row parsed as age 0
> and the query returned "76 of 76 aged". Caught by the number disagreeing with the unaged list, not
> by re-reading the pipeline. Trend, unbroken: 14/19 (S-078) → 16/22 (S-080) → 17/24 (S-081) →
> 22/25 (S-083) → 24/28 (S-084) → 27/37 (S-086) → 56/63 (S-094) → 61/74 (S-096) → **70/76 (S-097)**.
> **Aged rows, enumerated — the half the last two sweeps left out.** S-094 and S-096 both
> recorded the aging COUNT without the list, and `S10.TDAGING` reads the ledger header for each
> aged row's id by name: 33 rows were aged and named by no sweep at all, so the prompt §10 asks
> for was never raised for any of them. Enumerated here (id · sprints unaddressed):
> TD-045 (41) · TD-047 (40) · TD-049 (38) · TD-050 (37) · TD-051 (36) · TD-052 (35) · TD-053 (34)
> TD-059 (27) · TD-060 (26) · TD-061 (25) · TD-062 (24) · TD-063 (23) · TD-066 (22) · TD-067 (21)
> TD-068 (21) · TD-069 (20) · TD-070 (20) · TD-071 (19) · TD-072 (19) · TD-074 (18) · TD-075 (17)
> TD-076 (17) · TD-078 (16) · TD-080 (16) · TD-081 (15) · TD-082 (14) · TD-083 (14) · TD-086 (13)
> TD-087 (13) · TD-088 (13) · TD-089 (13) · TD-090 (13) · TD-093 (12) · TD-094 (12) · TD-095 (11)
> TD-096 (10) · TD-097 (10) · TD-098 (10) · TD-099 (10) · TD-100 (10) · TD-102 (10) · TD-103 (10)
> TD-104 (10) · TD-105 (10) · TD-106 (9) · TD-107 (9) · TD-108 (9) · TD-114 (6) · TD-115 (6)
> TD-116 (6) · TD-117 (6) · TD-118 (6) · TD-119 (6) · TD-120 (6) · TD-121 (5) · TD-122 (5)
> TD-124 (4) · TD-125 (4) · TD-126 (5) · TD-127 (5) · TD-128 (5) · TD-129 (3) · TD-130 (3)
> TD-131 (3) · TD-132 (3) · TD-133 (3) · TD-134 (3) · TD-135 (3) · TD-136 (3) · TD-137 (3)
> **Escalation: TD-143 escalated, TD-141 closed, and a rule/practice divergence is flagged.**
> `TD-143` (`severity: high`, filed S-096) had its tracker `TASK-334` sitting **unranked in P3** —
> close routes follow-ups, it does not rank them — so it is moved to **P1** here, which is what the
> ledger's auto-escalation actually says. **`TD-141` is closed as `resolved → accepted (no task)`**
> under ADR-040, re-derived against the tree rather than inherited: its own unblock condition was
> *"stays open until T3 lands the code"*, and `check-layers-observed.sh:501-508` now runs one
> ownership test naming this row in its comment. **Flagged, not acted on:** `TD-090` → `TASK-322`
> and `TD-117`/`TD-128` → `TASK-329` are `severity: high` rows whose trackers sit at **P2**. Every
> sweep since S-084 has read "carries a Backlog entry" as satisfying the escalation rule, but the
> rule says P1. That divergence is `/triage`'s to settle, not a promote's to silently re-rank.
> **Deletion clock EXECUTED on schedule.** The S-094 sweep dated `TD-101` and `TD-113` to the
> SPRINT-097 promote, because their clock runs from the sweep that verified them rather than from the
> sprint that fixed them. Both deleted here. Ledger 78 → 76 rows (2703 → 2605 lines); the id set was
> diffed before and after and shows exactly those two removed, and the `- Summary:` count fell 78 →
> 76 in step, so no neighbouring row was fused by the deletion (L-009). Ids stay monotonic.
> Next clock: `TD-141`, accepted here, is due at **SPRINT-100**, not before.
> **§2 cap breaches (sourced from `check-doc-caps.sh`, never restated from a list):** 76 PASS · 0
> FAIL · 3 soft over-cap — `TODO.md` · `docs/research/adlc-epic-sequencing.md` ·
> `docs/research/LEAN-FLOW-PRE-EPIC-FOUNDATION-HARDENING-V3.md` (the latter two are TD-082's reasoned
> carry). **The `TODO.md` prune was offered and TAKEN this time**, after being declined at S-096:
> 545 → 455 lines by collapsing the five promoted tasks' Backlog entries to pointers at the sprint
> file that now owns their specs (L-008). It is **still over** the 320 soft cap, and closing the
> remaining 135 lines would mean cutting the live specs of eleven un-promoted tasks — a content
> ruling for `/triage`, not something a promote takes on its own.
> **Gate at this promote: `QA-CHECK: 225 pass, 33 fail`** (opt-in profile, ADR-039). 33 of the 82
> FAIL lines trace to SPRINT-094 and SPRINT-095 having closed without their §11 archival pass, so the
> sprint checkers — which glob `docs/sprint/SPRINT-*.md` non-recursively — were still schema-checking
> two closed sprints as active Plans. Both archived with their logs at this promote.

- **TD-287** severity: low | status: resolved → accepted (no task) | created: Sprint-158 (close)
  - Summary: **Trial isolation dirs made for judges stay in the work root until the next driver start.** `cleanupIsolation` removes
    a trial's own dir after its row is appended, but the judges' dirs are left for `sweepStale`, which only runs when a driver
    starts; with `owner.json` naming a live driver they are kept for the whole run. At two workers 94 piled up during A4b (about
    5 MB each).
  - Mitigation (hypothesis, re-derive first): clean each judge's isolation when the judge returns, as the trial's own is cleaned.
  - Evidence: Sprint-158
  - Accepted 2026-12-12 (triage, Codex audit): its target is gone. The A/B trial driver and its judges' isolation dirs were deleted
    with the A/B system on 2026-11-11 (`53c91a3e`). **Re-file fresh if** a trial driver is ever reintroduced.
- **TD-283** severity: medium | status: resolved → accepted (no task) | created: Sprint-152 (close retro, S0 report)
  - Summary: **`analyze.ts` prints R-b's verdicts but no section 4 verdict (holds, inconclusive or regressed) and no per-symptom
    regression line.** The pre-registration leaves the +0.10 and -0.05 thresholds to the reader, so the report shows the rates and
    leaves the comparison undone. In S0 the three regressions against A0 surfaced only when the coordinator applied section 4 by hand (L-274).
  - Evidence: `docs/research/logs/ab-measurements.md` § Report 2026-11-01; the S0 analysis output.
  - Impact: med. An admission ruling read from the printed verdicts alone would miss a regression.
  - Mitigation (hypothesis, re-derive first): print each symptom's A-minus-A0 difference and the section 4 verdict as computed lines,
    keeping the thresholds as frozen constants pinned by a selftest; a pre-registration amendment for later arms only.
  - Progress (SPRINT-154): the report now prints each arm's symptom difference against A1 (`b4fc8c4b`, selftest S69), which
    is Amendment 6's comparator. Still open: the section 4 verdict line, and differences against a comparator other than A1.
  - Accepted 2026-12-12 (triage, Codex audit): its target is gone. `analyze.ts` was deleted with the A/B measurement system on
    2026-11-11 (`53c91a3e`). **Re-file fresh if** an A/B analysis report is ever reintroduced.
- **TD-282** severity: trivial | status: resolved → TASK-728 | created: Sprint-148 (close-time scoped review of T3/T4, PLAUSIBLE, owner kept the rule)
  - Summary: **Reading the LAST `QA-CHECK:` line (TD-268's fix) can trust a nested line when the run's own verdict never prints.**
    A qa-check run that exits rc 0 after nested fixture output printed `QA-CHECK: 5 pass, 0 fail`, but dies before its own verdict
    line, is read as passing by `judgeOutput()` and `gate-remote.ts`. Before the fix, the first line had the mirror-image hole.
  - Mitigation (hypothesis, re-derive first): have qa-check print an end-of-run marker and require the verdict to be the last
    `QA-CHECK:` line before it. A defect fix of an existing tool, unfrozen under ADR-053.
  - Evidence: Sprint-148

- **TD-280** severity: minor | status: open | created: Sprint-147 (close retro, measured)
  - Summary: **The member-layers check matches a bare filename against `Layers:` by basename but against `Cites:` only as the exact token, so the fix its own FAIL message recommends fails.** A Done-when naming the bare `lean-flow-3-foundation.md`, with `Cites:` carrying `docs/research/lean-flow-3-foundation.md`, stays a `member-layers-incomplete` FAIL whose text says "declare it on that block's Cites: line".
  - Mitigation (hypothesis, re-derive first): apply the same single-basename rule to `Cites:` tokens, keeping the ambiguity case. A defect fix of an existing checker, unfrozen under ADR-053.
  - Evidence: Sprint-147
  - Evidence: the SPRINT-147 promote-check FAILed until T2's `Cites:` carried the bare token; `evaluateMemberLayers` in `scripts/lib/check-layers-completeness.ts` applies its basename branch to `Layers:` paths only.

- **TD-277** severity: low | status: resolved → TASK-552 | created: Sprint-143 (T3 Codex R1, out of scope)
  - Summary: **`product-requirements.md.template`'s header comment names lean-flow's `ADR-012`.** The comment is copied into
    every adopter's `docs/product/requirements.md`, where `ADR-012` points at nothing.
  - Fix direction: reword the comment without the lean-flow id, and check the other templates for the same leak.
  - Evidence: Sprint-143
  - Resolved 2026-12-12 (triage, Codex audit): SPRINT-153 T1 (`98a8f15c`) dropped ADR-012 from the templates; none cites it now.

- **TD-276** severity: minor | status: open | created: Sprint-143 (T3 Codex R1, out of scope)
  - Summary: **`init.md` step 2 scaffolds base-tier files before step 3's popup decides a headless park.** The headless rule
    says base-tier scaffolding waits with the tier choice, but the numbered order writes first. T3 kept its own new
    section out of the conflict (written only from step 3's answers); the older order is unchanged.
  - Fix direction: prepare the scaffold in step 2 and write it after step 3's popup or headless decision.
  - Evidence: Sprint-143

- **TD-275** severity: minor | status: open | created: Sprint-141 (close retro, T2 G2 ruling R1)
  - Summary: **Nothing checks SECURITY.md's grant table against each skill's `allowed-tools:`.** SPRINT-141 T2 found two row
    drifts besides the stale count: no `humanizer` row, and `triage` (`Bash(git *)`) filed under "No shell at all". The new
    `check-count-claims.sh` line catches a count that falls behind the roster, but not a skill filed under the wrong grant,
    and on a security page that misfiling understates what a skill can run. Owner ruling R1 kept the rows a read-through.
  - Fix direction (not a ruling): a leg that classifies each `allowed-tools:` line (unscoped `Bash` · scoped `Bash(...)` · no
    shell) and compares it with the table row naming that skill. Admit it under ADR-053 only if the table drifts again.
  - Evidence: Sprint-141

- **TD-274** severity: medium | status: open | created: Sprint-140 (T3 exercise, owner ruling at the T3 retry popup)
  - **Narrowed (SPRINT-142 T2, TASK-511, `cae91606` + `cc398202`; owner ruling R2):** not reproduced. On a retained sample
    (`evals/fixtures/humanizer/fact-keep/`, eleven facts set inside dressing), a fresh judge scored the pre-fix embedded
    pass 0 of 6 runs losing or adding a fact (3 on a first sample version, 3 on the strengthened one, plugin dir pinned
    to `07f10d29`), and the pass with the new fact-list step 0 of 6 (pinned to `cc398202`). The step ships as a guard;
    a first after-fix round had one run return a progress remark above its final, closed by keeping any remark about the
    list out of the returned text. Re-measure when a real writing job is seen to lose or add a fact: run that text
    through the fixture protocol before and after.
  - **Sighting (SPRINT-144 T1, TASK-524, `9ece808f`):** three inline-path runs on the same sample kept all eleven facts;
    run 1 added a rollout actor ("Finance Ops rolled out"; the sample names none), caught by Codex, not by the
    coordinator's first read. 2 of 3 clean. The item-4 instructions are the child path's, so this counts as the pass's
    own variance, not the inline route's (owner ruling at the T1 box 2 popup).
  - Summary: **The embedded humanizer pass adds or drops a fact in about half of runs.** On one fixed 120-word sample with ten
    listed facts, three of six embedded runs broke SKILL.md step 6: one turned an empty range into an added claim, two dropped a
    fact the text carried (the accountant's needs; the finance-team audience). The overlay was read in full in every run, and the
    two standalone runs kept every fact, so the loss sits in the embedded child pass, not in TASK-500's overlay.
  - Fix direction (not a ruling): have the embedded child brief list the text's facts before it rewrites and check the final
    against that list (the second option at the T3 popup), then measure it over several runs of one sample, not one run.

- **TD-273** severity: minor | status: open | created: Sprint-140 (T2 exercise (a), ruled fix-later under sprint Assumption A4)
  - Summary: **lean-flow's own `scripts/` comments trip the new code-slop box.** A read-only pass over all 41 files found about 14
    strict `=====` banners (most in `conformance-engine.sh`), about 120 padded long comments (8 confirmed by a full read, the rest
    estimated from header and length) and 7 verbatim copies of a "Shared archive predicate" comment that will drift.
  - Fix direction: replace the 7 copies with one line pointing at `archive-path.sh`, then trim the confirmed padded headers to the
    constraint they carry. Comments only, never code; the scripts are maintainer-side (Other G at most).
  - Evidence: Sprint-140

- **TD-272** severity: minor | status: open | created: Sprint-139 (T7 scope-change; worked around in T7 `Cites:`)
  - Summary: **`check-sprint-by-reference.ts --scope-change` misses a multi-segment path suffix.** `declares()` matches a bare
    file name by basename, but a token containing `/` must equal a declared path exactly. So a scope-change entry naming
    `references/dispatch.md` was reported as `scope-change-outside-layers`, although T7's `Layers:` declared
    `skills/orchestrator/references/dispatch.md`. SPRINT-139 added the short token to T7's `Cites:` to clear the leg.
  - Fix direction: match a multi-segment token as a path suffix of a declared path, on a `/` boundary, with a fixture where the
    suffix passes and a non-suffix still fails. Maintainer-only check (Other G).
  - Evidence: Sprint-139

- **TD-271** severity: minor | status: open | created: Sprint-138 (T3 consumer reading on workdoo)
  - Summary: **`dispatch.md` § System verify's rung 1 does not rank `test` · `check` · `verify`.** It says "a `test` / `check` /
    `verify` script … stop at the first hit", and an adopter with both `test` (`bun test`, unit only) and `verify` (its real
    gate) gets whichever is read first, which can be the unit-only script. SPRINT-138 T3 worked around it in the post-merge
    sentence ("choose the repo-wide gate over a unit-only script when both exist"), but System verify's own discovery order still
    carries the ambiguity for every consumer.
  - Fix direction: rank rung 1 explicitly (a repo-wide gate script over a unit-only one), with a discovery fixture holding both.
    Consumer-facing skill work.
  - Evidence: Sprint-138

- **TD-270** severity: minor | status: open | created: Sprint-138 (T3 cost measurement, PowerShell PATH)
  - Summary: **Some gate checkers fail misleadingly when Git's POSIX tools are not on PATH.** Run with bun from a PowerShell PATH
    lacking Git's `usr/bin`, prose-density reported 25 baseline FAILs ("… not in the examined population") and layers-completeness
    crashed Bun. Neither said a tool was missing. With Git's tools on PATH for the call, all five merge-check legs passed. The gate
    itself runs under `sh`, so it is unaffected; a direct checker call or `merge-check` from PowerShell is not.
  - Fix direction: each checker that shells out to a POSIX tool checks for it first and FAILs naming the missing tool. Other G.
  - Evidence: Sprint-138

- **TD-269** severity: trivial | status: open | created: Sprint-138 (T3 scoped review round 2, review-cap routed)
  - Summary: **`evals/merge-check.test.ts`'s wiring check has two blind spots.** (1) It matches each leg's invocation inside its
    qa-check.sh block with `toContain`, so a gate-side argument appended after the checked text (`bun "$lc_script" $lc_files
    --strict`) goes unnoticed. (2) If a gate block loses its column-0 `fi`, the block reader runs past the real block; the
    `toBeGreaterThan` guards do not catch it.
  - Fix direction: assert the invocation as a whole trimmed line (allowing the trailing `2>&1`); fail when a block has no closing `fi`.
  - Evidence: Sprint-138

- **TD-267** severity: minor | status: open | created: Sprint-137 (T1 tick, layers-completeness leg)
  - Summary: **`check-layers-completeness.ts` reads a task id inside a hyphenated token as a task reference.** Its Depends-on
    completeness scan matches `T<digits>` in a Plan block's DoD/Acceptance prose with no left boundary, so the record key
    `pre-T1` in SPRINT-137 T3's Acceptance read as "references T1, absent from Depends-on" and FAILed the gate leg. Worked
    around by rewording the Acceptance (scope-change, owner ruling 2026-10-23). Census at SPRINT-137: that one sighting; the
    other live Plan prose carries no `<word>-T<digits>` token.
  - Fix direction: require a non-word, non-hyphen character (or line start) before `T<digits>` at both sites, with a must-FAIL
    fixture holding `pre-T1` beside a real `T1` reference that still FAILs. Other G.
  - Evidence: Sprint-137
  - **Widened (SPRINT-137 system verify, 2026-10-24):** a second site, `check-sprint-by-reference.ts`'s `--scope-change` leg,
    selects an entry's tasks with `\bT<n>(?![0-9])` over its heading, so the 2026-10-23 T3 entry (heading quotes `pre-T1`)
    was attributed `T1+T3`. Harmless there (the union only widened what it checked), but the same unbounded match.

- **TD-266** severity: minor | status: open | created: Sprint-136 (T3 review, census-routed)
  - Summary: **verify-reaches' `.ts` support has two known looseness shapes.** (1) The `.ts` comment strip is line-start only,
    so a target named only in a trailing `code // path` comment, or on an unprefixed line inside a `/* … */` block, reads as
    reached (the `.sh` `#` strip has the same trailing-comment gap). (2) Every `.ts` token in a clause is now a method, so a
    `.ts` file named as a target beside a `.sh` method becomes a second method and leaves the target list (TD-087's two-method
    limit, extended). Census at SPRINT-136: 0 live `Verify:` clauses name a `.ts` method, so neither shape is reachable today.
  - Fix direction: strip trailing `//` and track `/* */` block state for `.ts`; treat only the token after `bun`, or the first
    script token, as the method. Other G.
  - Evidence: Sprint-136

- **TD-265** severity: minor | status: open | created: Sprint-135 (T3 review, census-routed)
  - Summary: **`fragmentCorroborated()` has three untested edges and one size limit.** (1) `git ls-files -z` runs under the
    default 1 MB exec buffer; this repo's output is 110,306 bytes (1,729 files), so a repo roughly ten times larger would crash
    the `--scope-change` leg instead of giving a verdict. (2) A leading `./` in a fragment never matches a tracked path. (3) On
    Windows the on-disk test is case-insensitive while the tracked test is not. (4) No fixture makes the tracked-beneath clause
    the deciding condition: the `docs/` control is blocked by its on-disk existence alone.
  - Fix direction: one `git ls-files -z -- <p>` per fragment (a pathspec keeps the output small), normalise `./`, and add a
    fixture whose directory is tracked but absent on disk. Other G.
  - Evidence: Sprint-135

- **TD-264** severity: minor | status: open | created: Sprint-135 (T2 review, census-routed)
  - Summary: **`review-depth-consequence-vocab` reads only bare record lines.** A bullet-prefixed `- consequence · T1 · …`
    escapes both the vocabulary loop and the absence check. Census at review: 3 bullet-prefixed records in all of history, all
    archived, against 219 bare ones. The normalisation awk also does not strip a trailing CR (it passed on this MSYS host;
    unverified on another awk), and no fixture covers a missing field (`<missing>`), trailing text, both axes bad on one line,
    or two bad lines in one log.
  - Fix direction: accept an optional `^[-*] ` prefix in both loops, or state in review-scoping.md that only a bare line is a
    record; add `gsub(/\r/, "", line)`; add the missing fixtures. Other G.
  - Evidence: Sprint-135

- **TD-261** severity: minor | status: open | created: Sprint-132 (close; final gate, `epic-state`)
  - Summary: **ADR-030 and the epic-state checker disagree about where member-sprint rows live.** ADR-030 puts the rows in
    `docs/epic/logs/EPIC-NNN-<slug>.md`. `scripts/lib/check-epic-archive.ts` reads only the epic file's own § Member sprints, as
    `EPIC.md.template` and EPIC-022 do. No epic had used the log split until EPIC-007 at SPRINT-132. Its row was then moved
    inline (owner ruling) and the log removed.
  - Fix direction: teach the checker to read the log when the epic points to one, or amend ADR-030 to keep the rows inline.
    Decide before an epic nears its 200-line cap, which is the case ADR-030 was written for.
  - Evidence: Sprint-132 · TD-094 (Sprint-085, merged here 2026-12-12): ADR-030's epic-log split has never been executed
- **TD-260** severity: minor | status: open | created: Sprint-131 (close; found by the T2 inline replay)
  - Summary: **The whole-suite rule is still stated twice.** SPRINT-129's owner ruling put the per-slice whole-suite rule in one
    place (`/tdd`), and `test-standard.md` now points to it. But `skills/orchestrator/references/review-scoping.md:241` (§ QA
    suggestion) still restates it: "ALL existing tests still pass (zero regressions) before it ticks done".
  - Fix direction: replace the clause with a pointer to `/tdd` § Workflow, as `test-standard.md` does.
  - Evidence: Sprint-131
- **TD-259** severity: minor | status: open | created: Sprint-131 (close; found by the T2 inline replay)
  - Summary: **The TD-154 gate guard accepts a quoted excluded head.** `invokes()` in `test/gate-discovery/discover.ts` strips
    quoted spans to a ` Q ` placeholder before the head check, so `"echo" sh scripts/qa-check.sh`, `'echo' …` and `e"ch"o …`
    pass as gate invocations (probe: true ×3) while the shell runs `echo` and never the gate. That is an ADR-033 guard false
    negative, reachable only by a deliberately odd manifest.
  - Fix direction: the inline arm's fix is a ready reference (replay commit `290f70bf`, a no-space sentinel; reject a quoted or
    backslashed head), with a retained must-FAIL per head form and a seeded proof.
  - Evidence: Sprint-131
- **TD-258** severity: minor | status: open | created: Sprint-128 (close; T3 · T5 proof gaps)
  - Summary: **Three hardened branches carry no discriminating proof.** `_att_fmv_stdin` (§13b) strips CR but has no CRLF fixture;
    `_own_scan` and `_own_governed_off` are covered by CRLF twins but were never seeded; the CLI half of TASK-445's empty-store fix
    (`isV2`) has no seed that reddens, because `requireMembers` re-checks the directory itself.
  - Fix direction: one CRLF twin for the attestation reader and one seed per unseeded branch, at the next sprint touching them.
  - Evidence: Sprint-128
- **TD-257** severity: minor | status: open | created: Sprint-128 (close; T1 residuals of TD-178 · TD-248)
  - Summary: **Two declaration/attribution leftovers.** The completeness checker's Plan-prose "implies" leg still compares a bare
    filename literally (TD-178 fixed the member leg only), and `check-layers-observed` still ignores N in the trailing
    `(SPRINT-N Tn)` subject form (TD-248 fixed the `sprint(NNN) Tn:` forms only).
  - Fix direction: apply the exactly-one basename rule to the prose leg, and the own-sprint test to the parenthetical form.
  - Evidence: Sprint-128
- **TD-256** severity: minor | status: open | created: Sprint-128 (close; T4 builder finding)
  - Summary: **The reaper with no `bun`, on a v1 sprint, reports zero counts with no line.** The bun-unavailable message fires only
    for a sprint with `## Members`, so a v1 sprint (unsupported since 2.0) gets silent zeros. Census: no v1 sprint exists in a v2 tree.
  - Fix direction: name the missing bun whatever the sprint's shape; re-open on the first sighting.
  - Evidence: Sprint-128
- **TD-255** severity: minor | status: open | created: Sprint-128 (close; T1/T2 parser residuals, census 0 of 505 blocks)
  - Summary: **`parsePlan` shapes no real Plan contains.** A block with two `Cites:` lines takes the leading run of their
    concatenation, which is neither the old CLI's union nor dod-delta's first line; a backtick span split across a line break no
    longer joins; a combined `### T1+T2` heading keys as T1. Each is 0 of 505 real task blocks (two-route census at SPRINT-128).
  - Fix direction: on the first real sighting, define the rule in the parser and pin it with a fixture; until then a TD, not a round.
  - Evidence: Sprint-128
- **TD-254** severity: minor | status: open | created: Sprint-127 (close; owner ruling at intake)
  - Summary: **No conformance rule reads the git-less freeze.** Without git, the frozen text is the promote entry's snapshot
    (ADR-054), and `S9.PLANFROZEN` / `S9.SCOPECHANGE` only report "history unavailable". The freeze holds only if the procedure is
    followed, and an edited past log entry passes unseen.
  - Fix direction: an engine rule that diffs each member's `## Done when` against its promote-entry block, built when the first
    git-less adopter needs a tool rather than a reader to hold the freeze.
  - Evidence: Sprint-127
- **TD-253** severity: minor | status: open | created: Sprint-127 (close, T5 finding F1)
  - Summary: **An adopter who already has a hand-rolled delivery table ends up with two copies of it.** workdoo's roadmap was rendered
    from its persistence plan's table, which stays as it was, so the sequence now lives in two files. The template says nothing about
    adopting from an existing table, and `migrate` has no mapping for one (out of scope at SPRINT-126).
  - Fix direction: the template (or `migrate`) states that the roadmap becomes the sequence's single home and the source table
    becomes a pointer, with the source owner's approval.
  - Evidence: Sprint-127
- **TD-252** severity: trivial | status: open | created: Sprint-125 (close, wave B Codex B6)
  - Summary: **`.claude/CONTEXT.md:104` (the sprint-model bullet) is one line over 400 chars.** It was already over before SPRINT-125;
    T3 lengthened it ("created at promote …"). It sits under its prose-density baseline (16 dense lines), so the gate stays green and
    nothing flags the growth.
  - Fix direction: split it at the next CONTEXT.md dedup pass (L-008 · TD-006), never by squeezing.
  - Evidence: Sprint-125
- **TD-251** severity: minor | status: open | created: Sprint-125 (T7, Codex R1-T4)
  - Summary: **`S11.TDDELETE` takes the FIRST sprint id in a resolved row's status field as its resolve sprint.** A status like
    `resolved → TASK-404 (filed Sprint-880, resolved SPRINT-899)` would be aged from 880 and could FAIL early.
  - Fix direction (not a ruling): prefer the sprint after a `resolved` / `→` token, or the last id; re-open on the first real sighting.
  - Evidence: Sprint-125
- **TD-250** severity: minor | status: open | created: Sprint-124 (close, T2's fixture builder)
  - Summary: **`evals/run-sprint-family-fixtures.sh`'s header still says it was "enumerated from the 68 assertions below", and its
    per-section tally sums to 68.** The cases kept growing after that header was written, and TASK-404 alone added 10 assertions. The
    header claims to be derived from the assertions, so a stale count is a false statement about the file it heads.
  - Fix direction: re-derive the tally from the assertions, or drop the count and keep the per-section list.
  - Evidence: Sprint-124
- **TD-249** severity: minor | status: open | created: Sprint-124 (T2 review, Codex R1 T1/T4 + R2 R1)
  - Summary: **TASK-404's batched engine passes can still differ from the per-file code they replaced, on three input shapes no real
    corpus holds.** (1) `S10.TDAGING` does its age arithmetic in awk floats, so a sprint number above 2^53 rounds and an age can read one
    sprint off. (2) `S4.APPEND` and the S11 archive map run ONE `git log` over a directory, not one per path. On a crafted merge where
    both parents differ from the merged directory but one is TREESAME for a single file, history simplification picks a different add
    or revision date. (3) Even with `core.quotepath=off`, git still quotes a path holding a double quote, a backslash or a control
    character, so the literal lookup in `S4.APPEND` (and the S11 map) misses it, where the old pathspec passed it intact.
  - Fix direction (not a ruling): `-z` output for (3) needs NUL handling that POSIX awk does not promise (ADR-043 keeps mawk in scope).
    Re-open on the first real sighting.
  - Evidence: Sprint-124
- **TD-247** severity: minor | status: open | created: Sprint-122 (T1 review, Codex C3 + C6)
  - Summary: **A USER_STOP is not bound to the run that produced it.** The `<log>.stop` marker the wrapper leaves carries only a
    signal name, so a standalone `night-run.sh --reap` over an old log can read a stale marker (the wrapper clears it only at its own
    start). `check-night-run-rollup.ts` accepts `terminal · USER_STOP` with no wrapper evidence, so a model-written claim passes the
    guard. Census: zero real occurrences (no run has reported USER_STOP yet; manual `--reap` is testing only).
  - Mitigation (owner-chosen 2026-10-11, Option A of TASK-425): the wrapper writes `<signal> <wr_start>` into `<log>.stop`, and
    reap() reads USER_STOP only when the id equals its own `rp_started`. This closes C3. C6 (the guard accepts an unbacked USER_STOP)
    stays open; it has no occurrences so far. Option B (bind in the rollup, guard-checked) was rejected: it changes the frozen Part 4 contract.
  - Evidence: Sprint-122 · SPRINT-124 · 7470f1a0

- **TD-246** severity: minor | status: open | created: Sprint-121 (dispatch)
  - Summary: **Agent worktrees accumulate: 14 under `.claude/worktrees/` at SPRINT-121 close, several `locked`.** dispatch.md says
    `git worktree list` should show none before a dispatch (stale-branch reuse on an agent-id collision, harness issue #51596). Nothing
    removes them, and a locked one may belong to a live session, so the coordinator cannot safely sweep them unasked.
  - Mitigation (hypothesis): a close-time step that lists merged, unlocked agent worktrees and proposes their removal (propose→approve).
  - Evidence: Sprint-121 · SPRINT-129 · SPRINT-138 · SPRINT-168
  - **Sighting (SPRINT-129 close, 2026-10-19):** 12 older agent worktrees present at dispatch (first written as 13, a miscount; 12 remain after cleanup, two routes agree) (the base guard reads each one:
    stale by 24–992 commits or divergent). The mitigation was applied by hand: this sprint's 4 builder worktrees and its integration
    worktree were proposed for removal at close and removed on owner approval; the 12 older ones were left for review.
  - **One-time cleanup (SPRINT-138 T6, TASK-487, 2026-10-24, owner-approved per class):** 22 registered agent worktrees, two routes
    agreeing (`git worktree list` 22 = 28 directories on disk − 6 empty orphans). Removed: the 12 that were clean, unlocked and fully
    applied. "Merged" was read as `git cherry main <branch>` showing no `+`, because merge-backs are cherry-picked, so ancestry never
    holds. Their branches were deleted with `-D` on that proof. Also removed: the 6 empty orphan directories. Kept: 1 locked and 9
    dirty (two with one commit not in main). 10 remain registered; 2 stray files (`qa-t4.out`, `red.txt`) are left for the owner.
    Still open: nothing removes worktrees as they accumulate, which is the debt itself.

- **TD-245** severity: minor | status: resolved → accepted (no task) | created: Sprint-121 (T6, ADR-052)
  - Summary: **Epic ids now span two repositories and nothing derives the next one across both.** EPIC-016 to 020 live in workdoo
    (ADR-052), and lean-flow continues its own sequence. `/lean-doc-generator epic` derives the maximum from this repository only, so the
    next id can collide with a workdoo epic, and nothing rejects a duplicate EPIC id (L-143 shape).
  - Accepted 2026-12-12 (owner, /triage): lean-flow and workdoo are now separate. Workdoo consumes lean-flow, no open lean-flow
    item depends on workdoo, and each repo owns its own epic ids, so a collision has nothing to collide with.
    **Re-file fresh if** an open lean-flow item cites a workdoo epic id again.
  - Mitigation (hypothesis): name the sibling repository in the epic INDEX and make id derivation read both; or reserve a range per repo.
  - Evidence: Sprint-121

- **TD-242** severity: minor | status: open | created: Sprint-120 (T5 build)
  - Summary: **The conformance-engine harness counts differently by host: 97 PASS on Windows, 98 on Linux, at the same commit (`bcb283f7`).** Both are
    all green, so no verdict is wrong, but one case is skipped or merged on one host, and nobody has said which.
  - Mitigation (hypothesis): diff the two hosts' PASS lines at one commit and name the case; make the skip explicit if it is host-gated.
  - Evidence: Sprint-120

- **TD-241** severity: minor | status: open | created: Sprint-120 (T5 review)
  - Summary: **The engine harness reads the pre-change engine through `git show eef67ee8:…`.** In a shallow clone or a release tarball the object
    is missing, so that case FAILs loudly and the harness goes permanently red there. It is loud, not silent, so it is debt and not a defect.
  - Mitigation (hypothesis): keep the old engine as a fixture file, or emit a labelled SKIP when the object is unavailable.
  - Evidence: Sprint-120

- **TD-240** severity: minor | status: open | created: Sprint-120 (T5 reviews)
  - Summary: **The §11 citation scan has three silent narrowings.** Files a sparse checkout leaves off disk are skipped, so their citations are lost;
    untracked `.md` citations are ignored inside a git repo; and `cat` can fuse a file with no trailing newline to the next file's first line.
    Each one can only make the prune propose MORE, which a human then approves. There are 0 occurrences in this repo.
  - Mitigation (hypothesis): count the files read against the files listed, and note any shortfall, as the fail-safe already does for a failed stage.
  - Evidence: Sprint-120

- **TD-239** severity: minor | status: open | created: Sprint-120 (T6 build)
  - Summary: **Gate leg 14-a runs the whole by-reference checker with `--scope-change`, so a freeze FAIL on an active sprint reddens it too.** That
    duplicates the engine's S9 freeze leg under a scope-change label. Accepted for now; one root cause shows up twice.
  - Mitigation (hypothesis): give the checker a mode that emits only the scope-change finding, or have leg 14-a filter its own finding id.
  - Evidence: Sprint-120

- **TD-238** severity: minor | status: open | created: Sprint-120 (T6 review)
  - Summary: **The scope-change check splits backticked spans on whitespace and silently drops a token with trailing punctuation** (`,` `;` `)` `#`).
    About 1 real span in the logs has that shape, and it is a bare name. A widened path written that way is not checked.
  - Mitigation (hypothesis): strip trailing punctuation before matching the token shape.
  - Evidence: Sprint-120

- **TD-237** severity: minor | status: open | created: Sprint-120 (T4/T5 reviews)
  - Summary: **The engine's line-based path lists mishandle exotic names.** `git ls-files` still quotes a path containing `"`, `\` or a control
    character even with `core.quotePath=false`, and a newline in a directory or file name splits one path into two. Under `.claude/worktrees/`
    this can leak a worktree path past the filter; in the §11 scan it loses a citation. There are 0 occurrences here and no plausible adopter path.
  - Mitigation (hypothesis): move the walks to `-z` / NUL-separated lists end to end, once a NUL-aware POSIX filter is chosen.
  - Evidence: Sprint-120

- **TD-236** severity: minor | status: open | created: Sprint-118 (T2 pre-run review)
  - Summary: **The tracked `.claude/settings.json` allowlist trails the engine it permits.** It names the `.sh` oracles
    (`sh scripts/lib/check-authority.sh` and siblings), while the gate runs their TypeScript ports (TASK-355). It also carries two
    directory-prefix rules (`Bash(sh evals/:*)`, `Bash(sh scripts/:*)`), a form night-run.md Part 1 measured as non-functional.
    SPRINT-119's run needed three exact-file `bun scripts/lib/check-*.ts` rules added in a gitignored local file to work at all.
  - Mitigation (hypothesis): replace the `.sh` checker rules with their `.ts` forms, and the directory-prefix rules with exact-file ones.
  - Evidence: Sprint-118

- **TD-235** severity: minor | status: open | created: Sprint-118 (T2 pre-run review)
  - Summary: **With more than one sprint active, sprint-bulk step 0 and `/handoff` step 1 both say "ask", and neither has a rule that a
    named target resolves it.** A headless run has no ask channel, so with SPRINT-118 and SPRINT-119 both active the run worked only
    because the trigger text named its sprint and said the other was not its own. That is a convention nothing checks.
  - Mitigation (hypothesis): state in both steps that a sprint path named by the trigger (or `--sprint`) resolves the choice.
  - Evidence: Sprint-118

- **TD-234** severity: minor | status: open | created: Sprint-118 (T2 pre-run review)
  - Summary: **A budget or wall-clock stop is reaped as `HARD_FAILURE`, while SPRINT-119 D2 and the envelope said `BUDGET_STOP`.**
    `--max-budget-usd` and a `timeout` kill both exit non-zero, and `reap()` derives `HARD_FAILURE` from a non-zero exit first.
    `BUDGET_STOP` is reachable only at exit 0 with tasks unattempted. The envelope's stop-condition wording overstates what the launcher
    distinguishes.
  - Mitigation (hypothesis): have the reaper map exit 124 and the harness's budget-exceeded result to `BUDGET_STOP`, or reword the
    template's stop-condition guidance.
  - Evidence: Sprint-118

- **TD-231** severity: minor | status: open | created: Sprint-118 (T1 build)
  - Summary: **`check-authority.ts`'s `terminal ·` unattended signal has never matched real reaper output.** `reap()` writes its
    rollup, `terminal ·` line included, inside a ``` fence (`scripts/night-run.sh` `reap()` printf block). The checker strips fenced
    lines before matching `TERMINAL_RE`, so on a real reaped log the signal is always absent. The T1 builder reproduced it with a real
    `--reap` into a log with an executed J2 task: `PASS authority-j2-honoured … no terminal · line anywhere`.
  - Mitigation (hypothesis): read a fenced `terminal ·` line inside a `### … | run-complete |` entry, the same carve-out
    `check-sprint-by-reference.ts --close` uses, or retire the signal once no pre-ledger log is in scope.
  - Evidence: Sprint-118


- **TD-228** severity: minor | status: open | created: Sprint-116 (close, T1 Codex R1)
  - Summary: **The Shell §4 rules disagree on an empty-slug ADR (`docs/adr/ADR-001-.md`).** S4.ONEFILE's glob needs one or more slug
    characters and FAILs it; S4.INDEX · S4.SECTIONS · S4.NEGATIVE iterate `_adr_canonical`, whose glob admits an empty slug, and PASS the
    same file. The deleted TS test documented this as an owner-ruled divergence; after ADR-051 nothing live does, and
    `run-adr-family-fixtures.sh` asserts only ONEFILE's finding on the retained `empty-slug` fixture.
  - Mitigation (hypothesis): make `_adr_canonical` use ONEFILE's stricter glob, so the other three see no canonical ADR there.
  - Evidence: Sprint-116

- **TD-227** severity: low | status: resolved → accepted (no task) | created: Sprint-116 (close, T3)
  - Summary: **Leg 10b (archive-predicate singularity) has no retained must-FAIL fixture.** The leg is inline in `scripts/qa-check.sh`;
    SPRINT-116 T3 proved it by extracting its lines and re-seeding a raw `*/archive/*` site once, a proof that is not retained. A grep of
    `evals/` for `archive-predicate` returns 0.
  - Mitigation (hypothesis): extract the leg into `scripts/lib/` (TypeScript) taking a root, with a seeded-site fixture and a clean control.
  - Evidence: Sprint-116
  - Accepted 2026-12-12 (triage, Codex audit): its target is gone. Leg 10b is no longer in `scripts/qa-check.sh` (TASK-651, `8fe2123a`), so a fixture for it has nothing to pin.
    **Re-file fresh if** an archive-predicate leg is reintroduced.

- **TD-226** severity: minor | status: open | created: Sprint-115 (close retro, T4)
  - Summary: **`dod-delta`'s EXEMPT line is visible in the checker's own output but not in the gate summary.** `check-dod-delta.ts` prints
    `PASS  dod-delta: EXEMPT <sha> … ruled by <ruling>` for a commit declared in `.dod-delta-exempt`, but `scripts/qa-check.sh` folds the
    leg's PASS lines into a count and surfaces only FAIL lines, so an exemption, the thing TASK-354 exists to make visible, does not appear in
    the verdict a reader actually reads. Latent today: `.dod-delta-exempt` declares no rows.
  - Evidence: Sprint-115

- **TD-223** severity: minor | status: open | created: Sprint-114 (post-push scratch-profile install)
  - Summary: **The plugin's longest tracked path leaves a thin margin under Windows' 260-char MAX_PATH.** The longest is 141 chars
    (`docs/work/backlog/TASK-354-…`; v1→v2 eval fixtures run 137–139). A marketplace clone failed with `Filename too long` from a ~120-char
    config dir. The default base (`%USERPROFILE%\.claude\plugins\cache\lean-flow\lean-flow\<ver>\`, 66 chars here) reaches ~207, so a
    long username, a custom `CLAUDE_CONFIG_DIR`, or a longer task slug can break a Windows consumer's install with no `core.longpaths`. Nothing
    caps a task-file slug's length, and the store makes long filenames the norm.
  - Evidence: Sprint-114

- **TD-221** severity: minor | status: open | created: Sprint-114 (close retro, T6 acceptance)
  - Summary: **`scripts/lib/check-dod-delta.ts` leaks `fatal:` git stderr on a `git mv` store-transition commit.** The verdicts are still
    correct (`dod-delta … 0 unattributed ticks` at the release gate), but the noise lands in the gate log next to real output, where a reader
    has to judge it harmless every time. That is the "warning read as furniture" shape (L-138).
  - Evidence: Sprint-114

- **TD-219** severity: minor | status: open | created: Sprint-114 (close retro, T1 RC cut)
  - Summary: **`scripts/lib/check-manifest-lockstep.sh` cannot read a prerelease version.** `ver_of` matches `X.Y.Z` only (l.26), so
    `2.0.0-rc.1` is read as `2.0.0`. The lockstep check would pass four manifests whose prerelease suffixes disagree, and it cannot report what
    the RC actually carries.
  - Evidence: Sprint-114

- **TD-218** severity: minor | status: open | created: Sprint-114 (T3 Codex round 2, census-zero → TD per owner rule)
  - Summary: **The layout harness's store census (`evals/run-layout-fixtures.ts`, `frontmatterId`/`census`) misreads three input shapes.**
    (1) An empty frontmatter (`---` closing straight after the opening `---`) lets a later body `---` end the block, so a body `id:` is read as
    the task's id: a false green, confirmed (`TASK-777` returned). (2) A symlinked store `*.md` is skipped (`isFile()` rejects the link), so a
    duplicate behind a link is invisible; not run on this host (symlink creation needs a privilege). (3) A UTF-8 BOM before `---`, or a trailing
    `# comment` after `id:`, gives `NOID`: a false FAIL, confirmed (both `null`).
  - Mitigation (hypothesis): match the closing `---` at a line start including the immediate-close case, strip a leading BOM, allow a trailing
    YAML comment, and follow symlinks via `statSync` — each with a must-FAIL fixture under the maintainer-only bar.
  - Evidence: Sprint-114

- **TD-216** severity: minor | status: open | created: Sprint-113 (T1 seeded break B)
  - Summary: **`qa-check.sh` has no listed-but-missing check for `eval_harnesses_excluded`.** A name in the excluded list whose file no
    longer exists passes silently; the completeness leg checks only disk → list, and "script not found" covers only the always-on and opt-in
    lists. Census 2026-10-03: the excluded list is empty after TASK-398, so the gap is moot today (census-zero → TD, owner rule).
  - Mitigation (hypothesis): one loop over the excluded names asserting each file exists, with a must-FAIL fixture (ADR-050 maintainer-only bar).
  - Evidence: Sprint-113
- **TD-213** severity: minor | status: open | created: Sprint-111 (T4 Codex round 2)
  - Summary: **The engine's retired-row marker regex has only been run under gawk.** `_s2_rows` matches a literal em dash
    (`—`) inside a single-quoted awk program. mawk (Debian's default awk) and busybox awk are absent on the dev host, so
    adopter portability is unverified. A mismatch fails safe: the retired row becomes live again and is placed, never dropped.
  - Mitigation (hypothesis): run `run-s2-placement-fixtures.sh` under mawk and busybox in CI or a container once one exists.
  - Evidence: Sprint-111

- **TD-210** severity: minor | status: open | created: Sprint-111 (T5 follow-up, Codex r2)
  - Summary: **The work-store harness's two membership selectors diverge on two shapes neither fixture varies.** (a) Member
    syntax: A's unanchored path regex admits `TASK-912-x.md.bak`, B's anchored basename rejects it, and prime never says whether a
    bare-id member is valid. (b) A compares `status:` literally, while B strips quotes, so `status: "active"` splits them.
    Census 2026-10-02: 0 quoted sprint statuses; all 18 Members entries across 4 by-reference sprints are plain paths.
  - Mitigation (hypothesis): settle the member syntax in prime § Resolution, then align both selectors with a fixture per shape.
  - Evidence: Sprint-111

- **TD-208** severity: minor | status: open | created: Sprint-110 (T3 outside review)
  - Summary: **S9.VERIFYCLAUSE checks a partial member read-back only at zero.** It FAILs when no ticked line could be read back
    while the CLI counts more than zero. A 3-counted, 2-read case leaves the third unexamined. Census 2026-09-30: 0.
  - Mitigation (hypothesis): FAIL whenever the read-back count differs from the CLI's ticked count.
  - Evidence: Sprint-110

- **TD-207** severity: minor | status: open | created: Sprint-110 (T3 outside review)
  - Summary: **The engine's task-file exemption accepts any folder name as a status.** `docs/work/*/TASK-*.md` exempts
    `docs/work/anything/TASK-1.md` from the ownership-header check. Census 2026-09-30: 0 non-status folders.
  - Mitigation (hypothesis): enumerate the six status folders (backlog · todo · in_progress · review · done · cancel), as ADR-045 names them.
  - Evidence: Sprint-110
- **TD-202** severity: minor | status: open | created: Sprint-110 (T4 outside review)
  - Summary: **Two shell call sites read the CLI's `kind` output and ignore its exit status.** `night-run.sh` (~:231) and qa-check leg 2g
    run `[ "$(bun … kind … 2>/dev/null)" = "v2" ]`, so any CLI failure falls to the v1 arm, which counts 0 Plan boxes. The `counts` calls
    do read their exit status and fail closed. Census 2026-09-30: 0 (both sites pass only real sprint files).
  - Mitigation (hypothesis): capture `kind`'s exit status and fail with a named finding on anything but 0 (L-120).
  - Evidence: Sprint-110

- **TD-200** severity: minor | status: open | created: Sprint-110 (T4 outside review)
  - Summary: **A member whose `## Done when` has no boxes counts as delivered.** `counts` gives `dod 0 0`, `units 1 1`. Census 2026-09-30:
    0 of 29 task files. CRLF files parse correctly.
  - Mitigation (hypothesis): a member with zero boxes is a named finding, as TASK-360's schema already requires a Done-when box.
  - Evidence: Sprint-110
- **TD-197** severity: minor | status: open | created: Sprint-110 (T2 outside review)
  - Summary: **A backtick-wrapped `Task:` trailer value escapes member attribution.** A `Task:` value of TASK-901 wrapped in backticks, on a `sprint(N):`
    (COORD) subject falls through to the bookkeeping exemption, and an out-of-layers file PASSes. Census 2026-09-29: 0 such trailers.
  - Mitigation (hypothesis): strip backticks and quotes from the trailer value before the lookup, the way the TS frontmatter readers normalise. A fixture (L-186).
  - Evidence: Sprint-110

- **TD-196** severity: minor | status: open | created: Sprint-110 (T2 outside review)
  - Summary: **Two `Task:` trailers on one commit PASS silently.** `gitLogTrailerTask` joins them into `TASK-901TASK-902`, which
    matches no member, so a `sprint(N):` subject reads as COORD and is exempt. Census 2026-09-29: 0 multi-trailer commits, and 0
    `Task: TASK-NNN` trailers at all (23 `Task:` trailers in 1514 commits, all single and all `T1`–`T6`).
  - Mitigation (hypothesis): read one trailer per line and check each; a two-trailer must-FAIL fixture.
  - Evidence: Sprint-110

- **TD-195** severity: minor | status: open | created: Sprint-109 (close)
  - Summary: **The dispatch preflight reads brace shorthand in `Layers:` as a bare directory.** `scripts/lib/check-doc-caps.{sh,ts}`
    was taken as `scripts/lib/`, which then "overlapped" every other `scripts/lib/` file: 7 `shared-file-unowned` FAILs across
    T2–T4 at SPRINT-109, none of them real. Loud, not silent, so it costs a re-declaration rather than a miss. Census 2026-09-29:
    0 brace forms left in live `Layers:` lines (written out at SPRINT-109).
  - Mitigation (hypothesis): expand `{a,b}` before building the overlap map, or FAIL `layers-brace-shorthand` by name so the
    author knows to write the paths out. A fixture for each arm (L-186).
  - Evidence: Sprint-109

- **TD-193** severity: minor | status: open | created: Sprint-109 (T4 outside review)
  - Summary: **A `*Verify:*` clause that wraps onto a second line vanishes without a trace.** `extractClause` needs the
    closing `*` on the same line, so the line passes the `*Verify:` filter, extracts `null`, and adds nothing to checked,
    judgment or findings: no NOTE at all. Census 2026-09-28: 15+ wrapped clauses, all in `docs/sprint/archive/` (exempt); 0 reachable.
  - Mitigation (hypothesis): join continuation lines up to the closing `*`, or FAIL `verify-clause-unterminated`. A fixture (L-186).
  - Evidence: Sprint-109

- **TD-192** severity: minor | status: open | created: Sprint-109 (T4 outside review)
  - Summary: **dod-delta never correlates a member tick in a commit that does not touch the sprint doc.** With no
    `Cites:` source in the same commit, the member correlation is skipped. A builder-branch commit prints
    `PASS  dod-delta: no sprint doc found for Tn … nothing to compare`, which is a PASS line for work never compared.
    Census 2026-09-28: 0 real tick commits without the sprint doc (all tick commits in `1834c83..` touch it; transitions are 0/0 renames).
  - Mitigation (hypothesis): resolve `Cites:` from the sprint doc at that commit via `git show <sha>:<path>`, not from the diff,
    and print a NOTE, not a PASS, when nothing is compared (the TD-042 rule).
  - Evidence: Sprint-109

- **TD-184** severity: minor | status: open | created: Sprint-107 (outside review)
  - Summary: **re-indenting a Done-when box is not a freeze edit.** `- [ ]` → `  - [ ]` changes the
    list structure but compares equal, and the reference's list of ignored differences does not name
    leading indentation.
  - Mitigation (hypothesis): either list indentation as ignored in the reference or compare it. Tier **G**
    either way: needs a retained fixture.
  - Evidence: Sprint-107

- **TD-183** severity: minor | status: open | created: Sprint-107 (outside review)
  - Summary: **a slugless `TASK-NNN.md` member is never selected, and nothing says so.** The reference puts
    that filename outside the contract, but an edit to one yields a clean `3 pass, 0 fail` with no signal
    that a stamped file was skipped (L-186's shape: the set, not the branch).
  - Mitigation (hypothesis): report a stamped file whose name the resolver rejects as a named finding.
  - Evidence: Sprint-107

- **TD-182** severity: minor | status: open | created: Sprint-107 (outside review)
  - Summary: **one `scope-change` entry excuses every later edit to a planned member.** An edit plus
    a logged entry, then a second *unlogged* edit, passes. Planned members need only an entry "new
    since plan_commit", while added members need "a newer entry", so the two cases are treated differently.
  - Mitigation (hypothesis): a spec ruling first. Should an entry excuse only edits committed before it?
    Then a Tier **G** change with a must-FAIL fixture.
  - Evidence: Sprint-107

- **TD-181** severity: minor | status: open | created: Sprint-107
  - Summary: **`layers observed` accepts a qualifier after the task id in one subject shape and rejects
    it in another.** Rule 2 admits `sprint(NN) Tn <qualifier>: …` (SPRINT-093 T7), but rule 4 admits
    only the exact trailing `(SPRINT-NNN Tn)`, so `65bbb13`, a real T3 alignment fix with subject
    `… (SPRINT-107 T3 align)`, is `attributable to no task`. It is pushed history, so the only
    remedy was an owner ruling at SPRINT-107's close (recorded as an exception).
  - Mitigation (hypothesis): give rule 4 the same letter-led, no-embedded-`T<digit>` qualifier that
    rule 2 already carries. Tier **G**, so it needs the retained must-FAIL fixture, and `(SPRINT-NNN
    T1 T2)` must still fall through as ambiguous.
  - Evidence: Sprint-107
  - **Re-file fresh if** subjects move wholly onto the `Task:` trailer.

- **TD-180** severity: low | status: resolved → TASK-689 | created: Sprint-107
  - Summary: **`run-spec-reader-fixtures.sh` case `s13-rows-intact` is locale-dependent.** It matches the
    em dash in `S13.NOINFER — implementation-directed` with a single `.`, and an em dash is three bytes
    in UTF-8. Under a POSIX/C locale (`LANG` unset, the cloud container SPRINT-107 closed in) the case
    FAILs on correct output, while under `LC_ALL=C.UTF-8` (the maintainer's shell) it passes. It was
    already red at `3e0e710`. The gate therefore reads differently by host with no code change, which
    is L-067's environment-boundary shape.
  - Mitigation: match with `.*` (or the literal dash) instead of `.`. It is one line, and Tier G
    discipline applies to the fixture itself.
  - Evidence: Sprint-107
  - **Re-file fresh if** the gate starts pinning a UTF-8 locale for every harness.
  - Resolved 2026-12-12 (triage, Codex audit): the same locale-dependent match was re-filed as TD-318 and fixed by TASK-689, which now matches the em dash by its exact UTF-8 bytes.
- **TD-171** severity: medium | status: open | created: Sprint-103
  - Summary: **`evals/run-conformance-engine-fixtures.sh`'s fixture construction is portable and
    unported** — roughly **56 s of its measured ~106 s**. SPRINT-103 T4 ruled the target *split*:
    the other ~50 s is `conformance-engine.sh` invocations, which ADR-043 puts out of reach for now,
    but the fixture-construction half is ordinary spawn-shaped harness work (92 `grep`, 20 `awk`,
    11 `mkdir`, plus file writes) with no consumer surface and no engine change required.
  - **Measured** (`qa-gate-timing.md` Round 20): 110.3 s and 106.0 s over two runs, `sys` **61% of
    CPU**. The 50/56 split is **arithmetic over separately measured per-call engine costs** (18
    calls on a 6-rule spec at ~1.3 s, 7 on the full spec at ~2.9 s, 13 on tiny specs at ~0.5 s), not
    a direct measurement of either half — good enough to rule on, not good enough to quote as a
    result. **Re-measure the two halves directly before committing to the port**, which is the whole
    lesson SPRINT-103 exists to carry forward.
  - **A second, narrower lever exists and is not the same task**: 7 of T4's 38 engine calls still
    hand over the full 100-rule spec (~20 s). SPRINT-103 T1's awk-derived reduction would apply —
    but several of those cases exist specifically to exercise full-spec dispatch behaviour, so it is
    a case-by-case judgement, not a sweep. Doing it requires reading each case's intent first.
  - Fix direction (**not a ruling**): Tier **G** under ADR-029 — retained `.sh` oracle, byte-identical
    differential parity, must-FAIL fixtures with a sibling control, seeded-break proof under one
    stated hash convention, and a worktree-isolated outside reviewer. The SPRINT-103 T2 port
    (`check-layers-observed.ts` + `run-layers-observed-differential.ts`) is the worked pattern.
  - **Why it was not done in SPRINT-103**: the sprint's acceptance for T4 was two-branch (ported, or
    ruled unportable) and the measurement fit neither. The owner ruled that recording the split and
    filing the reachable half was the honest outcome rather than opening a fourth build late in the
    sprint — D2's "a recorded ruling is a successful task" applied to a case the Plan did not
    anticipate.
  - **Corrected (Round 25, 2026-11-13, measured by trace on the Windows host):** engine calls are
    **83%** of the harness (216.1 s over 75 invocations) and fixture construction **17%** (~44 s), so
    the 56/50 split above, arithmetic and taken on Linux, overstates the portable half about threefold.
  - **Second lever: done by TASK-661 (SPRINT-175 T1).** The fresh trace found 38 full-spec calls, not 7:
    31 single-family ones (25 `s11-*` and 6 worktree) now run on specs derived at run time, guarded by
    `spec_keeps`, and the 7 that test full-spec dispatch keep the full spec with their reason beside each.
    What remains open here is the first lever, porting fixture construction, now worth about a sixth of the harness.
- **TD-164** severity: medium | status: open | created: Sprint-101
  - Summary: **SPRINT-101's SIGNED `approval_envelope:` encodes a superseded reading of the rule it
    cites, and the record cannot be re-signed.** Its `design` dimension states *"the seeded Plan is
    **not all-J2** (pre-flight item 3, STRICT per SPRINT-093 T4)"* — naming the STRICT ruling as the
    authority for a criterion that ruling forbids. The actual rule
    (`skills/orchestrator/references/night-run.md:295`) is *"every task in the run is declared `J0` or
    `J1` — a declared `J2` task **FAILS** this item."* A Plan that is merely *not all*-J2 can still
    carry a declared `J2` and is refused at pre-flight.
  - Scope of the misreading — **three sprints, one live row, one signature**: SPRINT-098:126 ·
    SPRINT-099:118 · SPRINT-101:59, :141, :155, plus `TODO.md`'s TASK-319 row. The live copies are
    corrected by **`TASK-352`**; the three archived sprint files and the signature are **not edited**,
    which is what this row exists to record.
  - **Why it is filed rather than fixed.** An `approval_envelope:` is pinned to a commit
    (`@ 2472fab`) and signed; editing the artifact would invalidate the pin and forge a signature onto
    a design the owner did not approve. The defensible move is to leave it standing and record that it
    is **not precedent** — which is precisely what this row is for.
  - Impact: the misreading survived three sprints *while being cited as the rule*, and was found by an
    outside adversarial pass rather than by anyone re-reading item 3 — which was loaded and quoted each
    time (**L-165**: nothing the author can run finds these). Its cost is already paid twice over:
    SPRINT-098 T4 launched a Plan that STRICT should have refused outright and parked at
    `AUTHORITY_BOUNDARY`; SPRINT-101 designed a vehicle on the same basis and was saved from a third
    demonstration only by the gate failing first.
  - Fix direction (**not a ruling**): after `TASK-352` corrects the live copies, decide whether a
    **mechanical** check is owed — the criterion is machine-checkable (a promoted Plan's task classes
    versus its declared run mode), and a guard here would have caught all three. Weigh against
    ADR-029's tiering: this is Tier G by the false-negative test.


- **TD-162** severity: minor | status: open | created: Sprint-101
  - Summary: **SPRINT-094's archived close summary now contradicts its own checkboxes.** It reads
    *"Closed at 22 of 23 DoD. The single open box is the owner-action ruling on archiving
    SPRINT-092/093"* — and SPRINT-101 T4 ticked precisely that box, the ruling having been taken at the
    SPRINT-096 promote. There is now no open box, so the sentence is **false in the present tense** and
    **true as a statement about the close**.
  - Fix direction (**not a ruling**): either annotate the close line to say the 23rd was ticked later,
    or rule that a close figure is a historical statement and needs no maintenance. Pick one and say so
    in STANDARD, because the guard cannot tell them apart.
  - Evidence: Sprint-101
- **TD-159** severity: minor | status: open | created: Sprint-100
  - Summary: **Worktree-isolated review is mandated by three rules and its mechanics are written down
    nowhere**, so each coordinator rediscovers them. Three distinct gaps, all hit this sprint:
    (a) the reviews `dispatch.md` mandates **themselves spawn worktrees**, and that file tells the
    coordinator to check for leftovers *before* dispatch without saying more will appear during it;
    (b) agent worktrees are **lock-held** and refuse `git worktree remove --force` until an explicit
    `git worktree unlock`, documented in no skill; (c) **a builder told not to commit leaves its branch
    tip identical to `main`**, so handing a reviewer `git checkout <branch> -- <path>` silently yields
    the pre-change baseline.
  - Mitigation already in force, not a fix: dispatched reviewers are now given a **content assertion**
    their artifact must satisfy (L-200). The documentation gap is what this row tracks.
  - Evidence: Sprint-100

- **TD-158** severity: minor | status: open | created: Sprint-100
  - Summary: **`check-verify-reaches.sh` has two clause-extraction defects that drop real references
    out of the examined set**, both surfaced by T1's reconciliation and both outside its `Layers:`.
    (a) A `*Verify:…*` clause whose closing `*` sits on a later physical line makes the per-line `sed`
    fall back to the whole raw line, leaking surrounding prose into the "clause". (b) Trailing
    punctuation glued to a method token fails the anchored `^…\.sh$` test, so the token silently drops
    out of the method set.
  - Evidence: Sprint-100 · SPRINT-076
  - Family: **TD-139** is the same punctuation defect at a different site (`dep_ids` in the dispatch
    preflight). If either is fixed, fix both — one strip rule, two call sites.

- **TD-156** severity: minor | status: open | created: Sprint-100
  - Summary: **Eight `bad "<kebab-slug>: <English prose>"` sites in `conformance-engine.sh` put prose
    where every path-extracting consumer expects a path.** `core-file-missing: no unconditional rows
    parsed from §2 …` yields `path=no`; `spec-table-unreadable: §11's S11.TDDELETE row states no …`
    yields `path=§11's`. The lines parse, so a consumer counts them as **reached** — the population
    reconciles while being semantically wrong.
  - Evidence: Sprint-100
  - **Deliberately not fixed at T5, on the record.** A path-vs-prose heuristic inside a guard whose
    entire purpose is not to lie would risk false positives worse than the mislabelling it removes.
    The cheaper cure if this is ever taken up is at the **emitter**: give a finding with no path
    subject its own shape, rather than teaching every consumer to guess.
  - Dormant today: these sites fire only when `STANDARD.md`'s own §2/§11/§12 tables are malformed.

- **TD-153** severity: medium | status: open | created: Sprint-098
  - Tracker: none — found by the coordinator's population probe at SPRINT-098 T3, then independently
    reproduced and ruled inherent by that task's worktree-isolated outside review.
  - Summary: **A guard reading a markdown Execution Log cannot distinguish the reaper's own evidence
    from prose quoting the same vocabulary, when the prose is placed FIRST.** The outcome/DoD
    consistency rule in `check-night-run-rollup.sh` selects with `head -n1`. A hand-written
    `### <date> | run-complete | …` entry becomes the last window and may carry an illustrative
    example above its real evidence, so a run reporting `outcome · DELIVERED` beside
    `run · 1 of 5 DoD ticked` PASSes because the quoted `run · 9 of 9` was selected instead.
  - Location: `scripts/lib/check-night-run-rollup.sh`, the outcome/DoD block (SPRINT-098 T3).
  - Evidence (2026-09-11): reproduced by the coordinator and again, independently, by the review in
    its own worktree. **Zero real logs carry the shape today** — latent, not active.
  - **Why no textual patch closes it, recorded because two were tried and both were wrong:**
    *(a)* first-fenced-block anchoring fails identically — in a hand-written entry the example **is**
    the first block — and it reddened the retained fixtures. *(b)* Rejecting an "ambiguous" window
    (more than one `run · N of M`) cannot work either: the review measured the required-PASS control
    `illustrative-aside-after-real` and the adversarial counterexample and found them **identical in
    raw count and content-shape — 2 and 2**. The only thing separating them is *position*, which is
    exactly what a hand-authored entry controls. *(c)* Anchoring on the reaper's literal header or
    legend text is strictly worse: it makes the check not fire at all on anything omitting that text,
    which is easier to defeat than the ordering trick it replaces.
  - Fix direction (**hypothesis, re-derive first** — §10): bind the evidence block to something
    outside the text the model can compose — a machine-only sidecar the reaper writes, cross-checked
    against the log. That is **a new artifact plus a new cross-file consistency guard**, its own Tier G
    surface with its own fixtures — not a patch to this checker. Do not attempt it inside a task that
    owns only the checker.
  - **The honest limit, already written into the code:** this check does not defend against a
    fabricated or hand-authored `run-complete` entry. What defends there is the append-only
    convention (STANDARD §9 · ADR-014) and review, not this guard. Stated at the site rather than
    implied by silence.
  - Re-file fresh if: a sidecar or marker lands and the checker is not re-pointed at it — the guard
    would then keep reading composable text while real evidence sat beside it.

- **TD-148** severity: medium | status: open | created: Sprint-097
  - **Narrowed again (SPRINT-137 T4, TASK-481, `9d762603`):** items 2, 4 and 5 are done in the TypeScript checker: an unbalanced annotation is `unparsed` and earns no foreign exemption, both suffix anchors have a test each (seeded removal reddens only its own), and `member_sprints:` is read from frontmatter only. Items 3, 6 and 7 stay open.
  - **Narrowed (SPRINT-136 T1, TASK-474, `6a51a673`):** item 1 is done: an archived epic with no member entry the parser can read (an empty list, a missing key, a block sequence) now FAILs by name instead of earning "every member sprint closed". Items 2-6 stay open.
  - Tracker: none — the residue of five review rounds on SPRINT-097 T5, deferred at an explicit acceptance boundary rather than chased. Group with `TASK-338` (the checker-accuracy cluster): same file, same family.
  - Summary: **Seven findings on `check-epic-archive.sh` that the T5 acceptance boundary
    deliberately left open.** T5's boundary was: the original bug fixed, the promised cases working,
    no introduced regression, independently verified. All four hold and the final scoped review
    returned CLEAR. These sit outside it.
  - Location: `scripts/lib/check-epic-archive.sh` · `evals/run-epic-archive-fixtures.sh`.
  - The rows, worst first:
    1. **An epic declaring NO members still earns the fully affirmative claim.** `member_sprints: []`
       (the current value of EPIC-005…013), an absent key, and a YAML block sequence all yield
       *"archived correctly … every member sprint closed"*. The file already argues this exact case
       is a defect for the **other** half of §11 — `total_conditions()`'s own comment says a section
       with no conditions is a defect because *"all ticked would be vacuously true"* — and does not
       apply that reasoning to members.
    2. **A malformed annotation carrying a number classifies as FOREIGN and buys the direction-(b)
       exemption.** `[SPRINT-801, (closed 802]` tokenises to scope `(closed`, number `802`. Traced to
       round 4's demotion, narrowed but not eliminated by round 5; `FAIL` at `b255f87^`. Same shape
       as the regression T5 fixed, reachable only through malformed input.
    3. **Four pre-existing unasserted branches** — the fenced-code strip and HTML-comment skip in
       `ticked_unattributed` (both claimed closed at SPRINT-094 T1 and never asserted since), the
       `n < 4` short-row guard in `member_status_cell`, and the no-epics skip line. Each deletable
       with the whole suite green.
    4. **Both `([^0-9]|$)` suffix anchors are unasserted** — the clause whose commit message claims
       it *"closes the prefix bug: `SPRINT-0*91` also matched `SPRINT-910`"*. Removable, suite green.
    5. **`_member_entries` is not scoped to frontmatter.** It matches `^member_sprints:` anywhere in
       the file and takes the first hit, and unlike `ticked_unattributed` it does not strip fences —
       so an epic with no such key but a ```yaml example in its body adopts the example's members.
       Latent: all 16 real epics have exactly one such line, on line 7.
    6. **Scope sentinels are in-band and forgeable.** A repo qualifier literally equal to `local` or
       `unparsed` is indistinguishable from the sentinel, silently re-enabling the TD-144 collision
       for that member. Contrived, but the locality decision is defended only by a string compare
       against text the artifact supplies.
    7. **The two `unparsed` NOTE arms quote differently** — one the entry as the file has it, one
       after stripping — so the same sentence means two things. Cosmetic, non-gating.
  - Why deferred, not fixed: T5 ran five adversarial review rounds; the first four were unrestricted
    and each closed real defects while surfacing more, two of which were regressions the rounds
    themselves introduced. Continuing to expand the task has poor expected value against the product
    work it was blocking (EPIC-016, whose members live in `workdoo`). The boundary was ruled by the
    owner, and the residue is recorded here rather than left in review transcripts (L-151 — a
    decision recorded where its reader cannot reach it is not a decision).

- **TD-147** severity: minor | status: open | created: Sprint-097
  - Summary: **`member_sprints:` state annotations are parsed and then thrown away.**
    `_member_entries` strips `(closed)` / `(active)` with `gsub(/\([^)]*\)/, "", entry)` and nothing
    else in `check-epic-archive.sh` reads them.
  - Evidence: Sprint-097 · SPRINT-960
- **TD-139** severity: minor | status: open | created: Sprint-095
  - Summary: **Trailing punctuation glued to closing markup defeats the anchored strip in
    `dep_ids`, silently dropping the id.** `**T1**;` keeps a non-strippable tail, fails the exact-id
    test, and ends the list. Confirmed on BOTH call sites by round-5 review.
  - Evidence: Sprint-095
  - **Re-file fresh if** a real Plan writes a markup-wrapped id, or the strip is revisited.

- **TD-140** severity: minor | status: open | created: Sprint-095
  - Summary: **A `Depends-on:` token whose bracket count nets NEGATIVE is absorbed without raising
    the unreadable flag.** The close-without-open rule fires only when `o == 0`; a token with
    `o > 0` and `c > o` takes the annotation branch, is clamped to depth 0, and passes silently —
    the very shape that rule's own comment claims to catch. Repro: `(x)) T2` yields `T2,` with no
    flag.
  - Evidence: Sprint-095
  - **Re-file fresh if** the depth accounting is revisited, or a malformed bracket is found to
    corrupt a verdict rather than only its diagnostic.

- **TD-117** severity: medium | status: open | created: Sprint-091
  - **Route (SPRINT-130 promote, 2026-10-19, owner):** → `TASK-367`, beside TD-090 — the same Windows gate-cost question; its
    open line asks for the default-profile re-measure on this host. Not decomposed on its own: the off-host route is the working
    mitigation, and no fix is clear enough to slice.
  - **Update (SPRINT-177 close, 2026-11-15):** `TASK-367` landed the `--detached` launcher flag. Its real exercise finished in about
    490 s, inside the old 520 s budget, so completion past it under load is still unmeasured; this row and TD-090 keep that open.
  - Summary: **Under concurrent load the gate exceeds its own 450s budget, SKIPS six eval harnesses, and
    reports a FAIL — so the practice this repo mandates for Tier G review degrades the gate that
    validates it.** `scripts/qa-check.sh:27` sets `QA_BUDGET_SECONDS=${QA_BUDGET_SECONDS:-450}` (600s
    ceiling − 150s headroom, TD-091). Past it, the run stops and names what it skipped.
  - Evidence (2026-08-27, same commit, clean tree, two independent observers):

    | Condition | Wall | Budget checkpoint | Verdict |
    |---|---|---|---|
    | idle | 387.97s / 408.86s | not reached | completes, all harnesses run |
    | 5 concurrent worktree agents (coordinator) | 533s | 469s | `qa-check-budget-exceeded`, **6 harnesses skipped** |
    | concurrent agents (T2 builder, independently) | 499s | 460s | same, same harness, 6 skipped |

    Both truncations tripped at the *same* harness (`run-s2-placement-fixtures.sh`) and skipped the same
    six, including `run-verify-reaches-fixtures.sh` and `run-qa-budget-fixtures.sh`.
  - **Why `high`, and why it is not the same row as TD-113.** TD-113 is about a *fresh worktree*
    (line endings, absent `node_modules/`); this is the **main tree** under CPU contention, and the fix
    is different — a budget/parallelism policy, not `.gitattributes` or a toolchain install. What makes
    it `high` is the interaction: CLAUDE.md **requires** every Tier G change to get an outside reviewer
    dispatched worktree-isolated (L-168), and this sprint ran up to five such agents at once. The
    mandated practice is itself what pushes the gate over its budget.
  - **The failure mode is coverage reduction that reads as a single FAIL.** The run is not silent — it
    names each skipped harness — but the verdict line says `N pass, 1 fail`, and a reader who has been
    told to expect known false FAILs (TD-113) has every reason to skim past it. That is the documented
    path by which a real failure gets waved through.
  - Also note the *unloaded* figure is already 388–409s against a 450s budget — **86–91% of ceiling
    before any contention**. Every family EPIC-014 migrates adds gate work before it removes any, so
    this trips more often, not less, until the conversion lands.
  - Fix direction (not a ruling): cap dispatch concurrency when a gate run is expected; or raise the
    budget with the ceiling raised to match; or make the skipped-harness list its own named FAIL
    distinct from a real check failure, so truncation can never be read as one red check.
  - **Measured again at the SPRINT-099 close (2026-09-13), and the row's own shape is now the steady
    state on this host.** Five whole-gate runs: **539 s (complete, `218 pass, 0 fail`)** · 526 s ·
    546 s · 560 s · 523 s. The 520 s budget sits *inside* that spread, so whether a run completes is
    decided by host noise rather than by the code — two runs on the SAME tree, minutes apart, gave a
    complete green verdict and a truncation at 3 s over budget. Unrun counts when it trips: 10–13
    harnesses, and at a seeded 200 s budget, 27. **What changed is that the run now says so** (T2):
    the verdict carries a `TRUNCATED` line naming every unreached harness, and `qa-verdict.ts`
    reports it as truncated rather than as an ordinary red gate. The cost half of this row is
    untouched and still open — the gate is no faster, it is only honest about stopping.
  - **Escalated to `TODO.md` Backlog P2, then MERGED into `TASK-329`** (2026-09-07 — escalated as `TASK-330` at `/triage` by the ledger's own `severity: high` rule, retired into `TASK-329` at the decompose the same day; `TASK-330` is not reused). This row and **TD-128** are one mechanism — the gate's own duration and what it failed to reach are both unreported — so they are fixed together. **Direction ruled at that decompose, closing this row's open "Fix direction (not a ruling)":** make the skipped-harness list its own named outcome. The other two were rejected on evidence — capping dispatch concurrency slows the worktree-isolated review this repo mandates for Tier G (L-165 · L-168) and rests on an unmeasured figure; raising the budget cannot work, the 600 s ceiling being external. **Two cautions recorded with it:** the escalation stub was first written against `TODO.md`'s narrative gloss of this row ("the reduction TD-117 anticipated") and had to be corrected against the row itself — the subject is **six harnesses skipped under concurrent load**, not a budget reduction (L-130); and this row's 450 s default is **stale**, `qa-check.sh:27` having read 520 since SPRINT-093.
  - **MEASURED at the SPRINT-101 close — this row's ruling is confirmed with a number, and the number
    is worse than the row assumed.** Two runs of the default profile bound it exactly: **bare** (520 s
    budget) takes 600 s and **truncates**, leaving **13 harnesses UNRUN**; `QA_BUDGET_SECONDS=1200`
    completes in **945 s** with `217 pass, 1 fail`, where the lone FAIL is
    `qa-runtime-over-ceiling: this run took 944s, exceeding the 600s command ceiling`. **Every
    substantive check passes in the second run.** So the profile needs ~944 s against a 600 s external
    ceiling — it has outgrown the limit it is judged by by ~57%, and **no configuration of this gate is
    green**: truncate and the verdict is silent about a fifth of its own checks; complete and it is red
    for having spoken at all. This vindicates the direction already ruled here (*raising the budget
    cannot work, the 600 s ceiling being external*) and removes the last reading in which it might have.
    **It also makes this row a blocker rather than a cost.** `night-run.sh:570` invokes the gate **bare**,
    so an unattended pre-flight meets the *truncated* run, and the only sanctioned escape
    (`gate_exceptions:`) would have to pre-approve `qa-check-budget-exceeded` — a FAIL whose entire
    content is *13 checks did not run*. SPRINT-101 cleared both of EPIC-015 § Closed-when 1's previous
    blockers (an all-`HITL` Plan at SPRINT-088; a missing `approval_envelope:` at SPRINT-098, now signed
    and verifying) and landed here. **`TASK-349` owns this row and was deferred by SPRINT-101 under the
    standing epic-first ruling — which deferred the very task the epic turned out to be blocked on.**
  - **RULED at SPRINT-102 T1 (2026-09-16) — [ADR-042](docs/adr/ADR-042-the-command-ceiling-is-a-foreground-limit.md). This row's governing premise was FALSE, and the measurement that shows it took twenty minutes.**
    Two **detached** full-profile runs completed at **1263 s** and **1370 s** — 2.1× and 2.3× the
    "external" ceiling — ran every harness, truncated nothing, and printed their own verdicts. Nothing
    killed either. *"Raising the budget cannot work, the 600 s ceiling being external"* was correct
    about the constraint it measured and wrong about that constraint's **scope**: the limit is external
    to a **foreground call**, not to the host. Four sprints of direction rested on the wider reading.
  - **And the assertion was unfalsifiable in the direction it claimed.** `qa_ceiling_check` runs at
    `scripts/qa-check.sh:1460`; the verdict prints at `:1480`. A run killed at the ceiling reaches
    neither — so the FAIL branch fired **only** in runs that were *not* killed, while its message read
    *"a run past the ceiling is killed from outside with no verdict line."* That sentence was printed,
    in full, by the very run it said could not speak. Per ADR-042 the branch now prints an uncounted
    `INFO` naming the elapsed figure, the not-killed fact and the foreground caveat.
  - **The cost half stays OPEN.** The gate is no faster; what changed is that it no longer asserts
    something false about itself. Measurements → `docs/research/logs/qa-gate-timing.md` § Round 15.
  - **Re-routed at the SPRINT-109 promote (2026-09-28, owner-signed) → `TASK-357`** (P1): the previous
    owner (`TASK-349` was never filed; `TASK-329` left the Backlog) is gone, and `TASK-357` already re-measures the gate total.
  - **Round 22 (owner ruling, 2026-10-06, SPRINT-115): Windows-host-specific → `medium`.** `qa-gate-timing.md` Round 22: on an Ubuntu VPS the complete `QA_FULL=1` gate runs **105–109 s**, 3/3 green, eval-harness leg 81–84 s. This row's cost is the
    Windows/MSYS host's (forks, paging), not the gate's. It stays open for that host; the off-host route is the working mitigation.
  - **Round 26 (SPRINT-175 close, 2026-11-14):** after TASK-661 halved the conformance harness, the Windows default gate still truncated twice with other Claude sessions open (552 s and 662 s, 1.65 and 2.83 GB free). One run also FAILed `run-doc-caps-fixtures.sh` with no output; it passed alone straight after. Load still decides the verdict on this host.

- **TD-134** severity: medium | status: resolved → accepted (no task) | created: Sprint-094
  - Summary: **`check-handoff-state.sh` is forward-looking only: it cannot see roughly half the archived
    sprints, including the one its own commit cites as its motivating case.** Ruled acceptable by the
    owner at SPRINT-094 T2's review — filed so the limit is stated rather than discovered.
  - Location: `scripts/lib/check-handoff-state.sh:87-91` — the paired-log guard requires a
    `docs/sprint/archive/logs/<basename>` file before a sprint's Execution Log is read for `handoff` events.
  - Evidence (SPRINT-094 T2 independent review, reproduced live): the real, unmodified
    `docs/sprint/archive/SPRINT-027-watchdog-housekeeping.md` has **no paired log** — its Execution Log
    is embedded in the plan file itself, a pre-log-pairing-convention shape. Copied alone into an
    isolated fixture and run against the pristine checker, the output is
    `handoff-state: skip (no handoff records ...)`, exit 0. Generalised by count:
    `docs/sprint/archive/*.md` = **91**, `docs/sprint/archive/logs/*.md` = **45** — roughly half of all
    archived sprints are structurally invisible to the sprint-context loop.
  - **What this corrects in the record.** T2's commit cites `SPRINT-027` under L-166 as the closest
    faithful reproduction available. The fixture `sprint027-real-gap` is faithful on **vocabulary** — it
    carries the real id, dates and close_commit, and the status field is genuinely absent — but it
    **invents** a paired log file that never existed, so the real content satisfies the checker's input
    requirements. L-166 asks whether the guard is *reachable* against the real artifact, and it is not.
    The claim was overstated; the guard is sound for what it does cover.
  - **Owner ruling (SPRINT-094 T2 review):** accept as forward-looking by design. The handoff-status
    vocabulary is new, so no pre-existing sprint can ever carry one — the ~46 unpaired sprints are
    genuinely unauditable rather than wrongly skipped, and a retroactive fallback read path was new
    design outside T2's declared `Layers:`. The rejected alternative is recorded so it is not
    re-litigated: read the plan file's own body when no paired log exists.
  - Also folded in (review finding 5, LOW): DoD 1 names three UNKNOWN triggers — field missing,
    malformed, or path missing — and only two have fixtures. A non-empty invalid value reaches the
    identical validity branch, so this is an untested *input value*, not an untested *code path*, and
    L-058's one-fixture-per-check is met. Same file, same remedy moment, so one row rather than two
    (TD-087/TD-097's lesson).
  - **Re-file fresh if** the archive gains a retroactive log backfill, or a sprint is ever expected to
    carry a handoff record without a paired log.
  - Accepted 2026-12-12 (triage, Codex audit): its target is gone. `check-handoff-state.sh` was removed (TASK-651, `8fe2123a`), so its coverage gap no longer exists.
    **Re-file fresh if** a handoff-state check is reintroduced.

- **TD-136** severity: minor | status: open | created: Sprint-094
  - Summary: **`evals/fixtures/compat/rule-ids-v0.10.0.txt` — ADR-034's frozen semantic-compatibility
    surface — has zero executable readers.** Nothing regenerates it, diffs it, or fails on it.
  - Evidence: Sprint-094 · SPRINT-083
  - **Re-file fresh if** T3's detector is extended past the TS module graph, or a compat harness leg is
    added — the fix belongs with either.

- **TD-116** severity: minor | status: open | created: Sprint-091
  - Summary: **Every F12 finding sub-line prints its own name twice** -- `- secret-committed:
    secret-committed: .env carries...` -- for all four §12 rules.
  - Evidence: Sprint-091

- **TD-108** severity: minor | status: open | created: Sprint-088
  - Summary: **`night-run.sh`'s mode-signal pre-flight is an unanchored substring scan over the whole
    command line, so a NEGATED mention satisfies it.** A prompt containing *"please do NOT run this
    unattended"* passes the gate exactly as a genuine declaration does, and the finding text claims a
    property (*"the command carries a trigger word"*) that is true while the intent is the opposite.
  - Mitigation (hypothesis, re-derive before building a DoD on it — L-091): make `--mode` the
    load-bearing signal and demote the prompt scan to a fallback that only *warns*. **Do not attempt
    negation-aware substring matching** — that is a natural-language problem wearing a shell-glob
    costume, and every rule added to it will have its own counterexample.
  - Evidence: Sprint-088
  - **Re-file fresh if** `--mode` becomes mandatory — the defect dissolves the moment the weak signal
    stops being load-bearing.

- **TD-094** severity: trivial | status: resolved → merged into TD-261 | created: Sprint-085
  - Summary: **ADR-030's epic-log split has never been executed.** Contribution rows are supposed to
    live in `docs/epic/logs/EPIC-NNN-<slug>.md`, created lazily at the first member sprint's close;
    that directory does not exist and both member rows sit in `EPIC-014`'s own table.
  - Mitigation (hypothesis): perform the split deliberately at a promote, moving both existing rows
    together, rather than as a side effect of a close. Ruled this way at SPRINT-085's close on owner
    approval rather than drifted into.
  - Evidence: Sprint-085
  - **Re-file fresh if** `EPIC-014` passes ~180 lines — the headroom argument expires there.
  - Merged 2026-12-12 (triage, Codex audit): EPIC-014, the epic this split was asked for, is retired. The surviving question, where ADR-030 puts member-sprint rows compared with what the checker reads, is TD-261.

- **TD-088** severity: minor | status: open | created: Sprint-084
  - Summary: **SPRINT-082's execution-architecture freeze is unreachable by the consumer that must obey
    it.** Its commit claimed it was "written where admission reads it"; it is not.
  - Evidence: Sprint-084
  - **Re-file fresh if** the freeze is lifted before this is wired: the reachability defect outlives the
    particular freeze.

- **TD-090** severity: medium | status: open | created: Sprint-084 | `high` (085 close) → `medium` (086 close) → **`high` again, same day, by its own re-raise condition** → **`medium`** (2026-10-06, Round 22, owner)
  - **Route (SPRINT-129 promote, 2026-10-19, owner):** `TASK-322` was cancelled (superseded by ADR-051), so this row is re-routed
    to `TASK-367`, whose open line asks for the Windows default-profile gate re-measure. Data point: a default-profile run on the
    Windows host that day truncated at 720 s against the 520 s budget (one sample, under concurrent load — not a measurement).
  - Summary: **`qa-check.sh` leg 12 (eval harnesses) is now the gate's dominant cost** — 396.3s of a
    492s run, ~81%.
  - Evidence: `docs/research/logs/qa-gate-timing.md` § Round 4, measured post-fix. It was never the
    historically-stalling leg and sat outside Sprint-084 T1's measured scope, so it is named rather than
    chased. The gate completes, so this is *expensive*, not *unrunnable* — the TD-071/TD-084 distinction
    now pointing the other way.
  - Impact: the next investigation starts here rather than from zero. `scripts/lib/qa-budget-check.sh`
    (shipped Sprint-084 T1) means an over-budget run is reported and its skipped harnesses named, so
    this degrades visibly rather than silently.
  - **Re-file fresh if** a profile shows leg 12's cost is not spawn-count-shaped — the fix that worked
    twice would then not transfer.
  - **Sprint-085 close — raised `minor` → `high`, and the characterisation is narrower than it looks.**
    The gate blocked a close for a full session: three attempts, none printing a `QA-CHECK:` line, each
    dying earlier than the last (204 → 117 → 100 lines) on a cumulatively degraded process table.
    But it then completed **twice on the first try** in a fresh session (222 lines, verdict printed,
    `183 pass, 0 fail`). So this is **not** TD-084's *unrunnable* recurring — it is **load-dependent**:
    the gate finishes on a clean process table and cannot finish after ~11 subagents and 3 gate runs.
    That distinction is the actionable part, and it is why a fork-health probe returning 200/200 clean
    immediately before an attempt still did not predict surviving it.
  - Round 5 supplies the profile the original row asked for: **281.2s across the engine's own 12
    families, 89% in four** — F11 §11 retention 84.7s · F6 §4 ADR 72.1s · F5 §1 ownership 56.0s ·
    F9 §10 37.4s. `docs/research/logs/qa-gate-timing.md` § Round 5.
  - **Escalated by the ledger's own rule, not by preference** — `severity: high` auto-escalates to
    `TODO.md` Backlog P1 at the next promote.
  - **Sprint-086 close — materially better, not cured; `high` → `medium` by owner ruling.** The failure
    changed character in two ways that matter more than the remaining seconds. **(1) It no longer dies
    mute**: T3's guard now trips inside the ceiling and *names its skipped harnesses*, so an over-budget
    run produces a verdict line instead of a silent death — which was TD-084's actual harm. **(2) It no
    longer fails under load**: the gate completed on a table carrying 6 worktrees, 7 agent dispatches
    and 4 prior full runs — 226 lines, verdict printed — where SPRINT-085's three attempts died at
    204 / 117 / 100 without printing.
  - **The remaining cost is smaller than it looked, and part of it was never this row's.** T2 cut leg 12
    by 32–53s (196.1s → 143.2s/163.7s on `run-conformance-engine-fixtures.sh`). The over-budget run then
    measured **461s > 450s** — but with the agent worktrees removed and nothing else changed, the next
    run came in **under budget and clean at 183 pass / 0 fail**. So a large share of today's excess was
    the gate scanning six repo copies, which is now **TD-095**, not this row.
  - Lowered to `medium` so it stops auto-escalating to P1 every promote while the genuine remainder is
    small and bounded. **Re-raise to `high` if** a run without worktrees present exceeds the budget.
  - **RE-RAISED to `high` the same day, by that condition, within the hour it was written.** The close's
    own verification run — **no worktrees present** — hit **454s against the 450s budget** and tripped
    the guard, skipping three harnesses. The condition was set deliberately and met immediately; honouring
    it rather than re-reading it is the whole point of writing a re-raise condition down (L-088).
  - **The sharper finding is *why*, and it is worse than "slow".** The run that came in clean was
    `183 pass / 0 fail` **before** this close wrote its own output; the run that tripped was the same
    tree **plus** this sprint's close content — two long `LEARNINGS` entries, four TD rows, and a
    `docs/sprint/INDEX.md` row of ~4,000 characters. The gate sits **~1% under its own budget**, so
    **a sprint's own close output is enough to push it over**. That is a feedback loop: the more the
    repo records, the likelier the gate truncates, and the record is the thing this repo values most.
  - **Re-file fresh if** the budget is raised rather than the cost reduced — that converts a measured
    ceiling into a moving one and the loop above stops being visible.
  - **Sprint-089 T1 — the re-raise condition is RESTATED, because the old one measured the weather.**
    Round 8 (`docs/research/logs/qa-gate-timing.md`) found this host running **1.92–2.20× faster** than
    the one Round 7 measured, on **byte-identical** code (`run-conformance-engine-fixtures.sh` and
    `conformance-engine.sh` both unchanged since `2c8ae21`, verified with `git hash-object` against
    `git rev-parse <ref>:<path>`). The tree that measured **454s** there measures **288.0s** here, and
    nothing was fixed in between. The previous condition — *"a run without worktrees present exceeds
    the budget"* — is therefore **not a property of this repository at all**: it was met on one host and
    missed on another from the same bytes, so it would clear this row on whichever machine happened to
    run it. That is a guard whose verdict is decided by the weather.
  - **The condition now, and it is reproducible anywhere.** Derive the host ratio from a named
    calibration anchor, then compare the *scaled* figure against the budget:
    1. Time `sh evals/run-conformance-engine-fixtures.sh` — the anchor, chosen because its bytes are
       provably unchanged since `2c8ae21`, so it measures the HOST and not the repo.
    2. `ratio = 143.2 / <measured seconds>`; 143.2s is the anchor's reference-host figure (Round 7,
       post-fix, the slower of its two samples).
    3. Time a default `sh scripts/qa-check.sh` with **no worktrees present**, reading the verdict line
       the gate itself prints, never a piped status (L-120).
    4. **Re-raise to `high` if `run_seconds × ratio > 450`.**
    On the day's figures that reads `288.0 × 1.92 = 553s > 450` — **still over, still `high`, NOT
    cleared.** Recorded as arithmetic anyone can re-run rather than as a number to be trusted.
  - **Still spawn-count-shaped, so the earlier `Re-file fresh if` trigger does NOT fire.** Leg 12 is
    **76.2%** of the run (219.3s of 288.0s) against the ~81% previously assumed, and the engine's own
    cost is dominated by forks — 41 per full-spec call, while spec *parsing* is only 170ms of ~2050ms
    (8%). The mechanism that worked in Rounds 4 and 7 still transfers.
  - **Partially paid down, and the amount is stated rather than rounded up.** Sprint-089 T1 memoised the
    engine's git probe, 6 spawns per invocation → 1 (`8fd5c4f` · `54cd86d`). The **wall-clock share of
    that win is not claimed**: 4.7s on the dominant harness sits inside ~17s of run-to-run variance on
    this host, and one sample cannot resolve it. The deterministic 6→1 spawn reduction is what is
    evidenced. The remaining ~36 forks per call are unclaimed headroom, named here rather than silently
    exhausted.
  - **SPRINT-092 T4 — what §4's conversion bought, and what it did NOT** (Round 13, measured per-term on
    a quiet host: 13–14 processes, no concurrent agents; two contaminated 507 s / 535 s gate samples from
    the same session are excluded and named as excluded).
    **Bought:** the always-on leg shed the ADR-family harness — measured **23.4–28.2 s** removed against
    **0.37–0.98 s** added, a **default-profile saving of 22.4–27.9 s**, extremes paired. §4 rule
    semantics *and* the nine retained fixture directories still evaluate on every bare run, through
    `evals/run-s4-ts-evaluators.sh`, so this is a cost cut and not a coverage cut.
    **Did NOT buy — three ways, none of them smoothed.**
    **(1) It is not the clean ceiling beat the arithmetic suggests.** 22.4–27.9 s exceeds Round 12's
    derived 9.5–13.6 s by roughly 2×, but Round 12 estimated *the same twelve cases converted*, S4.APPEND's
    four git-building cases included. The shipped always-on leg does not do that work at all — those four
    moved to opt-in (SPRINT-092 § Decisions D4). The leg is cheaper because it **carries less**, not
    because the conversion beat its estimate. An apples-to-apples test of the ceiling is **still
    outstanding**, and nothing here validates the 2.3–3.4× proxy ratio it was built on.
    **(2) Total work went UP.** The opt-in profile gained the new differential (**52.8–57.1 s**) *and*
    received the relocated shell harness (**23.4–28.2 s**) — roughly **76–85 s added** against 22.4–27.9 s
    saved. The default gate got faster by making the full profile slower. That trade is ADR-039's subject;
    these are the first figures on it.
    **(3) It does not settle TD-117.** Whether `QA_BUDGET_SECONDS` can come back down from its loaned
    520 s needs a clean whole-gate sample on a quiet host, which Round 13 did **not** obtain: two
    background attempts were killed and a third was contaminated by an overlapping run writing to the same
    path (two `QA-CHECK:` summary lines in one file — caught only because the printed FAIL count and the
    summary disagreed). The 22.4–27.9 s is a lower bound on the improvement, **not** a gate total, and
    TD-117 stays open on that basis rather than being closed by inference.
    **Follow-up worth filing rather than fixing here:** the opt-in profile now spawns the Shell oracle
    twice over the same nine fixtures — once in `run-adr-family-fixtures.sh`, once inside
    `run-s4-differential-parity.sh`. Redundant work, not a correctness defect.
  - **THE COST MECHANISM, measured at SPRINT-102 T1 (2026-09-16) — it is process COUNT, not work.**
    Recorded here rather than acted on, so a cost sprint starts from a mechanism instead of a
    per-harness table (`docs/research/logs/qa-gate-timing.md` § Round 15, Finding 3):

    | Measurement | This host |
    |---|---|
    | bare `sh -c true` (fork floor) | **76 ms** |
    | one real checker invocation | **2.75 s**, of which **2.0 s is `sys`** |
    | checker spawns across the 47 eval harnesses | **272** |

    272 × ~2 s ≈ **544 s** against Round 14's measured ~545 s — **the spawn count alone predicts the
    runtime**. The `sys`-dominated profile is the tell: the work inside each checker is milliseconds
    of text matching, and the cost is Windows `fork()` emulation. The slowest harnesses are not doing
    more work, they are doing more launches (`run-epic-archive` 38 spawns / 46.7 s ·
    `run-night-run-rollup` 30 / 39.3 s · `run-layers-completeness` 12 / 70.0 s).
  - **This is [[L-144]] — an already-PROMOTED learning — with 272 live counter-examples.** Its durable
    form is *"when a check is slow, the dominant term is usually the number of PROCESSES"*, and the
    gate it governs makes 272 of them. A promoted rule with no consumer (L-020's shape).
    **The lever this implies is batching, not deletion**: one checker run over N fixtures instead of N
    runs over one preserves every assertion at a fraction of the cost — unlike moving harnesses behind
    `QA_FULL=1`, which saves nothing at promote or close because the full profile runs both sets.
    An outside review of SPRINT-102 T2 independently spotted the same shape in
    `run-layers-completeness-fixtures.sh`, which invokes its checker **4× against the same fixture**
    for three findings and a sibling control.
  - **Re-routed at the SPRINT-109 promote (2026-09-28, owner-signed) → `TASK-357`** (P1): the previous
    owner (`TASK-349` was never filed; `TASK-329` left the Backlog) is gone, and `TASK-357` already re-measures the gate total.
  - **Round 22 (owner ruling, 2026-10-06, SPRINT-115): Windows-host-specific → `medium`.** `qa-gate-timing.md` Round 22: on an Ubuntu VPS the complete `QA_FULL=1` gate runs **105–109 s**, 3/3 green, eval-harness leg 81–84 s. This row's cost is the
    Windows/MSYS host's (forks, paging), not the gate's. It stays open for that host; the off-host route is the working mitigation.
  - **Absorbs (SPRINT-116 promote, owner-approved 2026-10-06):** TD-050 · TD-066 · TD-071, the same cost mechanism.

- **TD-080** severity: minor | status: open | created: Sprint-081
  - Summary: **§2 states the standard's own update trigger and nothing enforces it.** The
    `spec/STANDARD.md` row reads *"a rule is added, amended or reclassified — bump per
    `spec/CHANGELOG.md`"*. SPRINT-081 T2 added a rule to §6 and the standard stayed stamped
    `version: 0.8.0` through a **fully green gate**; it was caught by reading §2, not by tooling.
  - Mitigation (hypothesis, not a plan — the filer's): an `S2` assertion comparing the spec's
    `version:` against the newest `## <version>` block in `spec/CHANGELOG.md` would catch a **missing
    changelog entry** for a declared version, and a version present in neither. **It would not catch
    the missing bump itself** — nothing can distinguish an amended rule from a typo without reading
    the diff, and §2's trigger is a judgement. Naming what the check *cannot* do is the honest half:
    the mechanical half is real and worth having, and calling it enforcement of §2's trigger would be
    the overstatement this ledger exists to avoid.
  - Evidence: Sprint-081

- **TD-076** severity: minor | status: open | created: Sprint-080
  - Summary: **Controls across the existing check families report only silence, so a control that is
    never REACHED is indistinguishable from one that correctly excluded something.** SPRINT-080
    shipped two vacuous controls and caught both only because a sibling must-FAIL went red; §12's
    four rules were then written to print their own denominator (*"N shape-match(es) examined and
    cleared on content"*), and the older families were not retrofitted.
  - Mitigation *(hypothesis, not a plan)*: give each rule's PASS line a denominator, as §12's four
    now do, and have `assert_absent` optionally require it to be non-zero. Cheaper alternative: a
    one-off audit that seeds a break per control and lists the ones that stay green — which is the
    measurement L-155 argues every promoted rule needs anyway.
  - Evidence: Sprint-080
  - **Revisit-if** a third vacuous control is found, or when L-155/L-156 reach `count: 2` at a
    promote review.

- **TD-075** severity: minor | status: open | created: Sprint-080
  - Summary: **Ten of `run-sprint-family-fixtures.sh`'s cases need no git at all, and are parked
    behind `QA_FULL=1` alongside the ones that do — so guards for rules that run on every default
    gate are quieter than the rules they guard.** Split off TD-073, which is resolved: this is the
    half of it that survived the cost fix, and TD-073's own *Re-file fresh if* clause named this row
    in advance — *"only the opt-in parking remains, and it is a different row."*
  - Mitigation *(hypothesis, not a plan)*: the obvious move is a git-free sibling file, and it was
    refused at SPRINT-079 T4/T5 on the grounds that one family belongs in one file. That reason still
    holds and the refusal may still be right. **What changed is the price:** at 3m20s for 38 cases the
    whole harness may now simply be cheap enough to run always-on, which would dissolve the split
    rather than resolve it. Measure before choosing.
  - Evidence: Sprint-080
  - **Revisit-if** the harness is proposed for the always-on set, or a second family-with-history is
    added and inherits the same parking.

- **TD-074** severity: minor | status: open | created: Sprint-079
  - Summary: **`S10.FOURBUCKETS` asserts only that a close reached *none* of the four durable homes,
    which is the weakest claim §10's rule admits.** §10 routes each Retro bucket to a home
    (`CHANGELOG.md` · `TECH-DEBT.md` · `TODO.md` · `docs/LEARNINGS.md`), and the honest check is *every
    bucket that HAD content was routed*. That needs the Retro parsed to know which buckets had content,
    so the shipped check reports which homes the close commit touched and fails only when it touched
    none.
  - Mitigation *(hypothesis, not a plan — re-derive before building on it, L-091)*: the Retro's four
    bucket headings are fixed by the SPRINT template, so "this bucket has content" may be readable
    without natural-language parsing. If so the check strengthens from *reached none* to *reached
    every home whose bucket is non-empty*, with the empty-bucket case still silent.
  - Evidence: Sprint-079
  - Impact: low, and deliberately chosen over the alternative. Demanding all four would fail a
    correct close — a sprint that incurred no debt files no `TD-NNN` — which is the false-positive
    class §2's create-lazily rows raise, and a false positive here is a false negative about the
    contract. The weak check is right until the Retro is parseable; it is filed because *weak by
    ruling* and *weak by oversight* read identically in six months.
  - **Re-file fresh if** the Retro's bucket structure changes shape, which would make the parse either
    trivial or impossible and settle this either way.
  - Evidence: the rule fires on a close that routed nothing at all and stays silent on a close that
    routed to one home — both proven by retained fixtures (`s10-retro-bucket-unrouted` and its
    control). A close that routed Shipped but silently dropped three filed learnings passes today.

- **TD-067** severity: minor | status: open | created: Sprint-076
  - Summary: **`S9.GATESWELLFORMED` accepts any `G<digits>` token while its own message promises
    "want G1 / G2".** The test is `case "$gates" in *[!G0-9,]*)`, which rejects characters *outside*
    `[G0-9,]` and therefore passes `G7`, `G99` and `G0`. A sprint file carrying
    `gates_signed: G7 @ <sha>` is reported as **signed**.
  - Mitigation (hypothesis, not a plan): match the token list against the gates the standard actually
    defines rather than a character class — and re-point the fixture at `G7` once it does, since that
    is the case a reader expects the finding to be about. **Do it as its own change**: it alters what a
    conformant report says about an existing adopter's file, which is a behaviour change and not
    fixture work. Deliberately not folded into T1, whose declared Layers is the audit record.
  - Evidence: Sprint-076

- **TD-068** severity: minor | status: open | created: Sprint-076
  - Summary: **an off-vocabulary tag drops a doc out of the generated knowledge index, silently.**
    `scripts/gen-index.sh` renders a section only for names in a **fixed** vocabulary
    (`TAGS="process docs tooling edit-safety sprint-model"` ·
    `DOMAINS="skills doc-standard governance knowledge sprint-model"`). A doc whose frontmatter carries
    anything else is parsed, entered into the internal entries table, and then **rendered nowhere** —
    no warning, no exit code, nothing in the diff.
  - Mitigation (hypothesis, not a plan — the filer's, written at close): have `gen-index.sh` **warn on
    an unrecognised tag or domain** and exit non-zero, so an author learns at write-time rather than
    never; and publish the vocabulary where a frontmatter author will look — §7's glossary in
    `.claude/CONTEXT.md` is the natural home, since it is already the place canonical terms are fixed.
    Both halves matter: warning alone tells you *something* is wrong, publishing alone still lets a
    typo through.
  - Evidence: Sprint-076

- **TD-072** severity: trivial | status: open | created: Sprint-078
  - Summary: **The §3 ownership footer is now read two ways, and only one of them is spec-derived.**
    SPRINT-078 T3's `assert_S2_R_README` parses the required field labels out of §3's own `<sub>`
    example at runtime, so re-wording §3 moves the check with it (fixture-proven). The older sibling
    `assert_S3_AGENTS` still matches a **hard-coded** pattern,
    `^<sub>.*[Dd]oc owner:.*status:.*</sub>` — the same footer, a different and frozen idea of its
    shape.
  - Mitigation (hypothesis, not a plan): give both rules one spec-derived footer reader; fold the two
    frontmatter parses into one that takes its source as an argument. Both are small and neither
    belongs on a coverage task.
  - Evidence: Sprint-078

- **TD-070** severity: minor | status: open | created: Sprint-077 | updated: Sprint-079
  - Summary: **§2's file tables have FIVE independent parsers (three at filing, five since SPRINT-078), each hard-coding the same column
    offset, and nothing states the contract they share.** `scripts/lib/conformance-engine.sh`
    (`_s2_rows`, `cre = (pfx=="docs/") ? c[6] : c[5]`), `scripts/lib/check-doc-caps.sh`
    (`cap = (pfx=="docs/") ? c[5] : c[4]`) and `evals/run-s2-placement-fixtures.sh`
    (`cre = (pfx=="docs/") ? c[6] : c[5]`) each re-derive §2's rows from scratch. The offset exists
    only because the `docs/` tree carries a `Tier` column the root and `.claude/` tables do not.
  - Mitigation (hypothesis, not a plan — the filer's): extract `scripts/lib/read-spec-files.sh`
    beside the existing `read-spec-rules.sh`, emitting `always|path|legacy|cap` per row, and have all
    three call it. The precedent is already set and working: `read-spec-rules.sh` did exactly this
    for §14's rule tables. The harness is the interesting case — it re-derives *deliberately*, to
    prove the engine is not hard-coding, so it should keep an independent derivation but gain a case
    asserting the two agree on the full row set rather than on `n_req >= 5`.
  - Evidence: Sprint-077 · SPRINT-079 · SPRINT-076 · SPRINT-078

- **TD-061** severity: medium | status: open | created: Sprint-072
  - Summary: **`check-doc-caps.sh` expands §2's `research/<slug>.md` into a non-recursive glob, so any
    file under a `docs/research/` subdirectory is uncapped and unreported.** Probed live at SPRINT-072's
    G2: a file placed at `docs/research/_captest/probe.md` produced **zero** rows from the checker —
    not `OVER-CAP`, not `PASS`, no row at all. Nothing depends on this today because no such
    subdirectory exists, which is precisely why it would be discovered at the worst moment.
  - Impact: this is a **silent false negative in a cap gate**, the failure class L-058 exists to
    prevent, and it is reachable by following the standard's own advice — §6's cap-hit rule says split
    into a tree, and a tree under `docs/research/` is the natural reading. So the documented remedy for
    one finding creates a blind spot for another, and the resulting gate is green. SPRINT-072 avoided
    it only by probing before adopting (L-132). The blast radius is bounded to `docs/research/` today;
    whether other §2 rows with a `<slug>` component share the semantics is **not established** and is
    part of pricing this.
  - Mitigation (**not yet derived**, L-091): "make the glob recursive" is the obvious move and is
    probably not the whole answer. Price at least: whether a `<slug>` path component in §2 is *meant*
    to admit subdirectories at all, or whether the real defect is that §2 does not say (a checker
    change would then encode a rule the standard never stated — L-123's shape) · whether other §2 rows
    are exposed the same way, which is a survey, not an assumption · and whether a file matched by no
    §2 row should report as an explicit **uncovered** row rather than as silence, since silence is what
    made this invisible. Note the interaction: EPIC-004's engine has to resolve §2's path patterns
    anyway, so this may be subsumed rather than fixed in place.
  - Tracker: SPRINT-072 G2 Execution Log (the probe) · `docs/research/conformance/conformance-baseline.md`
    § Findings recorded for later sprints · **L-132** · L-058 · ADR-015 (soft caps report, and cannot
    be grandfathered)
  - **Re-reviewed 2026-08-18 (SPRINT-075 promote, 3 sprints open) — held, trigger unfired.** SPRINT-074
    added no `docs/research/` subdirectory, so the non-recursive glob was never asked a question it
    could get wrong. It did reach `conformance-dispositions.md` correctly, reporting it over the soft
    cap at 163 — evidence the glob works on the flat case, and none either way on the nested one.

- **TD-060** severity: minor | status: open | created: Sprint-071
  - Summary: **nothing checks that a cross-reference inside `spec/STANDARD.md` resolves.** §13 referred
    to `gates_signed:` as living in "§9" while §9 never defined it — a dangling internal pointer that
    survived authoring, review, a full sprint and a green gate, and was found only by a human reading
    the spec as an adopter with no `skills/` access (SPRINT-071 T3). The same exposure applies to every
    `§N` reference in the file, of which there are many, and to references *into* `spec/` from
    `skills/` — 25 name-citations (`STANDARD §N`) whose targets nothing verifies either.
  - Mitigation (**not yet derived**, L-091): the obvious move is "a checker that resolves every `§N`
    against the section headings present in the file", which is probably most of it and is not
    obviously the whole thing. Price at least: whether the check covers **references into `spec/` from
    `skills/`** as well as spec-internal ones (the 25 name-citations are the larger surface, and they
    cross a file boundary) · whether it verifies only that the section *exists* or that it *contains
    the referenced subject*, which is the failure that actually occurred and is far harder to assert ·
    and whether this belongs in `qa-check.sh` or is subsumed by EPIC-004's engine, since a conformance
    tool reading the spec has to resolve its cross-references anyway.
  - Evidence: Sprint-071
  - **Re-reviewed 2026-08-16 (SPRINT-074 promote, 3 sprints open) — held, but the exposure has grown by
    a whole class and the row is re-scoped rather than merely re-parked.** Ledger search first (L-127):
    nothing new checks `§N` resolution, and no vehicle exists. **What changed is the surface.**
    SPRINT-073 T1 added §14 and 13 per-section Conformance tables, introducing a second kind of
    internal reference: **rule ids** (`S13.NOINFER`, `S2.F-CAP`). §14 cites ids, §7's table cites ids in
    its `Restates` column, and §2's new prose cites §14. These are **worse than a dangling section
    pointer in one specific way — they are machine-read.** A conformance finding *names a rule id*, so an
    id that does not resolve produces a finding an adopter cannot trace to any rule, and the spec is the
    artifact they pin. The original row's argument (a reference reads fluently from the source side, so
    review never catches it) applies unchanged and now covers ~100 more references. **Unblock condition
    updated:** any check must resolve **both** `§N` and `S<n>.<KEY>`, and EPIC-004's engine has to
    resolve the ids anyway to name findings — so this is a strong candidate for subsumption rather than
    a standalone checker. Not vehicled into SPRINT-074, which builds the §13 checker.

- **TD-059** severity: minor | status: open | created: Sprint-070
  - Summary: **the worktree-base guard's must-FAIL fixtures are opt-in, so the always-on gate never
    runs them.** `evals/run-worktree-base-fixtures.sh` covers all six of the guard's named findings
    plus a PASS control, and it sits in `eval_harnesses_optin` (behind `QA_FULL=1`) rather than the
    always-on set — correctly, by `qa-check.sh`'s declared rule that cheap-and-git-free stays
    always-on while git-repo-building stays opt-in (SPRINT-043 T1 / TD-016). Costed, not assumed:
    ~1.5s for 3 repos + 2 worktrees on this host.
  - Mitigation (**not yet derived**, L-091): do not reach for "just move it to always-on" — that
    trades a known 1.5s against a rule two sprints old, and the rule exists because throwaway-repo
    harnesses were measurably the slow ones. The question to price first is whether the guard can be
    given a **git-free leg** at all: cases 1–3 (`unresolved` · `missing` · `unreadable`) and the PASS
    control need no history and could be split always-on, leaving only `stale` and `divergent` behind
    the flag. That would put the cheap majority of the coverage on every run. Whether a split harness
    is worth two files is the real trade-off, and it is undecided.
  - Evidence: Sprint-070 · SPRINT-069 · SPRINT-073

- **TD-052** severity: medium | status: open | created: Sprint-062
  - Summary: **Nothing in `evals/` exercises skill *prose*, so a governance rule that lives as
    procedure text ships without the must-FAIL fixture L-058 requires.** SPRINT-062 T2 changed the
    promote doc-aging line to read two sources (§11 retention **+** every §2 cap breach). The change
    was exercised on live failing input — the two research docs with no §11 row surfaced where the
    scan previously read clean — but that is a one-time before/after, not a retained control. Every
    existing harness targets a `scripts/lib/check-*.sh` with a parseable output contract; a checklist
    emitted by a skill has neither an entry point nor an output to assert against.
  - Impact: the exact failure T2 fixed can silently return. A future edit that re-narrows the
    doc-aging line — or an agent that reads the enumeration as the source rather than the routing hint
    it is now labelled — restores a matcher with no consumer, and nothing goes red. This is the
    silent false negative L-058 exists to prevent, in the one category the eval suite cannot reach.
    It generalises beyond this line: **every gate in lean-flow that is procedure rather than script**
    (G1, G2, the promote governance checklist, close's §11 propose→approve) is unguarded the same way.
  - Mitigation (hypothesis, re-derive before building — L-091): a prose-assertion harness that greps
    a SKILL.md for a required clause is the obvious move and is probably **wrong twice over** — it
    would be a substring standing in for a structural claim (L-108, which this very sprint broke three
    times), and it would assert that text *exists* rather than that the procedure *fires*. The honest
    question is whether a procedural gate can be fixtured at all, or whether the category needs a
    different control entirely — a review-time checklist, or accepting the gap and naming it.
  - Tracker: SPRINT-062 T2 · L-058 · L-108 · TD-012 (the fixture-retention leg, still open)
  - **Re-reviewed 2026-08-14 (SPRINT-065 promote, 3 sprints open) — first aging re-review; held, and
    the row got *more* expensive rather than staler.** SPRINT-064 hit this gap twice in one sprint:
    T3's coordinator-owned rule shipped with a traced walkthrough because skill prose has no harness to
    fixture it, and **TD-055** was filed for a second procedural contract with the same missing control
    (`complete` as a reserved run-level event, documented in a checker and not at the point of
    authoring). Two instances in one sprint is the first evidence that this category recurs rather than
    sitting quietly. **The row's own mitigation still stands unbuilt and should stay that way** — its
    text already argues a prose-grep harness would be wrong twice over (a substring standing in for a
    structural claim, asserting text *exists* rather than that a procedure *fires*), and SPRINT-064 T2
    strengthened that: the rule everyone could quote was loaded for all eleven of its sightings and
    reached none, so asserting presence proves nothing about firing. **Unblock condition, stated so the
    next pass is not another hold:** act when a *third* procedural gate is filed with no control, or
    when EPIC-004's spec-driven engine gives procedural rules a machine-readable form to assert against
    — whichever lands first. Do not build a prose-grep harness in the meantime.
  - **Sighting note 2026-08-15 (SPRINT-066 close) — the third-gate trigger did NOT fire; read the
    condition carefully before counting.** ADR-021 and ADR-022 are two more procedural gates and
    neither ships a fixture — but both **name their control at authoring time**: ADR-021 names G2's
    new checklist line as its matcher, and ADR-022 explicitly assigns its must-FAIL leg to
    TASK-208/209's build. "Filed with **no** control" is the trigger, and a control scheduled by name
    is not absent. Recorded so these two are not silently absorbed into the count. Separately,
    SPRINT-066 produced the first *mechanical* control ever applied to a procedural rule — the Spec
    axis briefed with the ruling as comparand caught stale wiring in-session (L-122) — which is a
    candidate shape for this row's eventual cure.
  - **Re-reviewed 2026-08-15 (SPRINT-068 promote, 3 sprints since last re-review) — held, and the
    candidate cure matured into a promoted rule.** SPRINT-067 added two more catches: the revise
    loop's comparand-briefed reviewers found a checker asserting an undocumented format and prose
    referencing an unasserted shape (→ L-123, this row's territory exactly). **L-122 is now promoted**
    (review-scoping.md § Scope every pass): comparand-briefed review + the revise loop is the working
    *procedural* control for prose rules — not the machine-checkable one this row ultimately wants,
    but no longer "no control at all". The third-uncontrolled-gate count stands at zero (ADR-021/022
    both named controls at authoring; L-123 now makes that mandatory). **Unblock condition:**
    unchanged — EPIC-004's spec-driven engine for the machine-checkable half; the procedural half is
    now served.
  - **Re-reviewed 2026-08-16 (SPRINT-071 promote, 3 sprints since last) — held, and SPRINT-070 added
    a fresh instance rather than evidence for a cure.** `spec/STANDARD.md` §13 shipped as a governance
    rule expressed entirely as prose — an adopter's obligation with no machine-checkable control — so
    the row's territory grew by one section in the very sprint that specified the conformance format.
    That is worth recording precisely because it looks like progress: §13 *is* checkable in principle
    (ADR-024 says Attested is checkable from git history alone), but nothing in `evals/` checks that a
    skill or spec section states the rule correctly, which is this row's actual subject. **Unblock
    condition:** unchanged — EPIC-004's engine. Deliberately not vehicled into SPRINT-071: that sprint
    removes rule *duplication* between skills and spec, which changes where a prose rule lives without
    making any of it mechanically asserted.
  - **Re-reviewed 2026-08-16 (SPRINT-073 promote, 3 sprints since last) — held, trigger unchanged.**
    Ledger search before any decision (L-127): `evals/` still contains no harness whose subject is
    skill *prose*, and the two nearest things (`run-system-verify-fixtures.sh` and `qa-check.sh`'s
    headless park-record cue checks) assert a checker's output or a grep-able cue, never a procedure's
    behaviour — so the gap is unchanged in kind, not merely unaddressed. Unblock condition unchanged:
    EPIC-004's engine. SPRINT-073 edits `spec/STANDARD.md`, not skill prose, so it neither vehicles
    this row nor widens it.
- **TD-047** severity: minor | status: open | created: Sprint-057
  - Summary: `night-run.md` is **414 lines** and carries five Parts plus a pre-flight checklist that
    now runs to a dozen items, several of them multi-paragraph. It has no cap: DOCS_Guide §2 does not
    cover `skills/**/references/`, and ADR-006 explicitly leaves reference files uncounted so that
    depth can live outside a `SKILL.md`.
  - Mitigation (**not yet derived**, L-091): the obvious move is a split, as `night-run-checks.md`
    already did once. **Re-derive before doing it**: that split is precisely what let the probe
    mechanism sit deferred and unfiled for four sprints (SPRINT-057 T1), so splitting again without a
    mechanism that fires is how the next item gets lost. A cheaper alternative worth pricing first:
    order the checklist so the four total-loss items come first and say so, leaving the rest as
    context that can be skimmed. Do not act on the line count alone — measure which items a real
    pre-flight actually skips.
  - Evidence: Sprint-057
  - **Re-reviewed 2026-08-10 (SPRINT-061 promote, 4 sprints open) — held, trigger unchanged.** The
    trigger is a measurement of *which pre-flight items get skipped*, and no night run has been
    launched since SPRINT-057 — SPRINT-060's run mode was ruled interactive at G2 (L-111), so the
    checklist has not been read under the conditions this row is about. Nothing to measure yet is a
    different state from measured-and-fine; the row waits on a run, not on a sprint count.
  - **Re-reviewed 2026-08-14 (SPRINT-064 promote, 7 sprints open) — held, trigger unchanged.** SPRINT-063
    ruled two caps (ADR-019, ADR-020) without this file's exemption ever coming into question: it is a
    skill reference, uncounted by ADR-006, so the cap conversation those ADRs opened does not reach it.
    The concern stays navigational, not mechanical. **Unblock condition:** a reader or a run demonstrably
    failing to find a Part it needed — never line count alone, which is what ADR-006 already settled.
  - **Re-reviewed 2026-08-15 (SPRINT-067 promote, 3 sprints since last) — held, and the file grew
    again.** SPRINT-066 added two boundary-table rows to Part 0 and a retry-line paragraph to Part 4
    (ADR-022), and SPRINT-067 T1/T2 will add the system-verify verdict and evidence lines to Part 4 —
    all load-bearing, none skippable, which is this row's trend continuing rather than its trigger
    firing. Still no night run since SPRINT-057, so the read-under-pressure condition remains
    unmeasured. **Unblock condition:** unchanged — and the next actual night-run pre-flight should
    note which items it skims, which is one line of observation for free.
  - **Re-reviewed 2026-08-16 (SPRINT-070 promote, 3 sprints since last) — held, trigger unfired and
    unfireable so far.** The trigger is a measurement of *which pre-flight items a real run skips*, and
    no unattended run has been launched since SPRINT-057 — SPRINT-069 was attended end to end, its
    dispatch decisions taken at an interactive G2. Nothing to measure is still a different state from
    measured-and-fine, and the row waits on a run, not a sprint count. Adjacent and worth recording:
    SPRINT-069's dispatch produced TD-054's mechanism, which will change what the pre-flight checklist
    *should* say (a base-ref assertion), so acting on length before TASK-217 lands would edit a
    checklist that is about to gain an item. **Unblock condition:** unchanged — a real run, or a reader
    demonstrably skipping an item.
  - **Re-reviewed 2026-08-16 (SPRINT-073 promote, 3 sprints since last) — held, but the block is
    discharged and the row is now merely unscheduled.** Ledger search before any decision (L-127):
    this row deferred to whatever would change what the pre-flight checklist *should say*, naming a
    base-ref assertion — and **TD-054's cure shipped at SPRINT-070 T2**, with `dispatch.md` gaining
    the worktree-base guard. So the stated dependency no longer holds. It is still not vehicled, and
    SPRINT-073 (spec annotation, all HITL, no night run) is the wrong sprint for it. Recorded
    explicitly so the next reviewer starts from *"unblocked but unscheduled"* rather than re-deriving
    a block that has already lifted.

- **TD-295** severity: trivial | status: open | created: Sprint-163 (close; system verify)
  - Summary: **`gate-remote.ts`'s local bundle step was denied in the default temp directory, cause unknown.** Two consecutive runs failed
    with `cannot create … lf-gate-<sha>-<pid>.bundle: Permission denied`, after two earlier runs that day had passed. The same `git bundle
    create` by hand in that directory worked, and the wrapper passed with `TMP`, `TEMP` and `TMPDIR` set to a scratch directory for one run.
  - Mitigation: scope the temp directory to the one invocation when it recurs; look for the cause only on a repeat.
  - Evidence: Sprint-163
- **TD-297** severity: trivial | status: open | created: Sprint-164 (close; T3 proof)
  - Summary: **The bug template has no `## Assumes` heading, though `/triage` and the template's own `Negative:` line name it.** Agents add the
    section when a bug stays `needs-info`, so the `open:` line still lands where the skill says.
  - Evidence: Sprint-164

- **TD-296** severity: minor | status: open | created: Sprint-164 (T1 after-run)
  - Summary: **`migrate`'s report labels do not cover two cases.** A topic left unasked because the owner kept its file untouched fits no label,
    and the run's report said so. A Standards answer mixing a standard with checks and one without has no named label either.
  - Mitigation: name both labels when a real migrate hits one; no run planned.
  - Evidence: Sprint-164
- **TD-299** severity: minor | status: open | created: Sprint-165 (promote)
  - Summary: **Promote's §11 scan of closed task files is done by hand, and one reported nothing due while files were overdue.** SPRINT-164's promote said "nothing due"; SPRINT-165's found 26 due, 25 of them old enough at SPRINT-164. A citation that lapsed in between could explain some; that was not checked.
  - Mitigation: derive the list at each promote, by the live-citation rule in STANDARD §11, as the SPRINT-165 scan did. A checker needs an ADR-053 reason; one sighting is not one.
  - Evidence: Sprint-165 · d0a9752a · SPRINT-169 · SPRINT-163
- **TD-300** severity: minor | status: open | created: Sprint-165 (T1 review)
  - Summary: **`/handoff` step 2's resume path has no run.** Codex round 1 found a resumed side stub could stay `live`, and `750963c0` fixed the text. The proof ran on `8d099eda`, before the fix, and covered first handoffs only.
  - Mitigation: run it the next time a real side handoff is resumed; no run planned.
  - Evidence: Sprint-165
- **TD-304** severity: minor | status: open | created: Sprint-170 (close)
  - Summary: **The row 7 watcher's `--exclude` accepts only the `agent-` prefixed worker id.** Given a bare id it excluded nothing, the coordinator relaunched it, and that retry cost 0.033 USD of the 0.120 USD overhead that failed S23's 0.10 limit. The script lives on `trial/epic-024-row7` (f5cf1963) and the row is a no-go, so nothing on `main` carries it.
  - Mitigation: if row 7 is retried, accept the bare id or print the accepted form on a miss. Re-derive from the transcripts first; one run is one sighting.
  - Evidence: Sprint-170
  - Impact: low; only matters if row 7 is retried. Overhead was the only failed bar, so this is part of the cost, not the cause.
- **TD-305** severity: medium | status: open | created: Sprint-170 (close)
  - Summary: **Cross-process resume of a worker is unreliable on Claude Code 2.1.319, and its cause is not found.** A forked session fails with "No transcript found for agent ID"; a plain `--resume` worked in a probe and opened a new session in real pairs, although the worker's transcript sat in the build session's `subagents/` folder. Restoring the original folder did not help.
  - Evidence: SPRINT-170 Log, "T3 M0 probes" and "arm A moves in-process"; TASK-633 § Results; L-302.
  - Impact: medium for trials and any design that resumes a worker from a later process; none for in-process `SendMessage`, which worked every time. It cost row 5 its counterbalanced order and a redesign.
  - Mitigation: hypothesis only: the worker lookup keys on something that a new process or session id changes. Re-check on the next CLI version before any new resume trial (TASK-645), and keep the rule "resume in-process, else hand a fresh worker the context" (TASK-639) until then.
- **TD-306** severity: minor | status: open | created: Sprint-170 (close)
  - Summary: **In-session subagents leave no transcript, so their cost cannot be measured and SPRINT-170 carries an estimate.** The G2 workers (builder checks, recon) are booked at about 3.5 USD of the 31.4 USD; the rest of the figure is measured from `total_cost_usd` and `session-cost.ts`. Codex runs are recorded as tokens, outside the cap.
  - Mitigation: run G2 workers as headless sessions with a session id when their cost matters, or book a per-worker figure from the parent's usage. Not needed until a bar sits within that margin.
  - Evidence: Sprint-170
- **TD-307** severity: minor | status: open | created: Sprint-171 (close gate)
  - Summary: **A commit whose subject names no task cannot be attributed after the fact, so `layers observed` fails it for good.** SPRINT-171's `7407e49c` (`fix(trials): …`, the T6-era `agent-cost.ts` fix) belongs to T1, which owns `scripts/trials/`. `attribute()` reads only the commit's own subject and `Task:` trailer, so the only cure is a history rewrite that churns every later SHA the Log and the kit's records cite.
  - Mitigation: harness and kit fixes made during a task go under the task that owns the path (`sprint(N) Tn:`). An attribution-override record that the checker reads (a Log line naming sha → Tn) would cure it without a rewrite. That is new governance machinery, admitted only with a second sighting.
  - Evidence: Sprint-171 · da6c4dbd
- **TD-308** severity: medium | status: open | created: Sprint-171 (T5 review)
  - Summary: **The trial replication protocol (D17) leaves five rules open that a designer could use to let noise buy a verdict.** (1) "Void" has no test fixed before metrics are read, and the replacement cap is per run in D16 but per arm in T6's ruling. (2) There is no general stop once 3 valid runs per arm becomes unreachable (ruled for T6 only). (3) Whether time is raw or gap-adjusted is not frozen up front. (4) It is unclear whether D17's 3 per arm overrides D4's n = 1 per seed. (5) "Hard bar" at n = 1 is undefined, though the signed design uses the phrase.
  - Evidence: SPRINT-171 Log, T5 review entry (scoped Sonnet reviewer, one bounded retry fixed the dropped "in both runs" screen-out condition, the margin scope and the rounding); owner popup "Carry as one TD row (Recommended)".
  - Impact: medium for the next paid trial, none until one is designed. Each item is a new rule, not drift, because the note matches the signed design there.
  - Mitigation: settle all five at the next trial's G2, before any spend, and amend `docs/research/trial-replication-protocol.md` and D17 with the rulings.
- **TD-309** severity: minor | status: open | created: Sprint-171 (close)
  - Summary: **The trial harness carries four review gaps from T1, and two timeouts seen in T6.** Most `merge-oracle` sub-checks have no must-FAIL fixture; the stream checker's built-in FAIL paths and operators are untested; the in-tree `.scratch` stays; three `test/trials/` tests time out at bun's 5000 ms default on a memory-starved host (29/0 at `--timeout 60000`). The T6 kit's post-run snapshot timed out (`ETIMEDOUT`) after every merger run.
  - Mitigation: add must-FAIL fixtures per oracle sub-check and per stream-checker operator; set an explicit timeout on the slow `test/trials/` cases; give the snapshot step the same timeout as the audit.
  - Evidence: Sprint-171
- **TD-310** severity: minor | status: open | created: Sprint-173 (close)
  - Summary: **Cutting `run-workflow-command-fixtures.ts` (H51) removed the live-case floors for `evals/gate-remote.test.ts` (38) and `evals/merge-check.test.ts` (22).** The gate's `bun test` stage needs only one live test across the whole suite, so either file can vanish or lose cases unseen.
  - Mitigation: none proposed; a per-file floor in `scripts/gate-remote.ts` would be new governance machinery under ADR-053, so it waits for a measured miss.
  - Evidence: Sprint-173
- **TD-311** severity: minor | status: open | created: Sprint-173 (close)
  - Summary: **Prose density (no line over 400 characters) is a manual check since G0268 left the gate and merge-check.** In SPRINT-173 three Execution Log lines over 400 landed unnoticed, and both shipped SKILL.md files sit at their 140-line cap, which invites squeezing.
  - Mitigation: count lines over 400 at EPIC-025's measuring sprint (Sprint B); restore a leg only if the count grows.
  - Evidence: Sprint-173
- **TD-312** severity: minor | status: open | created: Sprint-174 (close retro)
  - Summary: **`.claude/CONTEXT.md` sits at its 150-line hard cap with no headroom.** SPRINT-174's two cross-model lines only fit because a blank line under "Built-in leverage" was removed.
  - Mitigation: the periodic dedup pass CLAUDE.md already names (prose that duplicates CLAUDE.md or the README becomes a pointer), run at a promote doc-aging pass.
  - Evidence: Sprint-174 · da8ab049
- **TD-313** severity: minor | status: open | created: Sprint-174 (close retro)
  - Summary: **The G2 design gate in `skills/orchestrator/SKILL.md` names no cross-model route.** A cold reader reaches it only through `review-scoping.md` § Draft reviews. SKILL.md is at its 140-line cap, so the pointer was left out.
  - Mitigation: a one-clause pointer at the G2 step once SKILL.md has room, or by trading it for a line already there.
  - Evidence: Sprint-174
  - Impact: low. A host with the opt-in on can run a G2 design review without the route unless it reads the reference first.
- **TD-314** severity: minor | status: open | created: Sprint-174 (close retro)
  - Summary: **`review-scoping.md` has no rule for a prose-only change on two points.** Which search hits count as "pinning tests" when harnesses only mention the file name, and what the Spec comparand is when no mechanical rung exists.
  - Mitigation: add one line per point to the scoping ladder; no new check is needed.
  - Evidence: Sprint-174
- **TD-316** severity: minor | status: open | created: Sprint-178 (close retro)
  - Summary: **`evals/epic-archive-differential.test.ts` fails on this Windows host and passes off-host.** The case "check-epic-archive.ts matches check-epic-archive.sh (differential parity) > identical exit code + stdout" on fixture `epic-state/r-nonmember-attrib` fails locally at line 77:24 (`bun test` 637 pass, 1 fail), while the off-host gate is green at `99f85bb6` and `e5236150` (638 pass, 0 fail). The `.ts` and `.sh` checkers differ in output on this host only; the cause is not investigated. TD-242 is a different host difference (harness PASS count).
  - Mitigation: diff the two checkers' stdout on that fixture on this host and name the difference; fix the `.ts` or make the case host-aware.
  - Evidence: Sprint-178
- **TD-320** severity: minor | status: open | created: Sprint-184 (close retro)
  - Summary: **The Layers checks disagree on a member cancelled before any build.** `check-layers-observed.ts` flags the cancelled task's never-created evidence folder as a token that matches nothing, while `check-layers-completeness.ts` still reads the frozen Done-when naming files in it; the only route that passed both moved them to `Cites:`. The review-depth half is fixed by TASK-726: a cancelled member with no attributed commit owes no review line.
  - Mitigation: have the Layers checks skip, or read alike, a member in `cancel/` with no commit attributed to its task. A hypothesis, not a plan; re-derive before building on it. A defect fix of existing checkers, unfrozen under ADR-053.
  - Evidence: Sprint-184 · 3aacd3eb. Review-depth sightings (closed by TASK-726): SPRINT-184 T9 and SPRINT-190 T1 (was TD-329; system verify on 2b629b12 failed `review-depth-*-absent` before any build).
- **TD-321** severity: minor | status: open | created: 2026-11-21 (intake, no sprint)
  - Summary: **The intake draft check for TASK-694..698 ran as an improvised Codex debate, not the shipped cross-model route.** The coordinator wrote its own `AGREE / DISAGREE` brief with no altitude line, no `--model`, no read/not-read statements, ran it in the background, and went to round 3 on the owner's "discuss until each other agree". Rounds 2 and 3 again found issues in the coordinator's own fixes (8 → 6 → 4 findings, about 318k Codex tokens for 3 rounds), the pattern the two-round stop rule exists to stop. The owner flagged it ("why still amateur with this", citing claudex-loop).
  - Mitigation: the route is reachable only in two hops (decomposer step 6 → `review-scoping.md` § Draft reviews → `cross-model-route.md`), and no line says what to do when the owner asks for more rounds than the cap. Candidate: name `cross-model-route.md` § The review brief directly at the intake draft check, and state that "until agree" means agreement inside the stop rule, with the conflict surfaced to the owner. A hypothesis, not a plan; re-derive before building on it. Skill prose, unfrozen under ADR-053. TASK-697's audit may mark this "covered by".
  - Evidence: this session's scratchpad briefs and verdicts (debate-r1..r3); `docs/research/claudex-loop-delta.md`; `skills/orchestrator/references/cross-model-route.md` § Rounds and record
- **TD-322** severity: trivial | status: open | created: Sprint-185 (close retro)
  - Summary: **`RESEARCH.md.template`'s footer says "≤120 soft" while STANDARD §2 sets the research cap at 130.** Found by TASK-697's audit (out of its scope).
  - Mitigation: point the footer at STANDARD §2 instead of restating the figure. A template line fix, unfrozen under ADR-053.
  - Evidence: Sprint-185 · `docs/research/loop-audit-2026-11.md`
- **TD-323** severity: minor | status: open | created: Sprint-185 (close retro)
  - Summary: **A headless overnight run on this Windows host could not write its `/handoff` temp doc.** Under `--permission-mode dontAsk`, Write to `C:\Users\HYPEAM~1\AppData\Local\Temp\…` was denied twice, once even with `--add-dir` on that short-name path. It landed only when the child's TEMP/TMP and `--add-dir` used the long path (`C:\Users\HYPE AMD\…`). The Log digest kept the questions, as designed, but no handoff doc or live stub was written.
  - Mitigation: `night-run.md` Part 1's exit-path allowlist item could name the resolved long temp path (or a `Write(...)` rule for it) and say that an 8.3 short name does not match. A hypothesis, not a plan; re-derive before building on it.
  - Evidence: Sprint-185 · T5 proof runs c+d+f and d (8c3711e8)
- **TD-324** severity: minor | status: open | created: Sprint-185 (close retro)
  - Summary: **`/lean-doc-generator migrate` built a profile question with a single option.** The `checks:` question for an adopted standard offered only "Not decided yet", so the popup was rejected before the owner saw it, and the session wrote `checks: not decided yet (owner, migrate)` with no owner pick.
  - Mitigation: when a question would have one option, state that path as a note instead of a popup, or give it a real second option (name a check). A hypothesis, not a plan. Skill prose, unfrozen under ADR-053.
  - Evidence: Sprint-185 · T2 proof session 1 in workdoo
- **TD-325** severity: minor | status: open | created: Sprint-185 (close retro)
  - Summary: **`migrate`'s backup check asked the owner to make the tree clean without showing the git commands.** The owner answered in free text ("where the syntax give me"), then rejected the re-check popup ("where ? i dont see"), and the session had to print the commands as plain text.
  - Mitigation: put the exact commands in the message before the popup, or in its question. A hypothesis, not a plan. Skill prose, unfrozen under ADR-053.
  - Evidence: Sprint-185 · T2 proof session 1 in workdoo
- **TD-326** severity: minor | status: open | created: Sprint-186 (close retro)
  - Summary: **`session-cost.ts` cannot price an attended session that has no cost row.** SPRINT-186's two owner-run P2 sessions wrote none, even after they stopped, so the script reported "no session with a cost row", and the spend had to be estimated by hand from transcript tokens. For short single-model headless runs it also left main-thread USD unfitted.
  - Mitigation: fall back to per-model token rates (fitted from other sessions' rows, or stated) when a session has no cost row, and label the figure an estimate. A hypothesis, not a plan.
  - Evidence: Sprint-186 · T5 P2 runs in workdoo; L-333
- **TD-327** severity: minor | status: open | created: Sprint-188 (close retro)
  - Summary: **GUIDE.md repeats the template count (34 core + 2 non-core = 36), and no check reads it.** The count check reads CLAUDE.md, overview.md and README.md; the copy that moved to GUIDE.md's repo layout can drift unseen, as SECURITY.md's skill count once did (TASK-509).
  - Mitigation: point one of the count check's README lines at GUIDE.md as well, or drop the number from GUIDE.md's tree. A hypothesis, not a plan.
  - Evidence: Sprint-188 · system verify FAIL on 10729fb5, fixed in b4247dbd
- **TD-328** severity: low | status: resolved → TASK-731 | created: Sprint-189 (T2 timed run)
  - Summary: **On a repo with no lean-flow docs, `/orchestrator quick` built untracked instead of running intake first.** v2.29.0's session offered "Untracked quick one-off" vs "/task-decomposer first" inside its G1 popup and recorded G1 in the commit message; the skill's intake routing says an untracked task goes to `/task-decomposer` first, and the README (TASK-710) documents that path (approve, a TASK file, Build it now). Doc and behaviour can diverge.
  - Mitigation: owner ruling at T4's G2: document the untracked one-off for a repo with no docs/work, or keep intake and tighten the routing wording. A hypothesis, not a plan.
  - Evidence: docs/work/evidence/TASK-711/run-1.md F1
- **TD-329** severity: low | status: resolved → merged into TD-320 | created: Sprint-190 (close retro)
  - Summary: **`check-review-depth.sh` has no cancelled-member exemption.** A task cancelled before any build keeps the `consequence ·` line it got at G2, so system verify fails `review-depth-*-absent` until a hand-written `review · Tn · not-built` line is appended. Seen twice: SPRINT-184 T9 and SPRINT-190 T1.
  - Mitigation: let the check skip a member that sits in `docs/work/cancel/`, or keep the not-built line as the documented record. A hypothesis, not a plan.
  - Evidence: SPRINT-190 Log, system verify on 2b629b12 (QA-CHECK 241/3)
  - Merged 2026-12-12 (triage, Codex audit): the same cancelled-member gap as TD-320. Its sighting was moved there.

- **TD-330** severity: minor | status: open | created: Sprint-191 (close retro)
  - Summary: **`check-prose-density.ts .` reports 8 FAILs on files the gate passes.** Run on the repo root it fails five research
    notes and three skills (flow, prime, task-decomposer) that SPRINT-191's gate runs reported green. The gate reaches the checker
    through check-doc-caps' import rather than a repo-root run, so the two invocations judge different populations, and nobody has
    said which is authoritative or whether the eight are real.
  - Mitigation: name the gate's invocation as the authority, and either fix the eight or record why the root mode differs. A hypothesis.
  - Evidence: SPRINT-191 T3 prose-density checks (Execution Log, T3 progress). Seen again at SPRINT-193 T6: the L-255 merge took
    `.claude/CLAUDE.md`'s spec-only line to 462 characters and the gate's density run passed it; split in 66a51f41.

- **TD-331** severity: minor | status: open | created: Sprint-191 (close retro)
  - Summary: **`record-line precheck` and `check-corpus-refs.ts` carry accepted review Lows.** No fixture covers the sibling-sprint
    skip; the module parses CRLF corpus docs and splits refs on Unicode spaces where the old shell leg skipped them; the glob
    fallback orders flat docs before topic folders. Each can only add findings or reorder a message, never hide one.
  - Mitigation: a sibling-skip fixture, and a CRLF corpus case in the locale harness. A hypothesis.
  - Evidence: SPRINT-191 T5 scoped review and re-review (Execution Log, T5 progress)

- **TD-332** severity: minor | status: open | created: Sprint-193 (close retro)
  - Summary: **The staged-snapshot precheck carries three accepted review Lows.** No fixture covers a staged delete, a staged rename
    or a CRLF file in the snapshot; `corpusRefs` runs `git ls-files` inside the snapshot, so a TMPDIR inside a work tree or an
    ambient `GIT_DIR` changes what it reads; the temporary root survives a SIGINT.
  - Mitigation: the three snapshot fixtures, the corpus read pinned to the real repository, and cleanup on a signal. A hypothesis.
  - Evidence: SPRINT-193 T1 scoped review (Execution Log, T1 progress)

- **TD-333** severity: minor | status: open | created: Sprint-193 (close retro)
  - Summary: **`check-review-depth.sh` copies commit attribution by hand.** Its shell `attribute()` mirrors the one in
    `check-layers-observed.ts` and can drift from it; a miscased class value fails under the downgrade finding's name, not its own.
  - Mitigation: one attribution both checks call, or a parity fixture; a separate finding name for a miscased class. A hypothesis.
  - Evidence: SPRINT-193 T2 scoped review R2 (Execution Log, T2 progress)

- **TD-334** severity: trivial | status: open | created: Sprint-193 (close retro)
  - Summary: **`tick-box.ts`'s `\.md` sits in a template literal**, so the escape is lost and the dot matches any character (older
    than SPRINT-193). The header's exit-code comment does not name the new zero-or-several refusal.
  - Mitigation: escape the dot for the RegExp and add the refusal to the header comment. A hypothesis.
  - Evidence: SPRINT-193 T3 scoped review (Execution Log, T3 progress)

- **TD-335** severity: trivial | status: open | created: Sprint-193 (close retro)
  - Summary: **L-111, L-142 and L-143 are collapsed to a heading with no pointer line.** Each heading carries `[status: promoted]`
    and a `→ promoted:` target, but none has a `- **L-NNN → promoted: …** · disposition:` line, so the pointer-line census counts
    138 promotions against the header census's 141 (SPRINT-193 promote).
  - Mitigation: give each a pointer line with its disposition, read from the commit that collapsed it. A hypothesis.
  - Evidence: SPRINT-193 promote entry (Execution Log, census after the rulings)

- **TD-336** severity: minor | status: open | created: Sprint-195 (close retro)
  - Summary: **`check-epic-archive.ts matches check-epic-archive.sh (differential parity)` fails on this Windows host and passes
    on Linux.** `bun test` on main gave 670 pass, 1 fail (fixture `evals/fixtures/epic-state/r-nonmember-attrib`) during T6,
    while the off-host gate on b2cf412b gave 672 pass, 0 fail.
  - Mitigation: diff the two checkers' stdout on that fixture on Windows; suspect line endings or path separators. A hypothesis.
  - Evidence: SPRINT-195 Execution Log, T6 and system-verify entries

- **TD-337** severity: trivial | status: open | created: Sprint-195 (close retro)
  - Summary: **`examples/second-session/TRY-IT.md` still marks DeepSeek Harness and Deep Code CLI "unconfirmed pending
    TASK-744"** after TASK-744 closed; INSTALL now says "no installable release found" and "unverified".
  - Mitigation: reword both lines to match INSTALL when TASK-746 observes those hosts.
  - Evidence: SPRINT-195 T8 (INSTALL § Host status)
