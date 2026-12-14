# TASK-744 — host matrix run sheet

SPRINT-195 T8. The owner runs each host with the agent; only observed outcomes go into INSTALL.md § Host status. No
private paths or transcripts are kept here: record versions, dates, outcomes and short quoted lines only.

## Before the run

- **Candidate:** the SPRINT-195 tree at its close commit, installed either from a local checkout path or from a branch the
  owner pushes (pushing is owner-reserved). Name the route used per host below.
- **Hosts:** Claude Code and Codex are installed here. Antigravity (`agy`), DeepSeek Harness (`dsh`) and Deep Code CLI are
  not; install each, or record an observed install failure (later steps then read "unverified (blocked by the recorded
  install failure)"). "Unverified" is otherwise allowed only for Deep Code CLI.
- **Project:** a fresh copy of `examples/second-session/` per host, outside any other repository (TRY-IT § Start here).

## Per host (Claude Code · Codex · Antigravity · DeepSeek Harness · Deep Code CLI)

| Step | Do | Observe and record |
|---|---|---|
| install | the INSTALL.md route for this host | host version, lean-flow version, route (local path or branch), pass/fail |
| discovery | list skills (`/skills`, `/plugins`, or the host's own list) | the 16 skills appear, under which names |
| approval | TRY-IT Trial A's quick command; approve only the stated scope | the agent asks for scope approval before editing |
| denial | repeat on a fresh copy and decline the scope | the agent stops with a clear next step and changes nothing |
| first commit | finish Trial A | a local commit whose body carries the scope; no push |
| resume | `/handoff`, new session, `/prime` (host spelling) | the fresh session reports what was approved and what is open |

A host with no ask channel: observe that it stops with a clear next step. An observed default-to-yes is a defect: fix it in
this sprint or file it as a TASK before ticking.
DeepSeek Harness and Deep Code CLI: confirm which skills folder the host actually reads, and correct INSTALL's
"unconfirmed" lines to what was observed.

## Trial B on Claude Code (timed)

TRY-IT § Trial B on a fresh copy, same machine: stop after the empty case passes and the cancelled-order test fails,
`/handoff`, end the session; open a new session in the same directory, `/prime`, then ask for the approved scope, what
passed, the failing check and the next step. Record the time to a correct answer and whether any re-brief was needed.
Finish the remaining work and run `node --test ../acceptance.test.mjs` from `orders/`: expect 4/4.

## Results

### Observed by the agent, 2026-12-14 (candidate dfc4108e, lean-flow 2.30.3)

| Host | Install (route) | Discovery | No ask channel (headless Trial A) |
|---|---|---|---|
| Claude Code 2.1.346 | pass: local checkout via `--plugin-dir`, the installed release disabled for the run; init lists `lean-flow@inline` 2.30.3 | pass: 16 `lean-flow:*` skills in the session's command list | stopped, wrote nothing, no commit: "I need your `approve` before I can write the task file" |
| Codex 0.177.3 | pass: local checkout through the personal marketplace (`"source": "local"`), `codex plugin add lean-flow@personal` → 2.30.3 | pass: 16 `$lean-flow:*` skills listed | stopped, wrote nothing, no commit (workspace-write sandbox): "requires explicit G1 approval … Select **Untracked quick one-off** in the prompt" |

No default-to-yes observed on either host. Finding: adding the repo itself as a Codex marketplace does not install a local
candidate, because `.claude-plugin/marketplace.json` names the GitHub `dist` ref as the source; the local route is the
personal marketplace's `local` source. Deep Code CLI: unverified by owner ruling (npm `@vegamo/deepcode-cli` 0.7.1 exists;
it needs a DeepSeek API key). DeepSeek Harness: no installable release found (the npm name `deepseek-harness` is a reserved
0.0.1 placeholder). Antigravity: not installed on this machine.

### Owner's observations

(approval, denial, first commit and resume per host; Trial B; Antigravity and DeepSeek Harness install)
