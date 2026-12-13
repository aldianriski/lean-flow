# TASK-741 — first promise and first command, observed

Date 2026-12-14 · SPRINT-195 T5.

- **D2's line** ("Know what you approved, what passed, and what's left when you reopen your coding agent.", EPIC-028 D2)
  is the README's first line under the title and the `description` of `.claude-plugin/plugin.json`,
  `.claude-plugin/marketplace.json` (its plugin entry, the only description there) and `.codex-plugin/plugin.json`:
  `git grep -c -F` finds it once in each of the four files; all three manifests parse as JSON.
- **GitHub About**, after the owner approved the change (popup, "Change it now"): `gh repo edit … --description` then
  `gh repo view aldianriski/lean-flow --json description` →
  `{"description":"Know what you approved, what passed, and what's left when you reopen your coding agent."}`.
- **First example**: README step 2 shows `/lean-flow:orchestrator quick "Export the CSV header even when there are no
  orders. Keep nonempty output unchanged. Show the failing test first."`. The install paragraph says `/prime` is
  shorthand for `/lean-flow:prime` and that later examples use the shorthand; INSTALL's Claude Code and Codex notes say
  the same (Codex: `$lean-flow:skill-name` for either form).
- **Opening**: "Small fixes get your scope approval, the check that proves them and a local commit. Larger changes also
  get a design approval and a task record the next session picks up." Nothing promises a design gate on quick; GUIDE
  already describes quick as G1 only.
- **Census of the old line** ("Stops your coding agent saying 'Done' …") outside CHANGELOG and archives, with
  `docs/work/done/` and `docs/work/evidence/` counted as archives (owner ruling, G2): 0 files. TASK-740's TODO.md note
  survives at README "Have a `TODO.md`?", ahead of step 2.
- **Real first command**: the exact first example was run by real Claude Code dispatch in TASK-740's exercise (four repo
  shapes, docs/work/evidence/TASK-740/four-shapes-exercise.md); it resolved to the lean-flow orchestrator in each.
