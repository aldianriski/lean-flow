---
owner: Maintainer
last_updated: 2026-12-15
update_trigger: Sprint completed and changes reflected in docs
status: current
---

# lean-flow — Changelog

<!-- Prepend new sprints — newest first. Append-only; never edit past blocks. -->

> **Older than the two minors below** → [`docs/changelog/`](docs/changelog/) — rotated verbatim at
> each new MINOR and reachable only from here (STANDARD §11).

---

## v2.30.5 — the request is never the sign-off (2026-12-15)

**PATCH**: no new skill; the roster stays at 16, and the standard stays spec 0.22.0. The orchestrator's G1 gate now says
the request itself is never the sign-off, so headless Claude Code with no ask channel stops with the scope and the question
instead of building, and the untracked one-off popup offers Stop here. SPRINT-196, prepared on Codex reviews of both
skill diffs and the full local gate (239 pass; its one fail came from close edits in the tree while it ran, and that leg
passed on the clean tree).

### Fixed
- Headless Claude Code no longer treats a detailed request as the G1 sign-off: the orchestrator now says the request is never the sign-off, and with no ask channel and no recorded sign-off a run stops with the scope and the question, writing nothing (SPRINT-196 T1, TASK-745).
- The untracked quick one-off popup now offers **Stop here**, which writes nothing and names the next step, beside `/task-decomposer` and the one-off; it had named only those two, so declining meant typing into Other (SPRINT-196 T2, TASK-747).

---

## v2.30.4 — the second session, shown and fixed (2026-12-14)

**PATCH**: no new skill; the roster stays at 16, and the standard stays spec 0.22.0. Seven shipped skills change what they
say about a lone `TODO.md` (prime, orchestrator, flow, task-decomposer, triage, handoff and the generator), and prime now
advises closing a finished sprint. The host set changes: Kimi Code CLI support ends, Antigravity gets a manifest, and
DeepSeek Harness and Deep Code CLI install through a skills folder. SPRINT-195, prepared on a Codex review of the shipped
diff (no content finding) and the off-host gate (672/0 tests, 249/0 QA).

### Added
- **A second-session demo** (SPRINT-195 T6, TASK-742): a small orders project in `examples/second-session/` with TRY-IT and four independent checks, outside the plugin payload and the repo's own tests.
- **Three new hosts** (SPRINT-195 T7, TASK-743): an Antigravity manifest in lockstep with the others, and skills-folder installs for DeepSeek Harness and Deep Code CLI, documented in INSTALL.
- INSTALL's **Host status** table records what was observed on each host with the SPRINT-195 candidate: Claude Code and Codex install, discover the 16 skills, ask before building, commit and resume (41 s and 53 s); Antigravity was not installed, no DeepSeek Harness release was found, and Deep Code CLI is unverified. INSTALL also documents trying a local checkout on Claude Code and Codex (SPRINT-195 T8, TASK-744).

### Removed
- Kimi Code CLI support; 2.30.3 was the last version that shipped it.

