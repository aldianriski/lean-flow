---
owner: Maintainer
last_updated: 2026-12-02
update_trigger: Skill/component added, the loop changed, or an integration point changed
status: current
---

# lean-flow — Architecture

> **Style:** a Claude Code **plugin** — a skill library + one conductor. Not a layered application;
> the "architecture" is how the skills *compose* into a loop. Curated, not copied (ADR-001).

## Stack
- A Claude Code plugin: `skills/*/SKILL.md` auto-discovered at root, one manifest per host (`.claude-plugin/` · `.codex-plugin/`) — seen in `.claude-plugin/plugin.json`
- Maintainer tooling is TypeScript on Bun with no build step; the conformance engine stays shell (ADR-051) — seen in `bunfig.toml`, `scripts/lib/conformance-engine.sh`
- Checks read their figures from the versioned standard at run time — seen in `spec/STANDARD.md`, `scripts/lib/check-doc-caps.ts`

## Composition rule

- **Stage-skills are standalone** — each completes its own job when invoked cold. Cross-references between them are routing/handoff *suggestions* (`→ /X`), never requirements (ADR-005).
- **`/flow` is the only component allowed to depend on the others** — it *sequences* the loop (calling each standalone skill), never re-implements a stage. À la carte **or** conducted.
- **The only inherent ordering** is the sprint lifecycle: `promote → execute → close`.

## Directory structure

