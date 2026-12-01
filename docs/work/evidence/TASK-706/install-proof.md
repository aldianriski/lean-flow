# TASK-706 — install by prompt, proved on real input

Run on 2026-12-01 by the coordinator on the owner's instruction ("Execute by you, i approve"), Claude Code 2.1.333, after
`main` was pushed to GitHub at `1c772f1b` (INSTALL.md served: HTTP 200 from raw.githubusercontent.com).

**Precondition.** lean-flow uninstalled from the owner's Claude Code (`claude plugin uninstall lean-flow@lean-flow`, then
`claude plugin marketplace remove lean-flow`); `claude plugin list` and `claude plugin marketplace list` then showed 0
lean-flow entries.

**Scratch repo.** A new empty git repo (one commit, a one-line README) in the session scratchpad, outside any lean-flow
checkout.

## Session 1 — the paste prompt

Headless `claude -p`, session `e41168d8-9e3b-4d57-86b8-6a56ec8485f3`, model claude-opus-5-5, 4 turns, 0.22 USD. Prompt,
verbatim from README § Quickstart:

> Install the lean-flow plugin from https://github.com/aldianriski/lean-flow by following its INSTALL.md for the agent you
> are. Run the commands you can run yourself, then tell me each step only I can do, such as starting a new session or
> choosing the plugin in a menu.

Tools allowed: WebFetch, `Bash(claude plugin:*)`, `Bash(curl:*)`. The agent:

1. Fetched INSTALL.md (`curl` of the raw GitHub URL) and said "I'm Claude Code, so I'll run the Claude Code section."
2. Ran `claude plugin marketplace add https://github.com/aldianriski/lean-flow` and `claude plugin install lean-flow@lean-flow`
   (both exit 0; the repository was cloned and the marketplace validated).
3. Ran `claude plugin list`: `lean-flow@lean-flow · Version: 2.29.0 · Scope: user · Status: ✔ enabled`.
4. Handed back one step: "Start a new Claude Code session. This session started before the plugin was installed, so it can't
   load lean-flow's skills." It also noted that the `/plugins` menu step applies only to Codex.

## Session 2 — a new session runs `/prime`

Headless `claude -p "/lean-flow:prime"` in the same scratch repo, session `322ced17-3216-4415-aa06-8f5143338f12`, 3 turns,
0.24 USD. Its init lists plugin `lean-flow@lean-flow` 2.29.0 from `~/.claude/plugins/cache/lean-flow/lean-flow/2.29.0` and all
16 `lean-flow:*` skills. `/prime` ran and printed its banner:

```
=== PRIME HEALTH: ready, but the repo is not set up yet: only `README.md` exists and nothing is tracked. Next step is `/lean-doc-generator init` ===
Skills:   n/a (no local plugin repo; installed lean-flow is 2.29.0)
Tasks:    0 open · bugs: 0 open
Next:     /lean-doc-generator init. None of CLAUDE.md, CONTEXT.md or the architecture file exists. ...
```

## Verdict

PASS for box 3: the prompt, pasted into a fresh Claude Code session in a scratch repo, installed lean-flow (the agent ran the
two install commands itself) and `/prime` ran in the next session. Both sessions ran headless rather than attended, because
the owner was away; the prompt and the commands were the same. Codex and Kimi were not exercised (box 1 judgment tick).
Total spend 0.46 USD. The owner's Claude Code now has lean-flow 2.29.0 installed, replacing the stale 2.28.0.