### Fixed
- **`tick-box` refuses empty, malformed, or duplicate sprint stamps before writing** (SPRINT-195 T1, TASK-737). Maintainer-only. Root cause: the stamp pattern matched only a valid value, so an unusable field read as "no stamp" and skipped both checks.
- **`/prime` advises closing a finished sprint before new work** (SPRINT-195 T3, TASK-739): a sprint whose every member sits in `done/` or `cancel/` gets `/lean-doc-generator close`, one line per stream, ahead of every backlog rung; mode-choice checks it before recommending a mode. Root cause: prime's first-match rungs had no finished-sprint rung, so an all-blocked backlog line could win.
- **A lone root `TODO.md` is explained, not just refused** (SPRINT-195 T4, TASK-740): every skill that refuses a v1 layout says a `TODO.md` with no `docs/work/` reads as a v1 store by its name alone, checks that from a file listing without opening the file, and offers either `migrate` (on the owner's approval) or a standalone skill that needs no task store. A mixed tree keeps the migrate-only refusal; the README says this before the first command. Root cause: the existence-only layout rule refused a lone `TODO.md` without saying why or offering another route.
- **The first promise and the first command match what `quick` does** (SPRINT-195 T5, TASK-741): the README, every manifest and the GitHub About now read "Know what you approved, what passed, and what's left when you reopen your coding agent."; the opening says small fixes get scope approval, the proving check and a local commit, and larger ones a design approval and a task record; the first example is the fully qualified `/lean-flow:orchestrator quick …`, and shorter forms are labelled shorthand. Root cause: the headline promised scope and design sign-off and a failing test, which `quick` does not give.

### Known issues
- Run headless (`claude -p`, no ask channel), Claude Code can edit files before the owner approves the scope; it still stops before committing. Interactive sessions and Codex ask first. Tracked as TASK-745.

## v2.30.3 — entry points and docs say what the loop does (2026-12-13)

**PATCH**: no new skill; the roster stays at 16, and the standard stays spec 0.22.0. Five shipped skills change what they
route or record: orchestrator, prime, flow, triage and the generator. SPRINT-194, prepared on a Codex review of the shipped
diff (CLEAR in round 2, after one prime fix) and the off-host gate.

### Changed
- **The maintainer setup lists what the gate needs** (SPRINT-194 T1, TASK-730): git, POSIX sh, Bun at the `engines` version
  and `bun install --frozen-lockfile`. It used to say there was no install step, though the gate's typecheck leg fails without one.
  Maintainer-only; consumer install steps are unchanged.
- **One untracked quick one-off, on a repo with no task store** (SPRINT-194 T2, TASK-731). `/orchestrator quick` on a repo
  with neither `docs/work/` nor `TODO.md` may offer, beside `/task-decomposer` first, to build one low-risk change with no
  task file; only your explicit pick runs it, G1 only, recorded in the commit body. Anywhere else, and for a riskier or
  multi-task request, intake runs first as before. The README's Quickstart says the same. Closes TD-328: a timed run had
  built untracked while the routing said it never does.
- **`/prime` says "no ready work" when every backlog item is blocked** (SPRINT-194 T3, TASK-732). Its `Next:` now follows one
  precedence: active sprint, ready backlog, ungroomed or `needs-info` items (`/triage`), then all-blocked, which names what
  each item waits on and the active epic's next slice, or `/task-decomposer` for new work. Before, a groomed, blocked
  backlog was sent to `/triage` straight after a triage pass. `/flow`'s Feed stage routes the same way, and a night
  run asked for on an all-blocked backlog starts nothing and reports the same line.
- **A blocked task joins a sprint only beside a predecessor that joins** (SPRINT-194 T4, TASK-733). Promote's co-promotion
  rule now also requires no open `blocked-by:` condition, and re-assesses a cancelled predecessor instead of treating it as
  delivered. A task waiting on a measurement stays in the backlog even when every task it depends on is done. `/triage` no
  longer counts a cancelled dependency as satisfied: the task stays `blocked` until you rule whether it still needs the work.
- **migrate keeps a path in place until its outside readers are clear** (SPRINT-194 T5, TASK-734). Its one question now asks
  you to confirm the remaining paths clear, or name the ones with outside readers (and which are critical) and the ones you
  don't know. An unanswered or unknown path is reported as unknown and held like a critical one, until you confirm a
  coordinated change or a compatible transition; an owner-action line alone no longer releases it. A critical or unknown
  reader of `TODO.md` pauses a v1 conversion before it writes. Before, an unanswered path counted as having no outside
  reader, and TASK-716's trial moved a setup doc a deploy job still read.
- **Sprint close files debt in the declared severity vocabulary** (SPRINT-194 T6, TASK-735). Close's tech-debt line now names
  trivial · minor · medium · high, the set the ledger template declares. lean-flow's own 78 open rows that said `low` now say
  `minor` (owner ruling: they mean the same); resolved rows keep their text.

## v2.30.2 — checks fail when they should, and a release says "prepared" (2026-12-13)

**PATCH**: no new skill; the roster stays at 16, and the standard stays spec 0.22.0. Two shipped skills change: the
`/release-patch` push gate and the promote review in `/lean-doc-generator`. The four check fixes are maintainer-only.
SPRINT-193, prepared on a Codex review of the shipped diff (CLEAR in one round) and the off-host gate.

### Changed
- **L-255 is promoted** (SPRINT-193 promote): a retained fixture or sample is first run red on the unchanged code, and its tick
  shows that run. It had sat unpromoted at count 2 through eight promotes under `disposition: retain`, which names where a
  promoted rule stays, not a deferral. Maintainer-only (`.claude/CLAUDE.md`); TASK-736 fixes the promote review that let it slip.
- **`/release-patch` says "prepared, not published"** (SPRINT-193 T5, TASK-729). With a deployment runbook, its push gate now
  points to the runbook's release section in its order and names its Verify section, both by the runbook's own headings, instead of printing one
  single-branch push. Without a runbook the push command is the same, plus a status line saying publishing is your step. Its
  CHANGELOG entry no longer calls the prepared version released. lean-flow's 2.30.0 and 2.30.1 reached `main` while the
  `dist` branch installs read stayed at 2.29.1, because the old gate's one push line was followed and the runbook was not.
- **Promote no longer lets `retain` defer a learning** (SPRINT-193 T6, TASK-736). A learning seen twice is promoted at that
  promote; for a learning, `retain` only means a promoted rule stays where it already is, so a `promoted: no` line never
  carries it. A `.cap-dispositions` row may still use `retain`. L-255 had sat unpromoted through eight promotes this way.
  Root cause: the promote review listed `retain` among the dispositions with nothing tying it to an already-promoted entry.

### Fixed (maintainer tooling)
- **The coordinator precheck judges what is staged** (SPRINT-193 T1, TASK-725 bug). Root cause: `record-line precheck` took the
  staged file names but read their content from disk, so an unstaged correction hid a staged defect. It now checks a copy of the index.
- **A review cannot downgrade its own task** (SPRINT-193 T2, TASK-726). `check-review-depth.sh` compares each review with its
  task's latest consequence line, fails an unknown depth, and owes no review for a cancelled member that was never built.
- **A tick refuses an ambiguous sprint** (SPRINT-193 T3, TASK-727 bug). Root cause: `tick-box.ts` wrote the box before it resolved
  the sprint, and zero or two matching sprint files skipped the checks and exited 0. It now resolves first and leaves the file unchanged.
- **The QA verdict belongs to the run that printed it** (SPRINT-193 T4, TASK-728). A nested green line with a non-zero exit, or
  with exit 0 from another run, no longer reads green locally or on the remote gate.

## v2.30.1 — the knowledge index keeps metadata from CRLF files (2026-12-12)

**PATCH**: no new skill; the roster stays at 16, and the standard stays spec 0.22.0. Nothing changes for consumers: both
fixes are in maintainer-only files. SPRINT-192, released on a Codex review of the shipped diff and the off-host gate.

### Fixed
- **The knowledge index keeps tags and domains from CRLF files** (SPRINT-192, TASK-717 bug). Root cause: `gen-index.sh` matched
  learning headings and `---` frontmatter delimiters against whole lines, so a trailing `\r` hid a CRLF file's metadata, and in a
  mixed-ending file a body field could overwrite a frontmatter one. Each awk pass now drops one trailing `\r` and keeps any CR
  inside a line. Maintainer-only script; no consumer runs it.
- **L-170 is promoted again** (SPRINT-192 promote). v2.30.0's learnings repair reset all 98 entries carrying one pasted pointer, but
  that pointer was L-170's own genuine promotion; the other 97 were the false copies. The repair's count is 139 of 315, not 138.

## v2.30.0 — a promoted rule that fails again comes back for review (2026-12-12)

**MINOR** — no new skill; the roster stays at 16, and the standard is spec 0.22.0 (§10, a MINOR under §15). Restart the
session after installing. Released on a Codex review of the shipped diff since v2.29.1 (R1 NOT CLEAR: 1 Med, 2 Low; the Med
and one Low fixed in b5bf8381, the other Low kept as the existing dispatch.md pattern; R2 CLEAR) and the off-host gate.
SPRINT-190 and SPRINT-191 carry the evidence.

### Added
- **A promoted rule that fails again comes back for review** (SPRINT-191 T3, TASK-719). Before, a promoted learning was never
  looked at again: a recurrence went unrecorded or was filed as a new id. Now `/insights` adds it to the promoted entry's
  `seen` as `held` (the rule caught it) or `failed` (it recurred anyway), and promote's checklist lists every promoted entry
  seen since its last review, plus every open `disposition re-check:` mark, for a keep or re-check ruling. Spec 0.22.0 (§10).
- **migrate asks who outside the repo points at a path before it moves it** (SPRINT-190 T2, TASK-716). Its grep fixes
  links inside the repo, but another repo, CI configured elsewhere or a scheduled job broke silently when a path moved.
  The plan popup now asks once which items have such a consumer; a named item is held unless you approve its move, and
  an approved move adds an owner-action line naming each consumer to update. `TODO.md` removal is never held.

### Changed (maintainer tooling)
- **A task's boxes tick in one call** (SPRINT-191 T4, TASK-721). `record-line tick` takes several box and evidence pairs and runs
  the gate's checkers once, so five boxes take about as long as one; a FAIL still prints and exits 1.
- **A coordinator write gets the gate's finding before it is committed** (SPRINT-191 T5, TASK-722). `record-line precheck`
  runs the gate's own checks on a staged write. The dangling-ref check moved out of `qa-check.sh` into `check-corpus-refs.ts`.
- **98 learnings a pasted pointer had marked promoted are active again** (SPRINT-191 T2, TASK-718): 138 promoted of 315.

## v2.29.1 — the plugin installs as 100 files, and the README gives one short path (2026-12-02)

**PATCH**: no new skill; the roster stays at 16, and the standard is spec 0.21.0. Claude Code users update with
`claude plugin marketplace update lean-flow` and `claude plugin update lean-flow@lean-flow`, then start a new session.
EPIC-027 work from SPRINT-187 to SPRINT-189, released on a Codex review of each task and the off-host gate.

### Changed
- **The Claude Code install holds only the plugin** (SPRINT-189 T4, TASK-713). The marketplace now installs from a `dist`
  branch with `skills/`, `spec/STANDARD.md`, the manifest and `LICENSE`: about 100 files and 0.8 MB instead of 3,024 files and
  57 MB. Most of the old weight was a `node_modules` that Claude Code installed because the repo root has `package.json` and
  `bun.lock` (`docs/research/slim-plugin-install.md`). `bun scripts/build-release-branch.ts` builds the branch; push it before
  `main`. Codex and Kimi still install the full repository. Run `conformance.sh` from a clone; the install no longer carries it.
- **The README Quickstart is one short path** (SPRINT-189 T1, TASK-710): install, then `/orchestrator quick "<change>"`, with a
  three-line glossary for skill, G1/G2 and TASK-NNN. The `/flow` and step-by-step blocks moved to GUIDE.md § Run the whole
  loop. Timed on the published v2.29.0: install to a verified, committed change in 4 min 54 s (TASK-711).
- **Intake can hand straight to the build** (SPRINT-189 T1). When `/orchestrator quick` sends an untracked task through
  `/task-decomposer`, the hand-off now offers **Build it now (quick one-off)**, so a first change needs no sprint.
- README's per-agent install sections moved to `INSTALL.md`; Quickstart links it.
- The README is a short front door (was 592 lines): the sentence and the paste prompt fit the first screen at 1280×800. It
  drops "Upgrading to 2.x" and "Design principles", and fixes the requirements (all three agents; `sh` and Bun only for the
  optional check), the scaffolding and telemetry wording, and the mode count.

### Added
- **Install by pasting one prompt** (SPRINT-187 T2, TASK-706). README § Quickstart opens with a prompt an adopter pastes into
  Claude Code, Codex or Kimi Code CLI; it points the agent at the new root `INSTALL.md`, which now holds each agent's install
  steps and skill spelling. Proved on a fresh install: the agent ran both `claude plugin` commands and handed back the
  new-session step, and `/prime` ran in the next session (`docs/work/evidence/TASK-706/install-proof.md`).
- **A before/after of a gated session** at the top of README § Why lean-flow (SPRINT-187 T1, TASK-705): an ungated agent's
  "Done" beside the same request through the loop.

- **One benefit sentence everywhere an adopter first looks** (SPRINT-188 T1, TASK-707): "Stops your coding agent saying
  'Done' before it is true: you sign the scope and the design, and a failing test comes before the code." It is the README's
  first line, every manifest description and the GitHub About, which also gains topics.
- **GUIDE.md** (SPRINT-188 T2, TASK-708): the loop, how it works, what you get, the conformance check, adapting lean-flow,
  the repo layout and workflow packs, moved verbatim from the README.
- **Tagged releases** (SPRINT-188 T3, TASK-709): v2.29.0 is tagged and published as a GitHub release; every MINOR from now on
  is tagged the same way.

## v2.29.0 — routine work runs in the session; a dispatch needs a named reason (2026-11-30)

**MINOR** — no new skill; the roster stays at 16, and the standard is spec 0.21.0. Restart the session after installing.
Released on a Codex review of the shipped diff since v2.28.0 (R1 NOT CLEAR: 2 High, 6 Med, 3 Low, all fixed in e574920b;
R2 all resolved, one new Med fixed in f9d22a2b) and the off-host gate. SPRINT-186 (TASK-700 to TASK-704) carries the
evidence; the consumer proof in a workdoo snapshot cut Agent calls per lane from 10 to 1 and relayed owner answers from 43 to 0.

### Changed
- **Routine work runs in the session; a sub-agent needs a named reason** (SPRINT-186 T1, TASK-700). `/orchestrator` no longer
  dispatches every Implement step. It builds routine steps itself and dispatches only for bulky output, two or more parallel
  disjoint units, a black-box review, verify or builder check, the cross-model route, or a worker on a host that supports one (the session already carries
  a compaction summary, or the owner or a coordinator brief asks for one); the dispatch names its reason and gets its procedure skill. A lone ready task runs inline unless another named reason applies. ADR-010 carries the amendment.
  Why: on a consumer repo the old rule produced 10 dispatches and 43 relayed messages in one lane against 17 edits of its own.
- **Intake and promote run in the session** (SPRINT-186 T2, TASK-701). `/task-decomposer` and `/lean-doc-generator promote` ask
  their own question rounds instead of relaying each answer to a worker. The worker briefs stay for an attended session with `Agent` and resumable subagents that
  already carries a compaction summary, or where the owner or a coordinator asks for a worker; an unattended promote still parks. The opt-in intake draft check fires on either route's draft.
- **One builder-check reader per G2 batch** (SPRINT-186 T3, TASK-702). The G2 fresh reader now reads every task design in the
  batch in one pass and tags each finding with its task, instead of one reader per task. Each task still gets its own
  `builder-check · Tn` line, so night-run pre-flight is unchanged.
- **A lane is a separate session, never a sub-agent** (SPRINT-186 T4, TASK-703). Asking for a lane or a new session, or opening
  one and asking to delegate to it, now loads the coordinator procedure even while one session runs. A requested lane is
  proposed with its full brief and launched with `claude --bg` only after the owner approves it; a session the owner opened is found with `ListAgents` and sent
  the full brief, which now carries the work rule (routine work inline, dispatch only on a named condition, ask your own popups).

