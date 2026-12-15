# TASK-747 — the untracked one-off popup offers Stop here

Date 2026-12-15 · SPRINT-196 T2.

## Box 1 — the popup offers a third option (read-through, Tier P)

`skills/orchestrator/references/mode-choice.md` § Untracked one-off now lists three options: `/task-decomposer` first
(recommended), **Untracked quick one-off**, and **Stop here** last ("leave this request untracked and make no changes").
On Stop here the agent changes no file, runs no skill (not even `/task-decomposer`), returns `stop` and emits one
`Next: /task-decomposer "<the restated goal>"` line. This matches § Recommendation and options (Stop here last, at most
four options) and § Offer and return (`stop` ends the chain, `Next:` advice only).

Codex review (`codex exec`, read-only): no high; one medium (Stop here could fall through to `/task-decomposer`, since
orchestrator § Intake routing says run it first) and two lows (vague "writes nothing", no option description), fixed in
one builder retry by making the stop terminal in the paragraph itself; the re-review found the medium resolved and no new
high or medium.

## Boxes 2–3 — owner-attended Claude Code run

Not run: the popup is never offered headless, and the owner ruled (2026-12-15) that this manual attended run is skipped
(scope-change in the SPRINT-196 log). Boxes 2–3 are ticked as waived, not observed.
