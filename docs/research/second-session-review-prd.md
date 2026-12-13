---
owner: Maintainer
last_updated: 2026-12-13
update_trigger: An EPIC-028 slice lands or is dropped, or a trial result changes a verdict below
status: current
id: second-session-review-prd
tags: [process, docs, tooling]
domain: governance
related: EPIC-028, EPIC-027, ADR-011, icm-architect-adaptation, trigger-accuracy-audit
---

# Research — what should follow the v2.30.3 review, and in what order?

> **Question.** The outside review of v2.30.3 at `6d0a3b33` recommends making "the second session" the reason
> to keep lean-flow, and names four fixes, a demo, a host check and a 30-day trial plan. Which do we adopt, and how?
> **Verdict.** Adopt all four fixes, the demo and the host check as one sprint (SPRINT-195) under a new EPIC-028
> that absorbs EPIC-027's outside-trial condition. Swap the host set (Kimi out; Antigravity in; DeepSeek Harness and Deep Code CLI by skills folder).
> Treat the Superpowers borrowings as trial-gated experiments, not builds.

## Why this matters

EPIC-027 delivered the front door, the short path and the slim install, but its last condition (three outside
developers) has stalled for lack of testers. The review moves the pitch from "gates" to "recoverable work"
and gives a demo that rehearses it. Getting the order wrong spends effort on capability before demand.

## Source

Owner's input, 2026-12-13: `Lean-Flow-v2.30.3-Review.md`, `Lean-Flow-v2.30.3-Checks.zip` (patch, probes,
before/after logs) and `Lean-Flow-Second-Session-Demo.zip` (orders fixture, TRY-IT, four independent checks).
The review ran no live install or agent session; its suites ran on Node 24 in compatibility mode, not Bun.

## Findings (each checked against `6d0a3b33` on 2026-12-13)

| # | Finding | Checked | Verdict |
|---|---|---|---|
| A | `tick-box` reads an empty, malformed (`SPRINT-90X`) or duplicate `sprint:` field as "no stamp": it ticks, skips freeze + layers, exits 0 | confirmed at `scripts/lib/tick-box.ts:80`; patch applies clean | **fix** — defect, maintainer-only (Other G) |
| B | README headline promises scope + design sign-off + failing test; the example is a typo; Quick gates scope only | confirmed (README l.5, orchestrator mode table) | **fix** — adopt the review's line everywhere (owner ruling) |
| C1 | Any root `TODO.md` reads as v1/mixed by existence, so a personal checklist routes a newcomer to migrate | confirmed (prime § Resolution, mode-choice § Untracked one-off) | **fix** — keep the existence rule (owner ruling); explain a lone TODO.md and offer a standalone route before migrate |
| C2 | Three hosts documented, only Claude Code exercised end to end; the approval popup is Claude-specific | confirmed (INSTALL.md) | **fix** — host matrix, with the swap below |
| D | A finished active sprint plus an all-blocked backlog: `/flow` and mode-choice say close, prime's first-match list has no finished-sprint rung | confirmed by reading prime's rungs; no live failure | **fix** — advise close first, per stream |
| Demo | Orders fixture: 1/4 checks before, 2/4 after the header fix, 4/4 after filtering | not re-run yet | **ship** as an in-repo example outside the dist payload |

## Host set (owner ruling 2026-12-13)

- **Kimi Code CLI — removed now**, noted in CHANGELOG; no outside users are known.
- **Google Antigravity — added.** It loads SKILL.md skills and installs Agent Plugins (`plugin.json` +
  `skills/`) from a GitHub URL with `agy plugin`. *Source:* [Antigravity skills docs](https://antigravity.google/docs/skills),
  [Agent Plugins announcement](https://developers.googleblog.com/agent-plugins-package-your-skills-tools-and-more/).
- **DeepSeek Harness (DSH) — added** as the supported DeepSeek host. No official manifest spec was found; its
  plugins are code packages, and sources describe skills as a SKILL.md folder copied into `~/.agents/skills` or
  `~/.dsh/skills` (unofficial, confirmed in the matrix run). *Source:* [DSH skills guide](https://dshplugin.app/guides/deepseek-harness-skills).
- **Deep Code CLI — documented route**: it reads SKILL.md from `.agents/skills/`. DSH and Deep Code CLI share one
  skills-folder install section, no manifest. Deep Code CLI may stay unverified in the matrix.
- Each host row publishes version, date and last observed outcome for install · discovery · approval · denial ·
  first commit · resume. A host with no ask channel must stop with a clear next step, never default to yes.

## Borrowed from Superpowers (trial-gated, not built now)

| Pattern | Experiment | When |
|---|---|---|
| Copyable entry prompts | one prompt for a small change, one for resuming; watch whether a tester recalls the entry next day | with the trials |
| Fewer needless questions | count how often Quick asks for what the prompt or repo already says; publish prompt, host, n, result | with the trials |
| Issue template | one "I got stuck" template: host, version, sanitized prompt, expected, observed, first confusing step | with the trials (D1 allows docs) |
| Observed sessions | one recorded session before and after an onboarding or routing change; offline fixtures kept | per change |

## The 30-day plan, as EPIC-028 slices

1. **Days 1–3 → SPRINT-195:** A · D · C1 · B · demo · host swap · host-matrix run (owner at each host, last).
2. **Days 4–10 → outside trials:** three developers new to lean-flow (one frequent Claude Code user, one
   Superpowers user, one on another host) each try a real task from the README alone. Record per participant:
   alias · host + version · task + route · minutes to a verified change · first obstacle · resume · new task by day 7.
3. **Days 11–17 → reuse check:** ask the same people once, seven days on. A scheduled demo is not reuse.
4. **Days 18–30 → fix the most repeated obstacle;** publish a short recording, the sample, a host matrix and a CHANGELOG entry.

**Decision rule.** Three independent first tasks within an hour each, and at least two voluntary second uses
within seven days. These counts steer the next iteration; they do not prove broad demand.

## Out of scope / open questions

- The review's regression probe script is not vendored: the patch's three fixtures in the existing TS harness cover it (no new `.sh`).
- A missing-note resume on a fresh clone (handoff lives in the OS temp dir) → a later trial, after same-machine recovery.
- Who the testers are → owner action, unchanged from EPIC-027.
