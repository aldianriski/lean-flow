<div align="center">

# lean-flow

Know what you approved, what passed, and what's left when you reopen your coding agent.

Small fixes get your scope approval, the check that proves them and a local commit. Larger changes also get a
design approval and a task record the next session picks up. Use one skill on its own, or let `/flow` run the whole
loop. Works in Claude Code, Codex, and Antigravity, with skills-folder instructions for DeepSeek Harness and Deep Code CLI.

</div>

## Quickstart

**1. Install.** Paste this into Claude Code, Codex, Antigravity, DeepSeek Harness, or Deep Code CLI:

```text
Install lean-flow from https://github.com/aldianriski/lean-flow by following its
INSTALL.md for the agent you are. Run the commands you can run yourself, then tell me each step
only I can do, such as starting a new session or choosing the plugin in a menu.
```

To install by hand, follow [`INSTALL.md`](INSTALL.md). In Claude Code a skill's full name is `/lean-flow:prime`;
`/prime` is shorthand for it. Codex uses `$lean-flow:prime`. The first example below is written out in full and the
rest use Claude Code's shorthand. In Claude Code the install holds only the plugin, about 100 files.

**Have a `TODO.md`?** A root `TODO.md` with no `docs/work/` reads as an old (v1) lean-flow task list, by its name
alone. If it is your own checklist, the skills that track tasks say so and offer `/lean-doc-generator migrate` (it runs
only on your approval) or a standalone skill such as `/diagnose` or `/tdd`, which never reads, edits or moves it.

**2. Make your first change.** Start a new session in your own repo and run one small change, such as:

```text
/lean-flow:orchestrator quick "Export the CSV header even when there are no orders. Keep nonempty output unchanged. Show the failing test first."
```

It asks a few questions about the change and shows you the task it drafted. Type `approve` and it saves the
task as one file, `docs/work/backlog/TASK-NNN-<slug>.md` (`TASK-001` in a repo with no tasks yet); choose
**Build it now**. It then shows you the scope to sign (G1), makes the change, checks it and commits it locally.
In a repo with no `docs/work/` and no `TODO.md`, for one low-risk change, it also offers to skip the task file;
pick that and it records G1 in the commit instead.

**Try it.** [Run the second-session demo](examples/second-session/TRY-IT.md) with a small orders project.

**Words you'll see.** A *skill* is one slash command, such as `/prime` or `/tdd`.
*G1* is your sign-off on a task's scope and *G2* on its design; nothing is built before you sign.
`TASK-NNN` is one numbered task file under `docs/work/`.

