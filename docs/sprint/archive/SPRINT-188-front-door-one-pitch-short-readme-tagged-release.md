---
sprint: 188
slug: front-door-one-pitch-short-readme-tagged-release
epic: EPIC-027
owner: Maintainer
last_updated: 2026-12-01
status: closed
plan_commit: e3d8026a
gates_signed: G1,G2 @ abf0e742
close_commit: 09f0155d
update_trigger: sprint execute/close events
---

# SPRINT-188 — Front Door: One Pitch, a Short README and a Tagged Release

> **Theme:** EPIC-027's first condition. An outside developer meets lean-flow on GitHub, in a manifest or on the README's
> first screen; today each says something different, the README runs 618 lines before it ends, and no release is tagged.
> This sprint gives all of them one benefit sentence, cuts the README to a front door, and tags the current release.

## Scope

**In:** TASK-707, TASK-708 and TASK-709: one owner-chosen sentence in the README, the four manifests and the GitHub About, with topics · the README cut to about 200 lines with the 2026-12-01 contradictions fixed · v2.29.0 tagged with a GitHub release, and a tag step in the MINOR routine.
**Out (deferred):** EPIC-027's short path, slim install and outside trials · a version bump or MINOR (D1) · tags for v2.1–v2.28 · a homepage (owner ruling: empty) · translated READMEs

## Members

- docs/work/todo/TASK-707-decide-one-benefit-sentence-and-use-it-everywhere.md
- docs/work/todo/TASK-708-cut-the-readme-to-a-200-line-front-door.md
- docs/work/todo/TASK-709-tag-v2-29-0-and-tag-every-minor-after.md

## Plan

### T1 — Decide one benefit sentence and put it everywhere an adopter first meets lean-flow `[size: S · risk: low · class: decision · HITL · J2]`
Layers: `README.md` · `.claude-plugin/plugin.json` · `.claude-plugin/marketplace.json` · `.codex-plugin/plugin.json` · `.kimi-plugin/plugin.json`
Depends-on: none
Cites: TASK-707 · `docs/epic/EPIC-027-first-hour-for-an-outside-developer.md`
The About, the manifests and the README hero each describe lean-flow differently, and none leads with a benefit. The GitHub About and topics change through `gh repo edit` (public; the owner approves at G2).

**Acceptance:** one owner-chosen sentence opens the README and is every manifest description and the GitHub About.

### T2 — Cut the README to a front door of about 200 lines `[size: M · risk: med · class: execution · HITL · J2]`
Layers: `README.md` · `GUIDE.md` · `.claude/CONTEXT.md` · `docs/deployment/deployment-guide.md` · `docs/work/evidence/TASK-708/`
Depends-on: T1
Cites: TASK-708 · `INSTALL.md`
The README is 618 lines with Quickstart at line 119. `Depends-on: T1` is logical (it opens with T1's sentence) and a shared-file sequence on `README.md`. `docs/` is a placeholder until G2 names each moved section's destination; the unused breadth is pruned by a logged correction.

**Acceptance:** a first-time reader sees the sentence and the install prompt without scrolling, and nothing an adopter needs is lost.

### T3 — Tag v2.29.0 with a GitHub release and make tagging part of every MINOR `[size: S · risk: low · class: execution · HITL · J2]`
Layers: `docs/deployment/deployment-guide.md` · `docs/deployment/rollback-guide.md`
Depends-on: none
Cites: TASK-709 · `CHANGELOG.md` · `.claude-plugin/plugin.json`
The only tag is v2.0.0-rc.1. The tag and the GitHub release are public writes the owner approves at G2.

**Acceptance:** v2.29.0 is tagged on GitHub with a release, and the MINOR routine says to tag every release from now on.

## Owner-action checklist

- [ ] Approve each public GitHub write at G2: the About and topics (T1), the tag and release (T3), and the README push (T2's screenshot needs it on GitHub).

## Decisions (pre-locked)

- **D1** — Waves: W1 T1, T3 (disjoint files) · W2 T2 (after T1, shared `README.md`). Every blocker joins, so no state change.
- **D2** — CHANGELOG [Unreleased] is coordinator-written at close; no task bumps a version (EPIC-027 D1).

## Assumptions

- **A1** — `.claude/CONTEXT.md` sits at 150 of its 150-line cap and is not in any task's Layers; if a moved README section is meant for it, that is a G2 ruling with a matching cut. *Confirm: T2's G2.*

## Execution Log

> **Lives in its own file** — [`logs/SPRINT-188-front-door-one-pitch-short-readme-tagged-release.md`](logs/SPRINT-188-front-door-one-pitch-short-readme-tagged-release.md),
> created at promote, its first entry the `promote` / `plan locked` record. Append there, never here.

## Files Changed

| File | Task | Change (WHY) | Risk | Test |
|------|------|--------------|------|------|
| `README.md` | T1 | the first prose line is the benefit sentence | Low | grep · Codex R1 CLEAR |
| `.claude-plugin/plugin.json` · `.claude-plugin/marketplace.json` · `.codex-plugin/plugin.json` · `.kimi-plugin/plugin.json` | T1 | `description` is the benefit sentence | Low | JSON parse · lockstep PASS |
| `docs/deployment/deployment-guide.md` · `docs/deployment/rollback-guide.md` | T3 | a tag-and-release step for every MINOR; the no-tags claims removed | Low | grep · Codex R1 CLEAR |
| `README.md` | T2 | a 167-line front door: sentence and Quickstart on the first screen, contradictions fixed | Med | Codex R2 CLEAR · fresh reader · screenshot |
| `GUIDE.md` | T2 | new: the seven moved sections, verbatim | Low | line-by-line move check |
| `.claude/CONTEXT.md` · `docs/deployment/deployment-guide.md` | T2 | the loop-diagram pointers follow it to GUIDE.md | Low | caps rc 0 |
| `docs/work/evidence/TASK-708/` | T2 | fresh-reader answer and the 1280×800 screenshot | Low | — |

## Retro

**Retrieval check** — yes. The README cut relied on the claim that only two gate checks read README.md, taken from `qa-check.sh` alone; `scripts/lib/check-count-claims.sh` also reads it, and system verify failed tmpl-core and tmpl-total. The durable rule "Ticking a box with only part of the checks that read the touched file" (L-251) already covers this → L-251 count 4.

**Cost** — inline in one session, coordinator plus two Sonnet sub-agents (builder check ~70k tokens; the fresh reader ~53k). Codex: 1 round each on T1 and T3, 2 on T2. Off-host gate twice (one FAIL, one green). No paid headless runs. Per unit delivered: 3 members, 13 of 13 boxes, EPIC-027 condition 1 of 4.

**Worked**
- The builder check found STANDARD's README footnote ("don't truncate to hit a line count") before the build; reading it as guidance that endorses moving detail into linked docs settled it in one owner ruling.
- A line-by-line move check (212 of 212 moved lines present in GUIDE.md) made "verbatim" a measured fact, not a claim.
- The 1280×800 screenshot caught what source line numbers could not: the prompt was cut at the window edge.

**Friction**
- The README-reader census missed a check outside `qa-check.sh` (above); the gate caught it at system verify, after the push.
- Codex R1 on T2 found the shortened `/humanizer` row had dropped three capabilities; compressing a table row is a content change, not formatting.
- GUIDE.md now repeats the template count that no check reads → TD-327.

**Pattern candidate**
- L-251 reaches count 4; it is already a durable rule, so the open question for the next promote is placement: the census of a file's readers missed `scripts/lib/`.