```
spec/             STANDARD.md (the LEAN DOCUMENTATION STANDARD, v0.18.2) · CHANGELOG.md
                                versioned independently of plugin.json — the SSOT (ADR-023)
.claude-plugin/   plugin.json · marketplace.json        (lockstep versions)
packs/            CONTRACT.md · <family>.md · examples/ — workflow packs any agent follows alone (ADR-055)
examples/         second-session/ — a disposable orders project for trying the handoff loop
skills/           16 skills (auto-discovered at root)
  flow/                                                  opt-in conductor
  prime/ lean-doc-generator/ orchestrator/ task-decomposer/ triage/
  prototype/ tdd/ diagnose/ refactor-advisor/ release-patch/ handoff/ insights/   12 stage-skills
  council/                                               opt-in agent decision aid
  humanizer/                                             writing utility: rewrite AI-sounding prose
  diagram/                                               drawing utility: Mermaid + per-id evidence table
  <skill>/references/   on-demand depth — uncounted by the SKILL.md cap (ADR-006):
    tdd/references/testability.md                 what to mock · design-for-testability · refactor candidates
    diagnose/references/feedback-loops.md         10 ways to build a loop · determinism · perf
    task-decomposer/references/prd-and-slices.md  PRD template · tracer-bullet slices · breakdown quiz
    refactor-advisor/references/deepening.md      seam/depth vocab · dependency categories · design-it-twice
    prototype/references/{logic,ui,demo}.md       throwaway TUI over a portable module · web UI variants · customer-review demo
    orchestrator/references/coordinator.md        multi-session work: a coordinator session + one lane session per stream or repo · mode-choice.md: the recommended run mode at each hand-off · sprint-bulk-run.md: pre-run sweep + post-G2 park-continue-ask rule
  lean-doc-generator/templates/   34 canonical doc templates (core; +2 non-core: DESIGN · QA-TESTCASE = 36 total)
.claude/          CLAUDE.md (shape) · CONTEXT.md (vocab · loop · gates · modes — SSOT)
docs/             architecture/ · development/ · deployment/ · adr/ · DECISIONS.md · LEARNINGS.md · research/ · qa/
  work/             <status>/TASK-NNN-<slug>.md — the task store, status = folder (backlog · todo · in_progress · review · done · cancel);
                    a sprint lists its members by reference (## Members)
  epic/             EPIC-NNN-<slug>.md + INDEX.md — multi-sprint outcomes (ADR-014 era; archive/ once closed)
  sprint/           SPRINT-NNN-<slug>.md (Plan, 400 hard) · logs/ (Execution Log, uncapped — ADR-014)
                    · archive/ + archive/logs/ (the pair moves together at close) · INDEX.md
  changelog/        CHANGELOG-<version>.md — rotated out of root at each new MINOR (§11)
  research/         <slug>.md · logs/ (measurement series, append-only + uncapped — ADR-014's
                    mechanism outside docs/sprint/, SPRINT-062) · archive/ — a spent verdict moves
                    there once `status: superseded` AND nothing live cites it; it stays in the
                    generated index, marked (§11)
conformance.sh    the CONSUMER entry point — `sh conformance.sh <repo-dir>` reports any repo's
                  conformance level + named findings (ADR-027; delegates to scripts/lib/)
scripts/          qa-check.sh · gen-index.sh · night-run.sh (unattended launcher) · promote-check.ts (pre-`plan locked`) · gate-remote.ts (off-host gate) · merge-check.ts (merge-back legs) · session-cost.ts (spend report) · build-release-branch.ts (plugin-only `dist`) · trials/ (agent-role trial harness, maintainer-only) · lib/ (extracted
                  checkers + conformance-engine.sh + read-spec-rules.sh)          (ADR-008 · ADR-027)
                  jev-done-when.ts (Done-when boxes, TASK-626) — maintainer-only Jev script, by hand, never a gate leg
evals/            must-FAIL/must-SKIP fixtures + assertion scripts guarding a SHIPPED skill's
                  behavioural contract; lib/ · fixtures/                        (SPRINT-038)
                  fixtures/compat/ — the frozen rule-ID snapshot (ADR-034)

  ── TypeScript tooling on Bun (scripts/ and evals/ run on it; ADR-035 · ADR-051) ────
package.json      root manifest. Bun runs TypeScript directly: the manifest has no dependencies
                  beyond type-checking tools. Its `test` script invokes
                  `sh scripts/qa-check.sh` — REQUIRED, not stylistic: this manifest is the first
                  rung-1 hit in the repo's history and outranks `.gate-command` (rung 4), so a
                  script that skipped the gate would silently re-point System verify (ADR-033).
                  Carries NO `version` — plugin versions live in the three `.*-plugin/*.json`
                  manifests and a second number here would be a second SSOT (ADR-032)
tsconfig.base.json  strict: true + noUncheckedIndexedAccess; tsconfig.json extends it
bunfig.toml       test timeout only — no plugins, no preload, no framework
test/             gate-discovery/ — guards ADR-033: a discovered gate still runs the declared one
                  (fixtures/gate-discovery/ retained)
  ─────────────────────────────────────────────────────────────────────────────────────

TECH-DEBT.md · README.md · INSTALL.md · GUIDE.md · CHANGELOG.md · AGENTS.md · SECURITY.md · LICENSE
```

**The TypeScript tooling owes no `spec/STANDARD.md` §2 rows** — §2 is a *documentation* lifecycle standard
(ADR-012) covering Root files · `spec/` · `.claude/` · the `docs/` tree, and carries no code-tree rows
at all; `scripts/`, `evals/` and `skills/` already sit outside it. Ruled at SPRINT-083 G2 (D4) by
reading §2, not by defaulting. One constraint came with it: **no new directory may be named
`*-plugin`** — `check-manifest-lockstep.sh` globs `.*-plugin/*.json` and enrols a match automatically.

`evals/` is **maintainer-oriented** — it targets *this* repo and no consumer invokes it. `scripts/`
no longer is, and that changed deliberately: **ADR-027 amended ADR-008 to make executable code here
consumer-facing.** `scripts/lib/conformance-engine.sh` and `read-spec-rules.sh` answer for *any*
repository, reached through the root `conformance.sh`, and their exit code is a documented contract an
adopter may gate CI on — while lean-flow still ships no workflow file and owns no pipeline. The rest of
`scripts/` (qa-check · gen-index · night-run) remains this repo's own tooling.

Neither directory is in a Claude Code install since 2.29.1: it copies the `dist` branch, which holds only
`skills/`, `spec/STANDARD.md`, the manifest and `LICENSE` (SPRINT-189); adopters run conformance from a
clone. Before that the whole repo landed in the cache (SPRINT-042). The distinction that matters for a
consumer-facing check (L-015) is therefore *usable surface*, not presence on disk — and for the
conformance engine that surface is now deliberate rather than incidental. `evals/` guards behaviour
that ships inside a skill, and is the one that stays ours alone.

The zero-API `evals/` harnesses run inside `qa-check.sh` — always-on ones
on every run, the slow selftests under `QA_FULL=1` (TD-016); the paid behavioural fixtures stay a
manual step (`evals/README.md`).

## The loop

`/prime → /lean-doc-generator → /orchestrator → repeat`, with the **gates** (G1 Scope · G2 Design,
human-approved) and **§10 governance** (Sprint-Close Retro routes to CHANGELOG / `TD-NNN` /
`TASK-NNN` / `LEARNINGS.md`; promote-time review). `/flow` conducts it end-to-end.

## Key integration points

| System | How | Where |
|---|---|---|
| **Claude built-in agents** | dispatched in an **isolated pass** (no shipped agent files) — recon→`Explore` · review→`/code-review` · verify→`/verify` · security→`/security-review` | `CONTEXT.md` § Built-in leverage · `orchestrator` (ADR-002) |
| **Claude built-in commands** | wired at loop points — `/goal` · `/plan` · `/batch` · `/loop` · `/run` · `/simplify` | `orchestrator` · `flow` |
| **Hooks** | admissible under ADR-044's curation bar; none ships today (the first candidate was withdrawn, TASK-366) | ADR-044 |
| **Cloud / fan-out tools** | **out of lean scope** — `/workflows` · `/ultracode` · `/ultraplan` · `/ultrareview` are user-triggered and billed; lean-flow never launches one | — |
| **`/council` sub-agents** | the one skill that orchestrates sub-agents *internally* (opt-in, high-stakes only) | `council` (ADR-004) |

## Boundaries (what lean-flow does NOT own)

App-code generation · CI/CD · coverage tooling · telemetry · agent/hook scaffolding · adlc-flow's
ADLC artifacts. Adopting an existing repo's docs is handled by `/lean-doc-generator migrate`;
scaffolding a fresh repo by `/lean-doc-generator init`.

### Base-tier docs this repo deliberately does not have

Ruled at SPRINT-054 T1. Each row below is an **exemption with a reason**, not an oversight — the point
of writing them down is that a future reader (or `init` run) can tell the two apart. Substrate-gated
rows are excluded: they are skipped, not owed (STANDARD §6), and are not listed here.

> **Declared rulings live in [`.conformance-exempt`](../../.conformance-exempt)**, the file the engine reads
> ([ADR-031](../adr/ADR-031-reasoned-doc-exemptions-are-declared.md) · TD-077); this table is the narrative of why.

| Absent | Why | Revisit when |
|---|---|---|
| `CONTRIBUTING.md` | §2 gates it on *team ≥ 2, or on request*. Single maintainer, no request received — the standard's own condition never fired, so this is not a deviation. | a second maintainer joins, or an external contributor asks |
| `CODE_OF_CONDUCT.md` | Same gate as CONTRIBUTING (§2, added SPRINT-055 T7), and the same unmet condition: one maintainer, no request. The template ships so `init` can scaffold it for a consumer who *has* met the condition — lean-flow shipping the template is not lean-flow owing the file. Its enforcement contact is load-bearing, and a solo repo has no one to route a report to. | a second maintainer joins, an external contributor asks, or the project accepts public contributions |
| `docs/testing/testing-guide.md` | Declared (migrate, 2026-11-01). Code exists, so §2 owes it, but [`docs/QA.md`](../QA.md) already owns the gate, the judgment pass and when to run each; a second guide would split that. (`docs/product/` was exempt until the same run, which wrote it cite-only.) | QA.md stops covering test strategy |

## Decision records

See [`DECISIONS.md`](DECISIONS.md) (the index) → [`docs/adr/`](adr/) for the decisions behind this
structure — ADR-001…005 shaped the skill library; the `docs/` tree above is ADR-012 (repo-structure
core) and ADR-014 (the sprint Plan/log split, which the `epic/` and `sprint/logs/` rows follow).
