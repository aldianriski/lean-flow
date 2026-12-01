<div align="center">

# lean-flow

Stops your coding agent saying 'Done' before it is true: you sign the scope and the design, and a failing test comes before the code.

Use one skill on its own, or let `/flow` run the whole loop. Works in Claude Code, Codex and Kimi Code CLI.

[![MIT License][license-shield]][license-url]
[![Claude Code][claude-shield]][claude-url]
[![Skills][skills-shield]][skills-url]
[![Website][website-shield]][website-url]

[Quickstart](#quickstart) · [Before and after](#before-and-after) · [The skills](#the-skills) · [Guide](GUIDE.md) · [Report a bug][issues-url]

</div>

## Quickstart

**Let your agent install it.** Paste this into Claude Code, Codex or Kimi Code CLI:

```text
Install the lean-flow plugin from https://github.com/aldianriski/lean-flow by following its INSTALL.md for the agent you are. Run the commands you can run yourself, then tell me each step only I can do, such as starting a new session or choosing the plugin in a menu.
```

To install by hand, follow [`INSTALL.md`](INSTALL.md). It covers Claude Code, Codex and Kimi Code CLI,
and each agent spells skills its own way: `/prime` · `$lean-flow:prime` · `/skill:prime`. The examples
below use Claude Code's spelling.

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
| **plan** | `/lean-doc-generator` | docs / ADRs / sprint promote + close (WHY & WHERE only) — **ships its own templates + standard** |
| | `/task-decomposer` | intent / ticket / PRD → `TASK-NNN` backlog entries (tracer-bullet slices; or a **fog-map** for foggy work too big to plan) |
| | `/triage` | re-prioritise + state the backlog; route rejects to `.out-of-scope/`; file a reported bug as a `type: bug` work item |
| **build** | `/orchestrator` | gate-driven execution — `quick` · `mvp` · `sprint-bulk` · `overnight` |
| | `/prototype` | throwaway code to answer one design question (logic TUI / web UI variants / customer-review demo) |
| | `/tdd` | build NEW behaviour test-first — vertical-slice red-green-refactor |
| **maintain** | `/diagnose` | 6-phase systematic debugging with a regression test; writes the root cause, fix and regression test into the bug item |
| | `/refactor-advisor` | find shallow→deep refactors (seams · deletion test) and design them |
| **ship** | `/release-patch` | manifest-detect PATCH bump + changelog; stops before push |
| **continuity** | `/handoff` | compact the conversation → temp-dir doc for the next session |
| **learn** | `/insights` | capture a friction → an `L-NNN` learning candidate anytime; bumps a match toward promotion |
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

- [GUIDE.md](GUIDE.md) — the loop, how it works (gates, modes, overnight runs), what you get, checking a repo against the standard, adapting it, the repo layout, workflow packs.
- [INSTALL.md](INSTALL.md) — install steps and skill spelling for each agent.
- [`.claude/CONTEXT.md`](.claude/CONTEXT.md) — the loop, roster, gates and modes in one place; [`spec/STANDARD.md`](spec/STANDARD.md) — the documentation standard.
- [ADR-001](docs/adr/ADR-001-curated-not-copied.md) — the design rule: curated, not copied.
- [CHANGELOG.md](CHANGELOG.md) · [Releases](https://github.com/aldianriski/lean-flow/releases).

## Provenance

lean-flow is the lean cut of [`dev-flow`](https://github.com/aldianriski/dev-flow), which bulk-imported every reference until its docs could not be managed; here every component is reviewed before it is added. Techniques are adapted from [mattpocock/skills](https://github.com/mattpocock/skills) (grilling, `/handoff`, `/triage`, `/tdd`, `/diagnose`, `/refactor-advisor`, `/prototype`, this README's failure-mode framing), [Karpathy's LLM-coding guidelines](https://github.com/multica-ai/andrej-karpathy-skills), the LLM Council method (`/council`) and [blader/humanizer](https://github.com/blader/humanizer) (MIT).

## License

MIT — see [`LICENSE`](LICENSE). Built and maintained by [Aldian Rizki][website-url].

<sub>Doc owner: Maintainer · last updated 2026-12-01 · status: current · v2.29.0</sub>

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
