---
owner: Maintainer
last_updated: 2026-12-01
update_trigger: Upstream adds a technique outside output shape, or a lean-flow report-shape defect is measured
status: current
id: i-have-adhd-adaptation
tags: [process]
domain: governance
related: [adhd-adaptation, ADR-001, ADR-053, L-017, L-087]
---

# ayghri/i-have-adhd — adaptation scan

Scan of [ayghri/i-have-adhd](https://github.com/ayghri/i-have-adhd) (MIT, ~63k stars, pushed 2026-11-30):
`skills/i-have-adhd/SKILL.md`, `hooks/` (opt-in always-on SessionStart injection), `evals/` (14 cases ×
3 trials, blind same-family judge). A reply-shape skill: 10 rules, 6 overrides, a pre-send check. Not the
same repo as `uditakhourii/adhd` (→ `adhd-adaptation.md`, parallel ideation).

## Verdict summary

**0 keepers.** Every useful rule is already covered at lean-flow's boundary reports or by `/diagnose`.
The one real difference is scope: upstream shapes every reply in a session, lean-flow shapes only its
workflow reports — and shipping a session-wide reply style is outside a workflow plugin's job. Reviewed by
Codex (R1 NOT CLEAR, three Highs accepted; R2 CLEAR).

## Per-candidate delta

| Upstream technique | Already covered by | Verdict |
|---|---|---|
| R1 lead with the next action · R7 make wins visible | `orchestrator` § Report shape (verdict + next step in one first line); `/prime` banner | REJECT — covered |
| R3 end with one concrete next action | `Next:` line, exactly one | REJECT — covered |
| R5 restate state every turn | `Progress:` line, N of M with %, ETA for running jobs | REJECT — covered |
| R10 no preamble / recap / closers | CLAUDE.md "Concise reporting"; `/humanizer` chatbot-artifact patterns | REJECT — covered |
| R8 errors as cause → fix | `/diagnose` red flag: a recorded "not established" beats a plausible story (L-087) | REJECT — and upstream's own eval measured this rule pushing an unevidenced cause |
| Override 3: debug spiral → stop, ask | bug → `/diagnose` routing; revise loop stops after one bounded retry and escalates | REJECT — covered; an auto-route would conflict with the revise loop |
| Pre-send check (first + last line) | restates § Report shape | REJECT — redundant |
| R9 list cap 5 (presentation only) | — | REJECT — no measured list-length defect; the owner's recorded complaint is conclusion placement, already fixed |
| R6 time estimates in minutes | S/M/L size; job ETA | REJECT — minute estimates of agent work are unmeasured |
| Always-on SessionStart hook | — (no hooks; ADR-044 bar) | REJECT — no ADR-053 reason |
| Eval harness + release gate | A/B system removed 2026-11-11 | REJECT — note only: a must-pass case the harness cannot satisfy (`--tools ""` vs an autonomy criterion) poisons any gate |

## Reference ideas (not gaps — owner ruled I1 + I2 in, 2026-12-01)

Patterns from the repo's distribution, not its skill. None fixes a measured defect; each is P-tier docs.

- **I1 Before/After block** — upstream's README opens with one side-by-side example of the change. lean-flow's
  README (594 lines) reaches Quickstart at line 84 with no concrete example of a gated session. → TASK-705
- **I2 Install-by-prompt** — one line the adopter pastes into their agent ("install X from <repo>, follow
  AGENTS.md"), backed by an install section in `AGENTS.md`. lean-flow's `AGENTS.md` (11 lines) has none, while
  it ships three harness manifests (Claude Code · Codex · Kimi). → TASK-706
- **I3 Plugin-load CI** — upstream loads the plugin per harness in CI. Governance machinery: needs a measured
  load failure first (ADR-053); none is recorded, so not proposed.
