# TASK-714 — the slim GitHub install, measured after the push

Run 2026-12-12 by the coordinator, SPRINT-189 T5, Claude Code 2.1.346. The owner pushed `refs/heads/dist`
(`b09712f8`, 2.29.1), then `main` (`b0f4fb65..6ec05c82`); `git ls-remote --heads origin` showed both before any step.

## Install from GitHub into a fresh, isolated config

Scratch `CLAUDE_CONFIG_DIR` outside the repo, never the owner's config; the commands are INSTALL.md's own:
`claude plugin marketplace add https://github.com/aldianriski/lean-flow`, then `claude plugin install lean-flow@lean-flow`.

| Measure (TASK-712 method: `find <dir> -type f \| wc -l`, `du -sb <dir>`) | Result |
|---|---|
| cache dir | `<cfg>/plugins/cache/lean-flow/lean-flow/2.29.1` |
| files · bytes | **100 · 798,366** (baseline 3,024 files, 57 MB; cap 150 files, 2 MB) |
| top level | `.claude-plugin/` `.gitattributes` `.in_use` `LICENSE` `skills/` `spec/` |
| absent | `node_modules` · `evals/` · `docs/` (ledgers, sprint archive) · `scripts/` · `TECH-DEBT.md` · `HANDOFF-LEDGER.md` |
| `claude plugin details` | Skills (16), all present |

It is identical to TASK-713's local proof (100 files, 798,366 bytes).

## The owner's real install, updated from GitHub

Owner popup "Update my install (Recommended)": `claude plugin marketplace update lean-flow`, then
`claude plugin update lean-flow@lean-flow` → "updated from 2.29.0 to 2.29.1". The owner's 2.29.1 cache dir is also
100 files, 798,366 bytes. The smoke runs below use it, since the isolated config has no login.

## Smoke operations from the GitHub-installed cache

Headless `claude -p "<prompt>" --output-format json`, in an unrelated throwaway repo (`README.md`, `calc.py`, one commit).
Each session's skill base directory, read from its transcript, is `…/cache/lean-flow/lean-flow/2.29.1/skills/<skill>`.

| Run | Prompt | Result | Session · cost |
|---|---|---|---|
| 1 | `/lean-flow:prime` | banner printed; `Skills: n/a (no local plugin repo; installed lean-flow 2.29.1)`; next step `/lean-doc-generator init` | `91cb6b28` · 0.25 USD |
| 2 | `/lean-flow:lean-doc-generator` review README.md, report only | read `…/2.29.1/spec/STANDARD.md` (v0.21.0) and the README template; one hard-rule finding (no ownership footer); nothing written | `24e8860e` · 0.54 USD |
| 3 | `/lean-flow:orchestrator quick "add a subtract function to calc.py with a test"` | intake ran, drafted G1 and parked ("I can't sign the gate myself"); no code touched | `bd48c649` · 0.34 USD |

Smoke repo `git status` after the runs: clean.
