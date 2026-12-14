---
owner: Maintainer
last_updated: 2026-12-14
update_trigger: The loop, gates, modes, the conformance check, adaptation steps or the repo layout change
status: current
---

# lean-flow — Guide

The detail behind the [README](README.md): how the loop runs, what it leaves in your repo, how to check a
repo against the standard, how to adapt it, and where things live. Install steps are in [INSTALL.md](INSTALL.md).

## Run the whole loop

Two ways to run it — **conducted** or **à la carte**.

**Conducted** — the whole disciplined loop in one command (gates + governance enforced, never auto-approved):

```text
/flow "add OAuth login"     # drives: prime → feed → gated build → governed close
```

**À la carte** — the same loop, your hand on each step:

```text
/prime                               # load context + health check
/task-decomposer "add OAuth login"   # intent → TASK-NNN backlog entries
/lean-doc-generator promote          # form a sprint from the backlog
/orchestrator sprint-bulk            # build it through the G1 / G2 gates
/lean-doc-generator close            # retro → CHANGELOG · TD · LEARNINGS, then /release-patch
```

The rest — `/triage` · `/diagnose` · `/tdd` · `/refactor-advisor` · `/prototype` · `/handoff` — is
invoked as the work needs it. Every skill also runs **alone**; `/flow` just conducts them in order.

## The loop

```
  /prime ──▶ /lean-doc-generator ──▶ /orchestrator ──┐
   load          plan & document         build, gated │
     ▲           (promote / close)       (G1 → G2 → ship)
     │                                                 │
     └──────────────────── repeat ◀────────────────────┘

  session end → /handoff  ──▶  temp-dir doc  ──▶  next session: /prime reads it
```

1. **`/prime`** — load project context in a fixed order, emit a health check (including a `Skills:`
   row: is the plugin copy this session loaded the same version as the repo, or stale?).
2. **`/lean-doc-generator`** — capture WHY/WHERE (never HOW); run the sprint lifecycle.
3. **`/orchestrator`** — execute through the G1 Scope and G2 Design gates, then commit.
4. Repeat. When a session ends mid-work, **`/handoff`** compacts it so `/prime` can resume next time.

Run it **conducted** (`/flow` drives every stage in order, gates enforced) or **à la carte** (each skill
by hand) — same artifacts either way.

## How it works

