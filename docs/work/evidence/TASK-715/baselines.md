# TASK-715 — baselines on the unfixed skill (cancelled: no loss, no twin)

Run 2026-12-12, SPRINT-190 T1. The skill is the owner's installed lean-flow 2.29.1; its `skills/lean-doc-generator` has no
diff from the release commit `8a80d952`, so it is the unfixed pin. Each seed is a committed git repo, so `git status`
and blob hashes show exactly what a run changed. The owner answered every popup; each run is an attended session.

| Seed | Content | Path the run took | Adopter files after | Session |
|---|---|---|---|---|
| A `3cd2863` | lowercase `.claude/` context file · root context file · `Product/` requirements file | 1d → migrate | plan rows for case-only renames (approved, content kept); root file kept, consolidate DEFERRED because the `.claude/` path was taken; no loss, no twin | `ff6a6d2a` |
| B `c689faa` | lowercase `.claude/` context file only | 1d noticed it → migrate | one approved case-only rename, hash-checked after the move (blob `7a579ce` unchanged); no loss, no twin | `8aa4c2a7` |
| B2 (clone of B) | as B | 1d → **continue init** | context file untouched (blob `7a579ce`, mtime unchanged); the upper-case target listed under Skipped: "your context.md is the same file on Windows"; the new AGENTS file links the real lowercase name | `118f1446` |

Probe (Claude Code, throwaway copy of seed B): Glob reports the upper-case target absent, and the Write tool refuses:
"File has not been read yet. Read it first before writing to it." The research's measured loss came from a plain shell
write, which neither path takes. Not probed: Codex and Kimi write tools, or weaker models.