For more than one change, run the whole loop with `/flow` or step by step:
[GUIDE.md § Run the whole loop](GUIDE.md#run-the-whole-loop).

## Before and after

<table>
<tr>
<td width="50%">

**Before** — an agent with no loop

> **You:** add password reset
>
> **Agent:** writes four files, then replies *"Done — password reset is implemented."*
>
> No test ran. It assumed reset links never expire, and you find that out in review.

</td>
<td width="50%">

**After** — the same request through lean-flow

```text
/task-decomposer "add password reset"
  asks what it can't settle, a round at a time
  → a task with its Done when, written on your approve
/lean-doc-generator promote
  → a sprint; its plan is frozen
/orchestrator sprint-bulk
  G1 Scope: the goal as one verifiable sentence
  G2 Design: micro-tasks, each with its check
  → one pass over the sprint; you sign both
  /tdd: the failing test first, then the code
  self-review, then each box ticked with its evidence
```

</td>
</tr>
</table>

## Why lean-flow

Coding agents fail in recognizable ways. Each skill is the fix for one of them.

- **It built the wrong thing.** `/task-decomposer` grills ambiguous intent at intake; **G1 Scope** restates the goal as one verifiable sentence and **G2 Design** re-grills what is still open, before any code.
- **We keep reworking it.** The gates run before any commit, work is cut into thin vertical slices, and `/prototype` tests a shaky design with throwaway code first.
- **The code doesn't work.** `/tdd` writes the failing test first; `/diagnose` builds a feedback loop before guessing at causes.
- **It became a ball of mud.** `/refactor-advisor` finds shallow modules and designs deeper ones.
- **The docs rotted; the thread vanished between sessions.** `/lean-doc-generator` keeps docs to WHY and WHERE; `/prime` reloads context and `/handoff` carries the thread to the next session.
- **The backlog is chaos.** `/triage` re-ranks, marks each task ready, needs-info or blocked, and remembers rejected ideas so they are not re-argued.

## The skills

One conductor + twelve standalone stages + an opt-in decision council + two utilities (`/humanizer`, `/diagram`). `/flow` conducts; the twelve
stage-skills each also run **standalone** (none require another); `/council` is for hard forks.

| Stage | Skill | Use it for |
|---|---|---|
| **conduct** | `/flow` | opt-in — run the whole loop in order; enforces gates + governance, never auto-approves |
| **orient** | `/prime` | session start — ordered context load + health check (incl. whether the installed skills match the repo) |
| **plan** | `/lean-doc-generator` | docs / ADRs / sprint promote + close (WHY & WHERE only) — **ships its own standard and 34 canonical doc templates (+2 non-core = 36 total)** |
| | `/task-decomposer` | intent / ticket / PRD → `TASK-NNN` backlog entries (tracer-bullet slices; or a **fog-map** for foggy work too big to plan) |
| | `/triage` | re-prioritise + state the backlog; route rejects to `.out-of-scope/`; file a reported bug as a `type: bug` work item |
| **build** | `/orchestrator` | gate-driven execution — `quick` · `mvp` · `sprint-bulk` · `overnight` |
| | `/prototype` | throwaway code to answer one design question (logic TUI / web UI variants / customer-review demo) |
| | `/tdd` | build NEW behaviour test-first — vertical-slice red-green-refactor |
| **maintain** | `/diagnose` | 6-phase systematic debugging with a regression test; writes the root cause, fix and regression test into the bug item |
| | `/refactor-advisor` | find shallow→deep refactors (seams · deletion test) and design them |
| **ship** | `/release-patch` | manifest-detect PATCH bump + changelog; stops before push |
| **continuity** | `/handoff` | compact the conversation → temp-dir doc for the next session |
| **learn** | `/insights` | capture a friction → an `L-NNN` learning candidate anytime; bumps a match toward promotion, and marks a promoted rule's recurrence held or failed for promote to re-check |
| **decide** | `/council` | opt-in — pressure-test a hard/ambiguous call via 5 advisors → a calibrated `verdict-<slug>.md` (pre-mortem · confidence+dissent · optional gated fact-verify) → feed an ADR (uses sub-agents) |
| **write** | `/humanizer` | rewrite AI-sounding prose (pasted text or a named file) so it reads human without changing what it says; English and Indonesian catalogs; on request it audits first (numbered findings, only the picked ones change) or translates EN↔ID; honours an optional host glossary; other skills call it for docs, CHANGELOG entries, handoffs, commit messages and PR bodies |
| | `/diagram` | draw architecture, workflow, sequence, data flow, state or ERD as Mermaid plus an evidence table that ties every box and arrow to a source line, marked called, configured, proposed or unknown; read-only git only; standalone |

The feed side is a pipeline: `/task-decomposer` (intake) → `/triage` (groom) → `/lean-doc-generator
promote` (form sprint) → `/orchestrator` (build). Canonical roster · gates · modes →
[`.claude/CONTEXT.md`](.claude/CONTEXT.md).

> [!NOTE]
> **Standalone, not isolated.** Skills cross-reference each other only as routing/handoff
> suggestions (`→ try /X next`), never as requirements — invoke any one cold and it completes its
> own job. The pipeline and routing are the *optimal composition*, not a dependency graph. The only
> inherent ordering is the sprint lifecycle (you can't `close` a sprint you didn't `promote`).

## What lean-flow does not do

- No app-code generation, CI/CD pipeline, or automated coverage tooling.
- It uses Claude's built-in agents (`Explore`, `/code-review`, `/verify`, `/security-review`) rather than shipping its own; `/council` is the one skill that runs sub-agents.
- No scaffold required: `/lean-doc-generator init` creates docs only when you ask.
- lean-flow adds no telemetry.

## Learn more

- [GUIDE.md](GUIDE.md) — running the whole loop, the loop, how it works (gates, modes, overnight runs), what you get, checking a repo against the standard, adapting it, the repo layout, workflow packs.
- [INSTALL.md](INSTALL.md) — install steps and skill spelling for each agent.
- [`.claude/CONTEXT.md`](.claude/CONTEXT.md) — the loop, roster, gates and modes in one place; [`spec/STANDARD.md`](spec/STANDARD.md) — the documentation standard.
- [ADR-001](docs/adr/ADR-001-curated-not-copied.md) — the design rule: curated, not copied.
- [CHANGELOG.md](CHANGELOG.md) · [Releases](https://github.com/aldianriski/lean-flow/releases).

## Provenance

lean-flow is the lean cut of [`dev-flow`](https://github.com/aldianriski/dev-flow), which bulk-imported every reference until its docs could not be managed; here every component is reviewed before it is added. Techniques are adapted from [mattpocock/skills](https://github.com/mattpocock/skills) (grilling, `/handoff`, `/triage`, `/tdd`, `/diagnose`, `/refactor-advisor`, `/prototype`, this README's failure-mode framing), [Karpathy's LLM-coding guidelines](https://github.com/multica-ai/andrej-karpathy-skills), the LLM Council method (`/council`) and [blader/humanizer](https://github.com/blader/humanizer) (MIT).

## License

[![MIT License][license-shield]][license-url]
[![Claude Code][claude-shield]][claude-url]
[![Skills][skills-shield]][skills-url]
[![Website][website-shield]][website-url]

MIT — see [`LICENSE`](LICENSE). Built and maintained by [Aldian Rizki][website-url]. Found a problem? [Report a bug][issues-url].

<sub>Doc owner: Maintainer · last updated 2026-12-13 · status: current · v2.30.3</sub>

<!-- REFERENCE LINKS -->
[license-shield]: https://img.shields.io/badge/license-MIT-green?style=for-the-badge
[license-url]: LICENSE
[claude-shield]: https://img.shields.io/badge/Claude_Code-plugin-8A63D2?style=for-the-badge
[claude-url]: https://claude.com/claude-code
[skills-shield]: https://img.shields.io/badge/skills-16-blue?style=for-the-badge
[skills-url]: #the-skills
[website-shield]: https://img.shields.io/badge/website-aldianrizki.com-orange?style=for-the-badge
[website-url]: https://aldianrizki.com/
[issues-url]: https://github.com/aldianriski/lean-flow/issues