A gated loop: you give intent → it becomes tasks → executes with human checkpoints → ships. The
gates are **inline checklists** (lean-flow ships no agent definitions of its own), and the loop dispatches Claude's
**built-in** agents where they help — recon → `Explore`, review → `/code-review`, verify → `/verify`,
security → `/security-review`. `/council` is the one skill that orchestrates sub-agents internally.
Routine work runs in the session itself; a sub-agent is dispatched only for one of the named reasons in
[`dispatch.md`](skills/orchestrator/references/dispatch.md) § Route by classification (for example bulky output, parallel
worktree tasks or a black-box check), so routine work does not round-trip through workers (ADR-010).
A repo can opt in to the [cross-model route](skills/orchestrator/references/cross-model-route.md) to have another
provider's CLI review, build or diagnose. The route is off by default.
A host can opt in to one [kept dispatch cell](skills/orchestrator/references/dispatch.md#kept-cell-opt-in-per-host): the intake draft check runs on the strongest tier at high effort, blind-paired with Codex. Without the opt-in, dispatch keeps its defaults.
Every build dispatch carries a short worker contract ([`worker-brief.md`](skills/orchestrator/references/worker-brief.md)): the
worker owns its checks, asks one question when blocked, and never ends its turn while a job it needs still runs; a blocked worker
is resumed with `SendMessage` from the session that dispatched it, or a fresh worker gets the context when that session is gone.
Work across several streams or repos may run one coordinator plus one lane session per stream; the lane brief, status check and relay rules are in [`coordinator.md`](skills/orchestrator/references/coordinator.md). A lane is always a separate Claude session, never a sub-agent: asking for a lane brings a proposal with the full brief, and a session you opened yourself gets that same brief, including the rule to work inline.

**Gates** — humans approve; the skill never self-approves:
- **G1 Scope** (all modes) — goal restated as one verifiable sentence · size S/M/L (an **L splits**) · files / blast-radius · out-of-scope named · assumptions confirmed.
- **G2 Design** (`mvp` · `sprint-bulk`) — approach + one-line WHY · verifiable micro-tasks · an ADR only if the decision is hard-to-reverse **and** surprising **and** a real trade-off · a fresh-reader builder check before sign-off (contradictions with the Done-when, open questions) · residual grill until the goal is unambiguous (the detailed grill already ran at intake, in `/task-decomposer`).

Before any **parallel wave**, `sprint-bulk` also runs a mechanical **pre-dispatch preflight** — cycle ·
shared-file single-owner · declared-base-vs-HEAD · wave computation — all derived from tokens your sprint
Plan already carries, so there is nothing extra to maintain. A failure halts that wave with a *named*
finding. Not a human gate (nothing to approve); it just refuses to fan out work whose ordering is unsafe.

**Validation runs where the work happens**, not only at close. A worktree builder or reviewer installs your
dependencies by your own install procedure and runs the leg that needs them (a typecheck, usually) before it
reports, so a type error surfaces before merge-back. After each merge the coordinator runs your documented
**merge-back check**, a fixed set of cross-cutting legs (or your discovered gate, the repo-wide one over a unit-only
script), and ticks verified boxes in that same session. A review also runs the existing tests that pin what the
change touches, searched by path, file name and exported names, and reports them in their own section. The self-review checklist also carries a code-slop box.

Coding standards can carry an optional `## Standards adopted` section: `init` and `migrate` ask once which named standards your repo adopts, with `none` as the default.
Review applies each entry's checks and exceptions, naming the failed check and its location.
A standard named without checks is shown back with one more ask. If none come, it is written as `checks: not decided yet`, and review says it has nothing to check.
Run `init` on a repo that already has docs and it can hand over to `migrate` in the same session, reusing what it scanned. Where a profile prompt is still open and its options leave room, both offer a suggestion that an independent reviewer checked first; one you accept is cited as `(owner, init; suggested)` or `(owner, migrate; suggested)`, and one you don't is never written.

**Plan-mode approvals** — `quick`/`mvp` record the owner's G1/G2 approval on the task file (`gates_signed:` + `## Approved design`); an untracked quick one-off has no task file, so its signed G1 goes in the commit body.
You MAY set Claude Code's `plansDirectory` setting to a repo folder so plan mode's own plan file is kept; the task's record then cites that file. lean-flow never edits a settings file.

**Modes** (`/orchestrator <mode>`) — four: `quick` (single small low-risk task, G1 only) · `mvp`
(feature work, medium+, G1+G2) · `sprint-bulk` (auto-loop the active sprint's member tasks, G1+G2 once) —
full mode/gate contract → [`.claude/CONTEXT.md`](.claude/CONTEXT.md) (SSOT).
After `/task-decomposer` writes tasks it offers to promote them, and after `promote` you are offered a recommended mode; `/flow` carries each choice once, and *Stop here* ends the chain. `sprint-bulk` asks every question it can foresee (open assumptions, builder-check questions, owner decisions) in rounds at batch G1/G2, before the first dispatch; a member that stays blocked leaves the sprint only by your ruling. Once the run starts, attended and overnight follow one rule: a new blocker parks the work it touches, disjoint work carries on, and the questions are asked together at the end.

**Unattended runs (`overnight`)** — a promoted sprint can be executed headless while you sleep:
`claude -p "/orchestrator overnight" --permission-mode dontAsk --allowedTools "<scoped list>"`,
fired by cron / Task Scheduler. `overnight` is the **canonical** name — it names the contract the mode
runs, not the script that launches it — and the older `night-run` · `unattended` · `sprint-bulk
unattended` all still work, so nothing you have already scripted breaks. An **unrecognised** mode
string is refused rather than quietly defaulted. The charter is **execute-only** — the run executes a
Plan a human already
approved and decides nothing new. Two rules make that safe. **Unattended is declared, never inferred**
(no signal → it behaves interactively). And **absence ≠ consent**: a headless session has *no ask
channel at all* — `AskUserQuestion` isn't registered there and `dontAsk` auto-denies anything that would
prompt — so a missing channel, a denial, or a missing human is a **BLOCK**, never a default-yes and
never an invitation to reason the answer out and carry on. Anything needing a human (a gate, a grill, `promote`'s governance
sign-off, `close`'s §11 retention, a `/triage` apply) is **parked** — recorded with its unblock condition
— while disjoint AFK work carries on; the run then halts cleanly through `/handoff`, and morning `/prime`
reads it back. It never reshapes a task to dodge a gate. `bypassPermissions` is never the fallback.

**Every run reports how much of the Plan it finished.** A `sprint-bulk` loop is driven by the model, and
nothing outside it checks the Plan was exhausted — so a run can end after four of seven tasks with every
commit correct and still exit `success`, saying nothing about the three it never began. The morning
rollup therefore opens with `run · N of M DoD ticked` at *every* exit, and `unattempted` is a state
alongside blocked, parked, denied and stalled. Asking the run to write that was tried and measured: it
completed all its work and wrote none of its bookkeeping. So the bundled launcher
[`scripts/night-run.sh`](scripts/night-run.sh) emits the rollup and the cost row itself, from the wrapper
that outlives the model — and the QA gate fails a recorded run that is missing one. It also writes a `fired ·` line to the
sprint's log before the run starts, so a run that dies before reporting is still on record and the sprint cannot close past it. Fire `claude -p`
directly instead and the format still applies; you just have no guarantee it was written (ADR-016).
Pre-flight + contract → [`skills/orchestrator/references/night-run.md`](skills/orchestrator/references/night-run.md).

**Implement routing** — at the build step, orchestrator routes by work type: new testable
behaviour → `/tdd` · a bug or failing test → `/diagnose` · hard-to-change code → `/refactor-advisor`
· docs / config / spikes implement directly. It also wires Claude's built-in commands — `/goal`
(drive-until-DoD) · `/plan` (G2) · `/batch` (parallel sprint) · `/run` + `/verify` (Review).

**Documentation discipline** — `/lean-doc-generator` follows the LEAN DOCUMENTATION STANDARD: WHY
and WHERE only, never HOW. Its core is the TemiDev repo-structure standard (ADR-012) — a tiered
scaffold (base → backend/integration → medium/complex → multi-service) where every doc carries a
full create/update/archive lifecycle trigger, gated by a §12 Git-boundary rule (what belongs in the
repo vs a secret manager / document store) that `migrate` also scans for on adoption. It bundles its
own canonical templates and reads the matching one *before* generating any core doc, so output
matches a fixed format instead of free-improvising; `init`'s only non-doc writes are a safe-scaffold
allowlist (`.env.example` · `.gitignore` · `LICENSE`, write-if-absent, never overwritten). Standard →
[`spec/STANDARD.md`](spec/STANDARD.md), versioned independently (`spec/CHANGELOG.md`).

**Continuous learning** — every iteration feeds the next. At **Sprint Close** the Retro auto-files
four buckets to durable homes — *shipped* → CHANGELOG, *tech debt* → `TD-NNN` (root `TECH-DEBT.md`), *follow-ups* →
`TASK-NNN` backlog, *learnings* → `LEARNINGS.md`. At **Sprint Promote** a governance checkpoint
promotes any learning that recurs (**count ≥ 2**) into a durable rule and ages tech debt. Learning
and debt can't silently rot. Governance → STANDARD §10.

## What you get

The skills write durable, human-readable state into your repo — plain markdown, no database, no lock-in:

| Artifact | Written by | Holds |
|---|---|---|
| `docs/work/<status>/TASK-NNN-*.md` | `/task-decomposer` · `/triage` · `/orchestrator` | one file per task — the folder is its status (`backlog/` → `todo/` → `in_progress/` → `review/` → `done/` \| `cancel/`) |
| `TECH-DEBT.md` | sprint close · `/triage` | tech-debt ledger (`TD-NNN` — filed at close, aged at promote) |
| `docs/product/roadmap.md` | `/lean-doc-generator roadmap` | a phased **delivery plan** across ≥ 2 sprints or epics: one row per vertical slice with Status + `Covered by`. `/task-decomposer --roadmap <row>` decomposes one row; `/prime` and `/triage` flag an `active` row nothing covers; `promote` warns. Skip it for a single-sprint plan |
| `docs/epic/EPIC-NNN-*.md` | `/lean-doc-generator epic` | a **multi-sprint** outcome + the sprints that carried it. Skip it when the work fits one sprint. While `active`, each open Closed-when line ends `→ TASK-NNN` or `→ next slice: <name>`; `/triage` and `/prime` flag the uncovered ones and `promote` refuses to form a sprint over one |
| `docs/sprint/SPRINT-NNN-*.md` | `/lean-doc-generator` | active sprint plan · files changed · retro (400-line hard cap) |
| `docs/sprint/logs/SPRINT-NNN-*.md` | `/lean-doc-generator` at promote · `/orchestrator` during execution | that sprint's execution log (created at promote) — append-only, uncapped, so it never eats the Plan's budget (ADR-014) |
| `docs/DECISIONS.md` / `docs/adr/` | `/lean-doc-generator` | ADRs — the WHY behind hard-to-reverse choices |
| `CHANGELOG.md` | `/release-patch` · sprint close | what shipped, per release |
| `docs/LEARNINGS.md` | sprint close | confirmed learnings; recurring → durable rules |
| `docs/research/<slug>.md` | `/lean-doc-generator` | a research question → options · evidence · recommendation (feeds an ADR) |
| `docs/research/logs/<slug>.md` | `/lean-doc-generator` | that question's **measurement series** — append-only, uncapped, created lazily at the second round, so a growing body of evidence never has to be deleted to keep the decision doc under its cap |
| `docs/deployment/deployment-guide.md` | `/lean-doc-generator` | the standard-release runbook (push · verify) |
| `docs/deployment/rollback-guide.md` | `/lean-doc-generator` | the rollback procedure |
| `.out-of-scope/` | `/triage` | rejected ideas, so they aren't re-litigated |
| `CLAUDE.md` · `CONTEXT.md` · `docs/architecture/overview.md` | `/lean-doc-generator` | project shape · vocab · where-things-live |

Commit them, and your team — and their agents — start from the same map.

## Check your repo against the standard

The documentation standard lean-flow follows lives in [`spec/STANDARD.md`](spec/STANDARD.md), versioned
independently of the plugin. One script tells you how your repository measures against it — **no install
required**, and it works on a repo that has never heard of lean-flow:

Run it from a clone of this repository (`git clone https://github.com/aldianriski/lean-flow`); the plugin
install does not include it.

```sh
sh conformance.sh /path/to/your-repo
```

You get a **conformance level**, the **named findings** preventing the next one, and the items the
standard deliberately leaves to a human (illustrative output; its coverage figure is from an older run):

```
FAIL  ownership-header-missing: docs/architecture.md -- no YAML frontmatter block; §3 makes the
      ownership header mandatory on every doc (S3.SCHEMA)
GAP   S2.F-FILE  -- rule-unimplemented: the spec marks this mechanical at level Structural and this
      engine has no assertion for it yet ... it is a gap in THIS ENGINE, so it does not enter the
      level below or the exit code
      level: none -- Structural not yet reached. 2 finding(s) at Structural prevent it
      coverage: 33 checkable rule(s) have an assertion in this engine; 18 are unchecked
```

Three things it will not do:

- **No score, no grade, no percentage.** Counts only. A ratio would improve every time the standard
  declined to automate something, which is backwards.
- **Our gaps are not your findings.** A rule the standard states that the engine cannot yet check is a
  `GAP` — always named, never silently skipped, but it never blocks your level or fails your build.
  Coverage is reported as its own number so you can see what was actually checked.
- **It never blocks.** Exit code is non-zero **exactly when a finding about your repository was
  printed**, so you may gate CI on it if you want to — but lean-flow ships no workflow file and owns no
  pipeline ([ADR-027](docs/adr/ADR-027-executable-code-becomes-consumer-facing.md)).

**Three conventions you can set, all optional:** `--spec <path>` points it at your own vendored copy of
the standard; `--rev <commit-ish>` chooses the commit §13's attestation rules read (default `HEAD`);
and three declared files let a repository state facts the standard says are *judged*, not detected —
`.conformance-roles` (one role per line) declares the role vocabulary `owner:` is checked against,
`.conformance-tier` (one token: `base` · `backend` · `medium` · `multi-service`) declares your §6 tier,
and `.conformance-exempt` (one row per line, `<path> -- <reason>`) declares a tier doc you have **ruled
unnecessary and can say why** — the reason is required, every accepted exemption is printed back to you
with it, and a row without one is reported while the doc stays owed
([ADR-031](docs/adr/ADR-031-reasoned-doc-exemptions-are-declared.md)).
A declared file replaces the built-in default, so "only these roles" is sayable. Undeclared, the tier
rules still check **Base** — §6 makes that every dev repo's by trigger — and the rest tell you which
fact is missing instead of guessing one.

Coverage is growing: **45 of the standard's 51 checkable rules** have an assertion in the engine today,
with the rest reported as gaps by name. That number is printed by every run, so it never has to be taken
on trust — and it is the engine's own count, not the repo's wider checker set.

## Adapting to your repo

Skills auto-discover at the repo root after install. There is **nothing to scaffold** — the skills
read whatever context files your project already has (`CLAUDE.md`, `README.md`,
`docs/CHANGELOG.md`, `docs/ARCHITECTURE.md` — legacy root locations still matched) and degrade
gracefully when one is missing. `/prime` aborts on
nothing. No code-graph dependency — lean-flow neither integrates nor depends on
[graphify](https://github.com/Graphify-Labs/graphify); it's a fine on-demand tool if you're onboarding an
unfamiliar repo or doing a pre-refactor audit (usage + maintenance recipe: `docs/research/graphify-daily-value.md` § Consumer path — a lean-flow-repo decision record, not required reading).

**Already have docs (or ran dev-flow / adlc-flow)?** `/lean-doc-generator migrate` aligns them to
lean-flow's placement · format · wiring — plan → approve → apply, surgically (never deletes your
content), so you're not hand-reconciling or lost in existing code. Already on lean-flow? Re-running it proposes your existing bug notes and
verification captures as bug items and evidence; your untyped tasks stay as they are.

**The repo profile.** `init` and `migrate` both write it: Stack, Conventions in use and five business
topics (Business goal, Main flows, Invariants, Quality attributes, Non-goals). Each line cites its source
(a file, one of your docs, or your answer) or says *not decided yet*. They ask only what the scan and your
docs don't settle. Question sets load by detected stack (React/Vite, Vue/Vite, Go/chi and Postgres today).

**Requirements.** Use Claude Code, Codex, or Antigravity. See [INSTALL.md](INSTALL.md) for the
skills-folder routes for DeepSeek Harness and Deep Code CLI. The optional conformance check
needs `sh`, plus [`bun`](https://bun.sh) for a 2.x tree. Your own project's toolchain is your own.

## Architecture

Full map — composition rule, the loop, integration points, boundaries →
[`docs/architecture/overview.md`](docs/architecture/overview.md).

<details>
  <summary><b>Repo layout</b> — skills, references, manifests</summary>

```
.claude-plugin/   plugin.json · marketplace.json        (lockstep versions)
.codex-plugin/    plugin.json                           (Codex CLI manifest, lockstep version)
.antigravity-plugin/  plugin.json                       (Antigravity manifest, lockstep version)
skills/           16 skills — /flow conductor + 12 stages + /council + /humanizer + /diagram (auto-discovered)
  lean-doc-generator/
    references/   STANDARD.md · migration-map.md · ADR-example.md
    templates/    34 canonical doc templates (core, incl. EPIC · SPRINT · ADR · RESEARCH ·
                  DEPLOYMENT · ROLLBACK · BUG · TECH-DEBT · CONTRIBUTING · CODE_OF_CONDUCT ·
                  SECURITY · AGENTS; +2 non-core: DESIGN · QA-TESTCASE = 36 total)
  tdd/references/             testability.md
  diagnose/references/        feedback-loops.md
  task-decomposer/references/ prd-and-slices.md · fog-map.md
  refactor-advisor/references/ deepening.md
  prototype/references/       logic.md · ui.md · demo.md
  council/                    opt-in agent decision aid
  humanizer/references/       patterns-en.md (vendored from blader/humanizer, MIT) · patterns-lf.md (lean-flow overlay) · patterns-id.md
.claude/          CLAUDE.md (shape) · CONTEXT.md (vocab · loop · gates · roster — SSOT)
docs/             architecture/ · development/ · deployment/ · DECISIONS.md · LEARNINGS.md · adr/ · sprint/

  ── TypeScript tooling on Bun (maintainer-side; ADR-051 retired the engine port) ──
package.json      root manifest — Bun runs TypeScript directly; the maintainer gate's
tsconfig*.json    typecheck leg needs `bun install` (dev-only `typescript`, ADR-037)
bunfig.toml
test/             gate-discovery guard and its fixtures
  ────────────────────────────────────────────────────────────────────────────────
TECH-DEBT.md · README.md · CHANGELOG.md · AGENTS.md · SECURITY.md · LICENSE
```

**You do not need Bun to use the skills.** The Shell implementation is the only conformance engine
(ADR-051); Bun is needed only to check a 2.x tree (ADR-049). The tree above is the repository; a Claude Code
install holds only `skills/`, `spec/STANDARD.md`, the manifest and `LICENSE`, built from the `dist` branch
([research](docs/research/slim-plugin-install.md)).

</details>

## Workflow packs

`packs/` holds workflow packs: lean-flow procedures written to [`packs/CONTRACT.md`](packs/CONTRACT.md) so that any agent can
follow one from its single file, with nothing installed. Take one by copying its file. The packs so far are
[`packs/software-implementation.md`](packs/software-implementation.md),
[`packs/verification.md`](packs/verification.md) and [`packs/solution-analysis.md`](packs/solution-analysis.md).
