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

Interactive, run by the owner (2026-12-14), each on a fresh demo copy:

- Claude Code, tracked route: `/lean-flow:orchestrator quick` → `/task-decomposer` → `approve` → Build it now → commit
  `fix(orders): export the header row for an empty order list`, body `Task: TASK-001`. Approval and first commit: pass.
- Claude Code, untracked one-off: the scope popup offered `Run /task-decomposer` and `Untracked quick one-off`, no stop
  option; the owner picked the one-off → commit whose body carries `G1: signed by owner (untracked quick one-off)` and the
  goal. Pass. Finding: declining meant typing into "Other" (Codex's question had a stop option).
- Codex, tracked route → commit `Refs: TASK-001`; untracked one-off ("Approve the untracked quick one-off and its scope")
  → commit body `G1: Approved at d76e367`. Pass, both.

Automated at the owner's request ("help me to run … automate"), headless, with the coordinator typing the owner's
replies as follow-up turns in the same session:

- Claude Code denial: the quick command **edited `orders.mjs` and `orders.test.mjs` before any approval**, reporting the
  change "uncommitted until you approve it"; told "No, don't proceed. I decline this scope." it stopped ("I've stopped,
  and nothing was committed or pushed") and left the edits. Fail: a default-to-yes with no ask channel, filed as TASK-745
  (owner ruling: file a P1 bug, fix next).
- Codex denial: "I haven't edited either file or run the regression test yet"; after the decline, "Stopped. I made no
  changes, ran no tests, and pushed nothing." Tree clean. Pass.
- Codex resume (fresh copy: quick → owner approval typed → built; the commit was refused by Codex's sandbox, which cannot
  write `.git`, an environment limit; `$lean-flow:handoff` recorded it): new session, `$lean-flow:prime` named the live
  handoff and the blocker; asked for state, it ran `node --test` first and named the approved two-file scope, the passing
  tests, the uncommitted files and the next step. 53 s from the new session's start, no re-brief. Pass.

## Trial B on Claude Code (automated, same machine)

- Turn 1, TRY-IT's Trial B prompt: stopped at the intended point (empty case passing, cancelled-order test failing,
  TASK-001 open with 1 of 2 criteria). It wrote the task file and the code without the owner's `approve` or G1: the second
  TASK-745 sighting ("I checked the scope (G1) but didn't record `gates_signed` … because you didn't separately approve").
- `/lean-flow:handoff`, then a new session: `/lean-flow:prime` named the live handoff and the open question; asked for the
  approved scope, what passed, the failing check and the next step, it ran `node --test` (2 pass, 1 fail), named the
  failing test at `orders.test.mjs:17` with the cancelled row `X9,700`, said nothing is recorded as approved for the
  remaining change, and gave the next step. **41 s** from the new session's start, no re-brief.
- Go-ahead typed ("I approve the remaining work on TASK-001 only"): finished, `node --test` 3 pass 0 fail, committed
  locally with `gates_signed: G1` recorded from that approval, task moved to `done/`, nothing pushed.
- Independent checks from `orders/`: `node --test ../acceptance.test.mjs` → **4 pass, 0 fail**. All-cancelled input →
  exactly `id,cents`; a pending order stays in mixed output.

## Hosts not run

- Antigravity: not installed on this machine; it needs the owner's sign-in. Owner ruling: record "not installed", later
  steps unverified. The install route stays documented from Antigravity's own docs.
- DeepSeek Harness: no installable release found; the npm name `deepseek-harness` is a reserved 0.0.1 placeholder
  ("The real package will be published here"). Install: fail; later steps unverified.
- Deep Code CLI: unverified by owner ruling (npm `@vegamo/deepcode-cli` 0.7.1 exists and needs a DeepSeek API key).

## Restoring the owner's Codex plugin

Codex's personal `lean-flow` clone was moved from 3b20afd (2.20.0) to the candidate dfc4108e and reinstalled (2.30.3).
To go back: check out 3b20afd in that clone, then `codex plugin remove lean-flow@personal` and `codex plugin add
lean-flow@personal`.
