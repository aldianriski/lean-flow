---
owner: Maintainer
last_updated: 2026-12-15
update_trigger: A learning confirmed at Sprint Close, or a learning promoted to a durable rule
status: current
---

# lean-flow — Learnings Ledger

Append-only record of confirmed corrections and patterns surfaced at Sprint Close. A learning that
**recurs (count ≥ 2)** is promoted into a *durable* rule and marked below. The home is not a menu pick:
apply **DOCS_Guide §10's placement test** — ask which flows can hit the failure, then place the rule
where all of them read. **A promotion names its disposition** (TASK-384): the pointer line reads
`- **L-NNN → promoted: <where>** · disposition: <kind> — …`, kind ∈ replace · merge · move-to-reference ·
automate-into-check · retain (`retain` carries its justification) — a promotion with no `disposition:` is not done.
Reviewed at every **Sprint Promote** before planning.

<!-- Newest first. Never edit a past entry except to bump `seen` / `count` or set `promoted`. -->

<!-- Per-entry metadata (schema, ADR-009): the heading carries `[tags: <tag>] [status: active|promoted|superseded]`;
     the body keeps `seen · count · promoted · related`. Tags: process · docs · tooling · edit-safety · sprint-model.
     The by-tag index is GENERATED corpus-wide into docs/knowledge-index.md — `sh scripts/gen-index.sh`. -->

> **By-tag index** → [`docs/knowledge-index.md`](knowledge-index.md) — generated corpus-wide by
> `scripts/gen-index.sh` (LEARNINGS + ADRs + research). This file is the LEARNINGS SSOT; the index is derived.

> **Id policy — monotonic, never reused:** a pruned/promoted entry's id retires forever; the next
> new id continues from the highest id **ever issued** (currently **L-334**), not the highest visible.
> `L-001`–`L-021` above stay valid as-is — this rule starts now, not retroactively.
> **Retired ids:** `L-022`–`L-042` pruned/promoted → durable rule in `CLAUDE.md` anti-patterns ·
> skill red-flags · sprint archive. `L-016`/`L-017` were briefly reused pre-policy — the ORIGINAL
> 016/017 content is retired; today's `L-016`/`L-017` above are the current, legitimate entries.

---

## Durable rules moved out of CLAUDE.md (TASK-384 · SPRINT-112)

Detail of the `.claude/CLAUDE.md` § Anti-Patterns rules whose one-liner now points here. Each entry is the rule's **original text, moved verbatim** —
the always-loaded file keeps the rule's force in one line, this on-demand section keeps the proof. TASK-506 (SPRINT-140) extended it
to the rules in § Project Overview, § Definition of Done and § Behavioral Guidelines. Each is recorded through the disposition route
(`disposition: move-to-reference`); the `L-NNN` ids named are the learnings whose own bodies collapsed to a pointer, so this text is their record.

### spec-only

- **spec-only → moved: docs/LEARNINGS.md` § Durable rules › spec-only** · disposition: move-to-reference — one-liner kept in `.claude/CLAUDE.md` § Anti-Patterns · learnings: L-007 · L-058 · L-137 · L-142 · L-165 · L-166 · L-168 · L-169 · L-186 · L-255 · L-284

❌ Shipping a new behaviour **spec-only** — a new capability's final DoD must be *exercised once on real input* (the spec-only-debt trap: TD-001 · SPRINT-004 T3/T5 → L-007); for a **gate** that is only half the bar — a gate is also exercised once on input that **must FAIL**, one fixture per check, each failing with its *named* finding, because a gate's worst failure is the silent false-negative that passes a real violation (L-058 ×2: proven live when one stripped guard clause made a shipped preflight report CLEAR on a real overlap). **Retain those fixtures** — deleting them with the prototype leaves the gate unguarded (TD-012). **And a suite that goes green on its first run has not been shown to discriminate** — fixtures and code written in one session agree by construction, so seed the design you rejected (or break each assertion in turn) and confirm *exactly* the cases that carry the claim redden. **Verify the seed landed** (`cmp` against the pristine copy, and restore under a checked hash): a patch that never applied reports the suite green, which is indistinguishable from a suite that discriminates — three did in one pass, and a timeout left a seeded break in a shipped file (L-137 ×2). **The seeded pass itself needs guarding, because a break that does not redden its case has tested nothing and scores as a pass** — three did in one sprint: an errored `sed` wrote an *empty* file that every guard accepted (`cmp` saw a change; `sh -n` accepts an empty script) and the suite went red for the wrong reason; a control passed *vacuously* because its rule did not exist yet; a fixture wrote its trigger phrase in prose where the anchored pattern could never match it. So require the seeded artifact to still **parse** *and* still be a **targeted** break (assertion count unchanged, line count within one of pristine — a demolition is not a discrimination), and require the case to **redden while a sibling control stays green** (L-142 ×3). **Which bar applies is declared, never inferred (ADR-029):** Tier **G** (guard — the conformance engine, `check-*.sh`, eval harnesses, `qa-check` gates) takes everything above, because a false negative there is silent by construction; Tier **X** (executable non-guard — emitters, adapters, generators, run plumbing) takes the retained fixture *without* the discrimination proof; Tier **P** (prose — SKILL.md, templates, docs, spec text) takes G1 and a read-through. **L-007 binds all three** — the exercise-on-real-input half is not what is expensive. **For a skill change, real input means the changed skill run headless from a pinned clone of the commit (`--plugin-dir`, in a scratch worktree or copy)**: the installed plugin never sees an unreleased change, and a simulated reader of the edited text is not a run (L-284: SPRINT-159's runs found what the diff did not; SPRINT-195 T4's simulated reader reported no read of `TODO.md` while the real `claude -p` dispatch opened it twice). Declare the tier at G2 beside `class:`, default **up** when unsure, and re-tier on discovery if something turns out to guard. **Two further bars, both promoted at SPRINT-087 after recurring: (i) a guard is pointed at its own motivating case before it is ticked** — fixtures prove a *branch works*, only the real artifact the debt row cites proves the branch is *reachable*, and a guard keyed to a shape the system never emits is an absent guard that clears every proof above (twice: an absence detector anchored to the *unattended* rollup line while every sprint here is attended, then a schema wired into every file documenting it and none producing it — L-166 ×2 · L-105's spatial sibling). **(ii) every Tier G change gets an outside reviewer, dispatched worktree-isolated** — not because the author is careless but because *nothing the author can run finds these*: across two sprints, every guard defect was caught by an independent pass or a disagreeing second number and **none** by recalling the governing rule, which was loaded and on screen each time (L-165 ×2). Isolate the reviewer: adversarial verification *writes* — it seeds breaks in the tree it reviews — so a non-isolated reviewer plus any `git add -A` ships a corrupted guard inside an unrelated commit (L-168). **(iii) the evidence block states its hash convention and uses ONE** — an unreproducible proof of reproducibility is worse than none, because it looks checkable. Twice in one sprint a `restored under a checked hash` figure failed to verify for a reader: one block mixed the **LF git blob** and the **CRLF working tree** inside a single evidence trail, so on a stock Windows checkout one hash matched and the other did not while both files were byte-perfect; another stated `git show | sha256sum` and silently used a raw working-file hash, costing its reviewer a reconciliation of exactly 391 CRLF line-endings. Both were harmless and both burned real review time — the failure is not the mismatch but the *unstated method*, which leaves a mismatch carrying no information. Prefer `git show <ref>:<path> | sha256sum` (hashes the committed LF blob, reproduces anywhere) or `git hash-object <path>` against `git rev-parse <ref>:<path>` (normalization-aware by construction rather than by discipline). What is indefensible is leaving the method unstated, or mixing methods in one block (L-169 ×2). **(iv) fixtures discriminate a guard's BRANCHES; nothing above discriminates the SET of artifacts those branches run over.** SPRINT-094 built three guards that each cleared every bar here — motivating artifact, retained must-FAIL per check with its named finding, sibling control, seeded-break proof under one stated hash convention — and three independent worktree-isolated reviews returned the *same* verdict in different words: **the detection logic is sound; the member set it runs over is not.** One selected a member row by matching the sprint id against the *whole row*, so a row whose prose merely mentioned another sprint won; one required a paired `archive/logs/` file that **45 of 91** archived sprints do not have, including the very case its own commit cites; one's `EXPORT_RE` admitted only `export function|const|class NAME`, so `export { name }` and `export default` never entered the examined set at all — no finding, and no signal anything had been skipped. **Every bar above is structurally blind to this**, because a fixture is written against the shape the detector reads and a seeded break is drawn from branches that exist, so both instruments sit *inside* the set; the set is the one property with no reader. So: **enumerate the population the guard must cover, then write at least one fixture that varies the SELECTION rather than the verdict** — a member reached by the other glob arm, a row selected by the other column, a symbol declared in the other syntax. The cheap tell is a suite where every fixture shares an incidental structural property nobody chose deliberately (L-186 — L-166's population-level sibling: that rule asks whether the guard is reachable for its *motivating* artifact, this one whether it is reachable for every *other* artifact of the same kind).

### edit-safety

- **edit-safety → moved: docs/LEARNINGS.md` § Durable rules › edit-safety** · disposition: move-to-reference — one-liner kept in `.claude/CLAUDE.md` § Anti-Patterns · learnings: L-009 · L-037 · L-042 · L-045 · L-049 · L-057 · L-059 · L-060 · L-067 · L-081 · L-120

❌ Edit-safety — four traps where **the report and the artifact disagree**: **(a)** `git add <shared-file>` while another stream/task has WIP in it — stages their uncommitted work into your commit (contaminates at the **commit** phase → mis-attributed history); serialize, or `git add -p <shared>` + verify `git diff --cached` (L-042 · L-037). **(b)** Trusting a **structure-adjacent Edit** — a markdown table-row / list-entry edit can silently fuse neighbouring entries while grep and line caps stay clean; re-read the whole structure after (L-009 ×3). **(c)** Trusting a command's **self-report** — an exit code or reply channel is evidence about the *reporter*, never the artifact: a gate piped into a formatter returns the formatter's status · a failed redirect reports non-zero before the gate ran · `commit` stores a mangled subject at exit 0 · a killed subagent reports failure over valid output already on disk. Non-zero with no report behind it is not a verdict; zero is not a pass — inspect what the command was meant to produce, and for a fan-out treat the per-unit output **file** as the signal (L-045 · L-049 · L-057 · L-059 · L-060, 7× / 5 sprints). **The action, not just the caution: run the gate as its own call, then read the gate's own verdict line — never a status handed back through a wrapper.** `gate | tail && commit` reads `tail`'s status; `gate > out; echo $?` reads `echo`'s, and a harness reports *that* as the run's exit code. Both shapes commit through a red gate while looking green, and "read its exit code" is not enough — the number to read is the one the gate **prints** (`N pass, M fail`; M is the verdict). Twice now the clause was loaded, correct, and unfired, because a redirect reads as capturing output rather than as gating an action (L-120 ×5). **(d)** Trusting a **result across an environment boundary** — an env workaround is *inherited*, so it silently changes children it was never meant to reach, and the failure surfaces far from where it was set: `MSYS_NO_PATHCONV=1` (set so a `/skill` prompt isn't path-rewritten) propagated into the QA gate and broke `git -C`, producing a red gate on correct code that survived two wrong diagnoses. Scope a workaround to the one invocation needing it; when a check differs between two contexts, **diff the environments before the code** (L-067 ×2 · L-081).

❌ **Committing on a precheck's PASS without its staged-file count** — one stale path in a `git add` list (a task file `record-line move` already renamed) aborts the whole add and stages nothing, and the precheck then passes over whatever was staged before. Before committing, read the count the precheck prints against the files you meant to stage, and never hide `git add` errors behind `2>/dev/null` (L-339 ×2).

❌ A **scope-change entry that names a path no task declares** — the scope-change leg attributes an entry by its **heading**, so the heading names every `Tn` whose paths its body names, and every path the body names sits in one of those tasks' `Layers:` (touched) or `Cites:` (only named). The log is append-only, so a slip costs a `Cites:` fix and a second full gate. After appending one, run the leg (`bun scripts/lib/check-sprint-by-reference.ts <sprint> --scope-change`, or `bun scripts/merge-check.ts`) and read the verdict line it prints before committing (L-234 ×2). The leg reads every backticked file- or folder-shaped span in the body as a path, so write each path in full and leave folder words as plain prose (L-257 ×2). The same holds in every governed field a guard parses (tick evidence, a log entry's paths, Plan lines): a backticked, path-shaped token there is a claim the guard will check, so use one only for a file the task touches or cites, and plain words otherwise (L-261 ×2).

❌ **Ticking a box with only part of the checks that read the touched file** — before ticking a task that changed a shipped file, census every reader of it across `scripts/` and `evals/`, not `qa-check.sh` alone: the harnesses that name it **and** the gate legs that scan it (prose density, doc caps, count claims). Run each one as itself; an ad-hoc command that re-derives its rule is not that check, and a ratchet against a baseline is exactly what a re-derived threshold misses (L-251 ×4). A dispatch brief names those checks for its builder, typecheck included: Bun runs TypeScript without type-checking it, so a green `bun test` says nothing about types, and every brief that touches `.ts` names `bunx tsc --noEmit` among the checks to run before commit (L-262 ×2). The population runs the other way too: a corpus of another repo's code landed as fixtures is read by every repo-wide tool that globs the tree, so in the same change list each one (typecheck, test runner, linters, prose and cap checks) and exclude the corpus from it (L-267 ×2).

❌ **Ticking a member that sits in a folder its task's `Layers:` does not name, under a `Tn:` subject** — the tick is a write the leg cannot attribute to that task, so it fails `layers observed` at close. Commit it as a bare `sprint(N):` coordinator write, as L-238 already rules for status moves. Declaring `review/` at promote instead guesses the route and fails whichever way the guess goes (L-258 ×2).

❌ **Writing escape-heavy source through an escaping layer** — a shell heredoc into Python into TypeScript can turn a backslash or `\n` into a literal byte or a real newline that still reads right in review. Write regex and escape-heavy source with the Edit tool; when a script must do it, build the characters with `chr(92)` and `chr(10)`, assert a match count, and re-read what landed (L-266 ×2). A scripted text step can also leave a non-UTF-8 byte (a Latin-1 write, a byte-wise `cut -c`): check the file is valid UTF-8 (`iconv -f UTF-8 -t UTF-8`) before committing it or piping it to another CLI as a prompt (L-295 ×2).

### plugin-cache

- **plugin-cache → moved: docs/LEARNINGS.md` § Durable rules › plugin-cache** · disposition: move-to-reference — one-liner kept in `.claude/CLAUDE.md` § Anti-Patterns · learnings: L-010 · L-021 · L-277

❌ Plugin-cache traps (`~/.claude/plugins/cache/…`), both directions: **editing** it instead of the repo source (`skills/…`) — the cache is read-only output of `plugin install`, edits there don't ship, and a cache Read doesn't satisfy read-before-edit (L-010); and **running** from a stale copy of it — a live session keeps the cached version it started with, so at session start read the `Skills:` freshness row `/prime` now emits (base-dir version vs `plugin.json` — v1.23.0), or check the **base-dir version printed in each skill's invocation header** when priming is skipped; never `/plugin`'s report (L-021 ×2: Sprint-023 read as a code gap; Sprint-039 ran a whole sprint on 1.18.0 skills against a 1.22.0 repo, surviving only because references were read from the repo — reaching *past* the stale procedure, not following it). **`--plugin-dir` does not settle which copy runs:** an interactive session started with it can still load the installed copy, while a headless run loads the checkout; disable the installed plugin for the session (`--settings` with it `false` under `enabledPlugins`) and read the skill's printed base directory (or the init event's `<plugin>@inline`) before trusting the output (L-277: SPRINT-155's two interactive clinic `init` runs loaded 2.19.1 and were discarded; SPRINT-195 T8 confirmed the `--settings` route).

### consumer-side

- **consumer-side → moved: docs/LEARNINGS.md` § Durable rules › consumer-side** · disposition: move-to-reference — one-liner kept in `.claude/CLAUDE.md` § Anti-Patterns · learnings: L-015 · L-016

❌ Evaluating a change only against lean-flow's **own dogfooding**, never the **consumer who installs it** — every change checks its consumer-facing surface (skills self-contained **and** adaptable · README/CHANGELOG reflect user-visible changes · no repo-specific path — `scripts/…`, `docs/knowledge-index.md` — leaked into a generic skill/template). We repeatedly shipped maintainer-correct-but-consumer-leaky changes (SPRINT-014 → L-015). **Corollary (L-016):** when the repo *can't* dogfood a feature — its substrate is absent (a markdown repo has no testable code, so `/tdd` never fires) — verify on the **consumer path** (trace the consumer scenario / exercise the mechanism), never read "didn't fire in our repo" as either broken *or* fine.

❌ Proving "without the plugin" from a **sub-agent** — it inherits the host session's plugins and CLAUDE.md, so it can never be the agent with no lean-flow installed. Run the proof as a separate headless process (`claude -p --setting-sources local --disable-slash-commands --output-format stream-json`, stdin redirected from `/dev/null`, in a trusted folder outside `~/.claude/`) and judge it from that run's own `system/init` event, not from the agent's report (L-241 ×2).
  Pick that folder for trust first: an untrusted one (the scratchpad, a fresh clone) denies every write, while a worktree inside a trusted repo inherits the trust. Pass it as the long path; an 8.3 short path (`HYPEAM~1`) misses the match and fails the same way. A headless run never writes a plugin manifest or the README footer, so a bump stays in the attended session (L-249 ×2).

❌ Stating a rule in a skill and again in its reference or template with different conditions — a consumer's run follows the softer one, and review reads both and passes. When a rule is written twice, give both the same condition, and prove it with a run whose prompt never names the rule (L-290 ×2).

### wiring

- **wiring → moved: docs/LEARNINGS.md` § Durable rules › wiring** · disposition: move-to-reference — one-liner kept in `.claude/CLAUDE.md` § Anti-Patterns · learnings: L-020

❌ Shipping a new capability **without wiring it into the jobs that trigger/chain it** — a behaviour written only in its own file is half-shipped. Wire every trigger point + downstream consumer (entry routing · dispatch/reviewer brief · the `/flow` conductor · the `CONTEXT.md` SSOT) and verify it *fires* end-to-end. Shipping ≠ wiring (SPRINT-022 audit: dispatch · review-split · fog-mode all shipped half-connected → L-020).

### roster

- **roster → moved: docs/LEARNINGS.md` § Durable rules › roster** · disposition: move-to-reference — one-liner kept in `.claude/CLAUDE.md` § Project Overview · learnings: L-210 (no entry holds the TASK-366 withdrawal)

- **Hooks and agents are admissible**, held to ADR-001's curation bar (ADR-044) — *admissible* is
  not *present*: the first hook candidate was **withdrawn at outside review** (60% false positives
  on real transcripts, and English-only patterns that missed the maintainer's own bilingual cases —
  `TASK-366`). "No hooks / no scaffold / no agents" was a *proxy* for *curated* that began being
  enforced in place of it, and "no scaffold" was flatly **false** for as long as `init` has shipped,
  because a negative claim has no diff that ever makes it look wrong. **Describe the roster; never
  advertise an absence — and never describe a roster you have not re-checked.**

### flow-blocking-question

- **flow-blocking-question → moved: docs/LEARNINGS.md` § Durable rules › flow-blocking-question** · disposition: move-to-reference — one-liner kept in `.claude/CLAUDE.md` § Anti-Patterns · learnings: none (SPRINT-012 T1)

❌ Parking a **flow-blocking open question** in a doc (a `TBD` / silent `assumes:`) instead of surfacing it — a question that blocks scope/design is asked (in its frontier round) or made an explicit `blocked`/owner-action with an unblock condition; never a passive placeholder that stalls dev (SPRINT-012 T1).

### too-simple

- **too-simple → moved: docs/LEARNINGS.md` § Durable rules › too-simple** · disposition: move-to-reference — one-liner kept in `.claude/CLAUDE.md` § Anti-Patterns · learnings: none (brainstorming K1 · TASK-058)

❌ Skipping design because a task **"looks too simple"** — the "too simple to need a design" rationalization is exactly where unexamined assumptions cause wasted work; a quick design (scaled to size) still applies, regardless of perceived simplicity (brainstorming K1, TASK-058).

### manifest-lockstep

- **manifest-lockstep → moved: docs/LEARNINGS.md` § Durable rules › manifest-lockstep** · disposition: move-to-reference — one-liner kept in `.claude/CLAUDE.md` § Definition of Done · learnings: L-180 (the v1.61.0 recurrence)

- [ ] **Every versioned manifest** stays equal (lockstep) **plus the README footer**, which no lockstep check covers — derive the set with `grep -l '"version"' .*-plugin/*.json`, never from a remembered list. The v1.60.0 and v1.61.0 releases missed sibling manifests because the DoD's list was read as exhaustive (L-180).

### wiring-check

- **wiring-check → moved: docs/LEARNINGS.md` § Durable rules › wiring-check** · disposition: move-to-reference — one-liner kept in `.claude/CLAUDE.md` § Definition of Done · learnings: L-020 · L-172

- [ ] **Wiring check** — a new capability *fires* end-to-end through every job that triggers or chains it (entry routing · dispatch/reviewer brief · `/flow` conductor · CONTEXT SSOT), not merely present in its own file (L-020). **Ask it of the repository, never of the author** — this line has been promoted and live through three sprints that shipped the class anyway (`attachLevel`, the two §4 registries, TD-103's pair), because each builder was correct within their declared `Layers:` and the seam sat outside all of them: a per-task DoD cannot enforce a property that lives *between* tasks, and the person who just wired what they were assigned is the one who cannot see it. The property is mechanically detectable — an exported or registry-registered symbol with **zero non-test callers** — so derive it, do not ask it (L-172 ×2 → TASK-318).

### cross-check

- **cross-check → moved: docs/LEARNINGS.md` § Durable rules › cross-check** · disposition: move-to-reference — one-liner kept in `.claude/CLAUDE.md` § Behavioral Guidelines · learnings: L-105 · L-108 · L-130 · L-136 · L-143 · L-170 · L-198 · L-315

- **Cross-check a query before acting on it** — a search/count/grep whose result you will act on *immediately* gets a **second query that must agree**: an inverse whose sum is the known total, a count reconciled against a census, or a seeded gap the query must detect. Run it before the conclusion, not after it surprises you. **Why an action and not a caution:** the "match by shape, not substring" rule was promoted, correctly placed and *loaded in context* for all eleven sightings, and reached none — 8 of them ad-hoc queries inside a governance pass, where a wrong answer is acted on with no review between query and conclusion. Every one that was caught was caught by a *disagreeing second number*, never by recalling the rule. A negative control alone is not enough: it proves the query fires on rows it reaches, never that it reached them all (SPRINT-064 T1 — a nested `getline` silently examined 20 of 31 and returned "clean"). **A capped output is not the population, and an absence claim is a census** (L-315, a second sighting of L-198's capped-output case): a `head`- or `tail`-cut result, or one grep for one wording, cannot back "nothing reads X" or "no brief asks for Y" — run it untruncated, vary the wording, or call the result partial. **A value entering a *frozen artifact* — an assumption, a DoD, an acceptance threshold — is a query result and gets the same treatment at the moment it is written, then again at execution.** Both grains count: a **figure** (SPRINT-071 wrote `~121` sites into A1; the real number was 39, so the DoD built on it was unsatisfiable the moment it froze) and a **structural claim about another document** (SPRINT-074 froze "the checker reads §14's tables" into three artifacts; §14 has no per-rule table). The guard does not fire on its own because *authoring* feels like planning, not querying — but the number is acted on later, by someone who cannot re-derive it, against a Plan nobody can amend cheaply. A **third grain: an identifier for a new row** — a `TD-NNN`, `TASK-NNN` or `L-NNN` — is a query result too, so **derive the maximum in use; never increment the one you remember**. Twice in one sprint the assumed id was wrong: a register cited `TASK-241`, which was that task's own twin, and a debt row filed as `TD-066` collided with an existing row whose subject was the very bug another task was fixing. Nothing rejects a duplicate id, and a second row with the same number reads as an edit to the first (L-143 ×2). **And derive it with the worktrees excluded** — `.claude/worktrees/` holds complete repo copies during isolated dispatch, so a bare `grep -r` over this repo counts them as content and returns a maximum that is not a row. It has now returned `L-999` (SPRINT-013's deliberate dangling-reference *negative-test token*) twice: once against a real max of `L-168`, once against `L-180` — the second time inside a close Retro, in a session that had already derived two `TD-NNN` correctly minutes earlier, because id-derivation feels like bookkeeping rather than querying. Treat a suspiciously high maximum as contamination before treating it as a row (L-170 ×2). **And the second query must vary the SELECTION rule, not the direction of the count.** An inverse whose two halves sum to the known total proves only that the rows were *partitioned* — both halves run the same selector, so they agree perfectly on the wrong population. SPRINT-098 got `37 open + 60 closed = 97` against a real figure of **5**; SPRINT-099 derived ten archive-exclusion call sites by grepping one predicate SHAPE and cross-checked by grepping the same shape, while an eleventh site written as `grep -v` sat outside what either query could reach — on a live gate leg, failing silently. Both were caught only by a number derived through a *different route*. The cheap tell: would both halves of your check break identically if the selector were wrong? (L-198 ×2). Full family → CONTEXT.md § Gates (L-105 · L-108 · L-130 · L-136 · L-143 · L-170 · L-198).

### host-tooling

- **host-tooling → moved: docs/LEARNINGS.md` § Durable rules › host-tooling** · disposition: move-to-reference — no `.claude/CLAUDE.md` line (80-cap; the failure is specific to this Windows host) · learnings: L-306

A bare `python` on this Windows host opens an interactive REPL and stalls a tool call for 120 s (SPRINT-170 T3 lost three timed rounds to it; SPRINT-178's promote worker hung on a background `python` heredoc). Name the interpreter in a worker's brief (`bun`, or `python -c` with a script file), and screen a timed round's transcript for a 120 s gap before reading its minutes.

- **host-tooling › L-326 → moved: `docs/LEARNINGS.md` § Durable rules › host-tooling** · disposition: move-to-reference — no `.claude/CLAUDE.md` or CONTEXT line (both at their caps; `record-line.ts` is lean-flow-only, so a shipped reference would leak a repo path) · learnings: L-326

`record-line.ts tick` takes several `<box#> "<evidence>"` pairs for one task and runs the gate's checkers once per call (TASK-721, SPRINT-191); a loop of single ticks re-ran them per box and overran the 120 s tool timeout (SPRINT-179 T1, SPRINT-181 T3). Tick a task's boxes in one call. Never redirect a tick's output: a chained tick sent to /dev/null hid a real red (SPRINT-182 T3). After a timeout, read the member file for which boxes landed, not the loop's status (L-224).

### ab-ceiling

- **ab-ceiling → moved: `docs/LEARNINGS.md` § Durable rules › ab-ceiling** · disposition: move-to-reference — no `.claude/CLAUDE.md` or CONTEXT line (both at their caps); flows that hit it: `/task-decomposer` intake and `/orchestrator` G2 of any A/B or trial · learnings: L-329

A re-test whose key check already scores full marks cannot discriminate on correctness (SPRINT-181 graphify 6 of 6, SPRINT-182 12 of 12 per arm, 3.21 USD for two inconclusives decided on token and USD noise). So the ceiling gates the run: at G2 of any A/B, if the blind key check or a smoke arm already scores full marks, harden the questions until a plain run fails some, or declare the correctness leg void and size the run for the cost leg's noise before launching.

### headless-proof-launcher

- **headless-proof-launcher → moved: `docs/LEARNINGS.md` § Durable rules › headless-proof-launcher** · disposition: move-to-reference — no `.claude/CLAUDE.md` or CONTEXT line (both at their caps); flow that hits it: `/orchestrator` G2 of any task whose DoD has a headless consumer proof · learnings: L-293

A worker's nested `claude -p` can be refused by the host's classifier (SPRINT-165 T1: "Create Unsafe Agents", the box left open), and a child's default permissions can block its `Skill` call (SPRINT-180 T1, SPRINT-184 T8). The builder stages the proof only. At G2 name who launches it and how the child gets its tools, and take the owner's approval for each launch. Both are decisions, because no one route holds across hosts: SPRINT-180's classifier refused `--allowedTools` on the child and the owner ruled instead that the prompt name the export's skill folder; SPRINT-184's coordinator ran `--allowedTools Skill Read Glob Grep` with each launch owner-approved in manual mode. A before-run whose `Skill` call was blocked is void, since the model then works by hand (SPRINT-184: the first four before-runs); read the transcript for the call before trusting the run.

---

## L-345 [tags: process] [status: active]: **A proof that an approved run still builds checks that it built, not that it built on a route the routing allows.** SPRINT-196 T1's negative box asked that an approved run still build and commit, and the `--resume` "approve" continuation did, test-first and committed. Codex's review then saw what the proof did not ask: the headless run had built an untracked quick one-off, which mode-choice offers only in an attended session. Durable form: an approval-continuation proof names the route it should take and checks the run took it (TASK-748).
- seen: 2026-12-15 (SPRINT-196 T1, Codex review M3)
- count: 1
- promoted: no
- related: L-343 · L-284 · TASK-748

---

## L-344 [tags: process] [status: active]: **A Done-when box only a human at a popup can prove becomes a manual run the owner may refuse, so flag it at intake or G2 and design an automatic proof or a waiver then.** SPRINT-195 T8's attended host runs were the sprint's main friction ("too manual"); SPRINT-196 froze three boxes that needed the owner at a Claude Code popup, and after the build the owner ruled them waived ("saya tidak mau melakukan proses manual lagi"). Headless `claude -p`, `--resume` turns and `codex exec` proved everything else without a human. Durable form: at intake and G2, mark any box whose only proof is an attended run, and settle then whether it is reworded to an automatic proof or waived, instead of after the build.
- seen: 2026-12-14 (SPRINT-195 T8, attended host runs) · 2026-12-15 (SPRINT-196, three popup boxes waived by owner ruling)
- count: 2
- promoted: no
- related: L-343 · L-284 · CONTEXT § Gates

---

## L-343 [tags: process] [status: active]: **A gate is proven headless only by a run that declines, because an agent with no ask channel can build before approval and still stop at the commit.** SPRINT-195 T8: headless Claude Code edited both demo files before any approval in the denial run and in Trial B, then stopped on "no" with the edits left behind; an earlier headless run of the same command had stopped clean, and every approval-path run looked correct. Only the decline exposed it (TASK-745).
- seen: 2026-12-14 (SPRINT-195 T8, denial run and Trial B)
- count: 1
- promoted: no
- related: L-284 · L-293 · CONTEXT § Gates (absence is not consent)

---

## L-342 [tags: process] [status: active]: **A census written into a Done-when must name the history it excludes, or G2 meets the archived records and the criterion cannot pass.** SPRINT-195's Kimi and old-pitch censuses ("zero references outside …") hit ADRs, rotated changelogs, the epic, done tasks and evidence, none in the frozen exclusion lists; both needed a G2 scope-change and an owner ruling, and an excluded path named in the amended box then tripped layers-completeness until it moved to `Cites:`.
- seen: 2026-12-13 (SPRINT-195 G2, T2 and T5)
- count: 1
- promoted: no
- related: L-315 · L-270 (apply the consumer's exclusions first)

---

## L-341 [tags: process] [status: active]: **A task that changes a rule must find every other shipped file that restates it before G2, or each restatement surfaces later as a finding outside the task's Layers.** SPRINT-194 changed four rules (when quick may build untracked, where prime sends a blocked backlog, when a blocked task co-promotes, how migrate treats an unknown reader). Each design edited the rule's home file. Codex then found the old rule restated elsewhere: GUIDE.md, flow's Feed, the night-run entry table, the generator's lifecycle row and triage's dependency line. Each needed a park, an owner ruling, a scope-change and another review: three parks and four extra Codex rounds for five one-line fixes. A census of the rule's wording across `skills/`, GUIDE.md and README before G2 would have put those files in `Layers:` at promote.
- seen: 2026-12-13 (SPRINT-194 T2, T3 and T4: five sibling restatements found by Codex after the build)
- count: 1
- promoted: no
- related: L-251 (run every check that reads a touched file) · L-117 (find what reads a block before changing it) · wiring (a capability is wired through every job that triggers it)

---

## L-340 [tags: process] [status: active]: **When a task touches a guard's subject, run the full gate before the task's work commit, not only the task's targeted tests.** SPRINT-193 T4 changed where qa-check prints its verdict. Its 16 new tests passed and it was committed (25892310). The real `bun run gate` then went red, 234 pass and 2 fail: a typecheck error in the new test, and the conformance-line guard, which pinned the old print position. The targeted tests could not see either, because one lives in the typecheck leg and the other guards the file T4 had just changed. One red commit reached history before 63343e9b fixed it.
- seen: 2026-12-13 (SPRINT-193 T4: 25892310 red on the real gate, fixed in 63343e9b under scope-change 0e0ef38f)
- count: 1
- promoted: no
- related: L-339 (a check that passed over the wrong input) · L-262 (the typecheck leg) · edit-safety (c) (run the gate as its own call and read its verdict)

---

## L-339 [tags: edit-safety] [status: promoted]: **One stale path in a `git add` list aborts the whole add, and a precheck run next passes over the partial stage, so read the precheck's staged-file count against the files you meant to commit.** At SPRINT-192 T1's done commit, `record-line move` had already staged the task's rename, so its old `todo/` path no longer existed. A `git add` listing that path with three others failed on `pathspec did not match` and staged none of them. The `precheck` run next printed PASS over "2 staged file(s)", the two left from earlier, while four were meant. The count gave it away; the PASS alone did not.
- seen: 2026-12-12 (SPRINT-192 T1 coordinator commit; restaged and prechecked again over 4 files before a9ed2a8e)
- seen: 2026-12-13 (SPRINT-193 T1 done commit dc6df6d3: the `git add` listed TASK-725's old `todo/` path after `record-line move`, failed behind `2>/dev/null`, and only the rename was committed; the precheck's count of 2 staged files was the tell; repaired in 473756a5)
- seen: 2026-12-13 (SPRINT-194, a **failure**, twice: a54b5265 was committed past a precheck that printed 2 findings, because the commit was chained with `;`, repaired in d2e00727; later a precheck PASS over 0 staged files went unread and only the empty commit failing stopped it. Every commit after the first was gated on the PASS and the expected count) · failed
- count: 2
- **L-339 → promoted: `docs/LEARNINGS.md` § Durable rules › edit-safety** · disposition: merge — a line beside trap (c): read the precheck's staged count before committing, and never hide `git add` errors (SPRINT-194 promote, owner; no CLAUDE.md line, at its cap)
- related: edit-safety (c) (read what a command produced, not its status) · L-332 (staging sweeps a sibling's writes) · L-338 (a passing check that saw the wrong input)

---

## L-338 [tags: tooling] [status: active]: **A must-FAIL fixture that asserts only the exit code can be passed by a crash, so assert the verdict line the tool prints as well.** SPRINT-191 T4 left the FAIL message naming a variable the multi-box change had removed. On any checker FAIL the script then threw a ReferenceError and exited 1, which is exactly the exit code the must-FAIL fixture asserted, so the fixture stayed green over a broken message. The typecheck caught it, not the fixture. Both FAIL fixtures now also assert the closing "stays ticked" line.
- seen: 2026-12-12 (SPRINT-191 T4: tick-box's FAIL path crashed with exit 1; tsc found it)
- count: 1
- promoted: no
- related: L-215 (a missing verdict line is INVALID, not a result) · L-120 (read the verdict the gate prints) · L-262 (the typecheck leg)

---

## L-337 [tags: edit-safety] [status: active]: **An exploratory shell loop must stay read-only: a state-changing git command left inside it runs once per item and changes the tree you are inspecting.** In SPRINT-191 a prose-density probe loop carried a stray `git stash -q`, which stashed T3's uncommitted edits on its first pass (the later passes had nothing to stash). It was popped back at once, with all seven files verified by content and an empty stash list. Had it been a `git checkout --` or `git clean`, the edits would have been lost.
- seen: 2026-12-12 (SPRINT-191 T3: a stray stash inside a density-check loop)
- count: 1
- promoted: no
- related: edit-safety (a) · L-332 (staging sweeps a sibling's writes) · L-168 (`git add -A` while another writer is live)

---

## L-336 [tags: process] [status: active]: **A hazard measured with a shell command is not a defect of an agent-run skill until it is reproduced through the skill.** The icm-architect scan measured a plain shell write replacing a lowercase context file on Windows and filed K1 as a keeper on that measurement. SPRINT-190's baseline-first box then ran three attended runs on the unfixed skill. The model found every case variant itself: migrate planned visible case-only renames, and init skipped the target and said why. Claude Code's Write tool also refuses a blind write over a variant. The skill never takes the path the shell measurement covered. When research measures a hazard to justify a skill change, measure it through the skill (or the agent's own tools) on the host before filing a keeper; a measurement of a lower layer is a hypothesis about the upper one.
- seen: 2026-12-12 (SPRINT-190 T1: TASK-715 cancelled on three baselines, sessions ff6a6d2a · 8aa4c2a7 · 118f1446)
- count: 1
- promoted: no
- related: L-052 (platform facts get run, not inferred) · L-007 (exercised on real input) · L-017 (judge the delta)

---

## L-335 [tags: tooling] [status: active]: **A fixture written and run only on Windows can pass there and fail on Linux, because `core.fileMode=false` hides an index-only mode change.** SPRINT-189 T4's `build-release-branch` fixture set the executable bit with `git update-index --chmod=+x` alone. On Windows the tree stayed clean and 9 of 9 passed. On the Linux gate (`core.fileMode=true`) the file on disk was still 644, so the tree was dirty and the builder refused it, which is correct. The off-host VPS was unreachable when T4 was built, so the defect surfaced only at system verify, ten days later. If a task's fixtures touch file modes, line endings or path case, tick it only after the off-host gate has run on it; a Windows-only green does not cover them.
- seen: 2026-12-12 (SPRINT-189 system verify path: gate-remote on `fa6f57cc` 651/1; reproduced by hand on the VPS; fixture fixed in `6e283534`, then 652/0)
- count: 1
- promoted: no
- related: L-189 (reproduce outside the harness first) · L-011 (Windows line endings) · TD-223 (a Linux verdict cannot cover Windows-only defects; this is the reverse)

---

## L-334 [tags: process] [status: active]: **"Is this already implemented?" is answered from the research ledger first: search `docs/research/` for the tool's name before scanning it.**
Asked about ayghri/i-have-adhd, the session fetched the repo, mapped its delta and had Codex review the draft before it found `docs/research/adhd-adaptation.md`. That note covers a different repo (uditakhourii/adhd), so the scan stood, but the first answer said nothing about it, and a same-repo note would have made the whole scan a repeat. L-017 says map the delta to the existing surface; the existing surface includes earlier verdicts.
- seen: 2026-12-01 (SPRINT-187 intake, the i-have-adhd scan)
- count: 1
- promoted: no
- related: L-017 · L-198

---

## L-333 [tags: process] [status: active]: **An attended run's spend cannot be read while it runs, so a cap that counts it needs a live estimate from its transcript.**
SPRINT-186's proof had a 15 USD cap, "tracked as we go". The headless runs wrote cost rows as they finished, about 5.0 USD. The two owner-run P2 sessions wrote none, not even after they stopped, so their spend was invisible until the tally. Estimated from transcript tokens, it was about 8.6 and 7.6 USD, putting the sprint at about 21 USD. Nobody chose to spend past the cap; it was simply not visible. Before handing an attended run its prompt, state its expected spend. While it runs, estimate from its transcript's token counts at a checkpoint, and stop at the cap the way a headless run would.
- seen: 2026-11-30 (SPRINT-186 T5 P2 runs)
- count: 1
- promoted: no
- related: L-325 (a spending bound needs an end) · TD-326

---

## L-332 [tags: edit-safety] [status: promoted]: **Staging a whole folder sweeps a sibling task's writes into this task's commit, even in one session with no other stream.**
SPRINT-186's coordinator ticked T2's and T3's boxes, then committed T2 with `git add -A` over the work store. T3's ticks rode in T2's commit, and the gate's layers-observed leg failed on a file T2 does not declare. It was fixed with a scope-change and a Layers correction, not a history rewrite. Edit-safety (a) names another stream's WIP, but a sibling task's finished edits are the same hazard, and the coordinator makes them itself. Stage the exact paths the commit's task owns, then read `git diff --cached --stat` before committing.
- seen: 2026-11-30 (SPRINT-186 T2 done commit 78983f55)
- seen: 2026-12-12 (SPRINT-191 T4: record-line move had staged T3's TASK-719 rename, and T4's commit swept it in; layers-observed caught it and the commit was amended)
- count: 2
- **L-332 → promoted: `skills/orchestrator/references/coordinator.md` § 6, the coordinator's pre-commit check** · disposition: automate-into-check — `record-line precheck` class (c) gives the SPRINT-191 T4 sweep the gate's own finding before the commit lands (SPRINT-192 promote)
- related: edit-safety (a) · L-238 (a commit subject is the attribution record) · L-168 (`git add -A` while another writer is live)

---

## L-331 [tags: process] [status: active]: **A rule a run must follow at its own exit is not proven by one passing run: in SPRINT-185 the same exit order held in two overnight runs and failed in a third.**
T5's proof ran three overnight exits on one rule. Two wrote the canonical `T1 · parked-hitl` line; the third parked T1 correctly, wrote the digest, and left the line out, so the unchanged reaper derived a false BUDGET_STOP. The rule stated the steps but not their order at exit. Fixed by stating one ordered exit pass (6c98f393), then re-run.
- seen: 2026-11-22 (SPRINT-185 T5 proof leg d)
- count: 1
- promoted: no
- related: L-007 (exercised on real input) · L-045 (a self-report is evidence about the reporter)

---

## L-330 [tags: process] [status: active]: **A probe that voids a paid run by parsing its shell commands misfires on each new command shape, so check every void flag against the transcript before throwing the run away.**
SPRINT-183 T4 and T5 hit seven misfires in one fence: `rtk init --show` read as mutating, a case-sensitive path compare that refused the run's own export, a `..` that resolved inside the export after a `cd`, a path inside a heredoc the permission layer denied, the grep regex `PEPPER\|SECRET`, `~` inside refused heredocs, and the grep pattern `/m/` read as an MSYS drive path. Each was shown false from the transcript (the call never ran, or read only inside the export), the run was kept with an annotated ledger row, and the fence was fixed and replayed before the next launch. Most came from edit attempts: agents in every arm tried Write or heredoc edits under a plan-only prompt, and only the deny list stopped them. Decide a void from what ran (the tool_result) and what it read; a parsed command that never ran is an attempt, not a read.
- seen: 2026-11-20 (SPRINT-183 T4 capability run, T5 blocks 1, 2, 3, 5 and 6)
- count: 1
- promoted: no
- related: L-217 (a hand-rolled parser never converges) · L-045 (a self-report is evidence about the reporter)

---

## L-329 [tags: process] [status: promoted]: **A re-test whose key check already scores full marks cannot discriminate on correctness, so the ceiling gates the run rather than only being recorded.**
- seen: 2026-11-20 (SPRINT-181 T2 graphify 6/6 tie; SPRINT-182 T2 and T3 12/12 ties)
- count: 2
- **L-329 → promoted: `docs/LEARNINGS.md` § Durable rules › ab-ceiling** · disposition: move-to-reference — placed by §10's placement test (intake and G2 flows), no always-loaded line; the body is collapsed to this pointer.
- related: L-279 · L-255
---

## L-328 [tags: process] [status: active]: **A task's consequence is predicted from its Layers, never from its class: a decision task that edits a workflow contract or an implementation-binding ADR is not `governance:low`.**
SPRINT-181 promote predicted `governance:low` for T1 because it was a `class: decision` task. Its Layers held `skills/orchestrator/references/dispatch.md` and ADR-010, so review logged `governance:high` and ran a scoped reviewer. Read the Layers when predicting, and expect the prediction to rise when a shipped reference or an ADR is among them.
- seen: 2026-11-20 (SPRINT-181 T1)
- count: 1
- promoted: no
- related: L-268 (a review record written before the depth is decided)

---

## L-327 [tags: process] [status: active]: **An action instruction deep in a reference catalog is not acted on: put it at the top of the file every path reads.**
SPRINT-180's host-glossary step sat at line 173 of 188 in `patterns-id.md`. After the first build it fired in 1 of 7 runs that had a glossary in the folder; the other 6 read the catalog and never looked for `CONTEXT.md`. Moved to the top of the file, it fired on the child and inline-fallback paths. The commit-inline path still did not fire (TD-317). A step a run must perform belongs where the run starts reading, and its proof is a Read call in the transcript, not the text.
- seen: 2026-11-16 (SPRINT-180 T1: 1 of 7 before the move, child and inline-fallback after it)
- count: 1
- promoted: no
- related: L-294 (a stage told to read must do the read) · L-099 (a rule where its reader does not read)

---

## L-326 [tags: tooling] [status: promoted]: **`record-line.ts tick` runs the gate's checkers on every call, so ticking many boxes in one loop can overrun the 120 s tool timeout.**
- seen: 2026-11-16 (SPRINT-179 close: the T1 ticks) · 2026-11-20 (SPRINT-181 T3: the last tick on TASK-674 ran past 120 s and finished green) · 2026-11-20 (SPRINT-182 T2: TASK-677's last tick backgrounded past 120 s and finished green)
- count: 3
- **L-326 → promoted: `docs/LEARNINGS.md` § Durable rules › host-tooling** · disposition: move-to-reference — host-specific, so no CLAUDE.md or CONTEXT line; the body is collapsed to this pointer.
- related: L-224 (re-run the gate's own checker after a tick)

---

## L-325 [tags: process] [status: active]: **A spending bound that names no end is not a bound: name the trial's sprint and its expiry in the same sentence as the cap.**
TASK-670's first draft capped strongest-tier dispatches at six but named no sprint and no end, so the cap would have applied forever. The intake draft review (Fable and Codex, both CLEAR at R2) passed it; at the code review Fable alone flagged it as a Med, Codex did not. The retry names the trial sprint and its expiry. At G2, read any new cap, budget or trial for the sentence that ends it.
- seen: 2026-11-16 (SPRINT-179 review, Log "review" entry)
- count: 1
- promoted: no
- related: L-324 (a claim in a brief needs checking)

---

## L-324 [tags: process] [status: active]: **A brief that states what the environment holds is a claim about the world: check it before sending, or tell the worker how to supply it.**
SPRINT-178's promote brief said the `LF_GATE_*` settings "are already configured in the environment". They are not: the off-host gate needs them inline on the command. The promote worker could not run its baseline gate, and the coordinator ran it afterwards. Before a brief asserts env state (a variable, a login, a running service), read it from the shell the worker will use, or give the exact inline form instead of a promise.
- seen: 2026-11-16 (SPRINT-178 promote; Log "promote" entry, baseline gate line)
- count: 1
- promoted: no
- related: L-305 (path-looking env values and the gate settings) · L-310

---

## L-323 [tags: tooling] [status: active]: **`claude attach` and `claude agents` need a real terminal; a coordinator's shell and the `!` command have none.**
SPRINT-178's T1 exercise ran `claude attach <id>` from the coordinator's shell and again as the owner's `!` command in the coordinator session; both printed "Attaching..." and exited. From a coordinator use `claude agents --json`; the owner attaches from a separate terminal window. Any brief or doc that tells an owner to attach names the terminal window, not the session they are in. CLI 2.1.325.
- seen: 2026-11-16 (SPRINT-178 T1, box 1 exercise (c))
- count: 1
- promoted: no
- related: L-300 (the CLI blocks a command a worker would rely on)

---

## L-322 [tags: tooling] [status: active]: **In `claude --bg`, a variadic flag swallows a trailing positional brief, so the session starts idle: put the brief first.**
SPRINT-178's third probe lane launched with `--add-dir <dir>` before the brief; `--add-dir` is variadic and took the brief as another directory. The lane sat idle with no error. The fourth, with the brief first and then `--permission-mode auto --add-dir <dir>`, ran. The rule is now in `coordinator.md` § 8; check any new launch line for a variadic flag ahead of the brief. CLI 2.1.325.
- seen: 2026-11-16 (SPRINT-178 T1, box 1 exercise (d), probe-3 vs probe-4)
- count: 1
- promoted: no
- related: L-308 (text handed to a shell is code)

---

## L-321 [tags: tooling] [status: active]: **A test fixture must run on every host the gate runs on, so build it from what the test controls, never from the author's OS.**
SPRINT-177 T2's builder wrote its no-timeout fixture on Windows: it copied Git-for-Windows' `/usr/bin`, called `pwd -W` and joined PATH with `;`. The off-host gate is Linux, where it would have thrown. Codex R2 caught it before commit, and the fix made the lookup overridable instead. Run the new test once on the other host, or read it for host-only calls, before it counts as green.
- seen: 2026-11-15 (SPRINT-177 T2, Codex R2 High)
- count: 1
- promoted: no
- related: L-215 (a fixture inherits the host's environment) · L-310 (this Windows host's local gate differs from the off-host one)

---

## L-320 [tags: process] [status: active]: **A test seam may change only what the test looks up, never what production executes.**
SPRINT-177 T2 first added a test-only knob that controlled execution of the bound, so a wrapper setting it could skip the bound in a real run. The owner ruled it lookup-only: it is renamed `NIGHT_RUN_TIMEOUT_LOOKUP`, and a fixture shows it cannot change execution. For any seam added for a test, ask what a caller who sets it in production could now skip.
- seen: 2026-11-15 (SPRINT-177 T2, follow-on check after Codex R2)
- count: 1
- promoted: no
- related: L-081 (an override is inherited by children it was never meant to reach)

---

## L-319 [tags: docs] [status: promoted]: **A live doc can cite a retired id, so resolve every `related:` id against the ledger before writing it.**
- seen: 2026-11-15 (SPRINT-176 system verify, first run; fixed in `994d643e`) · 2026-11-16 (SPRINT-178 system verify, first run: `related: [EPIC-026]` in a research file, because `related:` takes corpus ids only (ADR, research, L ids), never epics; fixed in `e5236150`, one extra gate run) · 2026-11-20 (SPRINT-181 system verify, first run: `related: [TASK-673]` in `graphify-workdoo-questions.md`, a task id; fixed in `212f0c52`)
- count: 3
- **L-319 → promoted: `skills/lean-doc-generator/templates/LEARNINGS.md.template` (the `related:` comment)** · disposition: merge — one clause added: corpus ids only, never a retired id or an epic; the dangling-ref check stays the backstop.
- related: L-234 (a check caught it only at system verify)

---

## L-318 [tags: process] [status: active]: **An owner-signed plan stands as the batch G1/G2 for lanes: cite it by its record in the lane brief, and do not re-gate; the pre-signed modes already cover it.**
bloodlines' coordinator launched lane sessions under a plan the owner had signed (2026-11-14/15). Re-asking G1/G2 per lane would repeat a signed gate; claiming a sign-off no record shows would invent one. The brief names the record `@<sha>`; an unsigned gate goes to the owner as a popup in the lane's own session (`orchestrator/references/coordinator.md`).
- seen: 2026-11-15 (SPRINT-176 T1, bloodlines consumer evidence)
- count: 1
- promoted: no
- related: L-002

---

## L-317 [tags: process] [status: active]: **In multi-lane work, one lock-holder at a time: slots are taken in order, and the handover is a message, never an assumption that the holder is done.**
bloodlines' lanes shared one scarce resource across sessions. A lane cannot see another session's state, so only an explicit order and a handover message tell the next slot it may start. State the holder and the order in the coordinator's sprint log.
- seen: 2026-11-15 (SPRINT-176 T1, bloodlines consumer evidence)
- count: 1
- promoted: no
- related: L-318

---

## L-316 [tags: process] [status: active]: **Before a builder edits shipped skill wording, grep `evals/` for text contracts that pin it, and hand the hits to the builder and the reviewer.**
SPRINT-173 T6 and T7 each passed a scoped review, then the gate failed on `run-orchestrator-store-fixtures.ts` and `run-layout-fixtures.ts`, which pin exact skill phrases. T1's cut failed on merge-check's wiring test the same way. No brief named the contracts pinning a changed file.
- seen: 2026-11-12 (SPRINT-173 T1, T6, T7)
- count: 1
- promoted: no
- related: L-020 · L-172

---

## L-315 [tags: process] [status: promoted]: **A claim that nothing depends on X is a census, and a truncated query cannot back it; run the dependency grep untruncated, or say the result is partial.**
- seen: 2026-11-12 (SPRINT-173 G2 and T7), 2026-11-13 (SPRINT-174 G2)
- count: 2
- **L-315 → promoted: `.claude/CLAUDE.md` § Behavioral Guidelines, the cross-check bullet's second line, and `docs/LEARNINGS.md` § Durable rules › cross-check** · disposition: merge — the capped-output half is L-198's, already carried by L-130; this sighting adds the absence-claim case and is counted there (§11 collapse, SPRINT-180 close). Body: git; seen SPRINT-173 G2 and T7 (a grep through `head -12` backed a no-reader claim for `close_commit`) and SPRINT-174 G2 (a one-wording grep backed a missing-surface claim).
- related: L-198 · L-130 · EPIC-025

---

## L-314 [tags: process] [status: active]: **Before a census row is ruled, state whose evidence it is judged on; a fixture takes its check's ruling, and a record step has its own history, never the history of the check that reads it.**
SPRINT-172 made the error both ways. T3's first draft judged 9 must-FAIL fixtures on their own FAIL history and proposed cutting them, though their checks were kept. T4 proposed cutting R09, the handoff-status stub, on G0297's check history, though close step 1 reads the stub. The coordinator's recount caught the first and the scoped review the second.
- seen: 2026-11-11 (SPRINT-172 T3), 2026-11-12 (SPRINT-172 T4)
- count: 1
- promoted: no
- related: L-049 · EPIC-025 D2 · `docs/research/logs/process-cost-census.md`

---

## L-313 [tags: sprint-model] [status: active]: **A fix made while another task's run is open still belongs to the task that owns its path, so commit it as `sprint(N) Tn:` for that task.** In SPRINT-171, the `agent-cost.ts` fix came up during T6 and went in as `fix(trials): …`. `layers observed` reads only a commit's own subject and `Task:` trailer, so no later record could attribute it, and close took a FAIL under an owner ruling.
- seen: 2026-11-10 (SPRINT-171 close gate, `7407e49c`)
- count: 1
- promoted: no
- related: L-258 (ticks outside Layers) · TD-307

---

## L-312 [tags: tooling] [status: active]: **A validity rule a worker can break must be written into the worker's brief, or helpers both arms share will void runs at random.** SPRINT-171's T6 voided any run that wrote outside its clone. Read-only inspectors and a builder piped check output to `/tmp` in both completed merger runs, while the one ordinary run happened not to. The rule lived only in the audit.
- seen: 2026-11-10 (SPRINT-171 T6, K1 and K2R)
- count: 1
- promoted: no
- related: L-310 (deny what a run must not do) · TD-308

---

## L-311 [tags: sprint-model] [status: active]: **An owner ruling answered in a session that then ends is lost unless the Log already holds it, so write it before the next launch.** SPRINT-171's T6 session ran K1 and K2 and took three rulings (a replacement per arm, two kit fixes), then ended on a network error. The Log held none of it. The next session rebuilt them from the transcript before spending again.
- seen: 2026-11-10 (SPRINT-171 T6, reconciled in the next session)
- count: 1
- promoted: no
- related: L-099 (state an unattended run reads) · L-301

---

## L-310 [tags: tooling] [status: active]: **A headless worker's local `qa-check.sh` on this Windows host can hang or end truncated, and the run's time then measures the stall, not the treatment.** In SPRINT-170 one R1 Executor waited 41 min on `bash scripts/qa-check.sh`, and both O2 builders lost long stretches on the same command. An M1' worker reported ready, then retracted it: the truncated check had read 453 pass, 11 fail. The replay prompt said how to run the off-host gate but did not forbid the local one. The sprint record missed it; the operator found it from transcript gaps after close, and Codex corrected the operator's first claim that the merger runs were clean. Before a timed trial, deny local `sh` and `bash scripts/qa-check.sh` in every arm (in every path form, L-299), keep the off-host gate, and read each run's largest transcript gaps before recording a time verdict.
- seen: 2026-11-10 (SPRINT-170 R1, O2, M1'; operator check after close, EPIC-024 D15)
- count: 1
- promoted: no
- related: L-306 (bare `python` REPL stall) · L-299 · L-303

---

## L-309 [tags: process] [status: active]: **A treatment prompt may change only the treatment: any extra instruction changes the coordinator, and the run stops measuring the role.** SPRINT-170's first merger run (M1) told the coordinator "merge, resolve and repair nothing yourself … on a fail, stop the queue". The inspector's check failed on SPRINT-167's own mid-sprint records, the coordinator stopped the queue as told, and the run ended at 0 of 11 boxes. The ordinary arm's coordinator had fixed those records itself, so the two arms differed in more than the one change (EPIC-024 D2). The run was voided and rerun on an owner ruling. Write the treatment as the role's own file plus the hand-off message, then diff the two arms' prompts: the only difference allowed is the role.
- seen: 2026-11-09 (SPRINT-170 T4, TASK-634, M1 voided; Log "T4 merger run M1 invalid")
- count: 1
- promoted: no
- related: L-259 (the brief's author is the wrong judge of its runs) · L-292

---

## L-308 [tags: edit-safety] [status: active]: **Backticks inside a double-quoted `echo` are command substitution: the shell ran the text between them.** SPRINT-170's coordinator wrote a fixture brief with a double-quoted `echo` holding a backticked `bun test`; the shell ran lean-flow's 589 tests in the main repo for about 125 s while replay R1 was timing its first minutes. The repo stayed clean and the extra load could only slow R1, the direction that cannot give a false go, so the run stood and the deviation was logged. Any text with backticks goes through a quoted heredoc (`<<'EOF'`) or a file written with the Write tool, never through a double-quoted argument.
- seen: 2026-11-09 (SPRINT-170 T2, TASK-638, replay R1; Log "T2 replay O1" deviation line)
- count: 1
- promoted: no
- related: L-211 (shell message strings are code) · L-070

---

## L-307 [tags: tooling] [status: active]: **An older revision lacks the scripts a newer gate needs, so a trial on an old commit runs the current script against the clone.** SPRINT-170 T6 seeded a real fix, commit `5ca2c00e`, and cloned its parent to check the gate; `scripts/gate-remote.ts` does not exist at `5ca2c00e^`. Main's copy ran against the clone, with its settings passed in the environment. Say in the Plan which tool comes from where (T6 names `gate-remote.ts` on its `Cites:` line), and check the control gate on today's VPS before relying on the old baseline: S30 made a green control the precondition and the owner ruled to proceed when the baseline reproduced.
- seen: 2026-11-09 (SPRINT-170 T6, TASK-636, CLI 2.1.319; Log "T6 gates on control and seeded")
- count: 1
- promoted: no
- related: L-254 (pin what a sub-agent reads) · L-215

---

## L-306 [tags: tooling] [status: promoted]: **A bare `python` on this Windows host opens an interactive REPL and stalls a tool call for 120 s.**
- seen: 2026-11-09 (SPRINT-170 T3, TASK-633) · 2026-11-16 (SPRINT-178 promote: a worker's background `python` heredoc hung)
- count: 2
- **L-306 → promoted: `docs/LEARNINGS.md` § Durable rules › host-tooling** · disposition: move-to-reference — host-specific, so no CLAUDE.md line; the body is collapsed to this pointer.
- related: L-300

---

## L-305 [tags: tooling] [status: active]: **Git Bash rewrites path-looking environment values when it launches a child, and an untrusted scratch workspace ignores the repo's allow list.** SPRINT-170's harness could not pass `LF_GATE_DIR` and similar settings through the shell; a Bun spawn with an explicit env object reaches the run unchanged (the probes show `/home/ubuntu/lf-gate-o1` in main and in the worker). The scratch clones are untrusted, so the 68 `permissions.allow` entries in `.claude/settings.json` were ignored in every arm; `--allowedTools` carried the grants, and the effect was equal across arms. Launch trial runs from a spawn with an env object, and record that allow entries do not apply in a scratch clone. CLI 2.1.319.
- seen: 2026-11-09 (SPRINT-170 T1, TASK-632, probes P-ord2 and P-thin3)
- count: 1
- promoted: no
- related: L-067 · L-081

---

## L-304 [tags: tooling] [status: active]: **A PC suspend freezes a timed `sleep`, so a wait must poll the wall clock, and a suspend in a run's first minutes voids it.** SPRINT-170's O1 launch waited 2.5 h because the machine suspended during a timed cold-start wait. Run 2b of the watcher trial was voided when Windows entered sleep one minute in (Kernel-Power event 42) and the run's stop fired after the resume. The fix was AC standby set to never (`powercfg /change standby-timeout-ac 0`, undo with `300`) and waits that compare the clock to a deadline. Check the power plan before a long unattended run.
- seen: 2026-11-09 (SPRINT-170 T2, TASK-638, O1) · 2026-11-10 (T5, TASK-635, run 2b)
- count: 1
- promoted: no
- related: L-300 · L-303

---

## L-303 [tags: tooling] [status: promoted]: **Claude Code's low-memory reaper stops background jobs on this host, and a second paid run or an idle session is enough to trigger it.** The operator counted three reaper kills in SPRINT-170; the Log records two: the P-thin probe together with a Codex build, and the M2 job during its pre-launch wait. The host had 1.8 to 3.8 GB free, and older idle sessions held about 380 MB each. Running one paid job at a time avoided it. It is an observation, not a guarantee. A reaped job counts as an abort (S11 allows one reserve rerun), so budget for it, close idle sessions first, and relaunch alone. CLI 2.1.319.
- seen: 2026-11-09 (SPRINT-170 T1, TASK-632, P-thin; T4, M2 wait) · 2026-12-01 (SPRINT-187: the off-host gate launcher, run in the background, was stopped while the session sat idle; the VPS run finished and was read back, not rerun)
- count: 2
- **L-303 → promoted: `docs/development/setup.md` § Validate** · disposition: move-to-reference — one line beside the gate commands: run the off-host gate in the foreground on a low-memory host, and read a stopped run's result files instead of rerunning (SPRINT-188 promote)
- related: L-216 · L-304

---

## L-302 [tags: tooling] [status: active]: **Resuming a worker from a later process is unreliable on this CLI: a forked session never finds the worker transcript, and a plain resume opened a new session in real pairs.** SPRINT-170 T3's probe forked the build session (`--resume <id> --fork-session`) and `SendMessage` failed with "No transcript found for agent ID"; a plain `--resume` worked in a probe, then opened a new session twice in real pair 1 although the transcript sat under the build session's `subagents/` folder. The cause was not found. In-process `SendMessage` resume worked every time (R1: 8 resumes; T3 pairs q1 to q3). Call it unreliable on CLI 2.1.319, not impossible. Resume within one process; across processes hand a fresh worker the context. TD-305 tracks the open cause.
- seen: 2026-11-09 (SPRINT-170 T3, TASK-633; Log "T3 M0 probes" and "arm A moves in-process")
- count: 1
- promoted: no
- related: L-293 · TASK-639

---

## L-301 [tags: process] [status: active]: **In headless mode an agent that ends its turn while its own background job runs is never resumed, and its report is lost.** SPRINT-170's thin-router probe P-thin2 had the Executor end its turn with a needed gate job still running; nothing woke it, so there was no report and no merge. Every router replay would have stalled at its first gate. The fix was in the agent files: wait in the foreground and never end a turn while a needed job runs (Executor L13, L15; router L28). The same rule belongs in the worker brief (TASK-639). CLI 2.1.319.
- seen: 2026-11-09 (SPRINT-170 T1, TASK-632, P-thin2; Log "thin-arm probes")
- count: 1
- promoted: no
- related: L-216 · L-302

---

## L-300 [tags: tooling] [status: active]: **The CLI blocks a bare `sleep N`, so a wait needs another command.** SPRINT-170's probe could not hold a worker past the old 10-minute cutoff: both `sleep 330` calls were blocked, so the first probe produced no survival time. The probe wait became `python -c "import time; time.sleep(330)"`, and later waits poll the wall clock (L-304). Name the waiting command in a brief and test it once before a paid probe depends on it. CLI 2.1.319.
- seen: 2026-11-09 (SPRINT-170 T1, TASK-632, P-ord; "probe wait fixed")
- count: 1
- promoted: no
- related: L-304 · L-306

---

## L-299 [tags: tooling] [status: active]: **A deny rule written as `//D:/…` matches nothing on Windows; only `//d/…` or `D:/…` matches, and the failure is silent.** SPRINT-170 T1 tested a main-repo deny with the non-matching form, and the test appended a line to the main repo's README. It was reverted at once (`git checkout -- README.md`, status clean), and later tests used a throwaway folder. Test a deny rule against a path outside the repo first, and take a before/after snapshot of the main repo around any permission test, since Bash writes are not covered by deny rules at all. CLI 2.1.319.
- seen: 2026-11-09 (SPRINT-170 T1, TASK-632; Log "build, review and first probe")
- count: 1
- promoted: no
- related: L-298 · L-271

---

## L-298 [tags: tooling] [status: active]: **A worker's edit to `.claude/` is denied in every permission mode except `bypassPermissions`: allow rules, absolute paths and `acceptEdits` all fail.** SPRINT-170's probe P-ord could not make the permitted `.claude/CONTEXT.md` edit in `dontAsk`, inside `.claude/worktrees/` too. Four Haiku calls (about 0.05 USD) showed only bypass lets it land. The owner chose bypass plus a deny list (git push, branch delete, remote, and Edit or Write on the main repo and the trial worktrees), with snapshots as the check on Bash writes. Plan for it before a run whose worker must edit `.claude/`: the grant cannot come from settings. CLI 2.1.319.
- seen: 2026-11-09 (SPRINT-170 T1, TASK-632, P-ord; owner ruling "bypass + deny list")
- count: 1
- promoted: no
- related: L-299 · L-293

---

## L-297 [tags: tooling] [status: active]: **Bun loads a dotenv key from the repo into a script's environment even when the shell variable is unset, so a guard test of a paid script that passes `--run` makes a live call.** SPRINT-169 T1's builder ran `--run` with the shell `jev_key` unset to test the missing-key guard. Bun read `jev_key` from the repo's dotenv (the script never opened it), and one unapproved pass of 96 calls ran: 0.036843 USD, output not saved, so it was re-run and saved on the owner's ruling. A key guard that reads `process.env` cannot tell a shell variable from Bun's autoload. Test a paid script with `bun --no-env-file`, as the gate runner does, and never pass `--run` in a test; the dry run and the `--replies` fixture are the test surface.
- seen: 2026-11-08 (SPRINT-169 T1, TASK-628)
- count: 1
- promoted: no
- related: TASK-628 · TASK-626

---

## L-296 [tags: process] [status: active]: **A task whose only `Layers:` token is a git-ignored path can never satisfy the dead-token rule; name the task's own file instead.** SPRINT-168 T3 (TASK-624) acts on `.claude/worktrees/`, which `.gitignore:16` ignores, so no commit ever touches it and the rule (TD-177, `check-layers-observed.ts`) FAILs the finished task at close. G2 caught it by reading the checker, not by a run, and moved `Layers:` to the task's own `in_progress/` file by scope-change.
- seen: 2026-11-08 (SPRINT-168 T3 G2)
- count: 1
- promoted: no
- related: L-240 (Layers tokens observed at close) · L-229 · TD-177

---

## L-295 [tags: tooling] [status: promoted]: **A worker's scripted edit can leave a non-UTF-8 byte; check the file's encoding before committing it.** SPRINT-166 T3's builder wrote SKILL.md's `§` as a lone Latin-1 byte, so the file read as ISO-8859 and the reference rendered as `�`. Its own checks were greps and line counts, which pass on a broken byte. `file` on the edited path showed it.
- seen: 2026-11-08 (SPRINT-166 T3) · 2026-12-01 (SPRINT-187 T1: `cut -c` cut a multi-byte character in a Codex review brief, and `codex exec` refused the stdin as invalid UTF-8; `iconv -f UTF-8 -t UTF-8` before launch now checks it)
- count: 2
- **L-295 → promoted: `docs/LEARNINGS.md` § Durable rules › edit-safety** · disposition: merge — appended to the escaping-layer line: check a scripted file or prompt is valid UTF-8 before committing or launching it (SPRINT-188 promote)
- related: L-182 · TASK-620

---

## L-294 [tags: process] [status: promoted]: **A stage that is told to read what it needs must do that read, or a rule the old full read carried is lost.** With `/prime` no longer reading CONTEXT.md in full, the orchestrator says to read its applicable rules before dispatch. The SPRINT-166 coordinator skipped it, and two machine-read conventions broke: `sprint(NNN) Tn:` commit subjects and the `consequence ·` vocabulary. Both surfaced only at the first full gate (5 fail), and the fix took a subject rewrite of 12 unpushed commits.
- seen: 2026-11-08 (SPRINT-166, EPIC-024 bundled trial)
- count: 2
- **L-294 → promoted: EPIC-024 row 3 finding (`docs/epic/archive/EPIC-024-agent-roles-one-by-one.md`) and TASK-621, which made workers read decompose, promote and CONTEXT in full** · disposition: retain — the fix already sits in the skills those two changed, so no new rule is added; kept as the recorded cause. Owner ruling at the SPRINT-168 promote.
- related: L-151 · L-130 · TASK-617 · TASK-621

---

## L-293 [tags: process] [status: promoted]: **Who launches a headless proof is a G2 decision: a worker's nested `claude -p` can be denied by the host's classifier.**
- seen: 2026-11-07 (SPRINT-165 T1) · 2026-11-16 (SPRINT-180 T1) · 2026-11-21 (SPRINT-184 T8)
- count: 3
- **L-293 → promoted: `docs/LEARNINGS.md` § Durable rules › headless-proof-launcher** · disposition: move-to-reference — placed by §10's placement test (G2 of any task with a headless consumer proof, in `/orchestrator`), no always-loaded line (CLAUDE.md and CONTEXT both at their caps); the body is collapsed to this pointer.
- related: L-241 · L-249 · TASK-614

---

## L-292 [tags: process] [status: active]: **A proof's fixture must be true of the code the run reads, and a re-run rebuilds its copy instead of seeding it again.** SPRINT-164 T3's first B2 after-run told the agent a dialog wrapper set `overflow: visible`, which was false for that copy, and re-using the copy planted a second instance of the seeded bug. The agent merged the duplicates, committed, and took the dialog bug down another path, so the run said nothing about the fix. Rebuilding both pins' copies from one commit, with a cause seeded and true, gave runs that could be compared. An agent that reads the code will test the report against it, so a false premise changes the path under test.
- seen: 2026-11-07 (SPRINT-164 T3, consumer proof)
- count: 1
- promoted: no
- related: L-007 · L-202 · TASK-612

---

## L-291 [tags: process] [status: active]: **A check fed by an extract proves nothing until the extract is shown to hold what it should.** SPRINT-164 T2 compared the `Negative:` line a run showed with the line it wrote, using the shown line as a `grep -Fx` pattern. The run showed no such line, so the extract was empty, and an empty pattern matched 11 blank lines: a pass on the failure the check existed to catch. Read by eye, it was caught; the re-run counted the shown lines first and failed that fix. Assert the extract's count before using it as a selector.
- seen: 2026-11-07 (SPRINT-164 T2, consumer proof)
- count: 1
- promoted: no
- related: L-136 · L-198 · TASK-611

---

## L-290 [tags: process] [status: promoted]: **A rule stated in a skill and again in its reference must carry the same condition: a run follows the softer one.** SPRINT-163 T3 wrote "docs/config/spike tasks write `Negative: n/a`" in `skills/task-decomposer/SKILL.md` and "use n/a when no scenario applies" in its reference. Review read both and passed. The consumer proof's docs task carried a real scenario, failing the frozen box as written. Only a run whose prompt never named the rule showed it.
- seen: 2026-11-06 (SPRINT-163 T3, consumer proof) · 2026-11-07 (SPRINT-164 T3, `/triage` steps and the bug template; Codex round 1 caught it)
- count: 2
- **L-290 → promoted: `docs/LEARNINGS.md` § Durable rules › consumer-side** · disposition: merge — appended as its own line, since both sightings came from consumer proofs and `.claude/CLAUDE.md` already points there; no shipped skill text changed, because EPIC-024 row 1's trial allows one change (SPRINT-165 promote)
- related: L-007 · TASK-606

---

## L-289 [tags: process] [status: active]: **A fix to a record is not a fix to the decision that reads it: trace a changed field to the code that acts on it.** SPRINT-162 T1's first design changed only `buildMeasure`, so the logged row would have said `infra`, but the retry loop reads a class the trial path computes before the judges run and returns by itself; the slot would still have been scored. A fresh-reader builder check found it by following `cls` from `run-baseline.ts` back to its writers. Before fixing a classification, list every reader of the field and check that each one sees the new value.
- seen: 2026-11-04 (SPRINT-162 T1, builder check)
- count: 1
- promoted: no
- related: L-288 · TASK-602 · L-020

---

## L-288 [tags: tooling] [status: active]: **A failed call inside a scored step reads as a result. Check that every step a score depends on fails loudly, not only the step under test.** In arm Release (SPRINT-161), a login lapse failed two agent calls and two judge calls within 40 seconds. The agent phase reported `usage-missing` and the driver stopped; the judge phase returned UNKNOWN verdicts, which score as not-passed, so the arm read 87.5% and a no-ship. Only the timestamps (four failures in one minute, none in 230 earlier slots) showed it was an outage. TD-290, TASK-602.
- seen: 2026-11-03 (SPRINT-161 T2, arm Release)
- count: 1
- promoted: no
- related: TD-290 · TASK-602

---

## L-287 [tags: process] [status: active]: **A frozen measurement parameter needs the question it answers written beside it.** TASK-598's intake froze arm Final at k = 3, a third trial per task that answered no declared question. It cost about 38 minutes and 27 USD a run and surfaced only when the owner asked why a release took three hours; Amendment 10 cut it mid-run. EPIC-023 D19 now asks for that question before any k = 3 or isolation arm.
- seen: 2026-11-03 (SPRINT-161 T2)
- count: 1
- promoted: no
- related: EPIC-023 D19

---

## L-286 [tags: tooling] [status: active]: **To change a running measured arm, change the pre-registration: the driver's per-slot freeze check is its clean stop.** Writing Amendment 10 into `PREREGISTRATION.md` made `run-baseline.ts` refuse its next slot, let the two running trials finish and record, and exit 2. A new freeze line that "carries over the rows measured since" the earlier freeze resumed the arm with no slot lost or re-run. Never kill the process for this; a killed trial is paid for and lost.
- seen: 2026-11-03 (SPRINT-161 T2, Amendment 10)
- count: 1
- promoted: no
- related: L-285

---

## L-285 [tags: tooling] [status: active]: **A scratch development arm needs what a measured arm has: its snapshot is the research copy it runs on, and `inventory.json` sits beside it. Run a no-spend preflight before the paid batch.** SPRINT-160's first three development batches failed before any trial started: an arm JSON written with single backslashes, a scratch arms folder without the `inventory.json` that supplies the session model, and a snapshot naming the frozen A2 copy while `run-dev.ts` passes the research copy (a measured run refuses any repo other than the arm's snapshot). The last one showed only as `infra:harness-crash` with no message. A short preflight (load the arm, `freezePreflight`, `verifyPin`) named it and printed `PREFLIGHT-OK` before the paid launch.
- seen: 2026-11-02 (SPRINT-160 T1/T2 development batch: three launches, no spend)
- count: 1
- promoted: no
- related: L-284 · TD-289

---

## L-284 [tags: process] [status: promoted]: **To show a skill change on real input, run the changed skill headless from a pinned clone in a scratch worktree.** SPRINT-159 showed /triage, /diagnose, /prime, /flow and migrate this way, each from `--plugin-dir` on a clone of the commit, in a worktree or a scratch copy, for $0.37 to $2.00 a run. The runs found what reading the diff did not: /triage set a tier from a fact it checked, /diagnose confirmed a root cause with a tagged probe, migrate edited a frozen changelog link. The installed copy of the plugin never sees an unreleased change (L-277).
- seen: 2026-11-02 (SPRINT-159 T3, T4, T5) · 2026-12-13 (SPRINT-195 T4: a simulated reader of the edited text reported no
  read of TODO.md; the real `claude -p` dispatch showed the agent opening it, twice, before the fix)
- count: 2
- **L-284 → promoted: `docs/LEARNINGS.md` § Durable rules › spec-only** · disposition: merge — for a skill change, real input is a headless run from a pinned clone; a simulated reader is not a run (SPRINT-196 promote)
- related: L-277 · L-282 · ADR-056

---

## L-283 [tags: process] [status: active]: **A note appended to the Execution Log belongs to the entry above it, so give every note its own heading.** Twice in SPRINT-159 a one-line note was appended after a `scope-change` entry; the scope-change-layers check read the paths the note named as that entry's, and the gate failed until the named task's Cites listed them. The log is append-only, so the fix cannot be a move; it is a heading for every note.
- seen: 2026-11-02 (SPRINT-159 close, twice)
- count: 1
- promoted: no
- related: L-281

---

## L-282 [tags: process] [status: active]: **A rule in a session's context is not a rule followed; measure the following.** In SPRINT-158 the G2 business-facts box and the outside-tree cleanup clause were both in the sessions' context (the build resumes the design session), yet two self-onboarding-guard designs never opened the business notes and one build ran `rm -rf` on a test's temp folder outside the repo. A grep that finds the rule in the stream proves presence only; a development run that reads what the session did proves following.
- seen: 2026-11-02 (SPRINT-158 development runs `iso-9NayTL`, `iso-PtJHOH`)
- count: 1
- promoted: no
- related: TASK-587 · TASK-588 · L-278

---

## L-281 [tags: process] [status: active]: **A rule meant for every mode goes where every mode passes, not into a gate one mode skips.** TASK-584's cleanup rule first sat in G2's Reachability line; `quick` mode never runs G2, so a quick task would never meet it (Codex review, round 1). It moved to its own line after Report shape, "In every mode, before the report". Before placing a rule, list the modes that must obey it and the sections each one reads.
- seen: 2026-11-02 (SPRINT-158 T3 review)
- count: 1
- promoted: no
- related: CLAUDE.md § Anti-Patterns (wiring) · L-020

---

## L-280 [tags: process] [status: active]: **A slow check that blocks the owner belongs at the release gate, not in the improvement loop; say its wait before starting it.** EPIC-023 D14 ran a full 32-slot arm per bundle, so each improvement waited 1.5-2 hours with the PC otherwise idle; the owner raised it twice before D16 moved full arms to releases and made development runs parallel. Before launching anything long, state its wall time and whether it blocks, and offer the parallel or deferred option first.
- seen: 2026-11-02 (SPRINT-156 and SPRINT-158; EPIC-023 D16)
- count: 1
- promoted: no
- related: TASK-582 · TASK-586 · memory: ab-testing-process

---

## L-279 [tags: process] [status: active]: **A predeclared threshold on a subset is checked against what the comparator already scores there before it is frozen.** Amendment 7 item 8 asked A4a to gain +0.10 over A2 on the eleven tasks no development run touched; A2 already scored 90.9% on them, so the most any arm could gain was +9.1 and the bar could not be met. The ruling had to go to the owner on a check that could not discriminate. Compute the ceiling (1 minus the comparator's rate on the subset) when the amendment is drafted, and set the bar below it or name a different check.
- seen: 2026-11-02 (SPRINT-156 T4, A4a ruling; EPIC-023 D15)
- count: 1
- promoted: no
- related: L-130 (a value entering a frozen artifact is a query result) · `docs/research/logs/ab-measurements-a4a.md` § Report 2026-11-02

---

## L-278 [tags: process] [status: active]: **Measure a habit across every kept stream, not only the sessions where it failed visibly.** Six parked sessions pointed at probes written outside the repo; a scan of all kept streams found the habit in 33 of 61 A1 and 18 of 32 A2 sessions against 3 of 49 A0, most of which never parked. The visible failures were the tip of a habit that cost tokens and permissions on every run. After the fix (TASK-573) arm A4a had 0 of 32.
- seen: 2026-11-02 (SPRINT-156 T1 diagnosis; A4a exposure check)
- count: 1
- promoted: no
- related: L-272 · L-276 (split a regression by cause before admitting work on it)

---

## L-277 [tags: tooling] [status: promoted]: **An interactive session started with `--plugin-dir` can still load the installed copy of the same plugin, while a headless run loads the checkout.** SPRINT-155's first two clinic `init` runs were started interactively with `--plugin-dir` pointing at the lean-flow checkout. Both loaded the installed 2.19.1 instead: they lacked the checkout's existing-docs guard, deleted the repo's spec and rewrote its README, and were discarded. Headless runs with the same flag loaded the checkout, and a third interactive run loaded it only with the installed plugin disabled. Nothing in the session said which copy won; the base directory a skill prints is the only tell. Durable form: prove a checkout's behaviour headless, or with the installed copy disabled, and read the skill's printed base directory before trusting the output.
- seen: 2026-11-01 (SPRINT-155 T1/T2 clinic init attempts) · 2026-12-14 (SPRINT-195 T8: disabling the installed
  `lean-flow@lean-flow` for the session with `--settings '{"enabledPlugins":{...: false}}'` made `--plugin-dir` load only
  the checkout, interactive and headless; the init event read `lean-flow@inline`)
- count: 2
- **L-277 → promoted: `docs/LEARNINGS.md` § Durable rules › plugin-cache** · disposition: merge — `--plugin-dir` alone does not settle which copy runs; disable the installed copy and read the printed base directory (SPRINT-196 promote)
- related: CLAUDE.md § plugin-cache traps · L-275 (another run lost before it could count)

---

## L-276 [tags: process] [status: active]: **A regression made of UNKNOWN verdicts is not a regression of what the judge measures, so split it by verdict and cause before admitting work on it.** S0's convention (-10.3) and business (-11.1) regressions admitted S3 as an expertise experiment (EPIC-023 D10). At S3's intake the verdicts behind them showed no more FAILs in A1 than in A0 (convention 1 vs 2, business 0 vs 0, first pass, each measure's own tasks). The deficit was UNKNOWN verdicts (8 vs 3, 4 vs 1): sessions parked at a permission popup (L-272), and judges that could not see enough of the diff. Better briefs cannot fix a park, so the first slice was redirected to the parks (D11, TASK-573). The intake's own first figures were wrong the same way one level down: counted from raw log rows, they included voided pilot rows and tasks outside each measure (A1 parks "6 of 48" against the true 3). The built slots, a second population, caught it before the ruling. Durable form: before a regression admits work, tabulate it as FAIL vs UNKNOWN-by-cause on the analysis population, never on the raw log.
- seen: 2026-11-02 (SPRINT-154 close; S3 intake, EPIC-023 D11)
- count: 1
- promoted: no
- related: L-274 (read both decision rules) · L-272 (the parks) · L-198 (vary the selection, here raw rows vs built slots)

---

## L-275 [tags: tooling] [status: active]: **The A/B grader runs through `sh`, so a measured start from a plain PowerShell window loses the slot's whole session at grading.** The A2 pilot's first start ran plan, G2, revise and build, then grading failed with `ENOENT ... uv_spawn 'sh'`, because Git's `usr\bin` was not on that terminal's PATH. No row was written, so nothing counted and the next start ran the slot as attempt 1, but a full paid session was spent first. Same class as TD-270 (checkers from a plain PowerShell PATH fail misleadingly): a tool that assumes Git Bash's PATH fails late and far from the cause. Durable form: a start that will spend money checks its spawn dependencies before the first paid step, or its runbook names the PATH line.
- seen: 2026-11-02 (SPRINT-154 T1, A2 pilot)
- count: 1
- promoted: no
- related: TD-270

---

## L-274 [tags: process] [status: active]: **An absolute defect rule and a relative regression rule can disagree, and an admission ruling has to read both.** S0's R-b rule judged A1 alone (fail rate at least 20% with a 90% lower bound above 10%) and found no symptom a defect. Section 4's regression test, A1 minus A0, found three regressions (convention -10.3, business -11.1, lost detail -8.3), and A1 sat below the A0 floor. `analyze.ts` prints R-b's verdicts but leaves section 4's thresholds to the reader. The first draft of the report read "no defect, S2 and S3 admit nothing", and the regressions surfaced only when the coordinator applied section 4 by hand. Rule: before ruling admission on a measured run, apply every frozen decision rule to the figures, not just the one that prints a verdict.
- seen: 2026-11-01 (SPRINT-152 T4, S0 report; owner ruling D10 then admitted S3 on the regressions)
- count: 1
- promoted: no
- related: L-136 (a criterion its check cannot reach) · TD-283

---

## L-273 [tags: process] [status: active]: **A correction that says rows run under an old rule are unchanged needs evidence that survives the trial copy's deletion.** Amendment 5's correction first said the 13 re-run rows "classify the same way" under the narrower rule. The evidence was a transcript search for the path, one live listing of one trial, and the frozen snapshots. The trial copies were deleted after each row. An outside review (Codex round 2) showed that a path built from separate pieces passes the search and would have been hidden by the old rule. The owner kept the rows with a stated caveat. Rule: a claim about finished rows under a changed rule cites what the row itself retains (its manifest, its changed set), and says so when nothing retained can decide it.
- seen: 2026-11-01 (SPRINT-152 T4, Amendment 5 correction, Codex round 2 R4)
- count: 1
- promoted: no
- related: L-271 · TD-284

---

## L-272 [tags: tooling] [status: active]: **An allow-list entry with no path pattern did not stop the CLI's popup for a write outside the working copy.** Amendment 4 allowed `Write` and `Edit` on any path for every A/B arm, because a pilot trial had parked writing a scratch check script outside its trial copy. In the S0 first pass, 2 workdoo A1 trials still parked the same way, and in the Amendment 5 re-run a third parked on `Bash` (allowed wholesale) writing a probe script to a fresh temp directory. No A0 trial did. Why the allowances did not apply is not established. The owner ruled all three parks scored. Two things follow: an amendment that loosens permissions needs a smoke trial of the exact case it targets before the full run, and lean-flow's runs write throwaway verification scripts outside the repo where plain Claude does not.
- seen: 2026-11-01 (SPRINT-152 T4, S0 first pass; Amendment 4's targeted case recurred) · 2026-11-01 (Amendment 5 re-run, `Bash`, self-onboarding-guard #1)
- count: 1
- promoted: no
- related: L-007 (exercised on real input)

---

## L-271 [tags: tooling] [status: active]: **A side effect of the isolated environment that lands in the working copy reads as the agent's edit, and it can decide an A/B result.** The trial environment redirects HOME and USERPROFILE. In 13 of 24 workdoo A1 first-pass trials, a PowerShell session wrote its module-analysis cache under the trial copy, so each trial exited `scope-breach` before any judge ran and failed the primary endpoint. That one cell carried the headline result: A1 below the A0 floor. The analysis reported VALID; what exposed it was a tally of exit labels per cell, with 13 identical breaches in one cell and none elsewhere. Before reading an A/B result, tally exit labels per arm and repo. Treat a cell with many identical non-ok exits as a harness defect until a transcript shows otherwise (fixed by Amendment 5).
- seen: 2026-11-01 (SPRINT-152 T4, S0 first pass; Amendment 5 at `4113ae4e`)
- count: 1
- promoted: no
- related: L-007 · edit-safety (c) (inspect what a command was meant to produce, never its status)

---

## L-270 [tags: tooling] [status: active]: **A check over rows must apply the exclusions its consumer applies, and apply them first.** After the S0 first pass, `build-slots.ts` refused the whole build: it checked the freeze over every measured row before it applied the void rows, so 12 pilot attempts that Amendments 2 to 4 had already voided counted as pre-freeze measurements. Its selftest had a pre-freeze case and a void case, but never a voided pre-freeze row, so the ordering went untested until real data reached it. When a rule removes rows from every count, apply it before any check over those rows, and give the fixture the removed-row case beside the kept one (fixed at `24207a47`).
- seen: 2026-11-01 (SPRINT-152 T4, first build-slots run on real data)
- count: 1
- promoted: no
- related: L-198 (vary the selection, not the direction)

---

## L-269 [tags: process] [status: active]: **A design that writes a file the standard rules on must read that file's STANDARD §2 row at G2, or the real run follows the row instead of the design.** SPRINT-153 T6 designed migrate to write `docs/product/requirements.md` on every 2.x repo. Its builder check, two review rounds and the merge never opened §2, whose row for that file said "skipped on an existing repo whose AI-context files already ARE the spec". The owner's real migrate run on kalasuara read the row, skipped the file and dropped the business profile; the owner then had to rule spec against design, and the result was a spec PATCH and a second owner run. At G2, list each file the design creates or extends and read its §2 row (create and update triggers) beside the design.
- seen: 2026-10-31 (SPRINT-153 T6, kalasuara migrate run; spec 0.18.2 at `a991c393`)
- count: 1
- promoted: no
- related: L-220 (read the entry point's own ADR before offering a ruling)

---

## L-268 [tags: process] [status: active]: **A review record written before the review depth is decided becomes a permanent finding in an append-only log.** SPRINT-151 logged `review · T8 · self-review` against a behaviour:material change, meaning to run one review per wave. Two independent Codex rounds followed, each recorded as `scoped-reviewer`, but the review-depth check examines every self-review line on its own and the log cannot drop one. System verify FAILed at close on a review that had in fact happened, and the owner had to rule it. Write the `review · Tn` line only after the depth is decided; until then the `consequence` line is the record.
- seen: 2026-10-30 (SPRINT-151 close, system verify at `a27eeaed`; owner override, checker fix filed as TASK-559)
- count: 1
- promoted: no
- related: L-261 (prose a guard parses is a structured field) · TASK-559

---

## L-267 [tags: tooling] [status: promoted]: **A corpus of another repo's files stored as fixtures is picked up by every repo-wide tool of the host: exclude it from each one when it lands.** SPRINT-151 stored 16 A/B tasks, each with its app's acceptance tests, under the eval tree. First the repo typecheck compiled the clinic tests as lean-flow code (7 errors; fixed by an exclude at T5). Then, at close, `bun test` ran three of them as lean-flow tests (3 failures; fixed by a test ignore pattern). Both tools glob the whole tree, and neither was checked when the corpus landed. When a fixture corpus of foreign code lands, list every repo-wide tool that globs (typecheck, test runner, linters, prose and cap checks) and exclude the corpus from each in the same change.
- seen: 2026-10-30 (SPRINT-151 T5 merge-check typecheck FAIL) · 2026-10-30 (SPRINT-151 close, system verify bun test 3 FAIL)
- count: 2
- **L-267 → promoted: `docs/LEARNINGS.md` § Durable rules › edit-safety** · disposition: merge — appended to the run-every-check line (L-251's, L-262's): a foreign fixture corpus is excluded from every repo-wide globbing tool in the change that lands it (SPRINT-152 promote)
- related: L-264 (count across the whole set, not the touched files)

---

## L-266 [tags: edit-safety] [status: promoted]: **A regex written through an escaping layer can lose its backslash and still look right in review: `\b` became a literal backspace byte.** SPRINT-151 T8's retry classifier had U+0008 bytes where word boundaries were meant, so a terminal `HTTP 503` never matched and would have been scored a task failure. Selftest passed, because no fixture used an HTTP status at a word boundary. Codex found it only by reading the bytes. A later fix written with the edit tool, plus a check that the file holds no control byte, closed it. Write regex and escape-heavy source with the edit tool, not a shell heredoc or an inline interpreter, and give a classifier a fixture for each pattern it claims to match.
- seen: 2026-10-30 (SPRINT-151 wave review R2, `evals/ab/lib/retry.ts`; fixed in `a0b61b70`, S36) · 2026-11-09 (SPRINT-170 operator scripts: a Python `\n` became a real newline in a TS regex twice, `t3.ts` and the watcher debug copy; caught before any paid run) · 2026-11-15 (SPRINT-176 close: a printf `` escape in a `.cmd` launcher turned into a control byte, so the workdoo Sprint B session launched twice with a broken path before the third launch worked; found by reading the launcher, not its exit status)
- count: 3
- **L-266 → promoted: `docs/LEARNINGS.md` § Durable rules › edit-safety** · disposition: merge — a new ❌ line in the edit-safety block (Edit tool for escape-heavy source; `chr(92)`/`chr(10)` plus a match count when a script must); owner ruling 2026-11-10 "Bump + promote now (Recommended)"
- related: memory "seed edits ship as a script file" · L-189

---

## L-265 [tags: process] [status: active]: **A skill's `argument-hint` is a second copy of its mode table, and it drifts silently: nothing compares the two.** `/lean-doc-generator` documented eight modes and its hint offered four (`init`, `migrate`, `epic` and `prd` missing) for as long as those modes had shipped. A consumer cannot find a mode the prompt does not suggest. The owner found it by typing the command during SPRINT-150, not through any check. A 15-skill audit found one more (humanizer's audit mode). When a change adds or renames a mode, update the hint in the same change; a matcher would compare each hint with its skill's Modes table.
- seen: 2026-10-30 (SPRINT-150, owner observation during T2's init run; fixed as TASK-557)
- count: 1
- promoted: no
- related: L-020 (shipped is not wired) · STANDARD §10 "every hygiene rule gets a matcher"

---

## L-264 [tags: edit-safety] [status: active]: **A new heading's uniqueness is counted across the whole template set, not only the files the task touched.** SPRINT-150 T2 added Stack and Conventions in use to two templates; the builder counted each heading inside its own file (once each) and the G2 builder check read only the touched paths. The coordinator's count across all templates returned `## Stack` twice: the CONTEXT.md template already had a Stack list and a Patterns in Use section, so a consumer gets two homes for one fact. Codex ruled it non-blocking, and it went to TASK-552. The check was scoped to the change, and the duplicate sat in an untouched sibling. L-186 is the same shape for guards: count the population, not the selection.
- seen: 2026-10-30 (SPRINT-150 T2, coordinator re-check of `79f9ac6e`)
- count: 1
- promoted: no
- related: L-186 (the population a guard covers) · L-198 (vary the selection) · TASK-552

---

## L-263 [tags: process] [status: active]: **A breakdown that splits one flow into per-component tasks needs one task whose acceptance runs the whole flow on real input; otherwise each task passes on its own part and nothing proves the outcome.** The EPIC-023 S1 intake sliced discovery into a scan task, a business-discovery task, three question-set tasks, a template audit and a migrate task, each exercised on real repos. Codex R1 found that none required the finished `init` to write the whole profile on an unprofiled stack: the scan task left the business sections as prompts by design, and no later task closed the gap. It was the one blocking High in the intake. L-020 asks whether a capability is wired into its callers; this asks whether the epic clause the slices add up to is itself some task's acceptance. At intake, map each clause of the Closed-when line to the one task whose Done-when proves it whole.
- seen: 2026-10-30 (SPRINT-149, EPIC-023 S1 intake, Codex R1 finding F1; fixed as TASK-554's third box)
- count: 1
- promoted: no
- related: L-020 (wired into callers) · L-186 (the population a guard covers)

---

## L-262 [tags: process] [status: promoted]: **A builder brief that names the task's tests but not `tsc --noEmit` gets a commit that passes its tests and fails the typecheck leg.** SPRINT-148 had two sightings. The T3 builder committed gate-remote's new code with its file tests and the full `bun test` green, and the VPS gate went red on seven strict-index errors in that code. The T2 builder, in a worktree, never ran `tsc` at all, and nine `exactOptionalPropertyTypes` errors surfaced only when the coordinator's post-merge `merge-check` ran (L-218 working as written). Bun runs TypeScript without type-checking it, so a green test run says nothing about types. L-218 is the coordinator's side, catching it after the merge; this is the brief's side. Every dispatch brief that touches `.ts` names `bunx tsc --noEmit` among the checks to run before commit.
- seen: 2026-10-29 (SPRINT-148 T3: red VPS typecheck at `54eed65d`, fixed in `cfbb748c` · T2: post-merge `merge-check` red, fixed in `c6503711`) · 2026-11-07 (SPRINT-165 T2: the coordinator's brief named no typecheck leg, TS2532 red on the VPS at `4d97cb53`, fixed in `41d2fd4d`)
- count: 3
- **L-262 → promoted: `docs/LEARNINGS.md` § Durable rules › edit-safety** · disposition: merge — into L-251's "run every check that reads a touched file" line: the dispatch brief names those checks, `bunx tsc --noEmit` included whenever it touches `.ts` (SPRINT-149 promote)
- related: L-218 (coordinator-side legs after each merge) · L-251 (run every check that reads a touched file)

## L-261 [tags: edit-safety] [status: promoted]: **Prose that a guard parses is a structured field: a path-shaped token written into it is a claim the guard will check.** At SPRINT-147's system verify, two of three FAILs were the coordinator's own words. Tick evidence on TASK-533 named the bare `run-trial.ts` and a dotted `result.…` token, which the member-layers check reads as undeclared files. A scope-change entry backticked two directory names, which the scope-change check reads as paths the entry claims, though T1's `Layers:` did not hold them. Both guards were right; the author wrote file-shaped tokens where plain words were meant. L-108 is the guard's side of this (match by shape, not substring); this is the writer's side. Inside a governed artifact (tick evidence, a log entry's paths, Plan lines), write a token in backticks with a path shape only when it names a file the task touches or cites; otherwise use words.
- seen: 2026-10-29 (SPRINT-147 system verify on `b41932a7`, three FAILs; fixed in place per L-176, then 327/0) · 2026-10-29 (SPRINT-148 close: five `consequence ·` records written as bulleted prose with `med`/`high` tokens, unreadable to `check-review-depth` and so silently green; found by reading the checker before close, corrected in place, and the reviews they had hidden were owed and run) · 2026-11-03 (SPRINT-160 close: TASK-595's tick evidence named the gate script; layers completeness read it as a file the task touched; system verify 477/2, then 479/0) · 2026-11-08 (SPRINT-169 system verify on `05c9fcbe`: the coordinator's T1 `consequence ·` line carried prose where the checker reads `behaviour:(low|material) · governance:(low|high)`; `review-depth-consequence-vocab` FAIL, QA-CHECK 495/1; fixed in place per L-176, then 496/0) · 2026-11-10 (SPRINT-170 system verify: the T1 `consequence ·` line again carried a trailing explanation; tick evidence on TASK-633 and TASK-634 sat on a continuation line, read as a Done-when edit; T6's `Cites:` named `gate-remote.ts` by a path-shaped token. Fixed in `65a32709`, `26d1bfd7`, `f00521ea`, `aa80826f`, `c4a4a7a0`, then 493/0: tick evidence goes on the box's FIRST line, a `Cites:` token is the bare file name) · 2026-11-10 (SPRINT-171 close: seven `consequence ·` lines with inline reasons, unreadable to `check-review-depth`, hid T5's owed independent review until the close gate)
- seen: 2026-11-16 (SPRINT-180 system verify on `78612591`: a sentence glued after the `governance:low` token of a `consequence ·` line failed `review-depth-consequence-vocab`; split in place in `d6e1568e`, gate then 233/0)
- seen: 2026-12-12 (SPRINT-189 system verify on `117b1cb1`: the coordinator's box-5 tick note on TASK-713 put the standard's path in backticks; layers completeness 244/1; reworded in prose in `731d16e3`, then 245/0) · 2026-12-12 (SPRINT-190 system verify on `2b629b12`: the T1 cancel entry quoted init's report with a file name in backticks; scope-change-outside-layers, QA-CHECK 241/3; the token went on T1's Cites line, then 243/0)
- count: 9
- **L-261 → promoted: `docs/LEARNINGS.md` § Durable rules › edit-safety** · disposition: merge — into L-257's scope-change line, widened from a scope-change body to every governed field a guard parses (tick evidence, log paths, Plan lines) (SPRINT-149 promote) · placement retained at count 8 (owner ruling, SPRINT-190 promote): the miss was a coordinator tick note, and the rule already sits where edit-safety routes · review at count 9 (owner ruling, SPRINT-193 promote): TASK-722 put this class into `record-line precheck`, but precheck reads the working copy, so an unstaged fix can hide a staged violation · disposition re-check: TASK-725
- related: L-108 (the guard's side) · L-176 (structured fields in a narrative file) · L-251 (run every check that reads a touched file)

---

## L-260 [tags: process] [status: active]: **A governance edit made at promote lands after the doc-aging scan that measured its file, so the signed scan no longer describes the tree being locked.** SPRINT-146's promote ran `check-doc-caps.ts` (no FAIL; the always-loaded token budget at ~12688 of 12691), then merged L-258 into `.claude/CONTEXT.md` under the signed checklist. The clause cost ~61 tokens, and the next system verify FAILed `token-budget-exceeded`. L-251 runs every check that reads a touched file before a tick, but promote's own governance edits belong to no task, so no tick ever fires it. After the governance edits and before `plan locked`, re-run the cap check, token budget included, over the edited tree.
- seen: 2026-10-28 (SPRINT-146 system verify on `7a4cfb2d`; L-258 moved to LEARNINGS by owner ruling, rerun 314/0)
- count: 1
- promoted: no
- related: L-251 (run every check that reads a touched file) · L-106 (doc-aging reads §2 caps) · L-258

---

## L-259 [tags: process] [status: active]: **The coordinator who wrote a pass's brief is the wrong judge of its runs: it reads the final as what it expected.** SPRINT-144 T1 judged three inline humanizer runs against the fact list and scored all three clean. Codex, given the same finals and the same list, found that run 1 had added a rollout actor ("Finance Ops rolled out"; the sample names none). SPRINT-142 had used a fresh judge for the same fixture and caught nothing because nothing was there. The fixture NOTES say how to judge (from the transcript, L-248) but not who. Judge a model-pass run with a reader that did not write the brief.
- seen: 2026-10-26 (SPRINT-144 T1, Codex R1 item 3; owner ruling at the box 2 popup)
- count: 1
- promoted: no
- related: L-252 (judge over several runs) · L-248 (judge from the transcript) · TD-274

---

## L-258 [tags: sprint-model] [status: promoted]: **A member file ticked in `review/` is a write in a folder its task's `Layers:` does not name, so the tick commits as bare `sprint(N):` or the path is declared first.** SPRINT-144's promote declared each member's `todo/`, `in_progress/` and `done/` paths. T1 and T4 waited in `review/` and were ticked there under `Tn:` subjects, so system verify FAILed `layers observed` on both. L-238 already says a coordinator write outside a task's declared files goes under `sprint(N):`, but it names a status move, not a tick, and the per-tick checkers (`tick-box.ts`: sprint-by-reference and layers-completeness) passed every time because neither reads commit attribution.
- seen: 2026-10-26 (SPRINT-144 close, system verify on `e36eca1d`; fixed by scope-change, rerun 317/0) · 2026-10-27 (SPRINT-145 close, system verify on `86b8afad`: the opposite failure. Promote declared both members' `review/` paths up front to avoid the first sighting, both went from in_progress straight to done, and the two tokens matched nothing, L-240's finding; pruned by scope-change, rerun 315/0)
- count: 2
- **L-258 → promoted: `docs/LEARNINGS.md` § Durable rules › edit-safety** · disposition: move-to-reference — its own ❌ line beside L-251's: a tick on a member in a folder its task's `Layers:` does not name commits as bare `sprint(N):`. First placed in `.claude/CONTEXT.md` § Sprint model at the SPRINT-146 promote; moved here at that sprint's system verify by owner ruling, because the clause pushed the always-loaded set ~61 tokens over its budget.
- related: L-238 (coordinator writes go under `sprint(N):`) · L-240 (Layers tokens observed at close)

---

## L-257 [tags: sprint-model] [status: promoted]: **A scope-change entry names its paths in full: the leg reads every backticked span as a path, so a shortened path or a backticked folder word reads as undeclared.** SPRINT-144 wrote `humanizer/SKILL.md` and `fact-keep/NOTES.md` in a T1 entry whose `Layers:` held the full paths, and later backticked `todo/`, `in_progress/` and `done/` as prose in a T1+T4 entry; the scope-change leg reddened on both before commit. L-229 and L-234 say what the leg compares; neither says that every backticked token in the body is a candidate path. Write full repo paths in backticks, and plain words for folders mentioned as prose.
- seen: 2026-10-26 (SPRINT-144 G2, T1 scope-change) · 2026-10-26 (SPRINT-144 close, T1+T4 scope-change) · 2026-11-06 (SPRINT-163 close, T3 scope-change; the gate caught it after commit)
- count: 3
- **L-257 → promoted: `docs/LEARNINGS.md` § Durable rules › edit-safety** · disposition: merge — appended to the scope-change line (L-234's): every backticked span in the body is read as a path, so paths go in full and folder words stay plain prose.
- related: L-229 · L-234 · TD-263 (fragment corroboration)

---

## L-256 [tags: process] [status: active]: **A model's critique is never consumer, customer or expert evidence, so it cannot carry ADR-053's "consumer evidence" reason or a validated-by-users claim.** The owner's Codex `run-project-pipeline` skill states it outright ("never claim customer, expert, or field validation from a model critique alone") and keeps a prepared walkthrough separate from observed customer validation. lean-flow's admission rule lists consumer evidence as one of five reasons but says nothing about what source qualifies, so a `/council` verdict or a Codex review round could be cited as if it were consumer evidence. Name the source of consumer evidence: an adopter report, a real-repo run, or an observed session. A model review is a review.
- seen: 2026-10-25 (research: docs/research/codex-run-project-pipeline.md)
- count: 1
- promoted: no
- related: L-014 (fact-verify catches what reasoning-review misses) · L-015 (consumer side)

---

## L-255 [tags: process] [status: promoted]: **A retained sample must first show the failure it is meant to catch, and facts in plain sentences do not.** SPRINT-142 T2's first sample stated its eleven facts in sentences the pass left almost untouched, and the pre-fix embedded pass kept all of them in 3 of 3 runs. Strengthened once (each fact inside dressing the pass is tempted to cut), it still lost nothing in 3 of 3. The 3-of-6 loss TD-274 recorded never reproduced, so the fix shipped as a guard and the TD was narrowed, not resolved. Run the baseline before writing the fix: a baseline that cannot fail measures nothing about the fix.
- seen: 2026-10-25 (SPRINT-142 T2: pre-fix 0 of 3 on each sample version; owner rulings R1 and R2)
- seen: 2026-11-16 (SPRINT-180 T1 baseline round 2: run 2 fixed code freeze, final sync and TLS termination through the existing infra rule, leaving 5 of 8 unfixed against a pin of 6; the sample was strengthened with seeds the old rule cannot reach, and round 3 left 8 of 8 unfixed)
- count: 2
- **L-255 → promoted: `.claude/CLAUDE.md` § Anti-Patterns, spec-only line** · disposition: merge — a retained fixture or sample is first run red on the unchanged code, and its tick shows that run; matcher: the must-FAIL tick evidence (SPRINT-193 promote). Retained unpromoted at eight promotes, SPRINT-185 to SPRINT-192; SPRINT-193 ruled that wrong: §10 never lets a second occurrence pass unpromoted, and `retain` describes where a promoted rule stays, not a deferral (owner ruling, verdict matched by Codex).
- related: L-252 (judge a model-driven pass over several runs) · L-246 (a RED that proves nothing about the old code)

---

## L-254 [tags: tooling] [status: active]: **A sub-agent reads its contract files from the plugin directory, so a measurement run pins that directory to an export of the commit under test.** SPRINT-142 T2's first three baseline runs were given a brief assembled from `embedded.md` at `plan_commit`, but each child also read `embedded.md` itself from the live checkout, which the coordinator was editing at that moment; the runs were discarded unjudged. The re-runs used `git archive <sha> skills .claude-plugin` as the plugin directory (`git worktree add` failed on the scratch path), and every transcript showed the child reading the pinned file. The prompt is not the only input a skill-driven child has.
- seen: 2026-10-25 (SPRINT-142 T2, baseline runs 1 to 3 discarded)
- count: 1
- promoted: no
- related: L-249 (headless exercises need a trusted folder) · L-248 (judge a run from its own transcript)

---

## L-253 [tags: tooling] [status: active]: **In auto mode the coordinator cannot read the production host, so a box whose evidence lives there needs the owner to supply it.** SPRINT-141 T3's second box needed a workdoo run record on the VPS showing the bumped lean-flow version. The G2 design said "read through a non-secret route", and the coordinator tried a read-only ssh listing of the workdoo user's installed plugin version. The auto-mode classifier denied it as a production read, and it was not retried around. The VPS gate runner, a separate clone on the same host, ran twice without objection. Name who reads a host-side record at G2: an owner paste, or a permission rule the owner adds.
- seen: 2026-10-25 (SPRINT-141 T3, after the owner ruled bump; T3 scoped out by owner ruling)
- count: 1
- promoted: no
- related: L-247 (never open the adopter's secret files) · L-249 (headless write trust)

---

## L-252 [tags: process] [status: active]: **One clean run of a model-driven pass proves it can work, not that it does: judge it over several runs of one fixed input.** SPRINT-140 T3 ran the embedded humanizer pass six times on one sample with ten listed facts. Run 4 was clean; runs 1, 2 and 5 added or dropped a fact, run 3 missed a pattern. Stopping at the first clean run would have shipped a box ticked on luck. The overlay under test was read in full every time, so the variance belonged to the pass itself, and it went to TD-274 rather than into the task being built.
- seen: 2026-10-25 (SPRINT-140 T3, embedded runs b1–b6)
- count: 1
- promoted: no
- related: TD-274 · L-248 (judge a transcript from its own events)

---

## L-251 [tags: process] [status: promoted]: **A static review cannot run the harnesses that read a shipped file, so search `evals/` for the touched path and run those before ticking.** SPRINT-140 T2 put "vague TODOs" into `review-scoping.md`'s new code-slop box. Two Codex rounds, a builder check and the per-task gates passed it. Only system verify at close ran `run-orchestrator-store-fixtures.ts`, whose text contract allows `TODO` in that file solely in the retired-layout rule: 326/1, one owner ruling and a second QA_FULL run. The reviewer-runs-the-pinning-tests rule covers a sub-agent reviewer; a static Codex pass reads text and runs nothing.
- seen: 2026-10-25 (SPRINT-140 close, system verify 326/1 → 327/0) · 2026-10-26 (SPRINT-143 T1: a qa-check leg, prose-density, not under `evals/`; an ad-hoc awk stood in for it and two dense lines reached a commit) · 2026-11-03 (SPRINT-160 close: two one-line rewrites of `skills/orchestrator/SKILL.md` passed `check-doc-caps` at 140/140 but crossed 400 characters; prose-density FAILed only at system verify) · 2026-12-01 (SPRINT-188 T2: README content moved to GUIDE.md; its readers were censused from `qa-check.sh` alone, `scripts/lib/check-count-claims.sh` also read it, and system verify failed tmpl-core/tmpl-total)
- seen: 2026-12-12 (SPRINT-191 T5: a gate leg moved into a module without a search of evals/ for qa-check.sh; the locale harness lifts that leg as text, and the gate re-run caught it) · failed
- seen: 2026-12-13 (SPRINT-194 T3, a **failure**: the census of night-run.md readers was cut by `head`, missed the orchestrator-store text contract that pins a reworded phrase, and system verify went 244/1; fixed in 8b1fd2ac) · failed
- count: 5
- **L-251 → promoted: `docs/LEARNINGS.md` § Durable rules › edit-safety** · disposition: move-to-reference — run every check that reads a touched shipped file, `evals/` harnesses and gate legs alike, each as itself before ticking · reviewed at the SPRINT-192 promote: keep (the 2026-12-12 sighting failed once; the gate re-run caught it)
- related: L-182 (verify against what was built, not the tooling's report) · L-117 (find what reads a block before changing it)

---

## L-250 [tags: docs] [status: active]: **A catalog's examples must obey the rule the catalog teaches, or they teach the opposite.** SPRINT-139 T3's Indonesian catalog paired each slop pattern with a before → after example. Six "after" texts added facts their "before" never stated (query caching, Next.js cache layers, dashboard metrics), and one dropped a claim, while the skill's own step 6 forbids both. A model reading the catalog learns from the examples as much as from the rules. Codex caught it; the coordinator then found the same drop in ID-16 and in the exercise's first final ("sangkil" deleted rather than carried as *efficient*). Review the examples against the rule, one by one (facts before = facts after).
- seen: 2026-10-25 (SPRINT-139 T3, Codex round 1 and the coordinator's re-read)
- count: 1
- promoted: no
- related: L-237 (a design that paraphrases a frozen rule loosens it) · L-246

---

## L-249 [tags: tooling] [status: promoted]: **A headless exercise writes only in a trusted folder, and never into a plugin manifest.** In SPRINT-139 every `claude -p` run in an untrusted folder (the scratchpad, a fresh `D:\lf-exercise\` clone) was denied every write as a "sensitive file", so a generated doc was printed and never saved. A git worktree inside an already-trusted repo inherits that trust (a probe write succeeded), and so did the owner's trusted research folder. Plugin manifests (`.*-plugin/*.json`) and the README footer were denied even in a trusted worktree, so a headless release-patch cannot bump. Separately, a working directory given as a Windows 8.3 short path (`HYPEAM~1`) did not match the long path of the write, which looked like the same denial. Pick the exercise folder for trust first, and do manifest edits in the attended session.
- seen: 2026-10-25 (SPRINT-139 T5, T6, T8 exercises) · 2026-10-25 (SPRINT-140 T6: `--plugin-dir`/`--add-dir` given the anti-slop clone as the 8.3 short path `HYPEAM~1`; its skill files could not be read, so the review fell back to the floor; the long path loaded it)
- count: 2
- **L-249 → promoted: `docs/LEARNINGS.md` § Durable rules › consumer-side** · disposition: merge — joined to L-241's headless-proof rule: pick the folder for trust, pass the long path, keep manifest writes in the attended session.
- related: L-241 (prove plugin behaviour from a separate headless process)

---

## L-248 [tags: tooling] [status: active]: **A transcript search counts the tool results inside it, so a grep for the expected output also matches the instruction that prescribes it.** In SPRINT-139 T5 the coordinator grepped an inline run's transcript for `humanizer: ran inline (no sub-agent available)` and reported that the notice printed. The only match was inside the Read result of `embedded.md`, the contract that tells the caller to print it; that run never printed it. A fixed parser matched only the session's own text events and the final result, and it proved the opposite. Validate a transcript query on a run where the answer is known both ways before acting on it.
- seen: 2026-10-25 (SPRINT-139 T5 inline exercise, run 1; corrected on the record)
- count: 1
- promoted: no
- related: L-246 (a check that proves the wrong thing) · L-224

---

## L-247 [tags: edit-safety] [status: promoted]: **A read-only agent brief must name secret files as off-limits: "read-only" was read as "may read anything", and two agents opened `.env` files.** SPRINT-138's recon agent opened lean-flow's root `.env` to report its keys (it recorded no values), and T7's research builder opened workdoo's `.env` to read a version pin. Both briefs said read-only and neither forbade secret files; the pin was available from a host record by another route. Briefs from then on said "never its `.env` or any secret file", and no further opening occurred.
- **L-247 → promoted: the brief sites of `skills/orchestrator/references/dispatch.md` (builder brief · worktree protocol), `review-scoping.md` (reviewer brief) and `builder-check.md` (reader prompt), `skills/task-decomposer/SKILL.md` (the `Explore` recon clause), and `skills/council/references/prompts.md` (research · advisor · reviewer · chairman · fact-check)** · disposition: move-to-reference — each names secret files off-limits in host-generic words. Count 2: SPRINT-138 intake recon · SPRINT-138 T7 build (TASK-497, SPRINT-139). Related: L-239 · TD-270.

---
## L-246 [tags: tooling] [status: active]: **A RED that fails because the new function does not exist yet proves the test is new, not that the old code is wrong, so run the old code on the new input.** SPRINT-136 T2's builder reported RED for its doc-caps cases, but every case failed on importing `parseCapCell`, which the old module does not export. That says nothing about the defect TD-062 names. The coordinator then ran the unchanged checker over the new fixture: it read `see row 3; 120` as a cap of 3 and passed it, which is the behavioural RED the must-FAIL bar asks for. T1 and T3 showed their REDs through the old code's own entry points; only a test that imports a new export can produce the empty kind.
- seen: 2026-10-22 (SPRINT-136 T2, coordinator re-run)
- count: 1
- promoted: no
- related: L-078 (a harness green for the wrong reason; this is its red face) · L-058

---

## L-245 [tags: sprint-model] [status: active]: **A Done-when that deletes a file must be checked against the sprint's own Plan and log, because promote writes the citations that keep it alive.** SPRINT-135 froze TASK-473's box "TASK-438 is pruned in its own commit". §11 counts a whole-word id in any non-history `.md` file as a live citation, and promote had just written TASK-438 into T4's `Layers:` and into the promote entry. Both stay live until the sprint is archived, and the task must reach `done/` before the sprint can close, so the box could never be ticked inside its own sprint. The G2 builder check caught it before the build; the prune moved to the next promote by scope-change.
- seen: 2026-10-21 (SPRINT-135 G2, T4 builder check)
- count: 1
- promoted: no
- related: L-185 (a criterion that presumes a state the sprint itself prevents) · L-201

---

## L-244 [tags: process] [status: active]: **An epic's own admission line can be met while the freeze still bars every task in it, so intake checks ADR-053 per task, not the epic's admission.** EPIC-005's admission condition (EPIC-015 closed) had been met since 2026-10-12, so the slice-1 intake read the epic as admitted and drafted an engine pin check and a fleet eval leg. ADR-053, re-armed after that admission was written, gates each new checker or leg on one of five conditions, and none held. A Codex review caught it before `approve`; the epic was parked instead. The epic file predates the freeze and never names it, so reading only the epic cannot surface it.
- seen: 2026-10-21 (EPIC-005 slice-1 intake, Codex review RESLICE)
- count: 1
- promoted: no
- related: L-151 (a rule recorded where its reader does not read) · L-220 (offer a ruling only after reading the governing ADR)

---

## L-243 [tags: process] [status: active]: **A ruling's record edit owes a review even when the ruling itself is the owner's, because changing one claim can falsify others in the same document.** SPRINT-134 T3 was a J2 decision task. The owner ruled EPIC-007 condition 5 "not satisfied by packs alone", and the coordinator recorded the ruling inline. Its consequence line said `governance:high`, but no review followed, because "the owner rules" felt like the review. System verify failed 297/1 (`review-depth-governance-absent`). The owed review, once run, found what the inline edit missed: the epic's Why still said packs "satisfy the workflow half" and "buy a gate condition", the opposite of the ruling. The verdict was the owner's to make. Whether the document now agrees with itself is a separate question, and only a reader of the edit answers it. When a ruling lands in a document, review the whole document for claims the ruling has just made false.
- seen: 2026-10-20 (SPRINT-134 close, system verify 297/1 → 298/0)
- count: 1
- promoted: no
- related: L-151 (a ruling recorded where its reader cannot reach it) · L-238 (coordinator bookkeeping failing a close)

---

## L-242 [tags: process] [status: promoted]: **The TECH-DEBT aging-sweep note is a convention no procedure names, so promotes skip it.** Each promote's governance review ages the ledger and records the result in the sprint log. Separately, the custom is to add an "Aging sweep — SPRINT-NNN promote" note at the top of `TECH-DEBT.md` § Tech Debt. The promote procedure never mentions that note. It was skipped at the SPRINT-129, 130 and 132 promotes; the 131 note recorded the first two as "a miss", and the 133 note recorded the third. Every time, the aging itself was done and logged. Only the note was missing. Either write the note into the promote procedure, or drop it, since the sprint log already holds the record (§10 placement test). A step that lives only in custom keeps getting skipped (L-151's sibling).
- **L-242 → promoted: `TECH-DEBT.md` § Tech Debt, the line atop the aging-sweep notes** · disposition: replace — the custom is dropped. The promote log entry, which every promote already writes, is the one record of a TD aging sweep from SPRINT-134 on (owner ruling, SPRINT-134 promote). Count 3: the 129, 130 and 132 promotes. Body: git.

---

## L-241 [tags: process] [status: promoted]: **"Without the plugin" cannot be tested from a sub-agent. Use a separate headless process, and prove it from the run's own init event.** A sub-agent inherits the host session's plugins and the working repository's CLAUDE.md, so it can never be the "agent with no lean-flow installed" that EPIC-007's consumer-path condition asks for. SPRINT-132 T3 used `claude -p --setting-sources local --disable-slash-commands --output-format stream-json`, which skips the user settings that enable plugins. Its `system/init` event listed only the three built-in plugins and `skills: []`: a mechanical proof, not the agent's own report. Two traps cost a run. A scratch repository under `~/.claude/` makes every edit fail as "a sensitive file", so put it in the system temp directory. And a run that is not given stdin waits 3 s and warns, so redirect `< /dev/null`.
- seen: 2026-10-20 (SPRINT-132 T3, runs 1–3) · 2026-10-25 (SPRINT-139 T5–T8: every embedded, inline and consumer exercise ran as a separate headless process and was judged from its own transcript; held)
- count: 2
- **L-241 → promoted: `docs/LEARNINGS.md` § Durable rules › consumer-side** · disposition: move-to-reference — a "without the plugin" proof runs as a separate headless process and is judged from its own `system/init` event.
- related: L-239 (the working directory decides what a reviewer can read) · L-016 (the consumer path)

---

## L-240 [tags: process] [status: promoted]: **A Layers token declared for an undecided G2 choice must be pruned once G2 rules, or system verify fails at close.** SPRINT-132 T1 declared both candidate trees (`packs/` and `spec/packs/`) so that whichever placement G2 ruled would already be in its Layers. G2 ruled `packs/`; the unused token stayed in the frozen Plan, and the `layers observed` leg failed it at close (`layers-token-matches-nothing`), costing a ruling, a scope-change and a second QA_FULL run. When G2 rules between declared candidates, log the scope-change that drops the losers in the same G2 entry. This is the second close in a row that failed on the coordinator's own bookkeeping rather than on content (L-238).
- seen: 2026-10-20 (SPRINT-132 close, system verify 303/1 → 304/0) · 2026-10-25 (SPRINT-139 close: T4's conditional `references/translate.md` token, never created, reddened system verify 317/3)
- count: 2
- **L-240 → promoted: `skills/orchestrator/references/builder-check.md` § Two rules for the design itself** · disposition: move-to-reference — the G2 entry that rules between declared `Layers:` candidates also logs the scope-change dropping the losers.
- related: L-238 (commit-subject attribution)

---

## L-239 [tags: process] [status: active]: **A static reviewer run from inside the repository is not static: give it an empty working directory and say "do not run any command".** SPRINT-131 T2 replayed old tasks with the later findings hidden. The inline arm's checkout was a bundle clone ending at the old `plan_commit`. But the Codex adversarial review was launched from the main repository, ran `git show` and `git log --all` there, and read the dispatch arm's later fix commits. Its three findings were real in the replayed text, but its detection was no longer blind, and the record had to say so. Every later run, pinned to an empty directory with the instruction in its prompt, ran zero commands (counted from its log). A "static review from this text only" brief is a request, not an isolation: the reviewer's working directory is what it can read.
- seen: 2026-10-19 (SPRINT-131 T2, inline-arm adversarial review)
- count: 1
- promoted: no
- related: L-182 (evidence from a tree the builder's own tooling has written is not evidence)

---

## L-238 [tags: edit-safety] [status: promoted]: **A coordinator's commit subject is the attribution record, so a coordinator-owned write goes under `sprint(N):`, never under a task's `Tn:`.** SPRINT-131's system verify FAILed on two legs (`layers observed` · `dod-delta`) with no content defect. Four of the coordinator's own subjects could not be attributed: a combined `sprint(131) T3 + T4:` that no attribution arm reads, two `git revert --no-edit` subjects (`Revert "…"`) with no sprint at all, and a write to the coordinator-owned research doc under `sprint(131) T2:`, which T2's `Layers:` do not declare. The owner ruled fix-and-rerun, which cost a `filter-branch` message rewrite of 10 commits (trees byte-identical) and a second QA_FULL run. One task per subject; a write to a D1-owned shared file is `sprint(N):`; a revert gets a `sprint(N) Tn:` subject (`git revert --no-commit`, then commit).
- **L-238 → promoted: `.claude/CONTEXT.md` § Sprint model, the commit-subject attribution bullet** · disposition: merge — a coordinator write (a status move the task's `Layers:` do not declare, a Log or sprint-file edit, a shared file) commits as bare `sprint(NNN):`, never under a task's `Tn:`. Count 2: SPRINT-131 close (298/2) and SPRINT-133 close (292/1). Body: git.
- **Sighting, SPRINT-184.** The coordinator landed T5 and T7 in one commit, `sprint(184) T5 T7:`, and the mid-sprint gate FAILed `layers observed` on it. Three local, unpushed commits were rebuilt to split it (0e937945, 2b7bc4d7), tree unchanged against the backup branch.

---

## L-237 [tags: process] [status: promoted]: **A G2 design that paraphrases a frozen Done-when can loosen it, and the builder follows the paraphrase.** SPRINT-130 T1: the Done-when said the declared command must be the segment's TRAILING argument list; the coordinator's G2 text said "ending the segment or followed by a space", the owner signed it, and the builder implemented the looser reading — an interior run counted as invoking the gate. Only the review, briefed with the Done-when as its Spec comparand, caught it. The frozen text governs; a design paraphrase of a criterion is a second copy that can drift from it in the same hour.
- seen: 2026-10-19 (SPRINT-130 T1, Codex Spec F1; fixed in the one retry) · 2026-10-25 (SPRINT-139 T5: the G2 design read the Indonesian catalog only for Indonesian text, the frozen Done when said both catalogs, the builder followed the design, and only the exercise caught it) · 2026-11-15 (SPRINT-177 T1: the coordinator's G2 settlement exempted a new path from the frozen "only paths that exist"; Codex R1 caught it before commit)
- seen: 2026-11-21 (SPRINT-184 T4: the G2 keep-rule for history bullets was narrower than frozen box 2, the builder followed the rule and dropped 5 lines carrying `route` or `blocked`; the coordinator's census against the box caught it and the one retry restored them)
- count: 4
- **L-237 → promoted: `skills/orchestrator/references/builder-check.md` § Two rules for the design itself** · disposition: move-to-reference — a design quotes a frozen Done-when verbatim where it relies on it.
- related: L-122 (the comparand-briefed reviewer catches what the builder carried) · L-088 (do not reinterpret a frozen DoD)

---
## L-236 [tags: edit-safety] [status: active]: **A dispatched builder shares the host's `/tmp` with every other project, so a brief must give it a unique temp prefix and forbid deleting anything it did not create.** SPRINT-128 T3's builder deleted a stale `/tmp/edit1.py` that belonged to another project, a recruitment-intake test patch, before reusing the name for its own edit script. Its brief banned tree-wide git state ops and coordinator-owned files, and said nothing about the shared temp directory, which is outside every worktree and every `Layers:` declaration. The file is unrecoverable from the session. **Durable form (candidate): every dispatch brief names a temp prefix unique to the task and states that the agent never deletes or overwrites a file it did not create.**
- seen: 2026-10-19 (SPRINT-128 T3, first round; flagged to the owner in the T3 log entry)
- count: 1
- promoted: no
- related: L-043 (the state-op ban the brief does carry) · L-216

## L-235 [tags: process] [status: promoted]: **A diff review cannot see a gate leg that reads the whole tree — a per-line cap or a pinned sentence — so run those legs on the branch before review, not only after merge.** SPRINT-125 lost two rounds this way: five new epic banners were single lines over 400 chars, and a rewording dropped a sentence an eval harness pins verbatim (`night-run.md`, TASK-392's contract phrase). A scoped sonnet reviewer and Codex both read the diffs CLEAR; the merged-tree prose-density leg caught the first and QA_FULL's text-contract harness the second. Both checks are cheap and always-on; neither was in the builder's brief.
- seen: 2026-10-18 (SPRINT-125: wave A merge — prose-density 5 FAIL; system verify — orchestrator-store text-contract FAIL)
- count: 2
- related: L-224 · L-020 · SPRINT-124 system verify (a CLAUDE.md line over 400 chars, also caught only by the full gate)
- **L-235 → promoted: merged into L-224** · disposition: merge — L-224's rule (check with the checker the gate actually runs, after every write) already covers a whole-tree leg a diff review cannot see; both sightings are counted on L-224, this entry's text stays as the record.

## L-234 [tags: sprint-model] [status: promoted]: **A scope-change entry is attributed by its HEADING, so the heading must name every `Tn` whose files the body lists.** SPRINT-125's Plan-meta entry named TASK-434 in its heading and then listed paths for T3, T7 and D1; the scope-change-layers check charged them all to T1 and system verify reddened. The log is append-only, so the fix cost a `Cites:` note on T1 rather than an edit. Write one entry per task, or a heading listing every `Tn`.
- seen: 2026-10-18 (SPRINT-125 system verify, `scope-change-outside-layers T1 …` ×7) · 2026-10-25 (SPRINT-141 system verify 315/1: a T1 entry named the two baseline rows by path and the T3 scope-out named `docs/work/backlog/` and `done/`, none declared; fixed by `Cites:` additions, second run 316/0) · 2026-11-07 (SPRINT-165 T1: the entry named `HANDOFF-LEDGER.md`, red at `4d97cb53`, fixed by a `Cites:` addition in `cce0ce67`) · 2026-11-10 (SPRINT-170 system verify on `67d3e5cd`: T3's entry named `subagents/`, the CLI's transcript folder, and T4's records named `agents/merger.md` and `merge-oracle.ts`; none declared, so `scope-change-outside-layers` and `layers completeness` FAILed; fixed by `Cites:` additions in `65a32709`, then 493/0) · 2026-11-15 (SPRINT-176 system verify on `994d643e`: the knowledge-index scope-change named `scripts/gen-index.sh`, a generator that is run and not edited; 2 FAIL with `scope-change-outside-layers T1`, fixed by a `Cites:` addition in `7e833382`, then 232/0)
- count: 5
- **L-234 → promoted: `docs/LEARNINGS.md` § Durable rules › edit-safety** · disposition: move-to-reference — a scope-change heading names every `Tn` its body touches, and the scope-change leg runs before the entry is committed.
- related: L-229 · L-151

## L-233 [tags: process] [status: promoted]: **A checker's verification tier is set by who CALLS it, not by what its author meant it for.** SPRINT-120 T6 was ruled "maintainer-only, Other G" at decompose because the new check was written for lean-flow's own gate. Its scoped reviewer found that the shipped conformance engine already runs that same checker on every active sprint and relabels ANY FAIL as a frozen freeze finding, so the new finding would have reached adopters under a wrong id. The fix (an opt-in flag) was cheap; the miss was in the tiering question, which asked about the author's intent instead of grepping the callers. Before ruling a guard's tier, list every caller of the file it lives in (`grep -rn <file> scripts/ conformance.sh skills/`); if any shipped path calls it, it is consequential.
- seen: 2026-10-09 (SPRINT-120 T6 scoped review, `_s9_freeze_v2` → `check-sprint-by-reference.ts`)
- count: 1
- related: L-172 (zero-caller symbols, the inverse) · ADR-050 (consequential G) · ADR-034

---
- **L-233 → promoted: merged into L-020** · disposition: merge — family D (consumers/wiring not enumerated: shipping is not wiring); the sighting is counted on L-020, this entry's text stays as the record.

## L-232 [tags: process] [status: promoted]: **A probe's must-deny control must be an action the host cannot auto-approve: a read-only command proves nothing.** SPRINT-118 T2's first allowlist probe chose `uname -a` as the command it had deliberately not allowed. It ran, which by night-run.md's probe table reads as "rules not enforced at all". The cause was that Claude Code auto-approves read-only commands whatever the allowlist says, so the control could never have been denied. A second probe with a writing command (`touch /tmp/lf-must-deny`) was denied and the file stayed absent, which is the verdict that counts. Pick the control from the class the matcher actually gates (a write, or network), and judge it by its side effect on disk rather than by the model's report.
- seen: 2026-10-07 (SPRINT-118 T2 pre-flight, probe 1 → probe 2 on the VPS, `~/lf-run`)
- count: 1
- related: night-run.md Part 1 (the probe item) · L-166 · L-198
- **L-232 → promoted: merged into L-045** · disposition: merge — family B (a self-report is a claim about the reporter, not evidence of the artifact); the sighting is counted on L-045, this entry's text stays as the record.

## L-231 [tags: process] [status: promoted]: **A test suite's coverage is its assertions, not its fixtures: before deleting one, enumerate rule × fixture × verdict, and map each to a survivor.** SPRINT-116 retired the TypeScript port and named the Shell harness as the replacement because it ran "the same nine retained fixtures". Two Codex rounds then found what that claim hid: one fixture (`empty-slug`) no surviving case exercised at all, and on two others the deleted test asserted more per-rule verdicts (S4.INDEX on a duplicate number; each rule's own PASS on the clean tree, where exit 0 alone accepts a NOTE) than the harness did. Recon and the ADR both counted directories, so the gap passed G2 and the owner's acceptance.
- seen: 2026-10-06 (SPRINT-116 T1: Codex R1 + R2 on `1a7361f`; fixed in `c6e41db` · `44c6741`)
- count: 1
- related: L-136 · L-198 · ADR-051
- **L-231 → promoted: merged into L-166** · disposition: merge — family C2 (a check's real reach is smaller than assumed (keyed to a shape the system does not emit)); the sighting is counted on L-166, this entry's text stays as the record.

## L-230 [tags: process] [status: promoted]: **A duration is a query result: take it from the run's own clock, never from when you first looked.** SPRINT-115 reported the first off-host gate run as "about 40 minutes" to the owner and wrote "under 40 min" into a sprint log. The figure was the gap between launch and the coordinator's first check of the result. The run's own files (`gate.start` → `gate.rc` mtime) said **101 s**, which made the gate look 20× costlier than it was on the one host where it fits. Caught only when a second measurement (three profiled runs at ~107 s) disagreed. An upper bound is not a measurement, so state it as "≤ N" or read the artifact's timestamps.
- seen: 2026-10-06 (SPRINT-115 T2: first VPS run 06:24:16 → 06:25:57; reported as ~40 min; corrected in the SPRINT-114 log)
- count: 1
- related: L-198 · L-227 · CLAUDE.md cross-check bullet
- **L-230 → promoted: merged into L-130** · disposition: merge — family A (value/population acted on is a query result: cross-check it by varying the selection); the sighting is counted on L-130, this entry's text stays as the record.

## L-229 [tags: process] [status: promoted]: **A scope-change that widens `Layers:` in the Log is half a change: the checkers read the Plan's `Layers:` lines, never the Log.** SPRINT-115 logged two scope-change entries widening T4/T5's files and never edited the Plan's `Layers:` lines (`CONTEXT.md` calls them a live declaration, editable with a scope-change). The first system gate read `313 pass, 3 fail`: layers-observed (undeclared files), layers-completeness (a tick's evidence naming an undeclared file) and emitter-column (a new script outside every scope rule). The same sprint had already fixed one such gap by hand at promote. A widened scope is wired only when every reader of it is updated, and here the reader is the checker, not the Log.
- seen: 2026-10-06 (SPRINT-115 T4/T5 merge-back → first VPS gate; fixed in `5d9335a`)
- seen: 2026-10-06 (SPRINT-116 system verify run 1: T1/T2 `Layers:` declared as `packages/**` and `boundary-rows/*/README.md`, a spelling the checker's `covers()` does not read (exact path or trailing-`/` directory only), so 105 declared files read as undeclared; fixed in `efc3878`. Same reader, same Plan line, a different way to write past it.)
- seen: 2026-10-07 (SPRINT-118 system verify, three runs, **after this entry's promotion**. First, T1's scope-change entry moved the work
  to `.ts` files and the Plan's `Layers:` still named the `.sh` ones. Second, the one-line correction tripped prose-density, and the
  member's `check-authority.sh` token had to move to `Cites:`. Third, a tick's evidence named `check-night-run-rollup.ts` and read as
  an undeclared file (`f8eaef71`). The promoted CONTEXT.md bullet was loaded and reached none of the three; each was caught by a gate
  run.)
- count: 3
- related: L-020 · L-172 · L-166
- **L-229 → promoted: merged into L-151** · disposition: merge — family E (a record placed where its reader cannot reach it); the sighting is counted on L-151, this entry's text stays as the record.

## L-228 [tags: process] [status: promoted]: **A dispatch brief's file bound is a claim too: a builder that stops at it is right, and the bound is the defect.** SPRINT-114 T2's brief for wiring `LEANFLOW_PLUGIN_DIR` into workdoo's workers left out `apps/worker/src/main.ts`, the one file that constructs the adapter. The builder stopped at the bound and reported it, which was correct, and the coordinator wired `adapterFor` itself. The miss was the coordinator's: the bound was written from memory of the call path, not derived from it. **Durable form: derive a brief's file bound from a search for the consumers of the changed symbol (who constructs it, who reads it), and list that query's result in the brief, not a remembered list.**
- seen: 2026-10-03 (SPRINT-114 T2, workdoo `2983b66`)
- count: 1
- related: L-222 · L-213
- **L-228 → promoted: merged into L-045** · disposition: merge — family B (a self-report is a claim about the reporter, not evidence of the artifact); the sighting is counted on L-045, this entry's text stays as the record.

## L-227 [tags: process] [status: promoted]: **A builder's self-report is a claim about the code, and twice in one sprint it was false, so the coordinator checks it against the code, not against the report.** SPRINT-114: T2's builder said the pin gate was exercised "live via the real taskkill path", but the run went through `makeProbe`, and Codex r3 caught it. T4's builder called 7 DB failures "pre-existing" against a baseline that already contained the coordinator's own gate merge, and a bisect re-attributed them (6 were the gate's). Both reports were confident and specific, and neither was malicious. **Durable form: for each load-bearing claim in a builder's report ("ran X live", "pre-existing", "unchanged"), run one independent check (a trace of the code path or a bisect against a baseline confirmed to predate the change) before acting on it.**
- seen: 2026-10-03 (SPRINT-114 T2 Codex r3 · T4 bisect `05885a7` → `ed66734`)
- count: 1
- related: CLAUDE.md edit-safety (c) · L-213 · L-182
- **L-227 → promoted: merged into L-045** · disposition: merge — family B (a self-report is a claim about the reporter, not evidence of the artifact); the sighting is counted on L-045, this entry's text stays as the record.

## L-226 [tags: tooling] [status: promoted]: **A suite that skips on a missing environment variable is silent coverage loss: the gate reads green while the code it guards goes unrun.** workdoo's DB-backed suites skip without `DATABASE_URL`, and the main checkout's database was stopped. The pin-gate merge (`447e208`) broke 6 of those tests, and nothing showed it until TASK-385's builder ran them on a throwaway Postgres. **Durable form: count skips per merge, and read a skipped suite that touches the changed code as unverified, not as green. Prefer a throwaway dependency (a container on a spare port) over a skip.**
- seen: 2026-10-03 (SPRINT-114 T4, workdoo surprise entry)
- count: 1
- related: L-221 · L-076
- **L-226 → promoted: merged into L-166** · disposition: merge — family C2 (a check's real reach is smaller than assumed (keyed to a shape the system does not emit)); the sighting is counted on L-166, this entry's text stays as the record.

## L-225 [tags: process] [status: promoted]: **A review run by a reviewer the record procedure does not name leaves no record, and the gate reads that silence as "review owed".** SPRINT-114 reviewed T1–T4 with Codex loops that each ended CLEAR, logged in prose. The step that appends `review · Tn · …` lists only `self-review | scoped-reviewer | code-review | security-review`, so no step that ran ever reached it. The release gate failed 7 `review-depth-*-absent` rows at the last moment. The rule was on file (L-151: a decision recorded where its reader cannot parse it is not a decision), and the retrieval missed. **Durable form: whatever ends a review loop appends the record line, whichever reviewer ran; a new reviewer joins the depth vocabulary before its first use.**
- seen: 2026-10-04 (SPRINT-114 release gate, `QA-CHECK: 313 pass, 7 fail`)
- count: 1
- related: L-151 · TASK-401 · review-scoping.md · night-run.md Part 4
- **L-225 → promoted: merged into L-151** · disposition: merge — family E (a record placed where its reader cannot reach it); the sighting is counted on L-151, this entry's text stays as the record.

## L-224 [tags: tooling] [status: promoted]: **Check a frozen artifact with the checker the gate actually runs, and re-check it after every write to it, because a sibling implementation's PASS and a pre-write PASS say nothing about the gate's verdict.** SPRINT-113 hit this twice in one sprint. At plan lock the coordinator ran the Shell `check-layers-completeness.sh` (8/0); the gate runs the TS port, which FAILs a member's bare `migration-map.md` that the Shell matches by basename (a parity divergence whose differential harness P7 had never run and was being cut). Then at acceptance the coordinator appended ` ✓ <sha> — <evidence>` to a member's boxes, citing a partial path (`templates/TASK.md.template`), and the TS checker read that evidence as an undeclared file, a red found only by system-verify. **Durable form: name the gate's own checker binary when verifying a sprint file, and re-run it after any write to a file it reads, evidence suffixes included.**
- **L-224 → promoted: `skills/orchestrator/references/dispatch.md` § Members by reference, rule 5 (Tick)** · disposition: merge — after a tick, re-run the checker the gate itself runs over every file written, evidence suffix included. count 6: SPRINT-113 plan lock (Shell 8/0 vs TS FAIL) · SPRINT-113 close (an evidence suffix tripped `member-layers-incomplete`) · SPRINT-125 close (tick tails named harness files; re-checked with the freeze checker only, so `member-layers-incomplete` surfaced at system verify) · SPRINT-125 ×2 via L-235 (400-char banners caught only on the merged tree; a pinned contract sentence caught only by QA_FULL); · SPRINT-126 (tick tails again named evidence paths; re-checked with the freeze checker only, caught by promote-check — escalated to a tool, TASK-438); related TD-215. The durable rule is the record now (§11 collapse, SPRINT-114 promote).
- seen: 2026-10-18 (SPRINT-127 system verify: re-checks ran `check-sprint-by-reference.ts` in its default mode only; the gate's `--scope-change` mode FAILed on a log entry naming out-of-scope files)
- seen: 2026-10-19 (SPRINT-128 T3: a scope-change entry named `conformance.sh`; the immediate `--scope-change` re-run caught it, the log-write path tick-box does not cover)
- seen: 2026-10-24 (SPRINT-137 system verify: the 10-23 T3 scope-change entry named `check-layers-completeness.ts`, outside T3's
  `Cites:`; the entry was never re-run through `--scope-change`, so the leg FAILed only at close, a day later)
- seen: 2026-11-08 (SPRINT-167 promote: the worker froze the Plan without running `check-layers-completeness`; T2's `Cites:` lacked four files its Done-when names, and the first merge-check FAILed on it; fixed by a scope-change)
- seen: 2026-11-20 (SPRINT-182 T3: a tick reddened the layers check over a Done-when path of another repo, and only the checker's own re-run showed it; fixed in c9a755ef)
- count: 11 (6 recorded in TASK-438's Why; SPRINT-127 close +1; SPRINT-128 close +1; SPRINT-137 close +1; SPRINT-167 close +1; SPRINT-182 close +1)

## L-223 [tags: process] [status: promoted]: **Slimming an always-loaded rule to a pointer moves its history safely, but each imperative it carries has to stay always-loaded, because the reader that needs it is the one that never opens the pointer.** SPRINT-112 T2 moved five CLAUDE.md rules verbatim into LEARNINGS (byte-verified) and kept one-liners. Codex then found, over three rounds, actions the one-liners had dropped: verify the seed landed, parse with ±1 line and the assertion count, a sibling control, a checked-hash restore, `git add -p` then `git diff --cached`, re-reading the structure, scoping an env workaround, the cache read-before-edit rule, the Tier X/P bars and seeding the rejected design. Each was restored as a terse clause, and the always-loaded set still dropped ~16081 → ~13419 tokens. **Durable form: before slimming a rule, list its imperatives (what an agent must DO at the moment of action) and check each one against the kept text. History, sightings and examples may move; actions may not.**
- seen: 2026-10-03 (SPRINT-112 T2, Codex rounds 1–3 on `.claude/CLAUDE.md`)
- count: 1
- related: L-221 · L-220 · ADR-050 · TASK-384
- **L-223 → promoted: merged into L-151** · disposition: merge — family E (a record placed where its reader cannot reach it); the sighting is counted on L-151, this entry's text stays as the record.

## L-222 [tags: process] [status: promoted]: **Retiring an entity means a census of every consumer of its registry row, not only of every reader of its file — and the gap surfaces only once the entity is gone.** SPRINT-111 T3 retired every TODO.md reader by two file-name selectors (a literal and its concepts) and cleared an outside review and a Codex gauntlet. But `S2.R-PLACEMENT` never names TODO.md. It walks spec §2's TABLE, where TODO.md is still a row, so it went red only after T4 deleted the file: it flagged three fixture copies as "misplaced". The selector set was the file's name, and the consumer keyed on the registry. The fix has two parts: enumerate the registries that list the entity (spec tables, allowlists, ownership sets), then census the readers of each.
- seen: 2026-10-02 (SPRINT-111 T3 → found at T4, `28c2381` · `3df4be4`)
- count: 1
- related: L-186 (the set a guard runs over has no reader) · L-198 (vary the selection rule) · L-166
- **L-222 → promoted: merged into L-020** · disposition: merge — family D (consumers/wiring not enumerated: shipping is not wiring); the sighting is counted on L-020, this entry's text stays as the record.

## L-221 [tags: tooling] [status: promoted]: **The default gate is not the test surface — a change is verified by every runner that reads the artifact it changed, and here two of those runners are outside the default gate.** SPRINT-111 shipped four breaks through green default gates, and each was found only by running a surface the gate never runs. (1) T3's 100 → 99 rule drop reddened 9 assertions in `bun test`, which `qa-check.sh` does not invoke. (2) T5's prime rewrite broke the opt-in `run-work-store-fixtures.ts`. (3) T2 left 4 frozen selftests neither gated nor excluded. (4) SPRINT-110's `dccdca1` had broken opt-in `orchestrator-store` four sprints earlier (TD-211). Every builder and reviewer ran the default harnesses for their own files and reported them faithfully, so the gap sat in what "verified" meant, not in anyone's diligence. For a change to a spec, a skill, or a file a harness pins: grep `evals/` and `**/*.test.ts` for the artifact's path or pinned values, and run those runners too, opt-in included.
- seen: 2026-10-02 (SPRINT-111 T2 · T3 · T5 follow-up; TD-211)
- count: 1
- related: L-212 (a check whose only runner is the full gate) · L-136 (reachability) · L-165 (an outside reviewer finds what the author cannot) · TD-212
- **L-221 → promoted: merged into L-166** · disposition: merge — family C2 (a check's real reach is smaller than assumed (keyed to a shape the system does not emit)); the sighting is counted on L-166, this entry's text stays as the record.

## L-220 [tags: process] [status: promoted]: **A design ruling that changes what a shipped entry point requires is checked against that entry point's own ADR before it is recommended. A recommendation is a query result too.** At SPRINT-110 G2 the coordinator recommended R3: the conformance engine should call a new Bun CLI for its member lookup, and the owner signed it. `conformance.sh` is the adopter-facing entry to that engine, and ADR-043 records exactly one irreversible property for it: it needs only `sh`, and adding a runtime is a decision of its own. The coordinator had not read ADR-043. It surfaced only while writing T3's brief, a sprint-day later and before any build. The owner then took the requirement deliberately (ADR-049). The cost was one extra ruling round, not a shipped break, but it was luck of sequencing: had T3 been dispatched at rank 1, the brief that caught it would never have been written first. **Durable form: before recommending a design that adds a dependency, a runtime or a file to anything an adopter runs, grep `docs/adr/` for that entry point's name and read what it promises.** The tell is a recommendation phrased as plumbing ("the engine calls the CLI") whose subject is a shipped surface.
- **L-220 → promoted: `skills/orchestrator/SKILL.md` — a G2 checklist line (read the ADR of a shipped entry point before offering a ruling that changes it) + a red flag** — placed where rulings are offered, not CLAUDE.md (at cap). count 2: SPRINT-110 R3 · SPRINT-111 T3 (ADR-034). · disposition: retain — a new G2 line + red flag in a skill (not the always-loaded set); promoted before ADR-050 clause 2, so it names no retirement. The durable rule is the record now (§11 collapse, SPRINT-112 promote).
- seen: 2026-10-24 (SPRINT-138, two events, both **holds**: a scope-change entry named `scripts/` and `scripts/promote-check.ts`, absent
  from T1/T3, caught by the immediate `--scope-change` re-run; and a tick's evidence named workdoo's `bun.lock` as a T2 file, caught by
  `tick-box.ts` at the write. Both cost seconds instead of a red close: the re-check this rule asks for, run at the write.)

---

## L-219 [tags: edit-safety] [status: promoted]: **A coordinator that `cd`s into a dispatched worktree moves the session's working directory there, and every later isolated worktree branches from THAT checkout's HEAD, not from `main`.** At SPRINT-110 the coordinator re-checked T1's worktree with a command that `cd`'d into it. The harness then adopted that worktree as the session's primary directory. The next dispatch, T4, came up at T1's branch tip, 8 commits behind the declared base. The worktree-base guard (TD-054) caught it before the builder did any work: `FAIL worktree-base-stale`. Nothing else would have, since the preflight's base-ref leg compares the declared base to `main`'s HEAD, which was correct. Recovered by stopping the builder, fast-forwarding the adopted checkout to `main`, and re-dispatching. **Durable form: inspect a worktree with `git -C <path>` and absolute paths, never `cd`. Before each dispatch, the session checkout's HEAD must equal the declared base (fast-forward it if the harness has moved it).** It is a second instance of the guard earning its keep: this is exactly the "base the worktree actually got" gap it exists for.
- seen: 2026-09-29 (SPRINT-110 T4 first dispatch; guard FAIL, re-dispatched clean at `20a8076`)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-216: SPRINT-107)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-215: SPRINT-107)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-171: SPRINT-087)
- seen: 2026-10-10 (SPRINT-121 close: the coordinator ran workdoo verify on the host while T3 was timing the engine; first baseline discarded)
- seen: 2026-10-18 (SPRINT-127 T3: a bare `cd` into the worktree for the coordinator's independent re-seed; the seed was restored first, then the session `cd`'d back and T4 ran without a worktree)
- count: 9
- **L-219 → promoted: skills/orchestrator/references/dispatch.md § Worktree dispatch protocol** · disposition: move-to-reference — family G (×5): inspect a worktree with `git -C`, never `cd`; run nothing host-heavy while a timing task measures (SPRINT-122 promote, owner) · kept at review (owner ruling, SPRINT-194 promote): the SPRINT-193 failure was caught with no damage; the rule and its placement stand.
- related: L-055 (declared base) · L-216 (a background job owns the tree it rewrites) · L-067 (a result across an environment boundary) · TD-054
- seen: 2026-10-24 (SPRINT-138, a **failure**: the coordinator ran `cd <worktree> && …` to probe T1's command, and the harness adopted
  the worktree as the session's checkout. Noticed from the environment notice; moved back before any dispatch; later probes used a subshell
  or `--cwd`.)
- seen: 2026-11-21 (SPRINT-185 W1, coordinator: a `cd` into worktree `s185-t1` moved the session there for a turn; no isolated dispatch ran)
- seen: 2026-12-13 (SPRINT-193, a **failure**: the coordinator `cd`'d into a builder worktree, which moved the session's working directory twice)
- seen: 2026-11-21 (SPRINT-185 T5 landing, coordinator: a `cd` into worktree `s185-t5`; moved back with `cd /d/Project/lean-flow` before any dispatch)
- seen: 2026-11-22 (SPRINT-185 T5 proof leg a, consumer session in workdoo: a `cd` into its integration worktree moved the session there; no dispatch ran, and it caused the L-044 Windows lock on removal)

---

## L-218 [tags: process] [status: promoted]: **A per-task accept that re-runs only the task's own harness leaves every cross-cutting leg to the close, so a merge can sit red on `main` for the rest of the sprint.** SPRINT-109 accepted four Tier G tasks, each after its own fixtures, seeded breaks and an outside review went green on `main`. The close's first full gate found three FAILs those merges had introduced: `typecheck` (TS2345: T3 made `Tree.commit` optional, and a call site still tested `!== null`), `corpus metadata` (ADR-048 tagged outside the TAGS vocabulary) and a STALE knowledge index (a new ADR, never regenerated). None belonged to any task's harness, so no accept check covered them. `typecheck` could not have run anywhere but `main`, because the worktrees have no `tsc` (TD-194). A fourth finding was older still: a layers-completeness FAIL on the Plan itself, present from `plan_commit`, which the promote log had recorded as PASS. It hid all sprint because no full gate completed until close. **Durable form: after each merge, the coordinator runs the fast cross-cutting legs on `main` (`typecheck` · corpus metadata · the knowledge-index `--check` · layers-completeness over the sprint file), not only the task's harness.** They take seconds. The full gate that otherwise finds them takes about ten minutes, truncates at its budget, and on this host has been killed before printing a verdict.
- **L-218 → promoted: `skills/orchestrator/references/dispatch.md` § Merge-back queue, the post-merge line** · disposition: merge — sharpens the existing "post-merge smoke check per wave" into "the host gate's cross-cutting legs after each merge (typecheck included), and system verify on the final tree", rather than adding a rule. count 2: SPRINT-109 close · SPRINT-112 close (SPRINT-111's `18330a1`). The durable rule is the record now (§11 collapse, SPRINT-113 promote).
- seen: 2026-10-24 (SPRINT-137 close: the merge-back re-ran T2's harness only; two `noUncheckedIndexedAccess` errors in
  `evals/dod-delta.test.ts` reached system verify, fixed in `e98a7e34`) · count: 3
- seen: 2026-10-24 (SPRINT-138, **holds**: T1's real gate run found emitter-column and doc-caps FAILs before merge; the post-merge
  legs found T7's undeclared research log at its merge. The new `scripts/merge-check.ts` replaced the hand-run legs from T3 on;
  system verify was then green on its first run, 311/0, for the first time in 8 sprints.)

---

## L-217 [tags: process] [status: promoted]: **A Tier G review loop needs a threat model and a stop rule; "hunt for new silent misses" in a hand-rolled parser never converges.** SPRINT-108 T1 ran three builder rounds and four worktree-isolated reviews, about 2.4M sub-agent tokens, on the freeze checker's Markdown handling. Each review closed its set and found a new one at the next boundary: fences, then comments, then code spans, then heading variants. The shapes were hand-built adversarial inputs, and 0 of 26 live task files contained any of them, while about 80% of the value (a path-spelling fix that had both harnesses red on the owner's host, one unguarded clause, the verdict-line read) landed in the first pass. Round 2 was also the coordinator's own error: the brief said "raw lines everywhere" where the ruling only covered the Done-when body. What ended it was a rule, not a fix: **err loud, stop parsing (A5)**. The owner asked outright whether the spend was worth it. Before authorizing another round, run a census of the finding's shape against the real corpus and show the cumulative spend. A census-zero shape goes to TD. Brief reviewers against a threat model and the listed findings, not "find anything".
- seen: 2026-09-26 (SPRINT-108 T1, revise rounds 1–3, owner ruling A6)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-193: SPRINT-097)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-188: SPRINT-094)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-190: SPRINT-095)
- seen: 2026-10-29 (EPIC-023 proposal and S0 intake Codex gauntlets: 4 and 5 rounds. A new class, proposal/intake reviews outside ADR-053 § Decision 5's G2 round cap. Every High after R1 sat in text the coordinator's previous fix had added. Owner-adopted rhythm: self-check · forks asked before R1 · altitude brief · max 2 rounds · the rest → G2 notes. Re-placement candidate at next promote)
- count: 5
- **L-217 → promoted: yes → ADR-053 § Decision 5** (bounded review: a G2-declared round cap, cumulative spend, census-zero → TD, threat-model briefs) + its `.claude/CLAUDE.md` Anti-Patterns line · disposition: move-to-reference — every flow here reads CLAUDE.md, and the ADR holds the rule; this entry stays as the record (SPRINT-124 T3, re-disposed as the SPRINT-122 promote required). **Second home (TASK-546, SPRINT-149): `skills/orchestrator/references/review-scoping.md` § Draft reviews** · disposition: move-to-reference — the owner's 2026-10-29 review rhythm (self-check · forks before R1 · altitude · at most 2 rounds · fixes state what must be true), placed where intake and proposal reviews read it, since ADR-053's cap fires at G2 only; `/task-decomposer` step 6 and `/lean-doc-generator` § Epic point there.
- related: L-188 (a fresh defect each round in the same region) · L-165 (every Tier G change gets an outside reviewer — this bounds how many) · L-186 (vary the selection) · L-088 (re-agree a criterion execution invalidated)

---

## L-216 [tags: edit-safety] [status: promoted]: **A background job that rewrites files in the working tree owns that tree until it exits — no `git stash`, `checkout` or other tree-wide git command in the same checkout meanwhile.** At SPRINT-107 a seeded-break batch ran in the background, swapping a Tier G checker's content per seed, and the coordinator ran `git stash` / `stash pop` in the same checkout to test an unrelated index. The stash captured a *seeded* checker and put it back, and for a few seconds one seed's harness ran against HEAD's checker, so that seed's result was void. Nothing reported it. It was caught only by a `cmp` against the saved pristine copy that showed an unexpected diff, and the seed was re-run. The seed runner's own restore-under-hash check could not help, because it checks only after its own write. Fix: give a mutating background job its own worktree, or leave the tree alone until it exits. Read-only commands against other paths are fine.
- seen: 2026-09-25 (SPRINT-107 T1 revise round 1 — seed S7 re-run clean afterwards)
- count: 1
- related: L-168 (an adversarial reviewer writes, so isolate it) · L-137 (verify the seed landed; restore under a checked hash) · CLAUDE.md edit-safety (a) (shared-file staging)
- **L-216 → promoted: merged into L-219** · disposition: merge — family G (isolation/environment leakage); the sighting is counted on L-219, this entry's text stays as the record.

## L-215 [tags: tooling] [status: promoted]: **A throwaway fixture repo inherits the host's global git config, so the host's environment becomes part of the fixture — pin what the fixture depends on.** SPRINT-107's by-reference harness makes ~70 temp repos and hundreds of commits per run, and each commit went through this host's configured commit signer. At seed-battery volume the signer failed with "too many open files". The fixture-build error then escaped the per-case `try` (the build ran outside it), so the harness died with **no verdict line**, and 28 of 33 seeds scored `BAD` on `red=[]`, a unanimous result from an instrument that had not run. Two fixes, both needed: fixture repos set `commit.gpgsign false` (with `core.autocrlf`, `user.*`, anything else the fixture assumes), and a harness case builds inside its own `try` so one broken build fails one case, never the verdict. The seed runner now treats a missing verdict line as INVALID, not as a result (L-120's shape: read the verdict the gate prints, never the absence of one).
- seen: 2026-09-25 (SPRINT-107 T1 round-3 seed battery; harness fixed in `68c2a0b`)
- count: 1
- related: L-067 / L-081 (an environment is inherited by children it was never meant to reach) · L-120 (the verdict line is the signal) · L-142 (the seeded pass needs guarding)
- seen: 2026-10-24 (SPRINT-138, two **failures** of the host environment leaking into a result: Git Bash rewrote `LF_GATE_DIR=/home/…`
  into `C:/Program Files/Git/home/…` for a native Bun process, failing remote setup twice; and checkers run from a PowerShell PATH
  without Git's `usr/bin` reported 25 misleading FAILs and a Bun crash (TD-270). Both were found by diffing the two environments.)

---
- **L-215 → promoted: merged into L-219** · disposition: merge — family G (isolation/environment leakage); the sighting is counted on L-219, this entry's text stays as the record.

## L-214 [tags: tooling] [status: promoted]: **A guard written with the same construct as the edit it guards agrees with the edit's defect — so it passes exactly when it should fail.** At SPRINT-106's T0 a fill script's regex, built in a JS template literal, lost its backslashes (`\|` → `|`), became an alternation of empty strings, and matched at offset 0: twelve result rows were glued onto the frontmatter's first line. The script's guard — "throw if the row isn't found" — tested the **same** broken pattern, so it found a match every time and the run reported success over a corrupted file. Caught only by reading the output back, not by the guard. **Durable form: a guard must reach its subject through a different route than the edit did** — an exact-line match or an edit-count assertion (`n === 14`) instead of re-running the edit's own matcher; and read the artifact back once before trusting any "done". Cheap tell: the guard and the edit share one expression.
- seen: 2026-09-24 (SPRINT-106 T0 — result table fill, restored via `git checkout` and `hash-object` == `HEAD:` blob)
- count: 1
- related: L-142 (the guard needs guarding) · L-137 (verify the seed landed) · L-198 (vary the selector, not the direction)
- **L-214 → promoted: merged into L-186** · disposition: merge — family C1 (a guard proved only on imagined shapes: nothing discriminates the set it runs over); the sighting is counted on L-186, this entry's text stays as the record.

## L-213 [tags: process] [status: promoted]: **A builder's "outside my declared scope" note is an unrouted to-do, not a closed question.** SPRINT-106 T1's builder reported its new harness was "not wired into qa-check.sh's always-on/opt-in lists — out of this task's declared Layers". Correct of the builder; the coordinator accepted the task and never routed the note. T3 and T4 then shipped two more harnesses the same way. The close's full gate printed **256 pass, 4 fail**: three harnesses registered in no list — present in `evals/`, run by nothing — plus a stale index. Every per-task check was green, because each builder was right inside its Layers and the seam sat between them (L-172's shape, L-020's class). **Durable form: when a report says "out of scope", the coordinator files it, assigns it, or rules it unneeded before ticking the task** — a scope boundary names who must act next, never that nobody must. Cheap tell: a report paragraph that begins "not done because…".
- seen: 2026-09-24 (SPRINT-106 close — system-verify run 2)
- count: 1
- related: L-020 (shipping ≠ wiring) · L-172 (the property that lives between tasks) · L-165 (found by an independent pass)
- **L-213 → promoted: merged into L-020** · disposition: merge — family D (consumers/wiring not enumerated: shipping is not wiring); the sighting is counted on L-020, this entry's text stays as the record.

## L-212 [tags: tooling] [status: promoted]: **A per-file check whose only runner is the full gate is unread whenever the full gate cannot finish — so run it on the artifact at the moment the artifact is written.** SPRINT-104's own Plan failed layers-completeness from `plan_commit` to close: six findings, reproduced by re-running the checker against the promote-time file, and first written down on the last day, when a `QA_FULL=1` run finally completed. The checker takes under a second on one file. Its only caller is a gate this host kept failing to finish (memory reaps, truncation). Nothing about the finding was subtle: bare filenames in prose against full paths in `Layers:`, the same shape SPRINT-099's close hit. **The cost of a Plan finding rises with every commit after promote** — at promote it is an edit; after `plan locked` it is a logged Plan amendment; at close it is a Retro item. **Durable form: a check that reads one artifact belongs at that artifact's write site, with the full gate as the backstop, not the only runner.** Filed as `TASK-368`; the matcher's own gap is `TD-178`.
- seen: 2026-09-23 (SPRINT-104 close — six layers-completeness findings live since `5216c69`)
- count: 1
- related: L-166 · L-105 · L-165 · TD-177 · TD-178
- **L-212 → promoted: merged into L-166** · disposition: merge — family C2 (a check's real reach is smaller than assumed (keyed to a shape the system does not emit)); the sighting is counted on L-166, this entry's text stays as the record.

## L-211 [tags: tooling] [status: promoted]: **A message string in a shell script is not inert prose — editing it is editing code, and `sh -n` will not tell you, because the result is syntactically valid; it just runs.** SPRINT-105 T3 rewrote a truncation finding to name its remedy, and wrote the remedy the way it appears everywhere else in this repo's prose — in backticks: `bad "... re-run with: \`QA_BUDGET_SECONDS=1200 sh scripts/qa-check.sh\` ..."`. Inside a double-quoted shell string backticks are **command substitution**, so the gate **recursively invoked itself** every time it built that finding. Measured: `QA_BUDGET_SECONDS=1 sh scripts/qa-check.sh` ran past **90s** without reaching a checkpoint, against **4s** on the same tree before the message change and **3s** after the fix. `sh -n` was clean throughout, the fixtures that cover the *message* are opt-in and match by prefix, and the change looked like documentation. **The damage was not the recursion, it was the mis-attribution it caused.** An outside review found the symptom — "two complete gate reports, two leg-1 headers, ~67 harness rows" — and filed it `high` and **PRE-EXISTING**, on a control that reverted the sprint's other change and reproduced the doubling. That control could not work: the defect lived in the *message*, present in both arms, and the reviewer said plainly they had not isolated which harness spawned the nested run. **A correct control over the wrong variable produces a confident wrong attribution**, and a debt row against the wrong cause is worse than no row, because it closes the question. **Durable form: markdown habits do not transfer into shell strings — backticks, `$`, `!` and `\` are code there. When adding an example command to a shell-emitted message, put it in single quotes or drop the quoting ornament entirely, and prove the message by RUNNING the path that emits it, never by reading it.** The cheap tell: a "documentation-only" edit inside a `"` string that contains a command someone is meant to copy. Related: [[L-045]] (a report is evidence about the reporter — here the reporter *was* the bug) · [[L-058]] (a guard's worst failure is silent; this one was loud and still mis-attributed) · [[L-165]] (an outside pass found the symptom, and still needed the author to find the cause — a review is not a correctness oracle, it is another instrument).
- seen: 2026-09-22 (SPRINT-105 T3: backticks in a shell-emitted message made the gate recursively invoke itself)
- count: 1
- related: L-045 · L-058 · L-165
- **L-211 → promoted: merged into L-009** · disposition: merge — family I (an edit that looks local but is not: re-read the whole structure); the sighting is counted on L-009, this entry's text stays as the record.

## L-209 [tags: process] [status: promoted]: **An ADR's Decision section gets read and everything that qualifies it does not — so the rejected-alternatives table, the antecedent of a quoted sentence, and the scope of "amended, not superseded" are where a citation goes wrong, four times in two days.** SPRINT-105 cited three ADRs to justify changes and mis-read all three, each in a different qualifying part. *(a)* `ADR-044` claimed `ADR-002`'s "hook clause" was lifted and listed it under `supersedes_in_part`; `grep -ci hook` over ADR-002 returns **0** — there is no clause, and the blanket "no hooks" reading was `ADR-011`'s gloss on ADR-002's lineage, never ADR-002's ruling. *(b)* The same ADR reframed `ADR-011`'s objection as being "about gates"; ADR-011's rejected option **B** is verbatim *"hook inside the lean-flow plugin — hooks auto-activate with the plugin, no per-hook disable ⇒ mandatory for every consumer"*, which applies exactly to what was being shipped and was never mentioned. *(c)* T3 built a harness split that `ADR-042`'s **alternatives table already rejects** ("trades a coverage claim for a schedule"); self-caught, but only after the work was done. *(d)* T3 then cited ADR-042's *"a caller that knows it is detached may raise it"* as licence to raise `QA_BUDGET_SECONDS` — the sentence's antecedent is **`QA_CEILING_SECONDS`**, a different variable with a different job, and the mis-citation propagated verbatim into a DoD, a commit message, a code comment and an Execution Log before an outside reviewer read the antecedent. **The failure is not carelessness about one document, it is a reading pattern:** the Decision section states what was chosen and is short, quotable and load-bearing; the alternatives table, the antecedents and the supersession scope state *why the other thing was refused*, and they are exactly what a change proposing that other thing needs. A citation is reached for to *support* a decision already made, so the qualifying parts are skipped precisely when they are the parts that disagree. **Durable form: before citing an ADR for a change, do two mechanical things — find your own option in its alternatives table and read what it says there, and for any sentence you quote, name its antecedent out loud.** Both are seconds of work and both would have caught a defect here. The cheap tell: the quote is doing a lot of load-bearing work in your justification and you have not opened the file it came from in this session. Related: [[L-151]] (a decision recorded where its reader cannot reach it — this is its *misreading* sibling: the reader reached it and read the wrong part) · [[L-165]] (three of the four were found by an independent pass) · [[L-130]] (re-derive, never inherit — a quotation is an inherited figure).
- seen: 2026-09-22 (SPRINT-105 Retro: four mis-readings of ADR-044 / ADR-042 citations across the sprint's T3 and ADR work)
- count: 1
- related: L-151 · L-165 · L-130
- **L-209 → promoted: merged into L-151** · disposition: merge — family E (a record placed where its reader cannot reach it); the sighting is counted on L-151, this entry's text stays as the record.

## L-210 [tags: docs] [status: active]: **A negative claim has no diff that ever makes it look wrong, so ordinary review cannot falsify one — describe the roster, never advertise an absence.** lean-flow's README, plugin description, `CLAUDE.md` and `CONTEXT.md` all carried the banner *"No hooks · no scaffold · no custom agent definitions."* Checked against the code on 2026-09-21, **"no scaffold" was flatly false and had been for a long time**: `/lean-doc-generator init` is titled *"Scaffold a fresh repo"* and writes the doc tree plus a three-file safe-scaffold allowlist. The front door was telling an evaluating consumer not to look for a feature that ships. **Why it survived every review of the sprint that built `init`, and every one since:** adding a scaffolder touches the skill, the templates, the tests and the changelog — it touches *nothing* that says "no scaffold". A positive claim rots visibly, because the thing it describes changes underneath it and a reader comparing the two notices; a negative claim has no subject to drift against, so there is no diff in which it looks wrong. It reads as stable **because** nothing can disturb it. The same banner's other two members were true, which is worse: two-thirds accuracy is what makes the third go unexamined. **Durable form: component claims state what is IN the roster today; "we ship no X" is admissible only as a dated fact about the current roster, never as a standing promise — and any surviving negative claim needs an explicit audit trigger, because review will not supply one.** The cheap tell: a claim whose truth you cannot check by opening one file and looking at what is there. Sibling in kind: an ADR whose `status:` still says `accepted` after the thing it accepted was withdrawn. Related: [[L-015]] (evaluate against the consumer who installs it, not only the maintainer's dogfooding — this is the front door's version) · [[L-105]] (a guard placed where it cannot fire; here the *claim* is placed where nothing can falsify it) · [[L-130]] (a figure nobody re-derives).
- seen: 2026-09-22 (SPRINT-105 Retro: the "no scaffold" banner, checked against the code on 2026-09-21, found false)
- count: 1
- promoted: no
- related: L-015 · L-105 · L-130

## L-206 [tags: tooling] [status: promoted]: **A verification run from a dirty tree measures a population the commit is about to change — and when the guard's window is derived from the commit graph, the act of committing the fix is what invalidates the check it just passed.** SPRINT-103 fixed [[TD-170]] (`is_governance_commit()`'s allow-list omitted `docs/sprint/`, so a sprint's own Execution Log could not be *reported* but could still *disqualify* the commit carrying it), ran gate leg 15 against the working tree, got **exit 0 on both the oracle and the port**, and froze that in commit `ccd6c6c`: *"Leg 15 now exits 0 on both … the close blocker is cleared."* Both exited **1**, byte-identically, from the moment the commit existed. **The mechanism is the part worth keeping.** With the fix uncommitted the checker takes its WIP leg, which applies a weaker all-task-union rule — correct for that state. Committing added a commit that was *itself* unattributable (`fix(TD-170): …` matches no attribution rule while touching three code files), and leg 15's population is `plan_commit..HEAD`, so the new HEAD entered the very window the leg walks. The claim was true when measured and false when written, and **writing it is what broke it**. Two things nearly hid it for good: the same session's Round 21 figures were taken the same way and are *unaffected*, because a differential asserts `oracle == port` and never `exit == 0` — so a careful measurement discipline gave no warning; and the fact was recovered by the next full gate run, while the **commit message was never retracted** until an outside review forced it. A false claim frozen in the record is worse than one never made, because it reads as verified. **Durable form: for a guard whose input set is a commit-range query, the verification that counts is the one run AFTER the commit that is its subject — and a claim about a guard's verdict is never frozen in the commit that changes the guard's input.** The cheap tell: `git status` is dirty and the artifact under proof is a range query, or the sentence you are about to commit asserts a verdict about the tree the commit is joining. Related: [[L-045]] (a report is evidence about the reporter, never the artifact — here the reporter was a tree state) · [[L-105]] (a guard is placed in time, not only in text; this is its *verification's* temporal sibling) · [[L-182]] (verifying a checkout-sensitive property from the tree the tool has been running in) · [[L-120]] (read the verdict the gate prints, and read it at the right moment).
- seen: 2026-09-20 (SPRINT-103 TD-170 — leg 15 verified green while uncommitted, red the instant the fix was committed; the commit message asserting "cleared" stood until a review)
- count: 1
- related: L-045 · L-105 · L-182 · L-120
- **L-206 → promoted: merged into L-130** · disposition: merge — family A (value/population acted on is a query result: cross-check it by varying the selection); the sighting is counted on L-130, this entry's text stays as the record.

## L-207 [tags: tooling] [status: promoted]: **A fixture population can be complete over every branch anyone ENUMERATED and still be a single point on a dimension nobody named — and a real corpus whose every instance is modal is not evidence about the others.** SPRINT-103 T2 ported `check-layers-observed.sh` (644 lines) and proved it to the full Tier G bar: **25/25 byte-identical differential parity** (exit code *and* stdout) over 19 constructed git fixtures plus **103 real sprint files**, 37/37 fixture assertions, and a seeded-break discrimination proof with a sibling control staying green, restored under one stated hash convention. An outside review found a real defect anyway. The oracle's `attribute()` rule 4 is an unanchored greedy `sed` — POSIX leftmost-longest makes its leading `.*` select the **LAST** `(SPRINT-N Tn)` parenthetical in a subject — while the port used a non-global `.exec()`, which returns the **FIRST**. End-to-end that is a **false-positive FAIL the oracle never raises**: a commit citing two tasks, touching only the second one's declared file, gets blamed on the first. **Why every proof above it was blind:** `git log --all` over this repository's entire history returns **zero** subjects carrying two citations, so the 103-file real corpus structurally cannot reach the shape, and none of the 19 constructed fixtures built one — **first-match and last-match agree on every single-citation input, which was the whole tested population.** The reviewer's brief was itself built the way the rules prescribe: it named the seven branches the builder had *admitted skipping*, plus real-commit extraction. **All of them came back clean.** The axis that carried the defect — *how many matches does one input carry* — was on nobody's list, and enumerating known-skipped branches cannot reach an axis nobody named. **Durable form: when porting or re-implementing a matcher, enumerate the INPUT's own dimensions — how many matches, in what order, nested or not, zero — and retain one fixture per non-modal value; a corpus that has only ever produced the modal value discriminates nothing, however large it is.** The cheap tell is the one this sprint had: every fixture *and* every real corpus row holds exactly one of the thing the matcher matches. This is [[L-186]] one turn sharper — that rule asks whether the guard reaches every artifact in the SET; this asks whether the set varies along the axis the logic actually branches on. Related: [[L-186]] (the SET a guard runs over) · [[L-202]] (a fixture cannot reach a shape nobody thought of; partition the real corpus) · [[L-165]] (found by an independent pass, as all four defects this sprint were) · [[L-058]] (a guard's worst failure is the silent false negative — here the silent direction is a false FAIL on correct work).
- seen: 2026-09-20 (SPRINT-103 T2 — greedy-sed last-match vs `.exec` first-match, invisible to 25/25 parity, 37/37 assertions, 103 real files and a seeded break)
- count: 1
- related: L-186 · L-202 · L-165 · L-058
- **L-207 → promoted: merged into L-186** · disposition: merge — family C1 (a guard proved only on imagined shapes: nothing discriminates the set it runs over); the sighting is counted on L-186, this entry's text stays as the record.

## L-208 [tags: tooling] [status: promoted]: **Under a retain-the-oracle policy the fixture harness is deliberately OFF the changed path — so timing it produces a true measurement of the wrong subject, and the port reads as worthless.** SPRINT-103 Round 20 measured `evals/run-layers-observed-fixtures.sh` at **185.7 / 182.9 s** as T2's "before". That harness exercises the `.sh` **oracle**, which D5 retains *unchanged* as a live parity reference — so the port neither does nor should move it, and reporting that pair as the before/after would have recorded a correct number about something the change was never in the path of. The subject that actually changes is **gate leg 15**, which runs the checker over real sprint files: three alternating pairs gave **20.57–21.14 s → 2.76–3.69 s**, non-overlapping at ~6×, output byte-identical and exit code equal on every pair. The trap is structural rather than careless: the harness carries the *same name* as the checker, it is the file the task is named after, and it is the thing a ranking profile lists — Round 16's own top-five table names harnesses, not legs. **Durable form: before measuring, name the artifact the change is IN THE PATH OF and confirm the thing being timed actually calls the new code; a retained oracle, a fixture harness, or a same-named sibling is the easiest wrong subject to pick precisely because it is the one the task is named after.** The cheap tell: the timing target's name matches the task's and the before/after shows no movement — which reads as "the port did not help" and is indistinguishable from it. Related: [[L-166]] (point the guard at its own motivating artifact — this is the measurement grain of the same question) · [[L-186]] (the set a proof runs over) · [[L-201]] (a frozen figure must name what it was measured against).
- seen: 2026-09-20 (SPRINT-103 T2 — Round 20 timed the oracle's harness at 185.7 s; the port's real subject, leg 15, moved 21.0 s → 3.4 s in Round 21)
- count: 1
- related: L-166 · L-186 · L-201
- **L-208 → promoted: merged into L-166** · disposition: merge — family C2 (a check's real reach is smaller than assumed (keyed to a shape the system does not emit)); the sighting is counted on L-166, this entry's text stays as the record.

## L-205 [tags: process] [status: promoted]: **A guard whose only clearing condition is the action it blocks is a deadlock, and its escape is always the same move — an owner ruling — so it trains the ruling instead of the fix.** SPRINT-102's close-time system-verify printed `226 pass, 2 fail`. The surviving FAIL was true: `b89d6f0` ticked one of T2's DoD under a `sprint(102) T4:` subject, and the `dod-delta` leg named it exactly. It could not be fixed forward — a tick lives in a commit's diff, so no later commit un-ticks it, and the leg's exemptions are structural (coord-scoped / ambiguous subjects) with no declaration file and no per-commit allow-list. The remaining remedies were a five-commit history rewrite against a repo carrying ~90 live `worktree-agent-*` branches, or a ruling. **The sharp part is the geometry, not the tick.** The leg's population is `plan_commit..HEAD` over `lo_files=$(ls docs/sprint/SPRINT-*.md)` — non-recursive (`scripts/qa-check.sh:1473` era) — and `close` moves the Plan into `docs/sprint/archive/`, out of that glob. So the finding **leaves scope precisely by closing**, while ADR-021 makes a FAIL block the close. The guard is not wrong and the finding is not false; the two rules simply compose into a state whose only exit is the thing under interdiction. **Durable form: when placing a guard on a transition, ask what clears its findings and whether that clearing action is reachable from the state the guard creates — a guard whose findings can only be cleared by passing it is a ruling generator, and rulings do not accumulate into fixes.** The cheap tell: the remedy discussion reaches "rewrite history, or rule it" with no third option, and the same ruling has been made before for the same leg. This is [[L-105]]'s family from a new side — that rule asks *when* a guard fires relative to what it guards, and [[L-111]] asks when an acceptance becomes checkable; this asks whether the guard's own **clearing condition** is reachable from inside the state it creates. Filed with [[TD-166]], which carries the fix direction (a ruled-exemption declaration the checker reads, in `.conformance-exempt`'s ADR-031 shape rather than a prose note two files away — [[L-151]]). Related: [[L-105]] (temporal placement) · [[L-111]] (criterion reachability) · [[L-151]] (a ruling must reach its reader) · [[L-186]] (the SET a guard runs over).
- seen: 2026-09-20 (SPRINT-102 close — the dod-delta leg blocked the close on a finding only the close could clear)
- count: 1
- related: L-105 · L-111 · L-151 · L-186
- **L-205 → promoted: merged into L-151** · disposition: merge — family E (a record placed where its reader cannot reach it); the sighting is counted on L-151, this entry's text stays as the record.

## L-204 [tags: process] [status: promoted]: **An id-derivation exclusion list is itself a SELECTION rule, so it goes stale as the repo grows a new synthetic-id tree — [[L-170]] names `.claude/worktrees/` and the corpus has since grown a second contaminant that its remedy does not reach.** L-170's durable form is *"derive the maximum with the worktrees excluded"*, filed after `grep -r` returned `L-999` twice. Followed exactly on 2026-09-16, it still returns the wrong answer: the fixture tree's synthetic **900-block** maxima instead of the real ones (then `TASK-351 · TD-162 · L-203`). **This entry deliberately does NOT spell those synthetic ids out, and that is the second half of the lesson** — the first draft did, and within the same session it made *this file and `TODO.md`* new sources of the very contamination the entry describes: a later derivation, run with both `evals/` and `.claude/worktrees/` correctly excluded, still returned the 900-block because it was now quoted in the prose documenting it. **A rule that cites a poisoned identifier poisons its own file.** Write the class (`the 900-block`), never the instance. The contaminant is **`evals/fixtures/`**, which reserves a 900-block of synthetic ids (`SPRINT-908-release-patch-push-fixture.md`, `SPRINT-946`, `L-998` inside `run-layers-observed-fixtures.sh`) and is **fully git-tracked** — so it survives every exclusion aimed at untracked or worktree content. The sharp part: the wrong answer was obtained **twice by two different routes**, a filesystem glob and then `git ls-files`, and the second was run deliberately as [[L-198]]'s vary-the-selection cross-check. It agreed with the first because *both selectors reached fixture space* — varying the traversal mechanism is not varying the selection when the contaminant sits inside both populations. What caught it was neither query but noticing that `TASK-908` is implausible **as a row**, then locating the string. **Durable form: an exclusion list is a claim about the corpus, so re-derive WHICH trees are synthetic at the moment you query, rather than inheriting a list written when the repo was smaller — and treat an implausibly high maximum as contamination before treating it as a row, whatever the exclusions say.** The cheap tell is a maximum that is not adjacent to the ids you have recently seen filed. Related: [[L-170]] (the entry this extends — same failure, a second contaminant) · [[L-198]] (why the cross-check agreed: same population, different traversal) · [[L-143]] (an id is a query result) · [[L-186]] (the SET a query runs over has no reader).
- seen: 2026-09-16 (post-SPRINT-101 `/triage` — L-170's remedy applied and still wrong by two routes; caught by implausibility, not by either query)
- count: 1
- related: L-170 · L-198 · L-143 · L-186
- **L-204 → promoted: merged into L-130** · disposition: merge — family A (value/population acted on is a query result: cross-check it by varying the selection); the sighting is counted on L-130, this entry's text stays as the record.

## L-202 [tags: process] [status: promoted]: **A population FIXTURE is still chosen by the author from shapes they already know; only partitioning the guard's output over the REAL corpus enumerates the shapes they do not.** SPRINT-101 T3 built a Tier G guard with population fixtures (`population-coord`, `population-unscoped`) exactly as [[L-186]] prescribes, and cleared every bar above it — a retained must-FAIL on the real motivating commit with its named finding, a sibling control green in the same run, **two independent seeded breaks** (the author's early-return and the coordinator's inverted filter) under one stated hash convention, and a worktree-isolated adversarial review. It still shipped **four more population defects**, surfaced in three separate rounds. Three were found by the adversarial reviewer: the `Task:` trailer was discarded unless the subject was `sprint(`/`merge(`-prefixed, so the most explicit attribution signal available was the one dropped; letter-suffixed subtasks (`T2a`, four real commits, one ticking three DoD boxes) fell through to `unscoped`; and the gate leg read **HEAD only** while the very sibling it ported its attribution logic from iterates `plan_commit..HEAD`. The fourth was the tell itself — **5 of 5 fixtures passed `taskTrailer = null`**, so the trailer arm was never exercised end-to-end, which is [[L-186]]'s own "incidental structural property nobody chose" appearing on that rule's first application here. **The largest defect was found by none of those instruments**, all of which had passed: `sprint(NNN): Tn -- …` (colon *after* the paren) attributed as coordinator-scoped and was never examined — **137 of 701**, some 37% of the task-naming population, silently exempt, including the sibling task's own commit in that same sprint. It was found by running the attribution function over all **951** real `sprint(` subjects and printing a table of kinds. Every other instrument sat *inside* the set: a fixture is written against a shape someone thought of, and a seeded break is drawn from branches that already exist. **Durable form: when a guard's input set is derived by ENUMERATING shapes, the acceptance evidence is a partition of the real corpus with every bucket accounted for and summing to the total — not one fixture per shape you remembered.** The cheap tell that you need it: the selection rule is a disjunction of patterns that has grown by one each time anybody looked. Parent rule [[L-186]] says *write a fixture that varies the selection*; this says a fixture cannot reach a shape nobody has thought of, and the corpus can. Related: [[L-166]] (reachable for the motivating artifact) · [[L-198]] (vary the selector, not the direction) · [[L-165]] (three of the four came from an outside pass).
- seen: 2026-09-15 (SPRINT-101 T3 — four population defects past a full Tier G bar; the largest found only by partitioning 951 real subjects)
- count: 1
- related: L-186 · L-166 · L-198 · L-165 · L-108
- **L-202 → promoted: merged into L-186** · disposition: merge — family C1 (a guard proved only on imagined shapes: nothing discriminates the set it runs over); the sighting is counted on L-186, this entry's text stays as the record.
## L-203 [tags: process] [status: promoted]: **A learning that ships a derivation COMMAND ships a guard, and it earns the same must-FAIL exercise as any other — [[L-196]]'s own one-liner reports REGISTERED for a harness the gate never runs.** L-196's durable form prescribes `for h in evals/*.sh; do grep -q "$h" <registry> || echo UNREGISTERED; done`, and its entire subject is that a harness absent from every registry list is silently never executed — a defect that survived two builders, two worktree-isolated reviews and a coordinator. Run against this repository: **27 of 43** harnesses report `UNREGISTERED` and **all 27 are false**, because the loop greps the full path `evals/run-x.sh` while the registry stores bare basenames. The 16 that "pass" do so only because their path appears in a **comment**, which is not registration. The false positives are merely noise that gets a check ignored; the **false negative** is the one that matters, and it is demonstrable — de-register `run-dod-delta-fixtures.sh` from `eval_harnesses_always`, leave its explanatory comment intact, and the command still answers `REGISTERED`. That is precisely the failure L-196 was written to prevent, reproduced by L-196's own instrument. It had already propagated: SPRINT-101 T3's DoD 6 cited the command verbatim into a **frozen** Plan, where a builder had to discover independently that its own apparent pass was coincidental. **Durable form: when a learning states a derivation, run it against the real corpus before the learning is filed, and record what it returned.** A command inside a rule is a checker, and an unexercised checker is worse than prose — prose does not look runnable. This is DOCS_Guide §10's *every hygiene rule gets a matcher* turned on its author: here the rule **is** the matcher, and nobody exercised it. Related: [[L-196]] (the entry corrected) · [[L-108]] (a substring standing in for a structural claim, failing green) · [[L-058]] (the silent false negative) · [[L-130]] (re-derive, never inherit — the Plan inherited this command).
- seen: 2026-09-15 (SPRINT-101 close — L-196's command measured: 27 of 43 false positives, plus a demonstrated false negative)
- count: 1
- related: L-196 · L-108 · L-058 · L-130
- **L-203 → promoted: merged into L-186** · disposition: merge — family C1 (a guard proved only on imagined shapes: nothing discriminates the set it runs over); the sighting is counted on L-186, this entry's text stays as the record.
## L-201 [tags: process] [status: promoted]: **A count frozen into a durable artifact must name the commit it was taken at, or it is unfalsifiable — and a RATIO freezes two numbers of which only one is a property of the defect.** TD-105 recorded its evidence as *"9 of that run's 17 FAILs"*. The **9** is a property of the bug — `plan-edited-after-freeze` once plus `scope-change-logged-after-plan-edit` per tick commit — and it reproduced **exactly** at both historical commits measured at the SPRINT-100 close. The **17** never reproduced anywhere: the same engine against the same trees gives **10** total FAIL at `c7687d3` and **13** at `e3decef`, two commits apart, because the four lines that arrive between them are close-in-progress artifacts (`closed-sprint-not-archived` · `changelog-not-rotated-at-minor` · `retro-bucket-unrouted` · `dod-criterion-names-no-check`). `FAIL+GAP` moves 16 → 19 over the same span and so passes *through* 17 somewhere mid-close. **The denominator was never a property of the defect; it was a property of when during a close someone happened to look.** The cost was real and compounding: the figure blocked a DoD box for two sprints, because "re-derive those figures" is unsatisfiable when *that run* names no commit and no one can tell whether a mismatch is a regression, a fix, or a different moment. **Durable form: when a measurement enters a frozen artifact — a debt row's Evidence, an assumption, an acceptance threshold — anchor it to the commit it was taken at, and prefer the absolute count that belongs to the defect over a ratio whose denominator belongs to the environment.** A ratio invites the reader to treat both halves as equally load-bearing when usually only one is. Sibling of [[L-130]] (re-derive, never inherit) at the *authoring* end rather than the consuming end: L-130 says do not trust a figure you copied, this says do not write one nobody can re-derive. Related: [[L-097]] (a number the standard never set), [[L-143]] (a value entering a frozen artifact is a query result), [[L-198]].
- seen: 2026-09-14 (SPRINT-100 close: TD-105's `17` refuted by two historical engine runs — 10 and 13, never 17; the `9` reproduced exactly at both)
- count: 1
- related: L-130 · L-097 · L-143 · L-198 · L-088
- **L-201 → promoted: merged into L-130** · disposition: merge — family A (value/population acted on is a query result: cross-check it by varying the selection); the sighting is counted on L-130, this entry's text stays as the record.

## L-200 [tags: tooling] [status: promoted]: **Hand a dispatched reviewer a CONTENT ASSERTION, never only a path or a ref — a ref-based handoff of uncommitted work is silently empty, and every downstream proof then runs correctly against the wrong file.** SPRINT-100 T5's Tier G bar requires an outside reviewer, worktree-isolated. The coordinator dispatched one with `git checkout <builder-branch> -- <path>` to obtain the artifact. The builder had been told — **correctly**, per `dispatch.md`'s worktree protocol — *not to commit*, because the coordinator merges back. So the branch tip was byte-identical to `main`, and that checkout yielded the **pre-change baseline**. The reviewer would have adversarially reviewed the very file the task exists to change, found it sound (it is — it is the shipped file), and returned CLEAR. **A review that examined the wrong artifact is indistinguishable from a real pass**, and every instrument inside the review — seeded break, reddened case, sibling control, verified restore — would have behaved perfectly while certifying nothing. Caught by neither the coordinator re-reading its own brief nor the reviewer: by a **different agent** on a different axis, the Tier P prose reviewer, which reported as its top finding that `git show HEAD:<path>` and `git show <branch>:<path>` were identical and `git log --all -S '<new symbol>'` matched zero commits. **The seam belongs to neither rule that was followed:** [[L-168]] says isolate the reviewer (it was), the protocol says the builder does not commit (it did not), and *an isolated reviewer needs a path to uncommitted work* is owned by no one. **Durable form: every dispatch brief states a property the artifact must satisfy — a symbol that must be present, a line that must exist — and the agent verifies it before starting. An address can be wrong again; a content assertion fails loudly when it is.** This is [[L-172]]'s shape (a property living between two correctly-executed declarations) arriving in dispatch rather than in code, and [[L-165]]'s claim applied to the coordinator: nothing the author of the brief could run would have found it.
- seen: 2026-09-14 (SPRINT-100 T5: adversarial reviewer dispatched at a branch ref whose tip equalled `main`; caught by the parallel prose reviewer, not by the brief's author)
- count: 1
- related: L-168 · L-165 · L-172 · L-045
- **L-200 → promoted: merged into L-045** · disposition: merge — family B (a self-report is a claim about the reporter, not evidence of the artifact); the sighting is counted on L-045, this entry's text stays as the record.

## L-199 [tags: tooling] [status: promoted]: **A guard's ALARM branch has a consumer too, and only the happy path ever gets run through it.** SPRINT-099 T2 gave `qa_truncation_line` a deliberate defect branch: if the unrun set comes back empty, say so loudly, because truncating with nothing left to run is a contradiction and a guard that cannot derive its own subject must not print a reassuring line ([[L-058]] applied correctly). Its consumer, `scripts/qa-verdict.ts`, was written in the SAME session by the SAME author, and its `TRUNCATED_RE` required `N item(s) UNRUN` immediately after the budget clause — a shape only the *happy* truncation emits. So the alarm did not match, fell through to the `fail > 0` branch, and was announced to every automated reader as *"an ordinary red gate … not truncated"*: **the guard's distress signal was filed as precisely the category it exists to distinguish.** Found by an outside reviewer who constructed the empty-set output and ran it through `judgeOutput`; no fixture reached it, because every fixture exercised the well-formed shape. **Durable form: when a guard gains an exceptional branch, run THAT branch's output through the guard's own consumer before shipping, and fixture it there — not only where it is produced.** The tell is a message written to be read by a human and a matcher written to read the common case, authored minutes apart and never introduced to each other. Distinct from [[L-151]] (a decision recorded where its reader cannot reach it): here the reader is reached, parses the line, and files it under the wrong heading — which is worse, because a missing record prompts a question and a misfiled one does not. Sibling of [[L-020]] one level in: shipped-≠-wired applies to a branch as much as to a feature.
- seen: 2026-09-13 (SPRINT-099 T2: the EMPTY-unrun-set alarm read as `ordinary red gate, not truncated`; caught by the worktree-isolated outside review, reproduced against `judgeOutput`)
- count: 1
- related: L-058 · L-020 · L-151 · L-165
- **L-199 → promoted: merged into L-186** · disposition: merge — family C1 (a guard proved only on imagined shapes: nothing discriminates the set it runs over); the sighting is counted on L-186, this entry's text stays as the record.

## L-198 [tags: process] [status: promoted]: **An inverse cross-check tests the PARTITION, never the SELECTION — both halves share the selection rule, so they agree perfectly on the wrong population.** SPRINT-098's A2 had to size the population a new guard would run over. The derivation anchored one half correctly by shape (`^### <date> | run-complete |`, [[L-108]] applied) and selected sprints with a bare whole-file `grep -lE '^- \[ \] '`. It was then cross-checked the way this repository's own rule prescribes — a second query whose sum is the known total: `37 open + 60 closed = 97`. The arithmetic was flawless and the answer was wrong. Scoped to the `## Plan` section, where a DoD actually lives, the real figure is **5**, not 37; the other 32 were `## Owner-action checklist` items. **The inverse could not have caught it, because the inverse *is* the same selection rule run over the complement** — both halves counted the same wrong thing and partitioned it correctly. It was caught by a dispatched builder returning a differently-derived number, and by nothing else. **Durable form: a cross-check must vary the SELECTION rule, not the direction of the count. An inverse whose sum is the total proves only that the rows were partitioned; a second query that reaches the population by a different route is what proves the right rows entered it.** The cheap tell is that both halves of the check would break identically if the selector were wrong. This is [[L-186]] arriving at the instrument rather than the guard: that rule says fixtures discriminate a guard's branches while nothing discriminates its input set — this one says an inverse discriminates a count's partition while nothing discriminates its selector. Sharpened by where it happened: the coordinator cited L-186 in the dispatch brief of the very builder whose disagreeing number corrected it.
- seen: 2026-09-11 (SPRINT-098 A2: `37 + 60 = 97` agreed with itself against a real figure of 5; corrected only by an independently-derived second number)
- seen: 2026-09-13 (SPRINT-099 T3: ten archive-exclusion sites derived by grepping the case-glob SHAPE; the eleventh used `grep -v` and was structurally unreachable to that query — the cross-check re-ran the same shape and agreed with itself. Found by outside review, on a live gate leg, failing in the silent direction)
- seen: 2026-09-28 (SPRINT-109 promote: the signed checklist counted 4 soft OVER-CAP files from a cap run cut by `tail -15`; the real figure was 5. The first query truncated its own population, and it was caught only by re-running the check on the rendered file, a second route)
- seen: 2026-10-09 (SPRINT-120 decompose, **after promotion**: the coordinator called the last placement finding a worktree false positive. The engine prints only the first 3 "found at" hits, all worktree copies, and they hid 3 tracked fixtures. A capped output was read as the population; a builder's run found it)
- count: 4
- related: L-186 (the population sibling, one level up) · L-108 · L-130 · L-165
- **L-198 → promoted: merged into L-130** · disposition: merge — family A (value/population acted on is a query result: cross-check it by varying the selection); the sighting is counted on L-130, this entry's text stays as the record.

## L-197 [tags: tooling] [status: promoted]: **Writing a finding down can CREATE it: a record that quotes the format its own checker parses becomes an instance of what it describes.** SPRINT-098 filed `TD-153` about a hand-written `run-complete` entry defeating a checker's `head -n1` selection. Documenting it in the sprint's Execution Log meant pasting the adversarial example — and its `### <date> | run-complete | …` header landed at line start, which is exactly the shape `check-night-run-rollup.sh` anchors on. The checker armed, found no rollup beside it, and emitted **three named FAILs against a sprint that owed none**. The row's own claim that *"zero real logs carry the shape today"* was false by the time it was committed, falsified by the act of committing it. **Three L-108 instances landed in this one sprint** — a fenced doc example forcing a false ceiling breach, a fenced example defeating outcome selection, and this — and this is the only one where the *recording* was the cause. **Durable form: before writing an example into a file that a checker reads as data, ask what parses this file, and indent, fence or otherwise de-anchor the illustration so it cannot match. The rule already exists one level down — never name a fixture after a token its own assertion greps for — and it applies with equal force to logs, debt rows and retros.** The general shape: in a self-describing corpus, documentation is input. A guard's blast radius therefore includes every document that discusses it, and the more carefully a team records a parsing defect, the more likely the record trips it. Related: [[L-108]] (matched by shape, not substring — this is its authoring-time face), [[L-151]] (a decision recorded where its reader cannot reach it; here, recorded where a reader reaches it *too* well).
- seen: 2026-09-11 (SPRINT-098: the Execution Log entry filing TD-153 armed check-night-run-rollup.sh and produced 3 FAILs on a sprint owing no rollup)
- count: 1
- related: L-108 · L-151 · L-189
- **L-197 → promoted: merged into L-151** · disposition: merge — family E (a record placed where its reader cannot reach it); the sighting is counted on L-151, this entry's text stays as the record.

## L-196 [tags: process] [status: promoted]: **`shipped ≠ wired` survived two builders, two worktree-isolated outside reviews and a coordinator — and was caught only by the gate, because it is a property of the REGISTRY, not of any file under review.** SPRINT-098 added two fixture suites, `run-revise-loop-ceiling-fixtures.sh` and `run-night-run-outcome-fixtures.sh`. Both were green every time anyone ran them by hand. Neither appeared in `eval_harnesses_always` / `_optin` / `_excluded`, so **the gate never executed either one**. Five readers missed it, and none was careless: each builder verified its own suite by invoking it, each reviewer verified the suite it was pointed at, and the coordinator verified all of them the same way. **Every one of those checks runs the harness directly, which is precisely the operation that cannot detect whether anything else runs it.** The defect lives in the seam between the suite and the registry, and that seam is in neither artifact. **Durable form: a new executable check is not shipped until its REGISTRATION is verified from the registry's side — enumerate the registry and diff it against the directory, never confirm by running the new thing.** The one-line derivation exists: `for h in evals/*.sh; do grep -q "$h" <registry> || echo UNREGISTERED; done`. This is [[L-172]]'s mechanically-detectable seam in a second location — that rule says an exported symbol with zero non-test callers is derivable and must be derived rather than asked of the author; this says the same of a harness with zero registry entries. It is also the DoD's own wiring line failing in the way it predicts: *ask it of the repository, never of the author*, because the person who just wired what they were assigned is the one who cannot see it.
- seen: 2026-09-11 (SPRINT-098 T2 and T3 both shipped harnesses absent from every eval list; found by the first gate run that survived to print a verdict)
- count: 1
- related: L-020 · L-172 · L-165
- **L-196 → promoted: merged into L-020** · disposition: merge — family D (consumers/wiring not enumerated: shipping is not wiring); the sighting is counted on L-020, this entry's text stays as the record.

## L-195 [tags: edit-safety] [status: promoted]: **A discriminator drawn from the damage cannot separate the damaged from the intact.** SPRINT-098 ticked T1's 8 DoD with an `awk` pass that also flipped T2's and T3's byte-identical `**Outside reviewer, dispatched worktree-isolated**` lines — [[L-009]]'s sibling-fusion shape, and `TASK-326`'s motivating case reproduced by the coordinator inside the sprint that had just deferred `TASK-326` as "the cheaper standalone guard". Every downstream signal stayed clean: the file parsed, all five `### Tn` headings survived, no grep tripped. **Only the count disagreed** — 10 ticked against an intended 8. The repair is the part worth keeping. The first attempt told T1's line from its siblings by grepping for the evidence text — but the bad pass had appended that same text to all three lines, so the discriminator matched everything and reverted nothing, reporting `keep · keep · keep`. **Durable form: repair a bad bulk edit from a copy taken BEFORE it, and verify the repaired region byte-identical to that copy. Never derive the discriminator from the current state, because the damage is precisely what made the states indistinguishable.** Corollary for the edit itself: when a bulk pattern targets one block of a multi-block file, address lines by position within the block, then assert the per-block count — the tick count against the number of DoD the task actually has is what surfaced this, and nothing else would have.
- seen: 2026-09-11 (SPRINT-098: 3 boxes flipped where 8 were intended; the first revert matched all three siblings and changed nothing)
- count: 1
- related: L-009 · TASK-326 · L-045
- **L-195 → promoted: merged into L-130** · disposition: merge — family A (value/population acted on is a query result: cross-check it by varying the selection); the sighting is counted on L-130, this entry's text stays as the record.

## L-194 [tags: process] [status: promoted]: **A repair round can reintroduce a defect an earlier round of the same task incidentally fixed — and the fixture that earlier round added will pin the new defect in place.** SPRINT-097 T5 ran five adversarial review rounds. Round 3 found a CRITICAL: prose from an unparsed member entry reached a dynamically-built awk regex, aborting the attribution check mid-file so a real drift went unreported at **exit 0**. Dating it across the task's own commits — not across sprints — showed the shape: present before the task, **incidentally fixed** by the task's first commit, and **put back** by the commit that closed round 2's findings. Nobody had reintroduced a *known* bug; the round-2 branch simply routed a new kind of value into a consumer written for numbers. The second half is worse and is the part with no natural reader: round 3's repair narrowed a message but left it a `bad`, so the branch still failed the gate on an epic it had just said nothing was demanded of — and **the fixture round 3 added asserted that exact sentence**, so the suite would have defended the defect against the next correction. A fixture encodes the behaviour as it was *at the moment it was written*, which in a multi-round repair is not the behaviour anyone finally wanted. **Durable form: in a task that runs more than one repair round, (a) date every finding across the TASK's own commits before calling it pre-existing — `git show <each commit>:<path>` against the same probe, because "it predates the task" and "my last round put it back" are indistinguishable from the tip; and (b) when a round changes a message or verdict, re-read every fixture a previous round added against the NEW intent, not just against green.** The cheap tell is a fixture whose body prose contradicts what the checker now prints — here one still read *"§11 demands the move -- so this case FAILs"* after the verdict had become a pass. Related: [[L-165]] (the author cannot see this), [[L-142]] (a suite green by construction), [[L-186]] (fixtures written against the shape the detector reads).
- seen: 2026-09-11 (SPRINT-097 T5: round 2's `unparsed` branch reintroduced the awk-abort that `b255f87` had incidentally cured; round 3's own fixture pinned the `bad` it should have demoted)
- count: 1
- **L-194 → promoted: merged into L-186** · disposition: merge — family C1 (a guard proved only on imagined shapes: nothing discriminates the set it runs over); the sighting is counted on L-186, this entry's text stays as the record.

## L-193 [tags: process] [status: promoted]: **Outside review is a scarce instrument for finding what the author structurally cannot see; spending it on incomplete edits and missing regression tests wastes it — and those are exactly what it will keep finding if you dispatch before checking.** SPRINT-097 T5 ran five worktree-isolated review rounds. Roughly half the findings were the class this repository mandates outside review for — [[L-186]]'s population axes, where every fixture shares a property nobody chose (id shape, then epic file depth, then all-local-or-all-foreign, then member order, then the `END{}` flush arm all sixteen real epics actually use). Those genuinely surface **one per round**, because each round's new fixtures are what make the next axis visible, and no single pass can find them all. The other half were not that at all: a change applied to two of three call sites (twice), and a fix shipped with no case that would redden if it were removed (three times, including the repair for a CRITICAL, which left the whole suite green whether applied or not). Both are mechanically findable by the author in about a minute — `grep` the symbol, and seed each fix in turn. The evidence that this is the fix: when the author finally ran a call-site enumeration and a per-fix seed **before** dispatching, the next round came back CLEAR first time, on a delta that closed three MAJORs. **Durable form: before requesting review, (a) enumerate every call site of every predicate, message or variable the change touched, and state for each whether it is deliberately left alone; and (b) seed a targeted break in EVERY fix the change makes, not only in the behaviour the change is named for. Then hand the reviewer the input shapes you could not vary — the selection boundaries, the EOF cases, the populations — because that is the half only they can reach.** The corollary is a stopping rule: review until the acceptance boundary is met (original defect demonstrably fixed · promised cases working · no introduced regression · independently verified), not until a round returns CLEAR — an unrestricted hunt through a mature checker always finds one more, and the residue belongs in the ledger. Related: [[L-165]] (every guard defect was caught by an independent pass), [[L-186]] (the set is the property with no reader), [[L-172]] (a seam no per-task check can enforce).
- seen: 2026-09-11 (SPRINT-097 T5: five review rounds; half the findings were author-checkable, and the round run after author checks returned CLEAR)
- count: 1
- **L-193 → promoted: merged into L-217** · disposition: merge — family H (review economics with no stop rule); the sighting is counted on L-217, this entry's text stays as the record.

## L-192 [tags: process] [status: promoted]: **A rule governing the seam BETWEEN units of work has no artifact, so breaking it is invisible — and the one artifact that would expose it is dropped by the same failure that broke it.** `sprint-bulk` step 4 says it twice: *"Do not pause between tasks the owner already approved"* and *"finishing a task is not a decision point."* The rule was loaded, correct, and on screen; the loop stopped and asked the owner after the **first of five** tasks anyway, on a Plan whose G1+G2 had been signed over all five minutes earlier. Three structural reasons, none of them diligence. **(1) Form, not importance.** The clause is one sentence inside a ~200-word paragraph competing with ten other instructions — implement routing, self-review, commit, tick DoD, append log, `/loop`, the night-run pointer, run-until-exhausted, the rollup, and the five terminal states. G1 and G2 are never skipped, and the difference is not that they matter more: they have their own headed sections, their own checklists, and an explicit sign-off. **(2) The violation wears the shape of a virtue.** Stopping after a finished task does not feel like abandoning the loop; it feels like reporting progress, which is instructed elsewhere and is normally correct. A rule broken by behaviour that feels right will not fire on recall. **(3) Nothing goes red.** The only artifact that makes a premature stop visible is the Part 4 rollup — and the rollup is dropped by the same stop, so the evidence and the offence are the same omission. That is ADR-016's own stated concern (*"a bookkeeping step nothing depends on is the first an agent drops"*) arriving for the rule that depends on it. **The concrete gap this exposes:** `check-night-run-rollup.sh` is reachable only for **unattended** runs — the reaper is gated on run mode — so an attended `sprint-bulk` emits no rollup and nothing checks for its absence. Every sprint this repository actually runs is attended, which makes the guarded mode the one nobody uses. That is [[L-166]]'s shape at the mode axis rather than the message axis: a guard correct, proven, and blind to 100% of real traffic. **Durable form: a rule that governs the seam between units needs an artifact emitted AT the seam, unconditionally — never conditioned on the mode that made the seam interesting. And when a rule goes repeatedly unreached, inspect its typographic form before its wording: a clause buried in a multi-instruction paragraph loses to a headed section with a sign-off, every time.** Related: [[L-120]] (loaded, correct, unfired — the action-not-caution rewrite), [[L-105]] (a guard placed in time), [[L-174]] (the emitter that never gets a harness).
- seen: 2026-09-09 (workdoo SPRINT-001 run under `sprint-bulk`: stopped and asked after T1 of 5; owner challenged it as a recurring lean-flow defect, not a one-off. Rollup was emitted only because the owner's challenge prompted it)
- count: 1
- related: L-166 (a guard blind to all real traffic — this is the mode-gating variant) · L-120 (a loaded, correct rule that does not fire) · L-105 (when a guard fires relative to what it guards) · L-174 (a validated field whose emitter has no cases)

---
- **L-192 → promoted: merged into L-151** · disposition: merge — family E (a record placed where its reader cannot reach it); the sighting is counted on L-151, this entry's text stays as the record.

## L-191 [tags: tooling] [status: promoted]: **Every bar in the Tier-G ladder tests a guard at the level of the ARTIFACT SET; a guard's own BRANCHES can still ship untested, and the tell is a comment claiming parity with a sibling that has a named case.** SPRINT-096 T3 met the ladder in full — the motivating artifact ([[L-166]]), the population it must cover ([[L-186]]), a retained must-FAIL per check with a sibling control ([[L-058]] · [[L-142]]), and two seeded-break discrimination proofs under one stated hash convention ([[L-169]] · [[L-187]]) — and its worktree-isolated reviewer still found a load-bearing branch with no case at all. The archived-discovery loop had been given a self-sibling guard (an archived filename sharing the *active* subject's number would make that sprint its own sibling, skipping every one of its own commits — a total bypass, not a narrow miss). Seeding its removal left **all 59 retained fixtures green** while real undeclared work was swallowed at exit 0. **Why the ladder cannot see this: L-166 asks whether the guard is reachable for its motivating artifact, and L-186 whether it is reachable for every other artifact of the same kind — both range over the INPUT SET, and both were satisfied.** This defect was one level down, inside the guard's own control flow, where the input set is irrelevant because the branch is never taken. The seeded-break proof does not catch it either, for the reason L-186 already names: seeds are drawn from branches the author is thinking about, and the author was thinking about the two they had just written fixtures for. **Durable form: when a change ADDS a branch that duplicates one elsewhere in the same file, find the existing branch's fixture and write the twin — and treat a comment asserting parity ("same guard as the active loop", "mirrored verbatim in X") as an unmet test obligation rather than as documentation.** That comment is the cheapest available tell and it is written by the author, at the moment of copying, in the file the reviewer reads. Here it was on screen, correct, and unread by the person who wrote it — [[L-165]] observed again in the same session that had already produced two correct discrimination proofs.
- seen: Sprint-096 (T3/TASK-298: the archived loop's self-sibling guard, found by the isolated reviewer after the full Tier-G bar was met and ticked; the active loop's twin has had a named case since TASK-299)
- count: 1
- related: L-186 (the population sibling — this is one level down from it) · L-166 (the motivating-artifact sibling) · L-165 (an outside pass is what found it, again) · L-142 (a seeded break that reddens nothing) · L-189 (whether the fixture itself is sound) · TD-134

---
- **L-191 → promoted: merged into L-186** · disposition: merge — family C1 (a guard proved only on imagined shapes: nothing discriminates the set it runs over); the sighting is counted on L-186, this entry's text stays as the record.

## L-190 [tags: process] [status: promoted]: **A proxy for an unverifiable claim cannot be refined into correctness — each refinement is a new proxy, and the loop only ends when someone re-scopes.** SPRINT-095 T1 had to decide whether a commit inside an active sprint's window belongs to some *other* sprint. The only available signal is the sprint number in the commit **subject**, which is a claim nobody verifies. Three designs, three independent reviews, three CRITICALs, and every design was the same mistake wearing a new mechanism: trust the cited **number** (91 archived numbers exempted anything) → number **+ window** (windows legitimately nest: SPRINT-089 `5f0682b..cc46d18` and SPRINT-090 `b7437de..cc46d18` share a close commit, so 090's window sits inside 089's) → number **+ declarations** (declarations are shared: `docs/LEARNINGS.md` is declared by **74 of 91** archived sprints). Each fix was locally reasonable and each strictly narrowed the hole, which is exactly why the loop is seductive — progress is real, and convergence never arrives. **The tell is that the reviews keep finding the same *class* of defect at a new depth rather than a different defect.** When that happens, stop refining and ask whether the question is answerable from the inputs at all. Here it was not, and the decisive fact was found only by looking *outside* the task: the pre-existing active-sibling skip trusts the cited number with no test whatsoever, so all three designs were being held to a bar the surrounding code never met (`TD-141`). That reframes the work from "fix the guard" to "rule on a tension the codebase never stated" — an owner decision, not an engineering one. Related: [[L-107]] (a hypothesis about where a defect lives), [[L-094]] (name the class of fact that would close a question).
- seen: Sprint-095 (T1/TASK-298: designs 1-3 each rejected by an independent review, each on the same laundering class one level deeper; closed unticked at 0 of 6 DoD with TD-141 filed instead of a fourth attempt)
- count: 1
- related: L-107 (root cause vs symptom) · L-094 (what class of fact would close this?) · L-058 (the silent false negative being traded around) · TD-141

---
- **L-190 → promoted: merged into L-217** · disposition: merge — family H (review economics with no stop rule); the sighting is counted on L-217, this entry's text stays as the record.

## L-189 [tags: tooling] [status: promoted]: **A failing assertion never tells you whether the CODE or the FIXTURE is wrong — and a fixture is code, so it fails in all the same ways.** One retained fixture in SPRINT-095 went red four times for four unrelated reasons, **none of them the subject under test**, and every one produced a byte-identical assertion failure: (1) its archived sprint carried a placeholder `plan_commit` and no `close_commit`, so it owned nothing under the design being tested; (2) its `Layers:` was written as a bare path, and `task_decls` extracts only **backticked** tokens, so it declared nothing; (3) backticks added — but inside an **unquoted heredoc**, where they are command substitution, so the line evaluated to empty; (4) repairing that with a line-numbered `awk NR==n` edit landed on the **wrong line**, because earlier edits in the same session had shifted the numbering, overwriting the `## Plan` heading. `sh -n` passed at every step, because the result was always valid shell. **Worse, the sibling fixture was silently GREEN for reason (2) the whole time** — its archived sprint declared nothing either, so its must-FAIL proved nothing at all and would have shipped as a retained fixture testing air. **Durable form: when a fixture fails, reproduce the scenario OUTSIDE the harness before touching the subject** — a hand-built repo and a direct invocation is what separated "the code is wrong" from "the fixture is wrong", and the harness structurally cannot, since both yield the same red line. **Corollary, earned four times in one session: never edit by line number a file whose line numbers have shifted under earlier edits in the same session.** This is [[L-186]] one level down — that rule says fixtures discriminate a guard's *branches* and nothing discriminates the *set of inputs*; this one says nothing discriminates whether the fixture itself is sound.
- seen: Sprint-095 (the `archived-sibling` fixture, four defects in one case; its `archived-window` sibling green for the wrong reason throughout, caught only because the first went red for a *fifth*, real reason)
- count: 1
- related: L-186 (fixtures discriminate branches, not the input set) · L-142 · L-187 (a seeded break that reddens nothing has tested nothing) · L-045 (a self-report is evidence about the reporter)

---
- **L-189 → promoted: merged into L-186** · disposition: merge — family C1 (a guard proved only on imagined shapes: nothing discriminates the set it runs over); the sighting is counted on L-186, this entry's text stays as the record.

## L-184 [tags: tooling] [status: promoted]: **A guard that CAPTURES a result and prints it without COMPARING it is not a check — and it reads exactly like one, because the number is right there in the output.** SPRINT-092's always-on §4 harness ran `bun test`, extracted the `N pass / M fail` summary into a variable, and echoed it inside its own `PASS` line. It never asserted anything about `N`. `bun test` exits **0** when handed existing files containing no live tests, so seeding `describe.skip` on one suite removed **15 tests** — the entire retained-fixture coverage the sprint had just re-ruled a DoD over — and the harness still printed `PASS … 68 pass 0 fail`. The summary was in the output the whole time; nothing read it. **This is not [[L-120]].** L-120 is about reading the *wrong channel* — an exit code, a piped status, a wrapper's reply. Here the right channel was read, formatted, and displayed, and then not compared to anything, which is why every L-120 habit fires and still misses it. The tell is grammatical: a variable that appears **only** inside a `printf`/`echo` is decoration, not verification. **Durable form: for any guard whose subject is a quantity of work, assert a FLOOR on that quantity, not merely the runner's exit status** — and raise the floor deliberately, in the same commit that adds work, because a floor left below the real count silently re-opens the hole it closed. Note the shape of the miss: the same file argued at length for FAILing on a missing *file* and a missing *runtime*, and did not see missing *tests* one rung down; the guard beside it already asserted a `>= 12` floor on its own inputs, citing [[L-136]].
- seen: Sprint-092 (run-s4-ts-evaluators.sh echoed bun's summary without asserting it; `describe.skip` removed 15 tests and the leg still reported PASS. run-s4-differential-parity.sh carried the identical hole, where "green with zero tests" would have meant the TS/Shell drift window was entirely unwatched)
- count: 1
- related: L-120 (a self-report is evidence about the reporter — the *adjacent* rule this one is not) · L-136 (a check that never examines its target) · L-058 (a check specified without its finding name) · L-165 (an outside pass is what found it)

---
- **L-184 → promoted: merged into L-045** · disposition: merge — family B (a self-report is a claim about the reporter, not evidence of the artifact); the sighting is counted on L-045, this entry's text stays as the record.
## L-185 [tags: process] [status: promoted]: **A criterion phrased as a RELOCATION presumes the thing is currently somewhere — and if it is nowhere, the criterion is satisfied by doing nothing.** SPRINT-092 hit this twice, one level apart, in the same sprint. T2's *"the harness is removed from the always-on eval set"* rested on a G2 ruling that §4 "still evaluates in TS on every run" — true of `bun test`, false of the gate, which reduces its own spec to S9+S13 on a bare run and never invokes `bun test`; so the removal would have **deleted** §4 from every default run rather than relocating it. T3's *"it sits in the opt-in eval set"* presumed the parity tests were gated somewhere: they appeared in **no** eval harness at all, reachable only via a bare `bun test`, so "relocating to opt-in" required *creating* the harness first — without which the criterion would have been ticked against a profile membership that never existed. **Both read as satisfiable and both were unsatisfiable**, because a move-verb smuggles in an unexamined claim about the starting state. Distinct from [[L-136]], which asks whether a check *reaches* its target: this asks whether the criterion's **premise about current state** is true, a question that arises at authoring time and is answered by a query, not by re-reading the words. **Durable form: for any DoD containing move · relocate · remove · replace · migrate, verify the FROM side exists as described before accepting the criterion** — at promote, and again the moment execution touches it. The cheap tell is that a relocation names two places and only one of them is usually checked.
- seen: Sprint-092 (T2's DoD 4 and T3's DoD 2, both unsatisfiable as written, both surfaced as scope-changes for an owner ruling rather than reinterpreted in place)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-179: SPRINT-089)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-175: SPRINT-089)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-173: SPRINT-088)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-162: SPRINT-083)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-160: SPRINT-082)
- seen: 2026-10-10 (SPRINT-121 close: TASK-420 box 4 named a covering set that T1's outcome changed (414 -> 423); owner ruling, logged)
- seen: 2026-10-10 (SPRINT-121 close: TASK-419 box 2 said "any entry" where §11 collapses promoted entries to pointers; owner ruling, logged)
- count: 8
- **L-185 → promoted: merged into L-111** (`.claude/CONTEXT.md` § Gates: "a criterion is reachable only after the decisions it rests on are taken") · disposition: merge — family F (×8) folded into the existing durable rule; no new always-loaded text (SPRINT-122 promote, owner).
- related: L-136 (reachability — the sibling question) · L-130 (a value written into a frozen artifact is a query result) · L-111 (a criterion is reachable only after the decisions it rests on are taken) · L-088 (a DoD execution invalidated)

---
## L-186 [tags: tooling] [status: promoted]: **Fixtures discriminate a guard's BRANCHES; nothing in the Tier G bar discriminates the SET of artifacts those branches are applied to — and three independent reviews in one sprint each found the defect there, never in the logic.** SPRINT-094 built three guards, each cleared every bar ADR-029 sets: real motivating artifact, retained must-FAIL per check with its named finding, sibling control, seeded-break proof under one hash convention. Each was then reviewed worktree-isolated, and all three reviews returned the **same** verdict in different words: *the detection logic is sound; the member set it runs over is not.* T1 selected a member row by matching the sprint id against the **whole row**, so a row whose contribution prose merely mentioned another sprint won — and separately held two contradictory definitions of "closed member" in one file, one of which made real drift **vacuously green**; every one of its twelve fixtures put the member under `archive/`, so deleting the live-path half of the glob left the whole suite green while `SPRINT-093` — exactly that shape in this repository — went unread. T2's checker required a paired `archive/logs/` file, which **45 of 91** archived sprints do not have, including the one its own commit cites as its motivating case. T3's `EXPORT_RE` matched only `export function|const|class NAME`, so `export { name }` and `export default` never entered the examined set **at all** — no finding, and no signal anything had been skipped. **Why the existing bar cannot catch this:** a fixture is written against the shape the detector reads, and a seeded break is drawn from branches that exist, so both instruments are *inside* the set. The set is the one property with no reader — which is this sprint's own theme arriving one level up from where it was aimed. **Durable form: for any guard, enumerate the population it must cover, then write at least one fixture that varies the SELECTION rather than the verdict — a member reached by the other glob arm, a row selected by the other column, a symbol declared in the other syntax.** The cheap tell is a suite where every fixture shares an incidental structural property nobody chose deliberately. Extends [[L-166]] one level up: that rule asks whether the guard is reachable for its *motivating* artifact, this one asks whether it is reachable for every *other* artifact of the same kind.
- **L-186 → promoted: `.claude/CLAUDE.md` § Anti-Patterns, clause **(iv)** of the Tier-G bar — placed beside L-166 rather than in a skill red-flag because every flow that builds or reviews a Tier G guard reads that anti-pattern, and no single skill file is read by all of them (§10 placement test). L-166 asks whether the guard is reachable for its *motivating* artifact; this one asks whether it is reachable for every *other* artifact of the same kind, so the two belong in one clause** — the durable rule is the record now (§11 collapse, SPRINT-096 promote). Body: git. Seen Sprint-094 · Sprint-095. Count 3 (SPRINT-101 ×4). **SPRINT-101 is the sighting that found this clause INSUFFICIENT rather than unapplied** — T3 wrote the population fixtures it prescribes and still shipped four population defects, the largest (137 of 701 commits silently exempt) reachable by no fixture at all. Sharpened by [[L-202]]: a fixture cannot reach a shape nobody thought of; a partition of the real corpus can. Related: L-166 (a fixture proves a branch works; only the motivating case proves it is reachable — this is its population-level sibling) · L-108 (matched by shape, not substring) · L-058 (the silent false negative) · L-165 (an outside pass is what found all three) · TD-134

---
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-187: SPRINT-094)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-164: SPRINT-083)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-191: SPRINT-096)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-199: SPRINT-099)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-203: SPRINT-101)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-214: SPRINT-106)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-189: SPRINT-095)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-194: SPRINT-097)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-207: SPRINT-103)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-202: SPRINT-101)
- seen: 2026-10-12 (SPRINT-124 T2: byte-identical report parity over this repo could not see a non-ASCII ADR path, because it has none; Codex R1 named the quotepath false negative and a probe confirmed it)
- seen: 2026-10-19 (SPRINT-128 T1/T2/T5: old-vs-new differentials over 145–283 real Plans passed 0 diffs while Codex found a non-task `###` heading twice and a merge-commit path once -- shapes the corpus never contains)
- seen: 2026-10-19 (SPRINT-129 T3 exercise, and the close's own ledger edit: a sed mutation "landed" but stripped every CR from the file; only the cmp-against-pristine proof exposed the collateral)
- count: +11 (SPRINT-121 T4 consolidation of family C1: 10 entries folded; base count is narrated above; SPRINT-124 close +1; SPRINT-128 close +1)
## L-187 [tags: tooling] [status: promoted]: **Of the four guards the seeded-break bar prescribes, exactly one has ever caught anything: the rule that a landed, targeted seed reddening NOTHING has tested nothing. `cmp`, the line count and the parse check passed every false seed that rule caught.** SPRINT-094 ran the discrimination proof across three Tier G tasks and the reddens-nothing check fired **five** times. Twice the seed was semantically inert while textually landed — `awk -v` expands backslash escapes, so a `\t` in the pattern became a literal tab and never matched the file's two-character `\t`; and `/^[\v]*$/` still matches an empty line, because `*` permits zero occurrences. Once it exposed a genuinely untested branch (a repeat guard whose condition `status == "!"` can never hold, so the guard truly never fired). Twice more the seed was simply **too small to reach the defect**: the bug needed two coupled checks reverted at once, and an independent reviewer separately tried all four single-line reverts and reproduced nothing. **Two corrections to the bar follow, and both matter.** *(1)* **`cmp` is not a landing guard on a CRLF checkout.** The local `awk`/`sed` rewrite this working tree's line endings, so `cmp` reports "changed" for a substitution that did nothing — and the same rewrite made one targeting figure read *"680 changed lines"* for a one-line edit, a number carrying no information. Assert landing on `diff --strip-trailing-cr` requiring at least one changed **content** line. *(2)* **[[L-142]]'s "one line, line count within one of pristine" is a heuristic for TARGETING, not a definition of a valid seed.** The real bar is *the minimal edit that reproduces the defect, still not a demolition* — sometimes two lines, identical in kind, line count unchanged. **Durable form: score a seeded break on what REDDENS, never on what changed. A landed, targeted seed that reddens nothing is reported as untested — it is evidence about the seed, not about the fixture — and a seed that reddens a sibling control is a new false positive, not a disabled finding.** Note what a false seed costs if unnoticed: it is recorded as a passing discrimination proof, which is exactly the state the bar exists to rule out.
- seen: Sprint-094 (five firings across T1/T2/T3 — two inert seeds, one real untested branch, two seeds too small; plus `cmp` accepting a no-op substitution on a CRLF tree, and a 680-line targeting figure for a one-line edit)
- count: 1
- related: L-142 (the seeded-break bar this corrects) · L-137 (verify the seed landed) · L-169 (state the hash convention and use one) · L-182 (a checkout-sensitive property verified against the wrong tree state) · L-184 (a captured number that is never compared)

---
- **L-187 → promoted: merged into L-186** · disposition: merge — family C1 (a guard proved only on imagined shapes: nothing discriminates the set it runs over); the sighting is counted on L-186, this entry's text stays as the record.
## L-188 [tags: process] [status: promoted]: **When consecutive review rounds each find a fresh defect in the SAME small region, the design is the defect — and one review pass on a Tier G guard is a floor, not a ceiling.** SPRINT-094 T2's handoff-record parser took **five** independent worktree-isolated rounds on one ~40-line function. Round 1 found three silent false negatives (a blank summary defeating the block anchor; a quoted example capturing first-occurrence-wins; a literal tab impersonating the record's own delimiter). Round 2 found that **round 1's own fix had created a CRITICAL** — an unclosed fence stayed open to EOF and *erased* every later record, so a closed sprint with a real outstanding `live` handoff reported `PASS`, exit 0, with the real entry appearing nowhere in the output. Round 3 found two more, both in the same fence mechanism, and named the through-line: bare toggle → character-tracked toggle → EOF-only sentinel, each fix patching the shape just discovered rather than the state space. That is the signature of a single-pass toggle parser over a grammar that **nests**, and it does not converge by patching. **The owner ruled the mechanism deleted rather than patched a fourth time**, and the parser was rewritten strict — a record is its heading plus its two fields as the next non-blank lines, and anything else there ends it incomplete, which is UNKNOWN, which FAILs. Both outstanding CRITICALs became *structurally impossible* rather than specifically defended. Round 4 then independently enumerated the state space, cleared the design, and found one MEDIUM (a "seen" flag implemented as `!= ""`, conflating never-written with written-empty — one more bit than the code modelled); round 5, scoped to that fix alone, found nothing. **Two rules, and the second is the expensive one.** *(a)* **Nothing is skipped, because anything a parser skips it can be made to skip over a real violation** — an unreadable region has an *unknown* status, and UNKNOWN is never assumed benign. *(b)* **Budget more than one review pass for a Tier G guard.** The first pass here would have shipped a guard that erases the violation it exists to catch; the *second* pass is what caught it. Every CRITICAL in this task was found by an independent reader and none by the author, with the governing rules loaded and on screen throughout.
- seen: Sprint-094 (T2 — five rounds on one function: three CRITICAL silent false negatives, one of them a regression the previous round's fix introduced, then a structural verdict that the fence design itself was the defect)
- count: 1
- related: L-165 (the author is structurally the wrong person to find these — this is its dosage corollary) · L-058 (a gate's worst failure is the silent false negative) · L-186 (the same sprint's set-vs-branch finding) · L-168 (isolate the reviewer, because adversarial verification writes)

---
- **L-188 → promoted: merged into L-217** · disposition: merge — family H (review economics with no stop rule); the sighting is counted on L-217, this entry's text stays as the record.
## L-169 [tags: tooling] [status: promoted]: **A Tier G evidence block that records a hash without naming how it was computed is not reproducible — and an unreproducible proof of reproducibility is worse than none, because it looks checkable.** Twice in SPRINT-087, on two different tasks, the recorded "restored under a checked hash" figures failed to verify for a reader. T2's block recorded `classify.ts` from the **LF git blob** (`git show <ref>:<path> | sha256sum`) and `model.ts` from the **CRLF working tree** — two normalizations inside one block, so on a stock Windows checkout (`core.autocrlf=true`) one hash matched and the other did not, while both files were byte-perfect. T7's block then stated `git show | sha256sum` as its method for the pristine hash and silently used a raw working-file hash for the fixed one; its reviewer reconciled the 391-byte offset difference to exactly 391 CRLF line-endings before concluding nothing was wrong. **Both were harmless and both cost a reviewer real time**, because the only way to tell "hash taken under another convention" from "the file actually changed" is to re-derive it. The failure is not the mismatch, it is that the *method* was unstated or inconsistent, so a mismatch carries no information. **Durable form: state the convention in the block and use one — prefer `git show <ref>:<path> | sha256sum`, which hashes the committed LF blob so it reproduces identically anywhere. A defensible alternative, judged **more** robust by T5’s reviewer, is `git hash-object <path>` compared against `git rev-parse <ref>:<path>`: it applies the same clean-filter/CRLF normalization a commit would, making it normalization-aware **by construction rather than by discipline**. What is indefensible is leaving the method unstated, or mixing methods inside one block.** Note the shape: this is the Tier G discipline's own evidence trail failing the standard the discipline exists to enforce.
- **L-169 → promoted: `.claude/CLAUDE.md` § Anti-Patterns, Tier G bar (iii) — state the hash convention, use one** — the durable rule is the record now (§11 collapse, SPRINT-096 promote). Body: git. Seen Sprint-087. Count 2.

## L-183 [tags: tooling] [status: promoted]: **An additive rename breaks every consumer that matched the OLD name as a literal — and the breakage is invisible for as long as nothing depends on that consumer's output.** SPRINT-088 renamed the unattended mode to **`overnight`** and did it properly: canonical name registered, `night-run` · `unattended` · `sprint-bulk unattended` all preserved as aliases through `resolve-run-mode.sh`, the mode-signal pre-flight widened to accept the new name, docs updated, an unrecognised mode refused rather than defaulted. Nothing broke visibly, and nothing was careless. But `night-run.sh` gated the reaper on `case "$allargs" in *sprint-bulk*)` — a **substring match on the old literal**, in a different file from the resolver — so a run fired the way the documentation calls canonical (`--mode overnight`) **never reaped and never wrote a `terminal ·` line**. **It sat latent for five sprints because nothing consumed the reaper's output**, and became load-bearing the instant SPRINT-093 T5 built an attendedness signal on top of it: a genuinely unattended, unparked `J2` execution then read as `authority-j2-honoured … read as an attended completion`, reachable through the documented trigger. **Why an alias table does not save you:** the resolver translates the *argument*, and this gate never asked the resolver — it re-derived the mode itself by pattern-matching the raw argv. An alias is only honoured by code that routes through the thing that knows about aliases. **Durable form: when renaming a mode, flag, state or event, grep for the OLD name as a string across the whole repo and classify every hit as `routes through the resolver` or `matches the literal itself` — the second class is what the rename silently disables, and it will not fail until something starts depending on it.** The fix is also instructive: the gate was **deleted**, not extended, because reaching that line already proves a validated mode signal passed upstream — adding `overnight` to the substring list would have reproduced the defect with a longer list and broken again at the next rename. Sibling of [[L-108]] (matched by substring where shape was meant) and of [[L-166]] (a guard keyed to something the system does not emit), one step earlier in the causal chain: here the system stopped emitting what the guard was keyed to.
- seen: Sprint-093 (T3 review: the reap gate matched `*sprint-bulk*` while `overnight` had been canonical since SPRINT-088; a `--mode overnight` run wrote no `terminal ·` line for five sprints, found only when T5 made that line load-bearing)
- count: 1
- **L-183 → promoted: merged into L-020** · disposition: merge — family D (consumers/wiring not enumerated: shipping is not wiring); the sighting is counted on L-020, this entry's text stays as the record.

## L-182 [tags: tooling] [status: promoted]: **A verification run against a working tree your own tooling has already written to is not a verification of what git hands out — and it is the state a fresh clone never sees.** SPRINT-093 T2 fixed the knowledge index's wall-clock date stamp and confirmed the fix by backdating the file and re-running `gen-index.sh --check`: exit 0, apparently green. **The independent reviewer ruled that verification not faithful**, because earlier test runs in the same session had already left the file in **LF** state — the generator's own output — never the state `git checkout` produces. On a genuinely pristine checkout the check **FAILed**: `.gitattributes` normalized only `*.sh`, `core.autocrlf=true` delivered the index as **CRLF**, and a pure-LF generator compared against it and reported STALE. **The gate was red on a fresh clone of this repository and nobody knew**, for as long as it had existed, because *every* gate run in the project's history had a working tree holding generator output rather than git's. **The generalisable shape: a tool that writes a file and then checks that file will, after its first run, be checking its own output.** The clean state is unreachable by re-running the tool; it is reachable only by discarding the tree and taking git's version. **Durable form: verify a checkout-sensitive property from a forced fresh checkout (`git checkout -- <path>` at minimum, a throwaway clone for anything line-ending or filter dependent), never from the tree the tool has been running in.** The near-miss beside it is the sharper half — the coordinator **refuted the reviewer's finding before confirming it**, using `grep -c $'\r'`, which counts matching *lines* rather than CR *bytes*, and read `0` against `tr -cd '\r' | wc -c`'s `35`. A live gate defect was one wrong instrument away from being dismissed, and what caught it was that the two numbers disagreed by exactly 35 over exactly 35 lines. Same family as [[L-045]] (a report about the reporter, not the artifact) with the instrument rather than the exit code as the carrier.
- **L-182 → promoted: `skills/orchestrator/references/dispatch.md` § Worktree dispatch protocol, the builder-evidence line** · disposition: merge — a checkout-sensitive property is evidenced from a forced fresh checkout, never only from a tree the builder's own tooling wrote. count 3: SPRINT-093 T2 · SPRINT-111 (work-store harness, CRLF worktree) · SPRINT-113 T4 (62/0 in the worktree, 52/10 on main). The durable rule is the record now (§11 collapse, SPRINT-114 promote).

## L-181 [tags: tooling] [status: promoted]: **A checker and the code that EMITS the field it reads must be compared against each other, not merely each verified against its own spec — the disagreement lives in the gap, where neither one's tests look.** SPRINT-093 T1 took four passes on `check-night-run-rollup.sh`, and every pass fixed something real and left something real behind. By the third, the truth table matched `reap()`'s priority order **exactly, in both directions** — the reviewer rebuilt it cell by cell from source and found no disagreement at all. **The guard was still blind**, because it read the wrong *window*: `term_state` took `head -n1` of the whole file, so a contradiction in a later `run-complete` block passed by borrowing an earlier block's terminal claim. **`reap()` had already solved that exact problem and left a comment explaining why** — the producer observed the discipline, the consumer never did, and nobody compared the two until someone derived the table from source. This is not hypothetical: `SPRINT-082`'s committed log already carries two `run-complete` blocks, which is the modal shape for any sprint surviving more than one night. **Why per-component verification cannot find it:** the checker was correct about the file it was handed, and the emitter was correct about the file it wrote; the defect is a disagreement about *which region of the artifact is current*, which is a shared assumption neither component states and neither one's fixtures encode. **Durable form: when a guard reads a field another component writes, diff the two components' assumptions about the artifact — its window, its ordering, its encoding, its column — as an explicit list, and treat any assumption stated in one and absent from the other as the defect until proven otherwise.** The discriminating fixture is the one that matters, not the failing one: scoping to the *last* block requires a case where the **first** block contradicts and the last is clean and which must therefore **PASS** — that is what separates "moved the window" from "widened the net to anywhere in the file". Extends [[L-178]] (presence is not agreement) one level up: that rule asks whether the checker compares fields at all, this one asks whether it and the emitter agree on where the fields *are*. Same family as [[L-105]], whose sixth sighting this sprint was.
- seen: Sprint-093 (T1: after three passes the agreement matrix matched `reap()` exactly and the guard was still blind, reading `head -n1` of the whole file while the producer scoped to its own append window)
- count: 1
- **L-181 → promoted: merged into L-166** · disposition: merge — family C2 (a check's real reach is smaller than assumed (keyed to a shape the system does not emit)); the sighting is counted on L-166, this entry's text stays as the record.

## L-180 [tags: process] [status: promoted]: **Reading a recorded defect is not the same as acting on it — the half you fix first discharges the feeling of having addressed it, and the rest of the sentence goes unread.** v1.60.0's own CHANGELOG entry states that SPRINT-087's close *"reached `.claude-plugin/` and **neither sibling plugin manifest nor the README footer**"*. Closing v1.61.0, the author **read that entry**, fixed the README footer, wrote *"README footer included — the surface SPRINT-087's close missed"* into the close commit — and left `.codex-plugin/plugin.json` and `.kimi-plugin/plugin.json` at the old version. The gate caught it: `manifest lockstep: .codex-plugin/plugin.json (1.60.0) != .claude-plugin/plugin.json (1.61.0)`. **The same recorded defect recurred while its description was open in front of the person repeating it**, and the commit message asserted the fix. **Two mechanisms, both worth separating.** *(1) A conjunction hides a second item*: "neither X nor Y" reads as one complaint, and fixing X retires it — the durable move is to **split a recorded defect into a checklist before acting**, because a sentence is not a list. *(2) The DoD enumerated a subset and was read as exhaustive*: `.claude/CLAUDE.md` said *"plugin.json + marketplace.json versions stay equal"* while **four** manifests carry the version, so an author following the DoD literally under-bumps and passes their own checklist. **A DoD that names instances is a list that will drift from reality; a DoD that names how to derive them cannot.** Corrected to `grep -l '"version"' .*-plugin/*.json`. Sibling of [[L-108]] — there a query matched by substring instead of shape, here a *human* matched a checklist by enumeration instead of derivation, and both fail **green**: the author's own verification passed.
- seen: Sprint-089 (close: v1.61.0 bumped 2 of 4 manifests while quoting the CHANGELOG line that names the two it missed; caught by check-manifest-lockstep.sh)
- count: 1
- **L-180 → promoted: merged into L-151** · disposition: merge — family E (a record placed where its reader cannot reach it); the sighting is counted on L-151, this entry's text stays as the record.

## L-179 [tags: process] [status: promoted]: **One acceptance can be foreclosed by several independent mechanisms in different layers, and each is found only by ATTEMPTING the next step — reading the procedure finds none of them.** SPRINT-089 T2 existed because SPRINT-088 wrote three DoD requiring an unattended run into an all-`HITL` Plan ([[L-111]]). Fixing that surfaced **four more**, each in a different layer, each invisible until the previous one was cleared: pre-flight item 3 forbids the declared `J2` that `TASK-301` requires (TD-109, a *prose contract*) · `sprint-bulk` step 0 says *"more than one active → ask which sprint"* in a channel with no ask (an *orchestrator step*) · `night-run.sh:339` refuses to fire unless the gate is green, so no Plan repairing a gate FAIL can ever run (TD-110, *launcher code*) · and the index goes stale at midnight, reddening that gate on an untouched tree (TD-111, a *generator's date stamp*). **Not one was found by reading**, and the reading was thorough: Part 1's checklist was read item by item, and it does not mention the gate precondition at all, which is why the author stated confidently that none existed. The precondition lives in code the checklist never references. **Why a survey cannot substitute:** each foreclosure sits behind the previous one, so there is no vantage point from which all five are visible at once — the second is unreachable until the first is fixed, and a reviewer asked "will this run?" can only check the layer they are looking at. **Durable form: for a capability that has never once been exercised end to end, the only honest estimate of readiness is an attempt.** Budget the attempt as the *investigation*, not as the last step after the investigation — and when it fails, expect the next failure to be in a different layer than the one just fixed. Sibling of [[L-016]] (a repo that cannot dogfood a feature must verify on the consumer path) one level up: there, the substrate was missing; here, the substrate exists and the *path through it* is what nobody had walked.
- seen: Sprint-089 (T2: five independent foreclosures of one acceptance across prose, orchestrator step, launcher code and a generator; four found by attempting, after the fifth was fixed)
- count: 1
- **L-179 → promoted: merged into L-185** · disposition: merge — family F (an acceptance criterion defective as written); the sighting is counted on L-185, this entry's text stays as the record.

## L-178 [tags: tooling] [status: promoted]: **A validator that checks PRESENCE and never AGREEMENT will pass any well-formed lie — and it reports `PASS`, which is worse than silence.** SPRINT-089's unattended run produced two rollups: its own, correct (`AUTHORITY_BOUNDARY`, `1 of 2 units`), and the launcher reaper's, false in every derived field (`PLAN_EXHAUSTED` over a parked J2, `2 of 2 units`, written into the log of a sprint the run never executed). `check-night-run-rollup.sh` **PASSED the false one**: `DoD header + terminal state + calibration row present`. It asserts that three shapes exist, never that the named state matches the per-task lines sitting directly above it — and both artifacts were in the repository at once, disagreeing, with the checker endorsing the wrong one. **This is [[L-174]] recurring one sprint after it was written down, through a different route**, which is the part worth keeping: SPRINT-088's fix was fixtures for the *derivation*, and those fixtures still pass — the derivation is correct **about the file it is handed**, and the defect moved upstream to *which file it is handed*. A fix aimed at a defect's location does not generalise to its class. **Durable form: when a checker validates a field that some other code EMITS, ask what it would take for the checker to pass while the field is wrong — if the answer is "well-formed and false", the checker is a schema, not a guard, and should say so in its own output.** The cheap upgrade is almost always available and local: this one has the per-task lines in the same file, and comparing them costs nothing. **Naming matters too** — a `PASS` line that means "shape ok" reads as "content ok" to every human who greps for FAIL, so a shape-only assertion should print a verdict that cannot be mistaken for endorsement.
- seen: Sprint-089 (T2: check-night-run-rollup.sh PASSED a rollup that was false in sprint attribution, terminal state and unit count; reproduced independently by a reviewer)
- count: 1
- **L-178 → promoted: merged into L-045** · disposition: merge — family B (a self-report is a claim about the reporter, not evidence of the artifact); the sighting is counted on L-045, this entry's text stays as the record.

## L-177 [tags: edit-safety] [status: promoted]: **A structured field written at PLANNING time is read as a record of EXECUTION, because the schema has no tense.** Four sightings in one sprint's pre-flight, each caught by a different guard and none by the author: a `consequence · T2 ·` line meaning a *sibling sprint's* T2 was counted by `check-authority.sh` as an execution record, asserting that the task which exists to be parked had already run · the same line written for `T1` at promote, before T1 existed, tripping `check-review-depth.sh` for a review that could not yet have happened · and `run-complete` — a **reserved event** meaning *the run itself finished* — used twice as ordinary prose in a log belonging to a sprint that never ran, making `check-night-run-rollup.sh` demand a Part 4 rollup that had no reason to exist. **The confusion is structural, not careless.** These schemas record *what was decided about a task*, and a plan is full of decisions about tasks, so at authoring time the field feels like documentation; only the consumer reads it as testimony that something happened. Nothing in the syntax distinguishes *"T2 will be governance:high"* from *"T2 was reviewed at governance:high"*. **Durable form: before writing any line a checker greps at column 1, ask whether it will still be true if the work never happens — if not, it is a claim about the future and does not belong in a machine-readable field yet.** And when quoting such a field to explain or withdraw it, **disarm it positionally** (indent it), because a quotation is indistinguishable from the tag; saying you disarmed it is not disarming it ([[L-176]], whose narrower case this generalises).
- seen: Sprint-089 (T2 pre-flight: four premature or mis-scoped structured fields, caught by check-authority.sh, check-review-depth.sh and check-night-run-rollup.sh respectively)
- count: 1
- **L-177 → promoted: merged into L-151** · disposition: merge — family E (a record placed where its reader cannot reach it); the sighting is counted on L-151, this entry's text stays as the record.

## L-176 [tags: edit-safety] [status: promoted]: **An append-only convention protects a NARRATIVE; where the same file also carries structured fields a guard consumes, "correct it with a new entry" is unavailable — and every append-only shape that would clear the guard asserts something that did not happen.** SPRINT-090's Execution Log opened with an entry tagged `consequence · T2 · …` meaning a *sibling sprint's* T2. In that file `T2` is SPRINT-090's own T2, and `check-authority.sh` counts `^consequence · <tid> · ` as an **execution record** — so the line asserted that the task which exists to be *parked* had already been executed, and `authority-j2-not-parked` duly fired. The log's own rule is *never edit a past entry, correct it with a new one*, which is right for prose and **cannot decrement a counter**: the only two append-only shapes that clear this FAIL are `T2 · parked · …` and `owner-ruling · T2 · …`, and both state something nobody did — a park the run never performed, or a human unblock nobody gave. **The convention, followed literally, points at fabricating evidence**, which is exactly what `authority-j2-park-bypassed` exists to catch one layer down. The correct move is to *remove the false structured field and disclose the deviation in the same file*, which is what happened here. **Durable form: an append-only rule binds the prose, not the machine-readable fields beside it — when the two conflict, the false field is corrected and the correction is recorded, never appended around.** **The second half is sharper and was found by the guard staying red through the fix meant to clear it:** the withdrawn tag was quoted back in the correction *flush at column 1*, beside prose asserting it was "deliberately NOT at column 1". A **quotation** of a machine-readable tag is indistinguishable from the tag unless it is *positionally* disarmed — and **saying you disarmed it is not disarming it**. Same family as [[L-108]] (match by shape, not substring) seen from the emitting side rather than the matching side, and a sibling of [[L-045]]: the artifact, not the sentence about the artifact, is what the guard reads.
- seen: Sprint-089 (T2 pre-flight: a mis-scoped consequence tag in SPRINT-090's log asserted an execution that had not happened; the quoted withdrawal then re-armed the same tag at column 1)
- count: 1
- **L-176 → promoted: merged into L-151** · disposition: merge — family E (a record placed where its reader cannot reach it); the sighting is counted on L-151, this entry's text stays as the record.

## L-175 [tags: process] [status: promoted]: **An acceptance criterion stated in absolute wall-clock time measures the HOST, not the artifact — so it can go green before any work is done, and red later for no reason anyone changed.** SPRINT-089 T1 froze *"a default `qa-check.sh` run completes inside the 450s budget"*. The tree measured **288.0s** and the criterion passed **before a single line was changed**. Nothing had been fixed: the same bytes — `run-conformance-engine-fixtures.sh` and `conformance-engine.sh`, both unchanged since `2c8ae21`, verified with `git hash-object` against `git rev-parse <ref>:<path>` — ran **1.92–2.20× faster** than on the host that had recorded 454s and tripped the budget guard. Normalized onto that host the tree was **553–632s**, and a sibling sprint had independently observed **634s** from entirely different data. Ticking it would have cleared a `severity: high`, explicitly **load-dependent** debt row on the strength of a fast afternoon. **Why it hides is the interesting half.** A wall-clock threshold looks like the most objective criterion available — a number, mechanically checked, no judgement in it — so the reachability questions stop early: the method EXISTS, it RUNS, it REACHES the artifact. It is **PROVES** that fails ([[L-136]]): the check runs, examines the right thing, and its PASS still says nothing about the artifact, because the quantity measured is a property of the machine rather than of the code. That makes it the *inverse* of the usual unreachable criterion — not one that can never pass, but one that passes for reasons unrelated to its subject. **Durable form: a criterion over a resource-consumption figure — wall clock, memory, spawn count under contention — is normalized against an anchor whose bytes are pinned, or it is not a criterion.** Measure something provably unchanged, derive the host ratio, state the threshold against the *scaled* number; the same shape rewrites the debt row's re-raise condition so a future reader reproduces the verdict instead of re-measuring the weather. And note what actually caught it: not the rule, which was loaded and correct, but **a second number that disagreed** — the same instrument as [[L-108]]'s family, one domain over.
- seen: Sprint-089 (T1: DoD 2 and 3 passed pre-change on a host 1.92-2.20x faster than the reference; TD-090's re-raise condition met on one host and missed on another from identical bytes)
- count: 1
- **L-175 → promoted: merged into L-185** · disposition: merge — family F (an acceptance criterion defective as written); the sighting is counted on L-185, this entry's text stays as the record.

## L-174 [tags: tooling] [status: promoted]: **A checker that VALIDATES a field reliably gets a harness; the code that PRODUCES the field reliably does not — because its output looks like data rather than like a claim.** SPRINT-088 shipped four guards with 39 retained assertions and 11 seeded breaks, all green. The one piece with **zero** fixture coverage was `night-run.sh --reap`, the Tier G derivation that decides how an entire unattended run is reported — `grep -r -- --reap evals/` returned nothing. Its first defect duly shipped: the terminal-state derivation special-cased two of Part 4's six task states, so `blocked`, `stalled` and `denied-tool` fell through to `PLAN_EXHAUSTED`, *"the only clean ending"*, over a run that was not clean. **The paired checker could not catch it and was never going to**: `check-night-run-rollup.sh` asserts the terminal line's *shape*, never whether the named state is the right one, so a validator and an emitter that disagree both report success. The asymmetry is psychological, not technical — writing `check-X.sh` prompts "what must X reject?", while writing the code that emits X prompts "what should X say?", and only the first question produces fixtures. **Durable form: for every field a guard validates, ask separately who emits it and whether that emitter has its own cases.** The test that settles it is cheap — seed the emitter's defect and confirm the suite reddens; here that reddened 3 cases while 4 controls stayed green, proving the coverage was real rather than nominal. Sibling of [[L-166]] (a guard pointed at its motivating case) one layer up: L-166 asks whether the guard is *reachable*, this asks whether the thing it guards is *watched at all*.
- seen: Sprint-088 (T2's reaper: zero --reap fixtures across the whole repo; PLAN_EXHAUSTED reported over three blocked tasks on real committed data, found by an independent reviewer)
- count: 1
- **L-174 → promoted: merged into L-166** · disposition: merge — family C2 (a check's real reach is smaller than assumed (keyed to a shape the system does not emit)); the sighting is counted on L-166, this entry's text stays as the record.

## L-173 [tags: process] [status: promoted]: **A definition that disagrees with itself gets implemented twice, and the looser reading wins — because it is the one that needs no extra code.** SPRINT-088's Part 0b defined `PLAN_EXHAUSTED` in two places three lines apart: a table calling it *"every task reached a resolved state — the only clean ending"*, and a paragraph below saying it *"asserts every task was reached, not that every task succeeded"*. Those are different claims — one requires success, the other only contact — and **the implementation took the looser one silently**, because handling the strict reading meant enumerating all six task states while the loose reading meant testing for two. The sprint's own rollup then reported `PLAN_EXHAUSTED` over three `blocked` tasks, and the retro entry beside it asserted that verdict was correct. **Nobody chose the loose reading; the ambiguity chose it**, which is why this is not a diligence failure. Both halves were written in the same sitting by the same author, and re-reading either one alone reads as correct — the contradiction is only visible when they are held together, which is exactly what a reviewer does and an author does not. **Durable form: when a term is defined more than once in one document, the definitions are a diff, not a restatement — reconcile them before either is implemented.** The cheap tell is an enumeration: if one phrasing implies a closed set (six states) and the other implies a predicate (reached / not reached), they are not the same rule. Same family as [[L-165]] — caught by an independent pass, not by the author who wrote both sentences.
- seen: Sprint-088 (Part 0b's PLAN_EXHAUSTED defined twice, three lines apart; the reaper implemented the loose reading and reported a clean ending over three blocked tasks)
- count: 1
- **L-173 → promoted: merged into L-185** · disposition: merge — family F (an acceptance criterion defective as written); the sighting is counted on L-185, this entry's text stays as the record.

## L-172 [tags: process] [status: promoted]: **A per-task DoD cannot enforce a property that lives between tasks — every task can meet its own criteria while the sprint as a whole fails the check.** SPRINT-087 shipped **three** domain capabilities with **zero production callers**: T2's `marksInStandard()`, T7's widened `reconcile()`, and T3's entire F12 family — four evaluators, a shared port, a real adapter, a fake and a registry, 1,765 lines that no consumer can execute, because `main.ts` hardcodes `createBuiltInRegistry()`. Each was found **separately and late, by a different reviewer**, never by the task that created it. **What makes this worth its own entry is that the governing rule already existed, promoted, and did not fire.** [[L-020]] — *shipping ≠ wiring* — is not a candidate learning; it is a **promoted rule sitting in CLAUDE.md's Definition of Done as an explicit "Wiring check"**, present in every task brief this sprint. It still missed all three, and the reason is structural rather than careless: the check is phrased as a per-task DoD item, and **each task's scope was correctly the domain layer** — T3's `Layers:` is `packages/standard/src` and its DoD carries no wiring item, so T3 satisfied its DoD *completely* while leaving its work unreachable. No task owned the gap because the gap is *between* tasks. **The durable form is about placement, not diligence: a cross-cutting property needs a check at the scope where it is visible.** Ask at sprint close, once, across the whole Plan: *what did this sprint add that nothing can yet call?* That question cannot be answered from inside any single task, which is exactly why eight tasks and eleven review passes did not answer it. Same family as [[L-165]] — the rule was loaded, correct, and on screen every time, and what actually caught it was an independent pass looking at a different scope.
- **L-172 → promoted: `.claude/CLAUDE.md` § Definition of Done, the Wiring check line — rewritten to ask the property of the REPOSITORY (a symbol with zero non-test callers) rather than of the author, which is what failed three times. Durable form + `TASK-318`.** — the durable rule is the record now (§11 collapse, SPRINT-096 promote). Body: git. Seen Sprint-087 · Sprint-091. Count 2.
  (no disposition at promotion)

## L-171 [tags: edit-safety] [status: promoted]: **"Worktree-isolated" is not the same as "in its own worktree" — two agents can be assigned the same one, and then the isolation is nominal while the hazard is real.** SPRINT-087 dispatched an adversarial reviewer for T5 and, on its resumed turn, the harness placed it in **T3's worktree** — which T3 was actively building in, with **15 uncommitted staged files** (four rule evaluators, their ports, a fake, an adapter and a registry). The reviewer did its job correctly: it seeded breaks in `apps/cli/src/main.ts`, noticed the unrelated staged `packages/standard/src/*` entries and a stray `_test_out2.txt` belonging to someone else, deliberately left them alone, and verified `git status --short` byte-for-byte before and after. Nothing was lost. **But nothing in the dispatch protocol arranged that outcome — the reviewer's own care did.** A single `git add -A` (the exact gesture L-168 was written about), or a `git checkout .` to tidy up after seeding, would have swept fifteen uncommitted files of another agent's work into an unrelated operation or reverted them outright. **L-168 says dispatch every reviewer worktree-isolated; this is its unstated second half — verify the worktree is *unshared*.** The failure mode is worse than L-168's original, because there the corruption was at least visible in a diff; here the victim is *uncommitted work that has no diff to inspect and no commit to recover from*. Two practical rules follow: an agent should treat any file outside its declared Layers that it did not create as another agent's live WIP and never `add`/`checkout`/`clean` it, and a coordinator should confirm a resumed agent is where it was before trusting its next report — a resumption can land somewhere the first turn did not.
- seen: Sprint-087 (T5's reviewer resumed into T3's active worktree holding 15 uncommitted staged files; no damage, avoided by the reviewer's own discipline rather than by the protocol)
- count: 1
- **L-171 → promoted: merged into L-219** · disposition: merge — family G (isolation/environment leakage); the sighting is counted on L-219, this entry's text stays as the record.

## L-170 [tags: tooling] [status: promoted]: **An ad-hoc `grep -r` over this repo walks the agent worktrees, so any census run while a wave is live counts full repo copies as repo content.** `.claude/worktrees/` holds complete checkouts during worktree-isolated dispatch — the pattern `dispatch.md` prescribes. A coordinator deriving the next `L-NNN` ran `grep -rhoE 'L-[0-9]{3}' --include='*.md' .` and got a maximum of **L-999** against `docs/LEARNINGS.md`'s real maximum of **L-168**; the `L-999` was SPRINT-013's deliberate dangling-reference *negative-test token*, read out of three separate agent worktrees. **This is TD-095's class arriving at a third site, and the first one that is not a checker**: the gate was taught to exclude worktrees (SPRINT-087 T8), the conformance engine still walks them (TD-100), and here the same defect hit a *hand-written query* whose answer was about to become a durable identifier. What caught it was the L-105-family rule that a value entering a durable artifact earns a second query — the two counts disagreed, so the number was investigated instead of used. **Durable form: exclude `.claude/worktrees/` from any repo-wide census, and treat a suspiciously high maximum as worktree contamination before treating it as a real row.** The corollary is sharper than the rule: the identifier would have been wrong by 831, and nothing downstream rejects a duplicate or out-of-range id.
- seen: Sprint-087 (L-NNN derivation returned L-999 from three agent worktrees; real max L-168)
- seen: Sprint-091 (close Retro: the SAME query returned L-999 again, this time from **eleven** live worktrees; real max L-180. The coordinator had already applied this rule's own sibling correctly twice in the same session — deriving `TD-119` and `TD-120` from the ledger with an agreeing second query — then reached for a bare `grep -r` the moment the id was an `L-NNN` rather than a `TD-NNN`. Caught the same way as the first sighting and by nothing else: the two counts disagreed. **The recurrence says the rule is filed where it is not read at the moment it is needed** — it lives as a learning about *censuses*, but it fires during *id derivation*, which feels like bookkeeping rather than querying. That is L-130's authoring-vs-querying blindness wearing a different hat)
- seen: Sprint-101 (close: a bare `grep -r` returned `L-999` against a real maximum of `L-201`; the worktree-excluding form was used because the rule was applied, not because the number happened to look wrong)
- count: 3
- **L-170 → promoted: `.claude/CLAUDE.md` § Behavioral Guidelines, the cross-check bullet (new row ids, worktrees excluded)** · disposition: retain — placed there at the SPRINT-092/093 promote (c52496fd); re-recorded at the SPRINT-192 promote after SPRINT-191 T2 reset it with the 97 false copies of this pointer

## L-168 [tags: edit-safety] [status: active]: **A reviewer must be worktree-isolated, because verifying a guard means seeding breaks in the tree it is reviewing — and the coordinator's next `git add -A` ships them.** SPRINT-086 dispatched an independent reviewer against T4's new absence detector. Doing its job properly, it seeded `consequence` → `XXconsequence` to reproduce the Tier G discrimination proof. It was dispatched **without** worktree isolation, so that seed lived in the main working tree; the coordinator then ran `git add -A && git commit` for an unrelated scope-change, and **18 corruptions shipped to `main` inside a commit whose message was entirely about something else**. The result was a guard returning **PASS, exit 0** on a live log carrying `governance:high` work with no review line — the precise false negative that task existed to close, reopened by the commit meant to fix a different task. **It then compounded in a way worth naming**: the reviewer tidied up with `git checkout -- <file>`, which restores from HEAD — and HEAD was already poisoned, so the cleanup *reproduced* the corruption and correctly reported a clean tree. Two individually reasonable actions, one guard that fails green, and **no dirty file to notice**. **This is L-042 with a new carrier.** That rule says: never `git add` a shared file while another task has WIP in it. What it does not say — and what the dispatch guidance also does not say — is that **a reviewer is one of those tasks**. `dispatch.md` recommends worktree isolation for *parallel builders*, because the hazard it models is two writers colliding; a reviewer reads, so it looks safe. It is not: adversarial verification is a *write* activity by construction, since the only way to prove a guard discriminates is to break it. **What caught it was the reviewer running the shipped checker against real input** — not `git status` (clean), not the commit message (about T2), not the sprint file (untouched), and not the author re-reading his own commit. The durable form is one line: **dispatch every review or analysis agent worktree-isolated, and never `git add -A` while any agent is live.**
- seen: Sprint-086 (T4 review; 18 corruptions shipped to main in a scope-change commit, guard returned PASS on the motivating case)
- count: 1
- promoted: no
- related: L-137 (verify the seed landed *and* the restore) · L-045 · L-120 (a self-report is evidence about the reporter) · L-165 (what catches these is an outside pass) · L-167 · TD-012 — *(the parent rule is the staging-over-another-task's-WIP trap in `CLAUDE.md` § Anti-patterns, edit-safety (a); its originating ids are **retired** by the id policy above, so the body names them and this line does not, where they could not resolve)*

---
## L-167 [tags: process] [status: active]: **Enriching a *frozen* DoD tick with evidence introduces references the Plan never declared — and the completeness checker, not the author, is what notices.** SPRINT-086's coordinator ticked each DoD with the proof behind it, which is the repo's own convention (`- [x] … ✓ <what proved it>`) and is genuinely better than a bare tick. But evidence names things: a rule id the Tier G seed perturbed (`S6.MULTISVC`), a sibling task whose guard made the run possible (`T3`), a file the task created (`check-qa-budget-default.sh`), and two skill files that had been hiding behind the prose *"the skills that append to it"* — a phrase no checker can resolve. Each became a `layers completeness` FAIL, because the Plan's `Layers:`/`Depends-on:`/`Cites:` lines were written **before** the work and the tick text was written **after** it. **Three separate gate runs failed on findings the coordinator had introduced, after being shown the pattern twice.** The fix is not to write thinner ticks — the evidence is the point, and a bare `[x]` is what ADR-021 exists to prevent. It is to treat **a tick as an edit to the task's declaration**: anything the evidence names is either something the task *touched* (`Layers:`) or something it *read* (`Cites:`), and L-100 already licenses correcting `Layers:` mid-sprint rather than defending a frozen prediction. **The generalisable half:** a frozen artifact and a completeness checker over it are in tension precisely where the artifact is *improved* after freezing — the checker is measuring the Plan against prose that did not exist when the Plan was written, which is a feature, not a false positive.
- seen: Sprint-086 (three gate runs: T1 `Cites`, T2 `S6.MULTISVC`, then T2/T3/T4 together)
- count: 1
- promoted: no
- related: L-100 (`Layers:` is a live declaration, corrected per task) · L-088 (never re-read a frozen criterion to fit what was built) · L-136 (a criterion whose check cannot reach it) · ADR-021

---
## L-166 [tags: tooling] [status: promoted]: **A guard keyed to a shape the system does not emit is an absent guard — and it passes every proof you can think to demand of it.** SPRINT-085 T6 fixed TD-085 properly: `check-review-depth.sh` stopped treating a missing `review ·` line as `nothing to verify`, with two named findings, two retained must-FAIL fixtures, and a discrimination proof where seeding the anchor reddened exactly the two new cases while all seven siblings — including a deliberate control — stayed green. Every Tier G bar ADR-029 sets was cleared. Then the guard was pointed at **the very log that motivated it** and printed `no review line -- nothing to verify`, exit **0**. The detector anchors on `^Tn · ` rollup lines, which are night-run Part 4's **unattended** contract; **every sprint in this repository is attended**, and attended entries carry the classification in prose. So the guard is correct, proven, and blind to 100% of the traffic it was built for. **This is L-105's *shape* sibling, and the pair now covers both axes:** that rule asks *when does this fire relative to what it guards*; this one asks ***does the thing it matches on ever get emitted at all***. Note what did **not** catch it — not the fixtures (written against the shape the detector reads), not the seeded breaks (drawn from branches that exist), not review. What caught it was **running the guard against the real artifact named in the debt row it closes**, which is L-007's exercise-on-real-input half applied to the guard's *motivating case* rather than to a fixture. The generalisation: a fixture proves a branch works; only the motivating case proves the branch is *reachable*. And the honest ending is that the fix is a **schema**, not a better pattern — matching prose was refused outright, because a substring heuristic over self-describing markdown is the shape that created TD-085's siblings and fails green (L-108).
- **L-166 → promoted: `.claude/CLAUDE.md` anti-patterns, Tier-G bar (SPRINT-087 promote)** — the durable rule is the record now (§11 collapse, SPRINT-096 promote). Body: git. Seen Sprint-085 · Sprint-084 · Sprint-088 · Sprint-094 · Sprint-027. Count 4. Related: L-105 (a guard is placed in time, not only in text — this is its spatial/shape sibling) · L-108 (matched by shape, not by substring) · L-007 (exercised once on real input) · L-058 (a gate's worst failure is the silent false-negative) · L-164 (the branch you never thought to break) · L-165 (what actually catches these is an outside pass or a disagreeing second number) · TD-085 · TD-092

---
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-226: SPRINT-114)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-221: SPRINT-111)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-212: SPRINT-104)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-208: SPRINT-103)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-231: SPRINT-116)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-174: SPRINT-088)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-181: SPRINT-093)
- seen: 2026-10-11 (SPRINT-122 close: the vehicle's first seed (a long row of short cells) PASSed prose-density, which measures a table row by its longest cell; caught by the pre-promote seed proof)
- seen: 2026-10-11 (SPRINT-122 close: the reaper copied no park line into the run-complete block the rollup guard reads (L-181's producer/consumer gap), so every reaped AUTHORITY_BOUNDARY FAILed; found by the first live one (SPRINT-123))
- seen: 2026-10-12 (SPRINT-124 T3: `check-doc-caps` passed CLAUDE.md at 80/80 after two lines were joined, but line width is the prose-density leg's, which only the full gate ran; system verify FAILed 5 > 4 dense lines)
- seen: 2026-10-18 (SPRINT-127 T4: tick-box's sprint-stamp regex took `127`, the shape its fixtures used, while every real member carries `SPRINT-127`; the first real run ticked and skipped both checks)
- count: +10 (SPRINT-121 T4 consolidation of family C2: 7 entries folded; base count is narrated above; SPRINT-122 close +2; SPRINT-124 close +1; SPRINT-127 close +1)
## L-165 [tags: tooling] [status: promoted]: **Six guard defects in one sprint, one shape between them, and not one was caught by anyone recalling the rule that governs it — every single one came from an independent pass or from a second number disagreeing.** SPRINT-084 dispatched the independent review SPRINT-082 had correctly parked, and **four for four returned findings** in shipped guards: `check-system-verify-block.sh` satisfies a later unresolved FAIL with an *earlier* entry's owner ruling (whole-file grep, no positional link — reproduced `PASS` exit 0 in both orderings) and is never live-wired into `qa-check.sh`; `check-review-depth.sh` grades only `review ·` lines that *exist*, so `governance:high` work with **no** review line exits 0 — which is precisely what SPRINT-082 itself did, closing 38 of 38 with zero lines on the record; `check-verify-reaches.sh` certifies a script that **excludes** the claimed path (`-prune`) and collides on prefixes (`src/db` ↔ `src/dbtools/`); and SPRINT-082's architecture freeze is unreachable by the epic-creation flow that must obey it. Two more arrived from elsewhere in the same sprint: a coverage sweep whose regex cannot see `S<N>.<CODE>` findings reported "0 artefacts remain" over a corpus it had only partly examined, and the coordinator's own gate verification printed *"gate finished, output captured"* at exit 0 for a run where the redirect died on `Permission denied` and **the gate never executed**. **The shape is already named** — substring where shape was meant (L-108), whole-file where position was meant, a record filed where its consumer cannot reach it (L-151), a wrapper's status read as the gate's (L-045 · L-120). Every one of those rules was loaded, correct, and *on screen*. **What actually caught each defect, without exception, was an outside reader or a disagreeing second number**: an independent reviewer breaking a third branch, `open + resolved` overshooting a total by one, a `grep` for the artifact that came back empty. **This is L-155's thesis observed six further times, and it argues L-155's own conclusion rather than a new rule:** placement answers *where do the people who can hit this read*, and has no answer for *what if they read it and it still does not bind*. A promotion is finished when something automatic changes state — so the operational form is **not another sentence but a standing budget for the outside pass**: for any guard, the reviewer who did not write it is the cheapest instrument that exists, and this sprint's review half (~45% of spend) was the only component that found anything the builders had missed.
- **L-165 → promoted: `.claude/CLAUDE.md` anti-patterns, Tier-G bar (SPRINT-087 promote)** — the durable rule is the record now (§11 collapse, SPRINT-096 promote). Body: git. Seen Sprint-084 · Sprint-088 · Sprint-095 · Sprint-092 · Sprint-094. Count 6. Related: L-155 (a promotion is finished when a check changes state) · L-108 (matched by shape, not substring) · L-105 (placed in time, not only in text) · L-151 (a decision its reader cannot reach) · L-120 · L-045 · L-156 (a negative claim needs a positive witness) · L-164 (the branch you never thought to break) · TD-085 · TD-086 · TD-087 · TD-088 · TD-089

---
## L-164 [tags: tooling] [status: promoted]: **The branch you never thought to break is the branch with no coverage — and your own seeded-break proofs will not find it, because they are drawn from the same list of branches you already had in mind.** SPRINT-083 T3 shipped a source scanner with a three-branch state machine (line comment · block comment · string literal). Two seeded breaks proved two branches discriminate; the writeup recorded both, correctly. **Independent review broke the third and the suite reported 32 pass / 0 fail — completely non-discriminating.** That branch was load-bearing: without it the `//` inside `"http://example.com"` reads as a line comment and swallows the rest of the line, so a real import after it disappears. **Why self-seeding cannot close this:** a seed is chosen from the author's mental inventory of what the code does, and the branch that is missing from the tests is missing from that inventory for the same reason. The proofs were not lazy — they were *complete with respect to a list that was itself incomplete*. **L-159's sibling at the other end:** L-159 is a branch the repository has never been in a state to *reach*; this is a branch the author never thought to *name*. The diagnostic is mechanical rather than imaginative — **enumerate the branches from the code, not from memory, and require a seed per branch** — and it is one an outside reader performs far more reliably than the author.
- seen: Sprint-083 (T3, string-handling branch; found by independent review's own seed after three author seeds missed it)
- count: 1
- related: L-159 (a branch the repository cannot enter) · L-142 (a seeded break that reddens nothing has tested nothing) · L-156 (report the denominator)
- **L-164 → promoted: merged into L-186** · disposition: merge — family C1 (a guard proved only on imagined shapes: nothing discriminates the set it runs over); the sighting is counted on L-186, this entry's text stays as the record.

## L-163 [tags: edit-safety] [status: promoted]: **A single control character can reclassify a source file as BINARY, and every test stays green while every human-facing surface dies.** SPRINT-083 T3's fix marked redacted strings with a `0000` escape that became a **literal** NUL byte reached `layers.ts`. `git diff --stat` reported `Bin 7091 -> 8826 bytes`: no line diff, no `grep`, no `blame`, and the independent reviewer that had just found two blockers in that file could not have read the fix. **The runtime does not care** — `bun` executed it and 52 tests passed throughout — so nothing in the loop objects. The failure lands entirely on the *reading* surface, which is exactly the surface a gate does not check. **Compounding it, two repair attempts reported success and left the byte in place** (a regex replace, then an index splice; `Bun.file().text()` round-tripped it), caught only by re-counting the bytes rather than trusting the script's own report — L-045 one level in. **The durable move is to not need the character:** the marker became plain ASCII, safe for the same reason the mechanism works. **Before committing a file whose bytes were written by a script rather than typed, check `git diff --stat` for `Bin`** — a source file that has become binary is the one diff nobody can review.
- seen: Sprint-083 (T3 revise, NUL in test/architecture/layers.ts; suite green, git reclassified the file)
- count: 1
- related: L-045 (a command's self-report is evidence about the reporter) · L-009 (structure-adjacent edits that stay clean to grep) · L-137 (verify the seed landed)
- **L-163 → promoted: merged into L-009** · disposition: merge — family I (an edit that looks local but is not: re-read the whole structure); the sighting is counted on L-009, this entry's text stays as the record.

## L-162 [tags: process] [status: promoted]: **A frozen criterion can carry its own antidote and still be got wrong — the instruction that catches the error and the error itself get written into the same sentence, minutes apart, by the same hand.** SPRINT-083 T4's DoD-2 froze *"`RuleMark` admits exactly `mechanical` · `split` · `judgment-only` · `implementation-directed`"* — V3 §9's four-mark sketch — **and its own Verify clause said, in the same criterion, "cross-checked against `spec/STANDARD.md`'s own vocabulary, not against V3's summary of it."** The spec defines **six**; `restated` and `standard-directed` were added by ADR-028 precisely to stop eleven rules reporting as *"unchecked gaps someone can close"*. A model built to the frozen list would have re-created the defect that epic's final sprint closed. **Why this is not just L-130 again:** L-130 covers a value written into a frozen artifact *without* being queried. Here the author knew it needed querying, wrote the instruction to query it, and then froze the un-queried value beside it — because at authoring time the summary is what is *in hand* and the source is a lookup away, so the promise to check substitutes for the check. **The correction is a sequencing rule, not a reminder:** when a criterion names both a value and the source that value must be checked against, **derive it before the criterion is frozen** — a Verify clause is a promise made to a reader who cannot re-derive it either.
- seen: Sprint-083 (T4 DoD-2, four marks frozen beside the instruction that disproved them)
- count: 1
- related: L-130 (a value in a frozen artifact is a query result) · L-136 (a check whose pass proves nothing about its subject) · L-088 (a DoD execution invalidated is ruled, never re-read)
- **L-162 → promoted: merged into L-185** · disposition: merge — family F (an acceptance criterion defective as written); the sighting is counted on L-185, this entry's text stays as the record.

## L-161 [tags: process] [status: promoted]: **A whole-file `sed` on a criterion line that REPEATS across tasks is a cross-task edit wearing the shape of a single-task one — and it forges evidence rather than merely breaking formatting.** SPRINT-082 T3 ticked its gate criterion with `sed -i 's|^- \[ \] `sh scripts/qa-check.sh`...|...|'`. That text is identical in T3, T4 and T5, `sed` replaces every match by default, and no line range was given — so three tasks were marked complete, each citing a **real gate run that was not theirs**, with T4 and T5 not yet started. **What makes this worse than the L-009 family it belongs to:** a fused table row looks wrong on inspection, whereas a prematurely ticked box looks exactly like a satisfied one — the failure output *is* a plausible success. Nothing in the file, the diff, or the checker flags it, because every line it produced is individually well-formed. It was caught by **arithmetic**: T3 reported `ticked 7, open 0` when its own gate had not run, and that number could not be right. The durable form is narrow enough to act on: **before a `sed` on a DoD/checkbox line, ask whether that line's text is unique in the file; if it repeats across tasks, address it by line number.** And more generally — for any edit to a *frozen artifact of record*, read the resulting count back and reconcile it against what you know happened, because the artifact cannot tell you it is lying.
- seen: Sprint-082 (T3, three tasks ticked by one unranged `sed`; T4 and T5 unstarted)
- count: 1
- related: L-009 (structure-adjacent edits that look clean) · L-045 (a command's self-report is evidence about the reporter)
- **L-161 → promoted: merged into L-009** · disposition: merge — family I (an edit that looks local but is not: re-read the whole structure); the sighting is counted on L-009, this entry's text stays as the record.

## L-160 [tags: process] [status: promoted]: **A criterion can be foreclosed by a REPAIR an earlier task in the same Plan makes — L-111 with the polarity reversed, and invisible for the same reason.** L-111 records an acceptance made unreachable by a *decision* taken later (a run mode ruled at G2 foreclosing a criterion frozen at promote). SPRINT-082 T4 hit the mirror image: its `assumes:` recorded, correctly and after checking, that the `no-gate-discovered` branch *"IS dogfoodable here, contrary to first expectation"*, because this repository had no discoverable gate at all. **T1 — two tasks earlier in the same Plan — then added the `.gate-command` rung, and rung 4 began resolving `sh scripts/qa-check.sh`.** The branch T4 existed to exercise was gone, closed by the fix that made the repository correct. Nothing was wrong with T4's reasoning, its verification, or its ordering; the *world it described* was repaired by its own sprint. **Why it hides:** a criterion resting on a broken state reads as resting on a fact, because at the moment of writing it *is* one — and a Plan's tasks are read as parallel work rather than as a sequence that mutates the ground the later ones stand on. The diagnostic joins L-111's at G2, one question wider: *does this acceptance depend on a decision I am about to take* **or on a broken state an earlier task in this same Plan is about to fix?** The second is the cheerful case — the criterion dies because the defect died — but it is still an unreachable criterion, and unreachable reads exactly like satisfied (L-136).
- seen: Sprint-082 (T4's no-gate branch, closed by T1's discovery rung two tasks earlier)
- count: 1
- related: L-111 (a criterion foreclosed by a later decision) · L-159 (a branch a repository has never entered) · L-136 (unreachable reads as satisfied)
- **L-160 → promoted: merged into L-185** · disposition: merge — family F (an acceptance criterion defective as written); the sighting is counted on L-185, this entry's text stays as the record.

## L-159 [tags: tooling] [status: active]: **A defect can hide in a branch your own repository cannot enter — and the fix for an unrelated finding is what exposes it.** The conformance engine's level ladder ends in an `else` arm that prints `Attested`. That arm had never been reached on this repository, ever, because this repository had never had **zero findings** — it sat at `level: none` for its whole history. So the branch shipped untested by every run of a gate that runs on every commit, and by 67 retained fixtures. SPRINT-081 T2 cleared the last Structural finding for an unrelated reason and the report immediately certified `Attested` on a tree with 673 of 673 commits unsigned, which §13 says in as many words is unreachable. **The property that makes this a rule rather than an anecdote: reachability is a fact about the *repository's state*, not about the code or its test suite**, so no amount of reading either one surfaces it — and the state that reaches the branch is usually the state you are working toward, which means the defect appears exactly when you have stopped looking for defects. **L-016's sibling, one step further in.** L-016 covers *"our substrate is absent, so the feature never fires here — verify on the consumer path"*; this covers *"the code fires here constantly, but has never fired in **this** state"*. The diagnostic is the same shape and asks a different question: for a check with mutually exclusive terminal branches, ask **which arm has this repository never taken**, and exercise it against a fixture rather than waiting for the repository to arrive there. The engine's `attested_hold` rung is now exercised by a fixture in both directions; before this sprint, one of them existed only in principle.
- seen: Sprint-081 (T2 exposed it, T4 fixed it; TD-079)
- count: 1
- promoted: no
- related: L-016 (the consumer-path sibling — substrate absent vs state never entered) · L-058 (the silent false-negative) · L-156 (a control that was never reached) · TD-079

---
## L-158 [tags: tooling] [status: active]: **A fixture that asserts a finding's WORDING is not asserting its CONSEQUENCE — and it will pass for the entire life of the bug it is named after.** `evals/run-attestation-fixtures.sh` case 2, `no-claim-is-not-approval`, asserted the string `no attestation claimed` on a repo carrying none of §13's three trailers. It was a good fixture by every ordinary test: it reached its subject, the string was genuinely present, it was never vacuous, and it went red if the finding disappeared. It still could not see that the finding was emitted as a plain `note` rather than a `hold`, so the repository fell through every rung of the level ladder and printed `Attested`. **The assertion was about the right rule, on the right input, and about the wrong property.** Proven rather than argued: seeding the defect back in reddened the three new level-aware cases and left `no-claim-is-not-approval` **green**, because the seed does not change one character of the wording. **The general shape: a finding has two halves — what it SAYS and what it DOES — and a string match only ever tests the first.** For any rule whose output feeds a downstream verdict (a level, an exit code, a gate decision, a routing choice), the fixture must assert the downstream verdict too, or it is testing the message and calling it the mechanism. Distinct from its neighbours in a way worth keeping straight: L-156 is a control that was never *reached*; L-146 is a fixture that *decayed* until it removed nothing; L-142 is a seeded break that *failed to redden*. This one reached its subject, never decayed, and would have reddened — for a change that was never going to happen.
- seen: Sprint-081 (T4; the fixture had passed since the attestation family was migrated at Sprint-075)
- count: 1
- promoted: no
- related: L-156 (never reached) · L-146 (decayed) · L-142 (the seeded break) · L-058 · TD-079

---
## L-157 [tags: tooling] [status: active]: **When a spec calls something a two-part test, a checker that implements one half passes every day and fails in exactly the case the second half exists for — and the half that is missing is invisible, because the half that is present works.** §11's archival row states its trigger as *"every member sprint closed **and** the epic's Closed-when conditions all `[x]`"*, and its Conformance row spells out *"a genuine **two-part** test"* in those words. `check-epic-archive.sh` read `member_sprints` **zero times** across five sprints of green gates. It was wrong in both directions at once: it **demanded** an archive §11 forbids (SPRINT-080 closed EPIC-004 while SPRINT-080 itself was an open member, and the checker immediately failed the gate), and it would have **accepted** an epic archived while a member sprint ran — which is the silent case §11 names in its own text, *"never archive on member-sprint count alone"*. **What makes this hard to see in review:** the implemented half is correct, its findings are well-worded, and its fixtures are green — five of them, all passing, none exercising the absent half. The check reads as finished because everything it does, it does properly. **The diagnostic: for any rule whose spec text contains "and", write the truth table before the code and confirm a fixture exists for each row.** Two conditions have four states and this checker could only ever distinguish two. Distinct from L-058 (a gate with no must-FAIL at all) — here the must-FAIL fixtures existed and were good; the *predicate* was half-written.
- seen: Sprint-080 (T4; found by closing an epic the checker then refused to let sit)
- count: 1
- promoted: no
- related: L-058 (the guard whose failure mode is silence) · L-105 (a guard placed in time) · ADR-014

---

## L-156 [tags: tooling] [status: active]: **A control that stays silent has not proved anything until it proves it was REACHED — "no finding" and "never examined" are the same output.** SPRINT-080 shipped two controls that passed vacuously and caught both only because a sibling must-FAIL went red. `S11.BACKLOG`'s § Backlog scoping was untestable because every candidate line already sat inside the scoped section, so deleting the scope changed no verdict. `S11.WHENITRUNS`'s must-FAIL **and** its control both read a `close_commit` that had been appended past the frontmatter the reader parses — both were reading nothing, and the control's green was indistinguishable from a correct exclusion. **The fix is a shape, not more diligence: make the passing verdict report its own denominator.** §12's four rules now print *"N shape-match(es) examined and cleared on content"*, and a control that reports **0 examined** is visibly untested rather than quietly green — which is how SPRINT-080 knew its own repository could not exercise the §12 content confirmations at all and that the lookalike fixtures were doing that work. **The general form: a negative assertion needs a positive witness.** L-142 guards the moment a break is seeded; this guards the moment a control is written, where nothing is broken and nothing looks wrong.
- seen: Sprint-080 (T2 and T3; two vacuous controls in one sprint)
- count: 1
- promoted: no
- related: L-142 (a break that does not redden its case has tested nothing) · L-146 (a retained fixture decaying into a vacuous pass) · L-058

---

## L-155 [tags: process] [status: active]: **A promoted rule quoted in the comment directly above the line that breaks it is decoration, not a guard — and this sprint broke four of them while citing three by name.** `S11.LEARNINGS`'s first draft grepped an entire heading for `[status: promoted]` and reported an entry that is `[status: active]` and merely *quotes* the string — under a comment citing **L-108**, the rule against exactly that. L-144 recurred a **fourth** time, one level below its last sighting, in the engine's own driver. L-152 fired as written when growing a finding's text disarmed two retained assertions. L-009 and L-142 each fired inside a single task. **Every one was caught by a second number disagreeing or by a case going red. Not one was caught by recalling the rule** — including the ones whose text was on screen. **L-147 already says this about cost** — *"when a promoted rule keeps recurring, the placement is not the problem — the absence of a measurement is"* — and SPRINT-080 says the same about **correctness**: placement answers *where do the people who can hit this read*, and has no answer for *what if they read it and it still does not bind*. **So a promotion is not finished when the rule is written where it will be read; it is finished when something automatic changes state if the rule is broken.** The concrete test: for each promoted rule, name the check that would go red — and if there is none, the promotion is a note.
- seen: Sprint-080 (four promoted rules broken in one sprint, three of them cited in the breaking code)
- count: 1
- promoted: no
- related: L-147 (the measurement, not the placement) · L-108 · L-144 · L-152 · L-009 · L-142 · TD-071

---

## L-154 [tags: tooling] [status: active]: **A zero-padded integer is an OCTAL literal in shell arithmetic, so `$(( 079 - 075 ))` is an error rather than a subtraction — and the failure is a silent truncation, not a message.** SPRINT-079 T5 read the sprint counter from the active Plan's frontmatter (`sprint: 079`) to age tech-debt rows. The shell aborted the whole engine with *value too great for base* on **stderr**, and stdout simply stopped after the last rule it had already printed: no error line in the report, no `coverage:` line at the end, and the four §10 rules absent entirely. **The absence is what makes it dangerous** — a report that ends early looks exactly like a report on a repository with fewer rules, and the exit code is non-zero either way because findings were already printed. **I read the missing rules as "the assertions are not registered" and went looking in the wrong file**, which is L-108's shape a second time in the same session; what actually resolved it was reading stderr rather than re-reading the code. Zero-padding is this standard's own convention (`SPRINT-079`, `TD-072`, `ADR-028`), so any adopter following it hits this the moment a checker does arithmetic on an id. **The general rule: an id is a string until you prove otherwise, and the proof is stripping the padding at the boundary where it becomes a number.** Sibling of L-120 — there the status came from the wrong reporter, here the report ends and says nothing about why.
- seen: Sprint-079 (T5; the engine exited mid-report on its own repository)
- count: 1
- promoted: no
- related: L-108 (the empty result read as a fact about the corpus) · L-120 (read the verdict the thing itself prints — here it printed nothing)

---

## L-153 [tags: process] [status: active]: **Two rules that overlap are separated by the QUESTION each answers, never by merging them or by letting both fire.** SPRINT-079 T4 built `S9.PLANFROZEN` and `S9.SCOPECHANGE` from one sentence in §9 — *the Plan stays frozen; a mid-sprint shift is logged as a scope-change entry before § Plan is edited*. The first implementation had PLANFROZEN fail on any post-freeze edit, and on its first run against this repository the pair **contradicted itself**: PLANFROZEN reported FAIL on SPRINT-079's own Plan while SCOPECHANGE reported PASS, *five § Plan edits, each with its scope-change entry already in the log at that commit*. Both amendments were correct and logged; the finding was unclearable. **The fix was not to soften one or delete the other but to name what each can actually answer:** PLANFROZEN asks *does an entry exist at all*, SCOPECHANGE asks *was it written first* — and it reads the log **as of that commit** rather than today's, because reading today's would accept a justification composed after the outcome was known. An entry added late satisfies the first and fails the second, which is precisely the case §9's *before* exists to catch. **The diagnostic that works: make both rules run on real input and look for a pair that disagrees.** Two rules from one sentence will either duplicate or contradict, and a contradiction is the cheaper of the two to notice — a duplication just quietly reports everything twice.
- seen: Sprint-079 (T4; caught on the first run against this repository, by the pair disagreeing)
- count: 1
- promoted: no
- related: L-058 (a finding per check) · L-088 (an unclearable criterion) · L-007 (exercise on real input — which is what surfaced it)

---

## L-152 [tags: tooling] [status: active]: **A change to a report's LINE SHAPE silently disarms every guard that asserts a finding's ABSENCE — the guards go green because the line stopped matching, not because the defect is gone.** SPRINT-079 T6 fixed un-attributable findings by making every verdict line name its rule. The obvious form was a **prefix**, matching the dispatch loop's own shape. Three retained fixtures assert `! grep -qE '^FAIL +ownership-header'` and siblings, and a fourth matches `^FAIL  [a-z-]+: ` — **a prefix satisfies all four unconditionally**, so the fix would have manufactured four vacuous passes while looking like an improvement. **Appending the id instead breaks no pattern, positive or negative, and keeps the finding first — the order an adopter reads.** The trap generalises past this repo: a negative assertion is coupled to the *format* of the thing it negates, not just its presence, so any reformat is a silent weakening of every `! grep` in the suite. **The check that catches it: before changing an output format, grep the test corpus for negated matches against that format and re-run each one against input that MUST produce the finding.** Doing that is what turned a plausible design into the wrong one here. L-146's shape one level out — there a fixture decayed into vacuity on its own, here a *fix elsewhere* would have pushed four into it at once.
- seen: Sprint-079 (T6; caught while scoping the change, before it was written)
- count: 1
- promoted: no
- related: L-146 (a retained fixture decayed to a vacuous pass) · L-142 (a break that does not redden its case has tested nothing) · L-058

---

## L-151 [tags: process] [status: promoted]: a decision recorded outside the artifact its reader parses is not a decision — it reads to every consumer as an unmade one.
- **L-151 → promoted: `.claude/CONTEXT.md` § Gates** — the durable rule is the record now (§11 collapse, SPRINT-081 promote). Body: git. Seen Sprint-079 · Sprint-078 (**count 2**). Placed beside the L-105 family rather than in a skill red-flag because four flows can hit it — close routing follow-ups, promote recording dispositions, any ruling, and spec authoring — and no single skill file is read by all four. The first sighting was eleven `scope-out` dispositions in `docs/research/` where the engine dispatches on the spec's Mark column (ADR-028). The count-2 sighting named the same failure at a different destination: SPRINT-078's close announced `TASK-254`/`255`/`256` in its own summary and never wrote them to `TODO.md`, which is what `promote` reads — so all three were invisible to every promote that followed and were satisfied at SPRINT-079 by coincidence of scope rather than by routing. Matcher: the authoring moment — *who or what reads this to act on it, and can they reach where I am about to write it?*
  (no disposition at promotion)
---
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-225: SPRINT-114)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-223: SPRINT-112)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-209: SPRINT-105)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-180: SPRINT-089)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-177: SPRINT-089)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-176: SPRINT-089, SPRINT-090)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-192: SPRINT-001)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-197: SPRINT-098)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-229: SPRINT-115, SPRINT-116, SPRINT-118; its count 3)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-205: SPRINT-102)
- seen: 2026-10-10 (SPRINT-121 close: the promote governance checklist was shown in chat but written to no promote record (S10.PROMOTEREVIEW))
- seen: 2026-10-10 (SPRINT-121 close: coordinator-owned member moves committed under `Tn:` subjects, so leg 15 charged them to tasks)
- seen: 2026-10-10 (SPRINT-121 close: consequence lines written with `med`, a class the checker cannot read (TD-244))
- seen: 2026-10-11 (SPRINT-122 close: the coordinator's own scope-change entries named paths no Layers:/Cites: declared, so the pre-flight gate read 286/2 (L-229's shape))
- seen: 2026-10-19 (SPRINT-129 close: four Codex reviews logged in prose with no `review · Tn` line; system verify 300/4 until appended — the L-225 shape again)
- seen: 2026-11-08 (SPRINT-168 close: the coordinator's scope-change entries for T3 named `.gitignore`, `scripts/lib/check-layers-observed.ts`, `.claude/worktrees/qa-t4.out` and `.claude/worktrees/red.txt`, none in T3's Layers:/Cites:, although the Log header states the rule; first gate 493/3, fixed by widening Cites:)
- count: +17 (SPRINT-121 T4 fold of family E +12; SPRINT-121 close +3 sightings; base count is narrated above; SPRINT-122 close +1; SPRINT-168 close +1)
## L-150 [tags: process] [status: active]: **An expensive verification loop does not just cost its runtime — it deforms the work around it, and the detour costs more than the check.** `qa-check.sh` reached ~11 minutes this sprint. To avoid one cycle, SPRINT-078 committed T2 and T3 as a single `sprint(078) T2+T3` commit; `check-layers-observed.sh` attributes a commit to **exactly one** task and correctly reported it as attributable to none. Un-picking that — reconstructing the post-T2 state of six files from snapshots, hand-reverting the T3 doc edits, re-deriving the register to 29+22+11=62 rather than editing it to that — cost roughly **twice** the cycle it saved, plus two further full gate runs. **The cheap path existed the entire time and went unused.** Every leg of that 11-minute gate is a standalone script: `check-layers-observed.sh` answers the exact question in **4 seconds**. The aggregate gate was treated as the only way to verify anything, so the unit of verification became the slowest thing available, and the response to a slow unit was to batch — which is what made the failure expensive rather than cheap. **Two rules follow.** Iterate against the *specific* check and run the aggregate once, at the end; and when a verification step gets slow enough that you start routing around it, treat the routing itself as the signal — the batching impulse is a measurement of the check's cost, arriving before anyone thinks to time it.
- seen: Sprint-078 (T2+T3 batched into one commit; ~11 min saved, ~25 min spent splitting it back)
- count: 1
- promoted: no
- related: L-147 (nothing measures the assertion that made the gate slow) · TD-071 (the standing row for the gate's cost) · L-120 (read the verdict the gate prints — which is what the standalone leg gives you in 4s)

---

## L-149 [tags: process] [status: active]: **A commit message's last paragraph is trailer territory, so any `Token: value` line there is a machine-readable CLAIM, not a note about the work.** SPRINT-078 T1 shipped the §13 attestation family into the conformance engine and wired its verdict lines into `qa-check.sh`'s tally. Its own commit message closed with a status line reading `Gate: 164 pass, 0 fail.` — which git parses as a **trailer**. §13a requires `Gate:`, `Gate-Signed-By:` and `Evidence:` *together*, precisely because a `Gate:` alone asserts that a gate applied and declines to say who approved it, which is weaker than saying nothing. So the commit claimed an attestation it could not support, and the very check it was shipping caught it on the next gate run: `attestation-trailers-incomplete: missing Gate-Signed-By: Evidence:`. **The catch is the evidence, not the embarrassment.** Those five rules had fixture coverage since SPRINT-074 and had never fired on this repository — `conformance.sh` could not reach them, and the gate's attestation leg had only ever seen clean commits. The first thing the migration did was fail a live commit. Had T1 migrated the assertions and skipped the gate wiring — the half most easily waved through as "just a migration" — this would have passed. **Fixed by amending rather than fixing forward**: §13 reads HEAD, so a later commit turns the gate green while leaving a false attestation in history, which is the theatre §13 exists to prevent; green-because-we-moved-past-it is not fixed. **The general shape: a repository that adds a rule about its own commit metadata has made its commit messages executable, and the habit of ending with a summary line is now a source of assertions.**
- seen: Sprint-078 (T1's own commit, caught by T1's own check on the next gate run)
- count: 1
- promoted: no
- related: L-058 (the named-finding bar this accidentally satisfied on real input) · L-103 (assert the output, not the status)

---

## L-148 [tags: sprint-model] [status: active]: **A declaration is only as good as its consumer's parser, and a declaration the parser cannot read fails GREEN — invisibly, until the first file changes.** SPRINT-078's three `Layers:` lines were promoted without backticks. `check-layers-observed.sh` reads declared tokens with `grep -oE '` + "`" + `[^` + "`" + `]+` + "`" + `'` — **backtick-quoted only** — so the union of declared tokens was **empty**, and every file the sprint touched, *including the five the Plan explicitly named*, reported as `changed but undeclared`. SPRINT-077's lines are backticked; the correct shape was one directory away in the archive. **The timing is the whole lesson.** Between promote and the first edit there is nothing to compare, so a declaration guarding zero files is indistinguishable from one guarding everything: the check passes, the sprint file looks complete, and the defect is latent by construction. It surfaced only once T1 changed eight files at once — at which point it reads as eight failures rather than one malformed line. **Two rules follow.** A field a checker consumes should be rendered at promote in the form that checker reads, not in a form a human finds equivalent; and a reader that derives an **empty** set from a non-empty source must say so as a named finding rather than returning the empty set — which is L-058 applied to a checker's own input, one level in from where `read-spec-rules.sh` already applies it to the spec.
- seen: Sprint-078 (promote; surfaced at T1's first gate run as eight false "undeclared" findings)
- count: 1
- promoted: no
- related: L-058 (a reader returning nothing checks nothing) · L-100 · L-110 (both about `Layers:` drifting in content; this one is about it being unparseable) · L-108 (matched by shape, not substring — the sibling failure, in the other direction)

---

## L-147 [tags: tooling] [status: active]: **A rule promoted into prose next to the code it governs still does not fire — because nothing MEASURES the thing it protects, so the regression is invisible until a downstream check times out.** L-144 was promoted after two sightings of the same shape (a per-row process spawn blowing up a checker's wall clock). Its rule is written as a comment *directly above* the code SPRINT-078 T2 then violated, the engine's stated cost model is *"walk once, then filter"*, and the author had read that file closely enough to extend it — and the third sighting happened anyway: resolving each §2 row's tier rank from a `while read` loop took the engine **13s → 18s** on a four-file repository, which across ~60 gate invocations pushed `qa-check.sh` from ~5 minutes to over ten and killed two runs. **What is missing is not another sentence.** L-144's own text names the diagnostic that works — *time each rule family in isolation against a tiny input* — but a diagnostic is a technique someone must think to run, and nobody runs it while adding an assertion that looks obviously cheap. There is no check that times a new assertion against the previous engine, so the cost lands with **no signal at the point of authorship** and surfaces as a timeout several tasks downstream, where it reads as "the gate got slow" rather than "T2 did this". **The general shape: when a promoted rule keeps recurring, the placement is not the problem — the absence of a measurement is.** A rule can only fire on someone who is already looking; a check fires on everyone. Placement (§10) answers *where do the people who can hit this read*; it has no answer for *what if they read it and it still does not bind*. That case needs a number, produced automatically, that changes when the rule is broken.
- seen: Sprint-078 (T2, 13s → 18s; gate past its ten-minute ceiling, two runs killed)
- count: 1
- promoted: no
- related: L-144 (the walk-once rule this failed to enforce — now count 3, promoted, and still recurring) · TD-071 (the gate's cost scaling, filed this sprint)

---

## L-146 [tags: tooling] [status: active]: **A retained must-FAIL fixture can decay into a vacuous pass without anyone touching it — when the value it hard-codes stops meaning what it meant, the seed removes nothing and the guard confirms nothing.** SPRINT-077 T1 reclassified `TODO.md` in `spec/STANDARD.md` §2 from unconditional to substrate-conditional. `evals/run-s2-placement-fixtures.sh` built a conformant repo from the spec's *derived* unconditional set, then removed a **hard-coded** `TODO.md` to prove `core-file-missing` fires. After the reclassification `build_conformant` no longer created that file, so `rm -f` deleted nothing — and the seed's own guard, `[ -e "$miss/TODO.md" ] && fail`, **passed because the file had never existed**. The case ran, asserted, and proved nothing. It surfaced only because the engine then reported no finding and the *assertion* failed loudly; had the assertion been a shape a missing file could still satisfy, this would have been a silent false-negative in a gate, which is L-058's worst case arriving by decay rather than by authoring. **L-142's promoted rule does not reach this and that is the point:** it guards the moment a break is *seeded* — parse, targeted, reddens-while-a-sibling-stays-green — and this seed was authored correctly and passed all three when written. The decay happened later, in a different file, in a commit whose author had no reason to look at a fixture harness. **Two rules follow.** First, a fixture that depends on a value the spec owns must **derive** it, never restate it — the victim here is now `printf '%s\n' "$REQ" | head -1`, so a reclassification moves the fixture with the spec instead of past it. Second, an existence guard must assert the **transition**, not the end state: `[ -f X ] || fail` *before* removing, as well as `[ -e X ] && fail` after — "it is gone" is satisfied by "it was never there", and only the pair distinguishes them. **The general shape: a guard that checks a postcondition a no-op also satisfies is not a guard**, and retained fixtures are exactly where that goes unnoticed, because nothing re-verifies them on the schedule the things they watch actually change.
- seen: Sprint-077 (T1, `run-s2-placement-fixtures.sh` seeding a file its own builder had stopped creating)
- count: 1
- promoted: no
- related: L-142 (the authoring-time sibling — this is its decay-time counterpart) · L-058 · L-137 · TD-012


## L-145 [tags: tooling] [status: active]: **A green gate whose PASS COUNT moved is a changed gate — zero failures is not the same as nothing changed.** SPRINT-076 T4's final run read `QA-CHECK: 162 pass, 0 fail` where the previous read `163 pass, 0 fail`. Both are green and both are honest; the difference is a check that stopped reporting `PASS` and started reporting something else. Diffing the two pass **lists** found it in seconds: `cap docs/epic/EPIC-004-conformance.md (190 <= 200)` had vanished, because that task's own edit took the file to 201 lines and the check had moved to `OVER-CAP (soft)` — a report line, correctly not a failure. Nothing was wrong; the point is that **nothing in the verdict said anything had changed**, and a soft-cap breach is exactly the class of finding that accumulates quietly for sprints (see L-106, where a cap check printed three soft breaches on every run while the governance review reported clean). **The count is the cheap second number a gate already gives you for free.** A run that adds coverage should raise it; a run that changes nothing should hold it; any other movement is a question. This is L-108's cross-check applied to the gate itself rather than to a query inside it, and it costs one `comm` between two saved outputs.
- seen: Sprint-076 (T4, 163→162 with 0 fail throughout; the epic crossing its 200 soft cap)
- count: 1
- promoted: no
- related: L-120 (read the verdict the gate prints, not the exit code it returns) · L-106 (a soft breach reported on every run that no review consumed) · L-108 (the disagreeing second number)

---

## L-144 [tags: tooling] [status: promoted]: **When a check is slow, the dominant term is usually the number of PROCESSES it starts, not the amount of work it does — so the fix is to walk once and decide in one pass.** SPRINT-076 T3 added a rule that ran a full `find` per spec row whose canonical path was absent. Against a **four-file** fixture directory every one of ~31 rows is absent, so a single engine run walked the tree 31 times: **29 seconds, against ~1 second before**. The gate invokes the engine ~50 times across its harnesses, so it went from ~4 minutes to over ten and two runs were killed before printing a tally. Caching the walk fixed only half of it (29s → 18s) because the per-row test still spent a subshell plus two greps — **~124 process spawns to examine four files**. Rewriting it as one `awk` pass over (rows × cached file list), with existence tested as *membership in the list* rather than a `stat` per row, took it to 9.6s. **The diagnostic that mattered was timing each rule family in isolation against a tiny input**: `S1` 808ms · `S3` 912ms · `S4` 1,396ms · **`S2` 11,253ms**. One family held 55% of the cost, and a tiny input is what makes that visible — on a large repo the real work masks the overhead. Second sighting of the identical shape (SPRINT-075's ownership family spawned ~2,800 awk processes and was fixed the same way), which is what makes it a rule rather than an anecdote.
- seen: Sprint-075 (ownership family, ~2,800 awk processes) · Sprint-076 (T3/T5, a `find` per spec row; gate stopped finishing) · Sprint-078 (T2, tier rank resolved per row in a shell loop; 13s → 18s, gate past ten minutes — the THIRD sighting, and the first AFTER promotion) · **Sprint-084 T1 ×2, the FIFTH and SIXTH** (`gen-index.sh` at 523 spawns; `qa-check.sh` §4 at ~700–850 — together 448s of a ~900s run that never finished, cured to 25.5s by walking once per file. The tiny-input isolation put the bare process-creation floor at **21.1ms** against 110–260ms at real scale, which is what proved the mechanism was spawn count rather than workload). Bumped at SPRINT-085's promote governance review, not at SPRINT-084's close, which recorded the correction in the sprint log and INDEX but never updated this entry — the ledger is the SSOT and a count living only in a sprint record is not one (L-151, on this file)
- count: 5
- promoted: yes → TECH-DEBT.md TD-066 — **and it recurred anyway (Sprint-078).** The rule is prose beside the code it governs; what is missing is a measurement, not a placement → L-147
- **§11 collapse deliberately NOT applied — ruled at SPRINT-079's promote, recorded so the next promote does not re-flag it.** §11 collapses a promoted entry to a pointer because the durable rule is the record. That holds only while the rule *works*; this one has a third sighting **after** promotion, and the body is the evidence L-147 cites for *"when a promoted rule keeps recurring, the placement is not the problem — the absence of a measurement is."* Collapsing strands that. **Re-collapse when** a measurement guards the engine's cost (TD-071's subject) — at that point the recurrence has a durable home and the body is a breadcrumb again. Note for `S11.LEARNINGS` (TASK-250): this entry is a live, real-input instance of `promoted-learning-not-collapsed` in our own tree, so G2 rules whether the check reads an exception marker or whether the reference implementation carries one named finding on purpose (L-007). **Re-ruled at SPRINT-085's promote: still NOT due.** SPRINT-084 T1 shipped `qa-budget-check.sh`, which guards the **gate's total wall-clock budget** — not the **engine's per-rule-family cost scaling**, which is what TD-071 and this condition actually name. Close, and not the same subject. `TASK-279` measures that directly; the collapse becomes due when it lands, and this note exists so the next promote re-reads the condition rather than the calendar.
- related: TD-066 (the standing row for this engine's cost) · L-108 (measure, then act on the number) · L-147 (why a promoted rule keeps recurring: nothing measures it)

---

## L-143 [tags: process] [status: promoted]: → promoted: .claude/CLAUDE.md § Behavioral Guidelines + CONTEXT.md § Gates
- seen: 2026-10-24 (SPRINT-138, two **failures**: a probe used a full SHA typed from memory, so its 'Not a valid object name' proved
  nothing until the SHA was derived; and a log entry was committed citing a placeholder SHA whose `sed` substitution had silently missed a
  wrapped line, corrected by an appended entry.)

---

## L-142 [tags: tooling] [status: promoted]: → promoted: .claude/CLAUDE.md § Anti-Patterns (the must-FAIL bullet)

---

## L-141 [tags: tooling] [status: active]: **A tool's own coverage gaps must not enter the verdict it renders on someone else — otherwise the report is about the tool, wearing the subject's name.** SPRINT-075 T3 ran the conformance engine against `acme-widget`, a four-file repo built from nothing. It returned **58 FAIL lines** under `level: none -- Structural not yet reached. 41 finding(s) prevent it`. The repository had **two** defects. The other 56 were `rule-unimplemented` — rules the spec states and the engine has not been taught yet — and they were being reported as FAIL, counted into the level arithmetic, and folded into the exit code. Three things follow, and each is worse than the last: the headline number was 20× the truth; the *level* was not a property of the tree at all, since it would rise when **we** shipped a checker and fall when the spec gained a rule; and the epic's headline claim — *an adopter gets a named answer* — was being satisfied by a report that was 96% our roadmap. The fix is not to hide the gaps (that is L-058's silent skip, and it was never the alternative): a gap gets its **own verdict class**, is named on every report exactly as before, and is reported on a **separate coverage axis** that says what the engine can and cannot see. The level then answers only for what was actually checked. **The general shape: when a tool reports on a subject, every line it emits is a claim about one of two things — the subject, or itself — and a report that does not separate them lets the tool's incompleteness masquerade as the subject's non-compliance.** This is not caught by review, because each individual line was true and correctly worded; it is caught by running the tool on something you know the answer for and noticing the answer is wrong. Distinct from L-058 (a guard that never fires) and L-138 (a caveat that fires too readily): here the guard fires correctly and is *attributed* to the wrong party.
- seen: Sprint-075 (T3, 56 engine gaps counted against a stranger's 2 real findings)
- count: 1
- promoted: no
- related: L-058 (why the gaps are still named, every time) · L-138 (signal-to-noise of a warning) · L-015 · L-016 (verify on the consumer path, not on our own dogfooding) · ADR-027 (whose exit-code sentence this overturned the same day)

---

## L-140 [tags: tooling] [status: active]: **An exclusion is dangerous when it matches more than its reason covers — and that failure is green, so nothing in the diff shows it.** SPRINT-075 T6 implemented §3's stated exception for the repo-root README (the front-door carries a footer line instead of a YAML header) as the glob `*/README.md`. The reason was right; the glob was wider than the reason. It excluded **every** README at any depth, silently dropping `docs/strategy/adlc/README.md` — a nested doc with no ownership header, which the rule existed to report. The fixture suite was 10-for-10 green, the report read clean, and code review shows nothing wrong: the line implements the sentence above it. What caught it was an **independent census of the same tree disagreeing by exactly one** — 14 findings from the checker against 15 from a hand-rolled count. **The tell is that an exclusion list's usual failure mode is inverted.** The entry you *forget* to exclude produces a false positive: loud, annoying, fixed within the hour. The entry that matches too broadly produces a false negative: silent, permanent, and indistinguishable from correct behaviour in every artifact a reviewer looks at. So when writing an exclusion, state its reason in words first, then ask whether the pattern can match anything the reason does not cover — and scope it to the narrowest expression of that reason (`README.md` at the root, not `*/README.md`). **Retain the over-matched case as a fixture** rather than treating it as a fixed bug; it is the only thing standing between the next refactor and the same silence.
- seen: Sprint-075 (T6, `*/README.md` swallowing a nested doc; caught by a 14-vs-15 census disagreement)
- count: 1
- promoted: no
- related: L-058 (the guard whose failure mode is silence) · L-108 (match by shape, and the cross-check that catches it) · L-137 (the seeded break that turned this into a retained case)

---

## L-139 [tags: tooling] [status: active]: **Reproducing a message verbatim is evidence about the message, never about the verdict it carries — a migration that string-compares its findings cannot see a flipped label.** SPRINT-075 T4 moved §9's `gates_signed` rules off a standalone checker into the engine. The published contract was the finding *names*, so correctness was proven the obvious way: restore the deleted checker from git, run both against all five fixture cases, `diff` per case — **IDENTICAL ×5**. It was, and the migration was still wrong. A sprint with **no `gates_signed:` field** was rendering as `PASS … NOT SIGNED (no gates_signed: field)` and reaching `level: Attested` — the precise failure §9 exists to forbid, since §9 states the rule as *"field absent ⇒ NOT SIGNED, never approval"*. Root cause sat in the driver, not the assertion: it inferred **passed** from **did not fail**, collapsing three outcomes into two, so an assertion that legitimately emits only a note was counted as a pass. All five fixtures asserted finding **text**; none asserted the verdict **label**. **The string-compare that proved the migration correct is precisely the check that cannot see what the migration broke** — it was comparing the half of the line that was right. **The rule: when a line carries both a payload and a verdict, they are two contracts, and a migration needs a case per contract.** A sixth fixture was *added, not swapped in* (`absent-is-not-labelled-a-pass`), asserting the label and the level line rather than the text. Generalises past migrations: any refactor verified by comparing output against a preserved reference inherits the reference's blind spots, so ask what the comparison *does not* cover before trusting an identical diff.
- seen: Sprint-075 (T4, five green fixtures over an unsigned sprint rendered `PASS`)
- count: 1
- promoted: no
- related: L-103 (assert on output, not on status — this is its sibling one level in: assert on *which part* of the output) · L-099 (why `gates_signed:` exists at all) · L-058 · TD-012

---

## L-138 [tags: tooling] [status: active]: **A caveat that fires on nearly every input is read as furniture — scope a warning to the cases where the weaker rule was actually applied.** SPRINT-074 T3 replaced the uncommitted-WIP leg's bare `PASS` with a named `SKIP` saying what it had *not* checked. The first version counted the raw dirty list, so any tree holding a single *excluded* uncommitted file — an agent worktree, close-time bookkeeping — collected a caveat about a weaker check that had never run on anything. Four existing exclusion fixtures went red and said so. The count now runs **after** exclusions, so the SKIP appears exactly when the union rule was actually applied to a file. The general shape: a warning's value is its *signal-to-noise*, and a warning attached to the trigger's raw population rather than to the population it actually affected trends toward always-on, at which point readers learn to skip the line — which is the same silent-pass the warning was introduced to remove, now wearing a caveat. **When adding a caveat, ask what fraction of ordinary runs will carry it; if the answer is "most", it is scoped to the wrong set.** Distinct from L-058 (a check that never fires) — this is a check that fires *too* readily and is therefore stopped being read.
- seen: Sprint-074 (T3, the WIP SKIP counting the raw dirty list before exclusions)
- count: 1
- promoted: no
- related: L-058 (the opposite failure — a guard that never fires) · L-103 (asserting on output rather than status) · TD-037 (the row this cure closed)

---

## L-137 [tags: tooling] [status: promoted]: a fixture suite that passes on its first run has not been shown to discriminate — seed the design you rejected and confirm exactly the discriminating cases fail.
- **L-137 → promoted: `.claude/CLAUDE.md` § Anti-Patterns (the spec-only/must-FAIL bullet)** — the durable rule is the record now (§11 collapse, SPRINT-076 promote). Body: git. Seen Sprint-074 · Sprint-075 (**count 2**). Placed there rather than in a skill red-flag because the failure reaches every flow that writes a fixture or a checker — `/tdd`, `/diagnose`, `/orchestrator`'s review pass and close-time harness work — and no single skill file is read by all four. The count-2 sighting added the half the first one lacked: **verify the seeded break actually landed.** Three patches whose `sed` never matched reported the suite green, and a green run behind a patch that never applied is not evidence; a timeout also left a seeded break in a shipped file, caught only by a checked hash on restore. Matcher: the seeding pass itself, which now emits `SEED-ERROR` instead of a pass when the patch is a no-op.
---

## L-136 [tags: process] [status: promoted]: a structural claim about another document is a query result too — re-open the document before freezing a Plan against what it supposedly contains.
- **L-136 → promoted: `.claude/CLAUDE.md` § Behavioral Guidelines, the cross-check clause** (§11 collapse, SPRINT-076 promote; promoted at SPRINT-075 promote as L-130's second grain). Body: git. Seen Sprint-074 (**count 1** — promoted below the count-2 bar deliberately, because it and L-130 are one failure and splitting them across two homes would reproduce the gap that let it through). The premise *"the checker reads §14's tables"* was copied through `TODO.md`, a sprint header and a DoD; §14 is the legend and holds no per-rule table. Fired again at SPRINT-075, twice, and both times the cross-check caught it: an ADR's "12 checkers" (really 11) and a "nine rules are checked" claim already written into four artifacts (really six). **Fired a fourth time at SPRINT-081 T1, against a THIRD kind of artifact — a *checker's scope*.** The DoD read *"Verify: `sh scripts/lib/check-doc-caps.sh` still PASSes each"* for three `docs/qa/` files; that checker derives its caps from §2's table and §2 states no cap for `docs/qa/`, so it can neither pass nor fail them. The criterion was **unreachable, not failed** — and the checker ran green (`66 PASS, 0 FAIL`) while saying nothing whatever about its named subject, which is the L-156 shape arriving through a frozen criterion. Three grains now: a **figure** (Sprint-071), a **document's contents** (Sprint-074), a **checker's scope** (Sprint-081). The common factor is not the artifact kind but the moment: each was written while *planning*, which never feels like querying. **Fired a fifth time at SPRINT-136 G2 (T2), a document's contents again:** TASK-475's frozen grammar allowed only `soft` or `hard` after the cap, and the live §2 cell for `flows/<slug>.md` reads `100 each`. The builder check read all 67 Cap cells and caught it before the build; an owner-ruled scope-change admitted `each`.
---

## L-135 [tags: process] [status: active]: **A category you expected to be large that comes out empty is itself the finding — and only counting reveals it, because an uncounted expectation reads as satisfied.** SPRINT-073 T3 dispositioned every mechanically-checkable rule as `build` or `scope-out`, with `scope-out` carrying three reasons. Reason (c) — *mechanical in principle, but the check is not worth its false-positive rate* — was the one I expected to absorb the bulk: §12's content categories (contracts, financials, PII, meeting notes) all have obvious filename heuristics and equally obvious false-positive problems, and a first draft listed nine rules under it. Counted, reason (c) contains **zero** checkable rules. Every candidate was already marked **`judgment-only`** in the classification and had therefore never been in the checkable set at all — they needed no disposition, because a rule nobody can check mechanically is not uncovered work. The draft's nine would have been **double-counted as scoped-out work**, inflating the "decided" column with rules that were never open, and the error is invisible from inside: a bucket with plausible members in it looks finished whether or not those members belong. What makes this general is the asymmetry — an over-full bucket announces itself when the totals fail to reconcile, while an *expectation* that a bucket will be full is never checked against anything, so the members get written in from memory and the bucket is declared done. The rule: **when partitioning a set, count each partition against the set rather than filling it from expectation — and treat an empty partition as a result to explain, not an error to correct.** Sibling to the cross-check family, applied to set membership rather than to a query: here the disagreeing second number was `comm` of the checkable set against the union of the partitions.
- seen: Sprint-073 (T3, `scope-out` reason (c) — nine expected, zero actual)
- count: 1
- promoted: no
- **Sighting, SPRINT-083 T3.** A `sed` seed whose pattern did not match left the target untouched; the suite reported **31 pass / 0 fail** — indistinguishable from a discriminating suite. The `cmp` landed-check caught it, and without that it would have been recorded as a successful discrimination proof.
- related: L-134 (the same sprint's other counting failure, one level up) · L-105 · L-108 (the cross-check family) · L-133 (a census whose unit was wrong)

---

## L-134 [tags: process] [status: active]: **A derived artifact whose total cannot be reproduced from its own parts is not carrying a rounding error — the derivation is the defect, and freezing it turns the number into a denominator.** SPRINT-072 froze `conformance-baseline.md` as the artifact EPIC-004's engine would be designed against. SPRINT-073 T1's first act was the re-derivation its own DoD demanded, and the baseline did not reconcile **with itself**: § Coverage by section stated **96** rules, its `rules` column summed to **99**, and its four bucket columns summed to **98** — three figures in one table, computed mechanically rather than by eye. Tracing to the four source inventories moved the disagreement rather than settling it: one said *"Rules identified: 39"* above a list summing to 40, another wrote *"§4 5"* beside its own six-row §4 table, and reading §4 in the spec found a seventh rule none of them listed. The stated 96 was not *wrong* so much as **unreproducible** — it could be reached, but only by a path nobody had written down. What makes this worth a rule beyond ordinary arithmetic hygiene is what a frozen total becomes: 96 was simultaneously the epic's completeness test, the next task's disposition denominator, and the figure a future conformance report would quote. Every consumer inherits it, none re-derives it, and the error compounds silently at each hop — the fix was not to recount but to make the **spec** authoritative and let the derived inventory be the thing that is wrong. The rule: **before freezing an artifact others will build on, reconcile its totals against its own parts and publish the reconciliation** — a total that agrees with nothing but itself is a claim, and the moment it is frozen it stops being checkable by the people who most need it to be true. Distinct from L-130 (a figure entering a frozen artifact needs a second query at authoring time): this is the *inverse* case — the figure was measured, the measurement was internally inconsistent, and freezing is what made the inconsistency load-bearing.
- seen: Sprint-073 (T1, the baseline's 96 vs 99 vs 98 — halted the task and forced an owner ruling)
- count: 1
- promoted: no
- related: L-130 (authoring-time sibling) · L-097 (remembered vs measured) · L-088 (a criterion that went stale) · L-135

---

## L-133 [tags: process] [status: active]: **A census by line shape over a structured document is wrong in both directions at once, and the two errors hide each other.** SPRINT-072's promote counted the spec's normative surface by matching three line shapes — table rows, bold-lead statements, bold bullets — and got **156 gross candidates**, recorded as an upper bound in A1. It was not an upper bound; it was wrong twice. **Too high:** a §2 table row is not a rule, it is a *parameter set* — one row carries `File` and `Cap` (Structural/mechanical), `Create ←` and `Update ←` (Gated/judgment-only), `Reader` (data) and `Tier` (judgment), so §2's 37 rows resolve into **6 rule families**, not 37 rules. **Too low:** three line shapes were invisible to every pattern — `- [ ]` checklist items (8), numbered items (6), and fenced blocks, the sharpest being §3, whose *entire* normative content is a ```yaml schema counted by nothing, so §3 registered as "2 candidates" when both were mere exceptions to the rule the census never saw. Corrected gross census: **170**. The dangerous property is that the errors are opposite-signed: a total inflated by row-splitting and deflated by invisible shapes lands somewhere plausible, and plausibility is the only signal a single count offers. Neither error was found by re-counting the same way; each was found by *reading the section* and noticing a constraint with no candidate behind it. Distinct from L-108 (anchor a matcher by shape, not substring — about false positives from prose) and from L-130 (a figure entering a frozen artifact needs a second query): both assume the unit being counted is the right unit. The rule: **before counting instances of a thing in a structured document, state what one instance *is* and find one the pattern cannot see.** A census whose unit is a line is measuring the document's typography, not its content.
- seen: Sprint-072 (A1's 156 vs the corrected 170, and 37 rows vs 6 families — three re-derivations, three corrections)
- count: 1
- promoted: no
- related: L-130 (the figure-in-a-frozen-artifact rule this slips past) · L-108 · L-105 (the cross-check family) · L-097

---

## L-132 [tags: tooling] [status: active]: **The tidy remedy for a gate finding can resolve the *report* by leaving the checker's reach — probe any structural remedy against the checker before adopting it.** SPRINT-072's G2 predicted a soft-cap breach: four tasks all declared `docs/research/conformance-inventory.md`, and ~156 classified rules rendered as a table will not fit §2's 130-line soft cap. §6's cap-hit rule says split into a tree, so `docs/research/conformance-inventory/` is the reflex — obviously correct, sanctioned by the standard's own text. It was probed rather than assumed: a throwaway file at `docs/research/_captest/probe.md` produced **zero** rows from `check-doc-caps.sh`, because the checker expands §2's `research/<slug>.md` into a **non-recursive** glob. The remedy would have "resolved" the breach by moving the artifact somewhere the cap check cannot see, in the sprint whose entire subject is checker coverage. What makes this generalisable is that the reflex was not sloppy — it was the standard's prescribed response, applied to a checker that implements a *different* section's glob, and no rule connects the two. A remedy is judged by what the checker says about the result, never by whether it follows the prescription. The rule: when a finding is answered by moving, renaming or restructuring an artifact, **re-run the checker against the proposed shape before committing to it** — a probe costs one throwaway file, and the failure it prevents is a green gate bought by hiding, which is the silent false negative L-058 exists to prevent. Corollary: a checker that derives its file set from a spec table inherits that table's glob semantics, and nothing warns you which sections' rules those semantics honour. → **TD-061** (the `docs/research/` subdirectory hole itself).
- seen: Sprint-072 (G2, the conformance-inventory split — probed before adopting)
- count: 1
- promoted: no
- related: L-058 (the false-negative bar) · L-131 (the sibling failure — the *other* wrong answer to the same cap breach) · L-126 (one declaration, two consumers, different matching semantics)

---

## L-131 [tags: process] [status: active]: **A cap breach answered with an edit is a squeeze, and the second trim toward the limit is the tell — because each trim is individually indistinguishable from editing.** SPRINT-072 T2's artifact came out at 140 lines against a 130 soft cap. I trimmed it. Then trimmed it again. Then compressed a correct-but-verbose reconciliation into a shorter one. `spec/STANDARD.md` §2's growth rule says, in as many words, *cap-hit → split, never squeeze*, and §7 lists squeezing as a named anti-pattern — **and T2's job was classifying §7**. The rule was not merely loaded in context; it was the text on screen being read for another purpose. It fired on the third trim, and from noticing the *shape of the sequence* rather than from recalling the rule. That is the mechanism worth keeping: no individual trim is a violation, and nothing observes a sequence. Each edit passes every test an editor applies to itself — it is shorter, it is still correct, it reads better — so the guard never engages, while the cumulative effect is exactly the one the rule forbids, and the information deleted is unrecoverable in a way an over-cap file is not. The correction was to do what the standard says: split §12 out to its own top-level file (125 + 29, both PASS, zero OVER-CAP repo-wide), at the top level so the checker still sees it (L-132 is why that qualifier matters). The rule: **the moment you edit a file *for length*, stop and ask whether it splits** — and treat a second length-motivated edit on the same file as a decision already made wrongly. Distinct from an ordinary tightening pass: the tell is not that the text got shorter, it is that the *cap* is the reason.
- seen: Sprint-072 (T2, three trims before recognition — while classifying the section that names the anti-pattern)
- count: 1
- promoted: no
- related: L-132 (the other wrong answer to the same breach) · L-121 (a rule violated by the phase that owns it) · ADR-015 (a soft cap reports and cannot be grandfathered — the pressure that makes trimming feel reasonable)

---

## L-130 [tags: process] [status: promoted]: a value written into a frozen artifact is a query result — an assumption, a DoD or an acceptance threshold earns the same cross-check as a live search, once when written and again at execution.
- **L-130 → promoted: `.claude/CLAUDE.md` § Behavioral Guidelines, the cross-check clause** (§11 collapse, SPRINT-076 promote; promoted at SPRINT-075 promote). Body: git. Seen Sprint-071 · Sprint-074 (**count 2**); later sighting SPRINT-166 (TASK-618 box 4 froze "workdoo is git-less" from memory; it has a `.git`; reworded by scope-change) · SPRINT-126 (a frozen DoD named example row `P2b`, never checked against the real roadmap's row tokens — reworded by scope-change). Both grains are named in the durable rule: a **figure** (`~121` sites frozen into an assumption where the real count was 39, making the DoD unsatisfiable the moment it froze) and a **structural claim about another document** (L-136's grain). The clause exists because *authoring* feels like planning rather than querying, so the guard does not fire on its own.
---
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-230: SPRINT-115, SPRINT-114)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-204: SPRINT-101)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-201: SPRINT-100)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-198: SPRINT-098, SPRINT-099, SPRINT-109, SPRINT-120; its count 4)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-195: SPRINT-098)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-206: SPRINT-103)
- seen: 2026-10-10 (SPRINT-121 close: the promote doc-aging line was asserted from memory and missed the TASK-327 store prune; S11.BACKLOG found it)
- seen: 2026-10-11 (SPRINT-122 close: TD-248 was filed on a single-file direct run of layers-observed before cross-checking the gate's own all-sprints call, which skips sibling sprints; narrowed the same day)
- seen: 2026-10-12 (SPRINT-124 T3: the ADR-053 draft carried "941 commits" with no source; re-derived before it froze, 61 of 1,077 (5.7%), and the unreproducible share cited to its ruling)
- seen: 2026-10-12 (SPRINT-124 T2: Git Bash `grep -c` on CR read 0 for a CRLF working copy; a Python count (2,825 CRLF) disagreed and was right, before a ledger edit mixed line endings)
- seen: 2026-11-08 (SPRINT-168 T2 G2: "no gate leg inventories scripts/" was claimed after grepping only qa-check.sh; `evals/run-emitter-column-fixtures.ts` scans scripts/ and FAILed the new script at the first close gate. One selector, one file, no second query that varied it)
- count: +14 (SPRINT-121 T4 fold of family A +9; SPRINT-121 close +1 sighting; base count is narrated above; SPRINT-122 close +1; SPRINT-124 close +2; SPRINT-168 close +1)

## L-129 [tags: docs] [status: active]: **A cross-reference is an assertion about content you do not own, and it reads as correct until someone opens the target.** SPRINT-070 added `spec/STANDARD.md` §13 and, describing how the attestation trailer relates to the existing sprint-level record, wrote that `gates_signed:` lives "in the sprint file — **§9**". §9's frontmatter list read `status · plan_commit · close_commit`. The field was never defined there, or anywhere else in the spec — both of its occurrences were inside §13 itself, one of them being the dangling pointer. It survived authoring, review, a green gate and a full sprint, and was found only when SPRINT-071 T3 audited the spec **as a reader with no `skills/` access**: every other reading path finds `gates_signed:` documented in `lean-doc-generator/SKILL.md` or `night-run.md` and never notices the spec is silent. The mechanism is that a reference is written from the *source* side, where the author knows what they mean, and its correctness lives entirely on the *target* side, which nobody opens because the reference reads fluently. This is L-020's shape (shipping a capability without wiring it) applied to prose, and L-057's (the report is not the artifact) applied to a pointer: the citation is not the content. The rule: **when you write a reference to a section, file or field, open the target and confirm it contains what the reference claims — at the moment you write it, not at review.** A `see §N` is a claim, and an unverified claim about your own document is the one nobody thinks to doubt. → **TD-060** (nothing mechanically checks that a spec-internal cross-reference resolves).
- seen: Sprint-071 (§13 → §9 for `gates_signed:`, dangling one full sprint through a green gate)
- count: 1
- promoted: no
- **Sighting, SPRINT-083 T4.** A DoD froze V3's four-mark `RuleMark` where the spec defines six — and did so *beside its own instruction* to check the spec rather than V3's summary. That variant is filed as **L-162**: not a value that went unqueried, but one written next to the promise to query it.
- related: L-020 (shipped-not-wired) · L-057 (the report is not the artifact) · L-016 (verify on the consumer path) · TD-060

---

## L-128 [tags: tooling] [status: active]: **A subagent worktree that finishes without changes is deleted with its branch the moment it returns — anything you want to know about it must be captured from inside it, while it lives.** SPRINT-070 T2's DoD required a real dispatched worktree with its base recorded, and the plan was the obvious one: spawn the agent, read its report, then run the new worktree-base guard against the worktree. By the time the report arrived there was nothing to point the guard at — `git worktree list` showed only the main checkout and the agent's branch ref no longer resolved. Clean worktrees are swept automatically on return, branch included. The perverse part is the selection effect: a **read-only measurement agent leaves no changes by construction**, so the very dispatches you run *in order to observe something* are the ones guaranteed to be gone before you can observe it, while a messy build survives long enough to inspect. The task was rescued only because the brief happened to ask the agent to run `git rev-parse HEAD` itself. The rule: put the measurement in the agent's brief and run any post-hoc check while the agent is still live; never plan to inspect a worktree after its report. This is L-057's family (the report is not the artifact) with the sign flipped — here the artifact is destroyed by design, so the report is the only thing that ever existed, and treating it as second-best evidence loses the observation entirely. Encoded in `dispatch.md` § Worktree dispatch protocol.
- seen: Sprint-070 (T2's DoD-2 demonstration; worktree and branch both gone at report time)
- count: 1
- promoted: no
- related: L-057 (the report is not the artifact — this is its inverse) · TD-054 (the defect being demonstrated) · L-043 (worktree state-op safety)

---

## L-127 [tags: process] [status: active]: **An aging re-review that only re-asks its question will re-park it forever — search the repo's own answered record before parking anything for want of evidence.** TD-054 was filed at SPRINT-063 asking *why* a dispatched worktree branched from a stale sha, and forbade writing the guard until the cause was understood (L-091). It was re-reviewed three times across six sprints, and each review restated the question, noted the vehicle was absent, and re-parked it. The answer was in the repository the entire time, in two places: **L-046** (SPRINT-026, `status: active`) states the mechanism verbatim — agent worktrees fork from the remote default branch unless `worktree.baseRef` is `"head"` — and `dispatch.md`'s own base-ref caveat repeats it, **inside the very file the eventual fix was promoted to edit**. Six sprints of a "held, mechanism unknown" row, one `grep baseRef` from closure. The cost was not the delay: SPRINT-069 paid a merge conflict, a task forced inline, and union-verification on every merge, all attributed to an unknown cause that was documented 37 sprints earlier. L-094 already says to name the *class of fact* that would close a deferred question; it does not say to check whether that fact is already written down, and a question whose class is "a documented behaviour" is closed by **reading**, not by waiting. The rule: an aging re-review's first action is a search of the ledger and the docs the row itself cites — a row may only be re-parked after that search comes back empty, and the search is recorded in the re-review so the next reviewer does not repeat it. Distinct from a retrieval failure mid-task: here the rule was never loaded because nobody looked, rather than loaded and not fired.
- seen: Sprint-070 (TD-054 closed by reading L-046; three prior re-reviews re-asked instead)
- count: 1
- promoted: no
- related: L-094 (name the class of fact — this is its missing second half) · L-091 (no guard before the cause) · L-046 (the answer that was already there) · L-021 (the same mechanism's stale-copy sibling)

---

## L-126 [tags: tooling] [status: active]: **One declaration, two consumers, different matching semantics — it passes the gate that runs first and fails the ones that run last.** SPRINT-069 T3 declared directory-glob `Layers:` (`docs/` · `skills/` · `evals/` · `scripts/lib/`) deliberately, because a citation sweep's file set is re-derived at execution and a path list written at promote goes stale. The **pre-dispatch preflight** reads those globs correctly and computed a sound ownership map from them — it resolves `docs/` against `docs/adr/` and reports `shared-file-owned-transitive`. The **two Layers checkers** match by explicit path or token identity and cannot: `evals/` does not satisfy a DoD naming `run-doc-caps-fixtures.sh`, and a glob never satisfies attribution for a specific changed file. So the same declaration is valid to the gate that runs *before* dispatch and invalid to the two that run *after* it, and nothing on either side says so. The tell is a task needing repeated `Layers:` corrections while its declaration was never wrong in the ordinary sense — four on T3 in one sprint, each one a checker discovering a different unlisted path. Distinct from L-100 (a `Layers:` is a live declaration, expected to be corrected as implementation invents files): here the *files were known*, and the correction was forced by a matcher's semantics rather than by discovery. The rule: when one field feeds more than one checker, the field's contract is the **intersection** of what all of them accept — and if that intersection is undocumented, the author discovers it one FAIL at a time. → **TD-057**.
- seen: Sprint-069 (×4 on one task: `AGENTS.md` · `scripts/qa-check.sh` · three root files by attribution · a basename token)
- count: 1
- promoted: no
- related: L-100 (the discovery case this is NOT) · TD-048 (its token-spelling half) · L-108 (match by shape, not substring)

---

## L-125 [tags: edit-safety] [status: active]: **A self-describing corpus is unsafe to edit by token — some of its sentences are assertions about the past that stay true only if left alone.** SPRINT-069 T3 swept 86 sites renaming the standard's pre-extraction document name, with the sweepable set correctly filtered for everything the repo *freezes* by rule (append-only ADRs, past LEARNINGS entries, `superseded` research, TD rows, the frozen Plan and its Log). Two files still came out false. `docs/research/platform-readiness-audit.md` is `status: current` and freely editable, and its F3 finding *records the pre-move state* — the sweep turned it into `skills/lean-doc-generator/references/STANDARD.md — 450 lines`, a path that has never existed at any point in this repo's history. `docs/research/logs/qa-gate-timing.md` is append-only by its §2 row, a class the filter simply missed. **Neither was caught by the reconciliation**, which was green before and after and would have stayed green: totals reconcile whether a replacement is true or false. Reading the diff caught them. The rule: a sweep's exclusion filter needs a **"describes history"** axis alongside its "frozen by rule" axis — a live, editable, currently-correct document can still contain sentences whose truth depends on the old token, and those are invisible to any count. L-108 says a *matcher* over a self-describing corpus must be anchored by shape because the corpus contains prose about its own formats; this is the same property one level up, applied to *editing*: the corpus also contains prose about its own history. Every mechanical rewrite over a documentation corpus is therefore reviewed by diff, never by totals.
- seen: Sprint-069 (×2 within the sprint — a live audit's historical finding, an append-only measurement log)
- count: 1
- promoted: no
- related: L-108 (the matcher-side sibling) · L-009 (re-read the structure after a structure-adjacent edit) · L-118 (a reconciling count proves coverage, never correctness)

---

## L-124 [tags: process] [status: active]: **A contract rename's census enumerates producers, not only asserters and docs.** TD-055's ruling scoped the `complete` → `run-complete` rename to the checker, its fixtures, and the template — the shape's *asserter* and its *documentation* — and the event's live **writer** (`scripts/night-run.sh:120`, ADR-016's launcher wrapper) sat outside all three. The ruling, the builder's in-boundary pass, and the coordinator's pre-dispatch grep (which covered `skills/` and the procedure docs, never `scripts/`) all missed it; the builder's boundary-respecting *flag* caught it, and merging without the fix would have left the rollup gate silently dark on every real completed run — the L-058 false-negative wearing a rename. Same sprint, same shape at smaller scale: the sprint's own Execution Log, instantiated from the template *before* the rename landed, carried the pre-rename taxonomy until review caught it. The rule: renaming a machine-read token starts from a repo-wide census of **who writes it, who reads it, who documents it, and what was instantiated from any of those** — L-123 names birth ("shape and checker born together"); this is its rename corollary, and the missing party is usually the writer.
- seen: Sprint-068 (×2 within the sprint — the live writer and the instantiated-from-template log)
- count: 1
- promoted: no
- related: L-123 (birth-time sibling) · L-108 (anchor the census greps to the delimited field) · L-058 (what the miss would have cost)

---

## L-123 [tags: process] [status: active]: **A machine-asserted shape and its checker are born together, or not at all.** SPRINT-067's two revise firings were mirror images of one defect. T1 shipped a checker asserting `^owner-ruling:` against a format **no procedure documented** — an undocumented assertion, a false-positive trap on correct behaviour the day the checker is wired in. T2 shipped prose referencing a "per-criterion analogue" shape **no checker asserts** — an unasserted definition, a contract with no control (TD-052's trap). One rule covers both directions: when text defines a grep-able shape, the same change names the checker that asserts it; when a checker asserts a shape, the same change names the procedure that documents it. Either half alone is a defect, and both halves were caught by the revise loop's comparand-briefed reviewers before commit.
- seen: Sprint-067 (×2 within the sprint — one per direction, one per task)
- count: 1
- promoted: no
- related: L-058 (the named-finding bar) · TD-052 (procedural gates without controls) · L-122 (how both were caught)

---

## L-122 [tags: process] [status: promoted]: brief every dispatched pass with the governing decision as logged — the ruling text is the Spec comparand when one exists.
- **L-122 → promoted: review-scoping.md § Scope every pass** — the durable rule is the record now (§11 collapse, SPRINT-068 promote). Body: git; seen Sprint-066 + Sprint-067 (count 2 — both sightings were dispatched builders drifting from rulings they *carried*, caught only by comparand-briefed reviewers). Matcher: the revise loop — a drift from the quoted ruling is a concrete violation it feeds back.

---

## L-121 [tags: sprint-model] [status: active]: **A DoD box that performs a later phase's work is untickable by construction — and two mutually exclusive branches written as two boxes double-count in every tally.** SPRINT-065 T2's box 3 ("if all four conditions end `[x]`: epic archived → `docs/epic/archive/`") delegated close-phase work to a task: §11 archives an epic only when **every member sprint has closed**, and the sprint running T2 was itself a member — so no execution of the task, however correct, could ever tick the box. Box 4 was its else-branch, so exactly one of the pair could ever fire while `/prime` and the DoD tally counted both as open work. Surfaced as a `scope-change`, owner-ruled: re-word box 3 to "delegated to `/lean-doc-generator close`", record box 4 antecedent-false, tick both. The promote-time tell: does any box's tick depend on an event that happens **after this sprint's own work**? If yes, it belongs to that event's phase (close · the epic · the next sprint), not in the Plan — and a branch pair belongs as one box with the branch stated, never two.
- seen: Sprint-065
- count: 1
- promoted: no
- related: L-105 (a guard placed in time, not only in text) · L-088 (rule the stale premise, never absorb it) · DOCS_Guide §11 (the member-sprint rule the box contradicted)

---

## L-120 [tags: tooling] [status: promoted]: one command per call — when a check gates an action they are two tool calls, because a single call makes the check advisory by construction.
- **L-120 → promoted: `.claude/CLAUDE.md` § Anti-Patterns edit-safety (c)** — the durable rule is the record now (§11 collapse, SPRINT-073 close). Body: git. Seen Sprint-064 + Sprint-073 (**count 2**). Both sightings were a gate and a commit in one shell line, and the second is the instructive one: (c) *already* contained the sentence "a gate piped into a formatter returns the formatter status", loaded and correct, and it did not fire — because writing a pipeline feels like formatting output, not like gating an action. The promotion therefore adds the **action** form (two calls, read the exit code) rather than restating the caution. Matcher: the gate itself — a commit made on a red gate is a concrete violation the next run surfaces. **Sprint-074 (×3) — a new reporter channel, not a new rule:** a *background-task completion notification* reported `exit code 0` for a run whose artifact read `QA-CHECK: 154 pass, 1 fail / QA_EXIT=1`, twice in one sprint. The status belonged to the wrapper (`cmd > log; echo EXIT=$? >> log`), whose final `echo` always succeeds. The promoted rule held — every verdict this sprint was read from the output file — so this is recorded as coverage of a fourth channel (pipeline · redirect · commit · **harness notification**) rather than a fresh entry. **Sprint-102 close (×6) — the same fourth channel, assembled by the author while quoting the rule:** a gate launched as `gate > log 2>&1; echo "wrapper-exit=$?"; tail -4 log` was reported by the harness as `exit code 0` while the log read `QA-CHECK: 226 pass, 2 fail` — the status belonged to the trailing `tail`, and the gate itself had exited 1. The verdict was read from the printed line and the conclusion held, so this is **coverage of a known channel, not a miss**; it is recorded because the shape was built in the same session that cited (c) verbatim, which is exactly the entry's own account of why the rule does not fire.
  (no disposition at promotion)
---

## L-119 [tags: process] [status: active]: **A guard can be correctly worded, correctly placed, and structurally unreachable — check what its qualifier is *derived from*, not whether it reads well.** `dispatch.md` already carried the rule SPRINT-064 T3 was promoted to write: *"[a worktree agent] never touches a file the overlap map marks shared — those stay coordinator-owned."* Correct sentence, right file, right audience. It had never fired for the Execution Log, and could not: the overlap map is **derived from each task's `Layers:`**, and sprint infrastructure is written by every task and declared by none, so the map cannot mark it *by construction*. The qualifier "what the map marks shared" silently scoped the protection to files that could be enumerated, while the class needing protection was defined by *not* being enumerable. Reviewing the sentence finds nothing wrong, because nothing is wrong with the sentence. The tell is a rule whose condition is computed from a source that structurally excludes the case — so when writing or reviewing a guard, ask **what populates its condition**, and whether the thing being guarded can ever appear in that population. Distinct from L-099 (a rule written where its reader cannot read it: here the reader read it fine) and from L-105 (a rule evaluated at the wrong moment: here the moment was right). The fix was to split the qualifier into what the map marks *and* a named class it cannot — the same correction L-108's placement needed one level up, which is why both landed in one sprint.
- seen: Sprint-064
- count: 1
- promoted: no
- related: L-099 (a rule its reader cannot read) · L-105 (correct rule, wrong moment) · L-108 (matched by shape, not substring) · L-113 (an enumeration that omits the triggering flow)

---

## L-118 [tags: tooling] [status: active]: **A negative control proves a query fires on the rows it *reaches* — never that it reached them all.** SPRINT-064 T1 audited `docs/LEARNINGS.md` for promoted entries missing their pointer bullet. The query returned zero, and it had been *controlled*: seeding a broken pointer into a scratch copy produced `DETECTED: L-108`, so the query demonstrably fired. It was still wrong. Its inner `while((getline nl)>0)` consumed the next `## L-` header while walking an entry's bullets, so the outer pattern never matched it — the scan examined **20 of 31** entries and, by chance, all twenty were clean. The control passed for the same reason the audit failed: L-108 happened to be one of the twenty reached. **A control establishes sensitivity, not coverage**, and those are different properties — a truncated input set defeats the second while leaving the first intact. What caught it was an *inverse* query whose result had to reconcile: 20 with-pointer + 0 without ≠ 31 total. So the sufficient check is a second query over the same population whose answer must sum, not a seeded positive. Sibling of L-058 (a gate exercised on input that must FAIL) at the next level of rigour: L-058 asks whether the check can fail at all; this asks whether it ran on everything it claimed to.
- seen: Sprint-064
- count: 1
- promoted: no
- related: L-058 (exercise a gate on input that must FAIL) · L-108 (matched by shape, not substring) · L-113 (a broken scan caught only by contradiction) · L-116 (a checker reading state the commit does not contain)

---

## L-117 [tags: docs] [status: active]: **Content that reads as duplication may be carrying a machine-checked contract — find what reads a block before deleting it.** SPRINT-063 T1 ran a diet pass on `CLAUDE.md` and correctly identified `## File Structure` as a hand-maintained codemap duplicating `docs/architecture/overview.md`, which `CONTEXT.md` § Orientation forbids by name. The block was cut, its one unique element (five per-skill `references/` one-liners) moved to `overview.md` first so no signal was lost, and the result looked clean: 80 → 61 lines, all eight sections intact, nothing that a human reader would miss. The gate then failed three times — `skills`, `tmpl-core`, `tmpl-total`: the deleted tree had carried the only copies of three count claims that `check-count-claims.sh` verifies against disk in `CLAUDE.md` specifically. The claims existed in `overview.md` too, but the checker asserts them **per file**, deliberately: its own header records that a claim living in one surface and not another is how "30 templates" survived in `README.md` while the other two surfaces had moved on. The lesson is not "be careful when deleting" — the diet pass was correct and the duplication was real. It is that **a block can be duplication for a reader and a sole source for a checker at the same time**, and those two facts are established by different means: reading the content tells you the first, and only grepping for the block's *consumers* tells you the second. Before removing content that duplicates another surface, search for what reads it — a checker, a fixture, a skill procedure, a generated index. Sibling of L-020 (shipped ≠ wired) inverted: that one catches a capability nothing calls, this catches content something calls being removed as though nothing did.
- seen: Sprint-063
- count: 1
- promoted: no
- related: L-058 (the check that caught it — a gate's worth is the failure it names) · L-020 (wiring, the inverse direction) · L-015 (consumer-facing surface) · ADR-006 (what a cap counts)

---

## L-116 [tags: tooling] [status: active]: **A checker that derives its rule from the working tree cannot see an incomplete commit — the gate goes green describing a state the commit does not contain.** SPRINT-063 T3 raised the research cap to 130 in `DOCS_Guide.md` §2 and taught `check-doc-caps.sh` to exempt frozen verdicts. The commit staged `docs/ scripts/ evals/` by directory glob and silently excluded `skills/`, where `DOCS_Guide.md` lives. `qa-check.sh` then reported **154 pass, 0 fail** — correctly, because `check-doc-caps.sh` *derives* its coverage by parsing §2's table from the file on disk, and on disk the cap was 130. The gate was reading the uncommitted change and grading the working tree, while the commit it was nominally validating carried a 120 cap that would have put `graph-engineering.md` back in breach. This is L-057's family (a command's self-report is evidence about the reporter) with a specific and non-obvious mechanism: **the more a checker derives from the repo's own documents rather than hard-coding rules, the less it can distinguish committed state from working state** — and derivation is otherwise the thing that makes these checkers good (TD-041 exists because hand-listed coverage drifted). Two habits, cheap: read `git diff --cached --name-only` before committing rather than trusting the glob that produced it, and treat a green gate as a statement about the working tree unless the gate was run against a clean tree. Caught here only because the staged-file list was printed and read.
- seen: Sprint-063
- count: 1
- promoted: no
- related: L-057 (self-report is evidence about the reporter) · L-059 · TD-041 (why coverage is derived at all) · `CLAUDE.md` § Anti-Patterns edit-safety (a) — where the staging-discipline rule lives now, its own entry having been retired

---

## L-115 [tags: process] [status: active]: **A task's `assumes:` can carry both a premise and the evidence that already refuted it — the citation list is the first place to look for the refutation, not a warrant for the premise.** TASK-196 was filed with an `assumes:` block naming two things: that `ADR-017` had already raised `CONTEXT.md`'s cap once, so a second raise needs a different argument; and that `L-008`/`TD-006` "name the actual mechanism (CONTEXT accreting duplication of its satellites)", to be tested before any number moved. Both sentences are in the same block, and the second is false *because of* the first: ADR-017 **is** the record of the diet pass that falsified L-008/TD-006, stating outright that "TD-006's premise is now known to be false", and `TD-006` had since been deleted from the ledger entirely. The task was carrying its own refutation as a citation. Nothing about it read as wrong — a task that cites an ADR looks better-grounded than one that does not, and the citation is what makes the premise feel checked. The same sprint produced a second instance: TASK-199's `assumes:` had to warn against inheriting "ordinary drift" from TASK-192, a phrase TASK-192 used **while citing L-106, the learning written to correct exactly that phrase**. Distinct from L-114 (discharge a factual `assumes:` before sizing), which says *when* to check; this says *where to look first* — open the cited artifact and ask what it concluded, before treating the sentence beside it as established. A citation is a pointer to evidence, never a summary of it, and the two diverge silently as the cited record is updated.
- seen: Sprint-063
- count: 1
- promoted: no
- related: L-114 (discharge facts before sizing — the *when*) · L-091 (re-derive a stated cure) · L-106 (the learning TASK-192 cited while repeating its error) · L-113 (a rule in context that still does not fire)

---

## L-114 [tags: process] [status: active]: **An `assumes:` that is a *fact* is resolved before the task is sized, not after — a fact can invalidate the task, and a task sized on an unresolved fact is sized on a guess.** SPRINT-062 T3 was promoted at `size: M` on the premise that "91 LEARNINGS entries carry zero `promoted: yes`" had two live readings, one of them a governance defect whose evidence pruning would destroy. That premise was checkable in about two minutes: §11's collapse rewrites `promoted: yes` into `[status: promoted]` plus a pointer, so the string cannot survive a successful promotion and the count could never have been anything but zero. Resolved at G2, the task dropped M → S and four of its five DoD lines became no-ops — they had been written against a branch that did not exist. Nothing was lost because the check ran *before* execution; had it run during, the same discovery arrives as a mid-sprint `scope-change` against a frozen Plan, with work already done against the wrong premise. The discriminator is not confidence but **kind**: an assumption about a preference or a priority is the owner's to settle and belongs in a popup, while an assumption about what the code, corpus or checker actually does is the agent's job and is usually minutes of reading (Behavioral Guidelines: finding facts is your job, never the user's). The trap is that both wear the same `assumes:` syntax, so a factual premise reads as settled scope and rides through promote unchallenged. At intake and at promote, sort each `assumes:` into fact-or-judgement first, and discharge every fact before the size is written down. Sibling of L-091 (re-derive a stated cure before building on it) one step earlier in the pipeline — L-091 guards the *fix*, this guards the *premise*.
- seen: Sprint-062
- count: 1
- promoted: no
- related: L-091 (re-derive the cure; this guards the premise) · L-088 (a DoD whose criterion went stale) · L-094 (naming the class of fact that would close a deferred question) · TASK-194

---

## L-113 [tags: process] [status: promoted]: a rule can be correctly placed, currently in context, and still not fire — the enumeration of triggering flows omits the moment it is being *exercised*.
- **L-113 → promoted: `.claude/CLAUDE.md` § Behavioral Guidelines ("Cross-check a query before acting on it")** — the durable rule is the record now (§11 collapse, SPRINT-065 promote). Body: git. **Promoted by action rather than by re-placement:** SPRINT-064 T2 acted on this diagnosis directly, sorting all eleven L-108 sightings by the flow that was running — **8 of 11 were ad-hoc verification queries inside a governance pass**, the flow the original enumeration omitted, exactly as this entry predicted. The corrective it produced is what carries the rule now: a verification query whose result will be acted on immediately gets a **second query that must agree**. Deliberately *not* placed in `CONTEXT.md` § Gates beside L-108 — § Gates was loaded during all eight of those failures, so the file was never the defect, and repeating the placement would have repeated the miss. The wider claim survives the collapse: when placing any rule, enumerate the flows that **check** the guarded thing, not only those that author it. seen Sprint-062 · Sprint-064, count 2.
- related: L-108 (the rule that did not fire; count 6) · L-099 (a rule its reader cannot read) · L-105 (correct rule, wrong moment) · L-118 (a control proves sensitivity, never coverage) · L-119 (a guard gated on a qualifier that cannot reach it)

---

## L-112 [tags: process] [status: active]: **A split asked to locate a cost centre can answer that there isn't one — an evenly distributed cost closes the search instead of failing the measurement.** TD-050 recorded section 4 of the QA gate at 45–49% of the whole run and asked for it to be split across its three jobs, on the reasonable expectation that a component that large has a dominant part inside it. Measured (SPRINT-061 T3): it does not. Index freshness ~36%, the LEARNINGS loop ~30%, the corpus loop ~30%, setup ~2% — three comparable thirds. Deleting the *largest* outright would buy ~19% of the gate, and that largest slice is the whole-corpus index read that TD-050 itself names as the thing not to cheapen and ADR-009 wired deliberately: the cheapest target and the most protected one turned out to be the same object. The instinct on reading a flat distribution is that the measurement was too coarse and should be split again, which is how a search for a cure becomes unfalsifiable — each round blames the next level down. The discipline is to name, before measuring, what a *negative* result would look like and to accept it when it arrives: here it means no cheap lever exists, and any real cure is structural (cache the digest, or accept that whole-corpus integrity costs proportional to the corpus) rather than a narrowing of what is checked. Distinct from L-107, which is about *which* component gets blamed when costs are uneven; this is what to conclude when they are not. Related to L-102 in shape — running it live told us the rule was not running, running this told us the cure does not exist.
- seen: Sprint-061
- count: 1
- promoted: no
- related: L-107 (its sibling — the legible component gets blamed when costs ARE uneven) · L-091 (a `Mitigation:` is a hypothesis; this retires one) · L-097 (a number nobody re-measured) · TD-050 · TD-046

---

## L-111 [tags: sprint-model] [status: promoted]: → promoted: .claude/CONTEXT.md § Gates (the criterion-reachability paragraph, beside L-105)

---

## L-110 [tags: sprint-model] [status: active]: **A `Layers:` declaration goes stale in one predictable direction — a *fix* lands in whichever task's gate run exposed it, not in the task that owns the file.** L-100 established that `Layers:` is a live declaration corrected by the work rather than a prediction to defend. SPRINT-059 corrected it **three times in five tasks**, and all three were the same shape rather than three different misses: T2's declaration named `ADR-016-<slug>.md` before the slug existed; T3's gate run surfaced an invented tag vocabulary *in T2's ADR* and fixing it made T3 the toucher; T4's work exposed a `grep -c` bug *in T2's script* and fixing it made T4 the toucher. Only the first is a prediction problem. The other two are structural: a defect is discovered by whichever task's verification pass runs over it, and the fix is committed by that task — so file ownership at promote and file ownership at commit diverge for reasons no amount of care at promote could anticipate. This matters because the natural reaction to an attribution FAIL is to argue the file "really belongs" to the earlier task and amend there, which manufactures a cross-task commit to preserve a declaration. Declare it where the work happened; the declaration is the record of what was touched, not a claim about who should have touched it. Distinct from L-100 (which says corrections are expected) by naming *which* corrections are unavoidable.
- seen: Sprint-059
- count: 1
- promoted: no
- related: L-100 (the parent rule — a live declaration, not a frozen prediction) · `check-layers-observed.sh`

---

## L-109 [tags: tooling] [status: active]: **A checker whose loop is fed by a pipe can only ever pass — `fail=1` is set in a subshell and discarded — and it reports confidently while doing so.** POSIX `cmd | while read ...; do fail=1; done` runs the loop body in a subshell, so every flag it sets dies with it and the script exits on the value it started at. SPRINT-059's `assert-park-revisit.sh` shipped its first draft this way: the assertion printed its FAIL line, then exited 0. A harness reading the exit status would have called it green forever, and the FAIL text scrolling past is exactly the kind of output nobody re-reads once the status is good. The fix is mechanical — feed the loop by redirect (`done < file`), which does not fork — but the *detection* is not: this is invisible to review, invisible to a passing test suite, and invisible to the check's own output. Only pointing the checker at a known violation and looking at `$?` finds it, which is what a must-FAIL fixture is for (L-058). Worth stating as its own rule rather than as an instance of L-058, because it is a language trap with a one-token cause: whenever a shell check accumulates state in a loop, look at what feeds that loop before believing any result it reports.
- seen: Sprint-059
- count: 1
- promoted: no
- related: L-058 (a gate exercised on input that must FAIL) · L-057 (a command's self-report is evidence about the reporter) · TD-012 (retain the fixtures)

---

## L-108 [tags: tooling] [status: promoted]: a contract is a line in a known shape, never a word appearing somewhere — a substring standing in for a structural claim fails *green*, and the corpus it searches contains its own documentation.
- **L-108 → promoted: `.claude/CONTEXT.md` § Gates ("A guard is matched by shape, not by substring")** — the durable rule is the record now (§11 collapse, SPRINT-061 promote). Body: git; three sightings in SPRINT-059, two of them **green**, which is the whole danger — a rollup-state grep over `CONTEXT.md` matching `in-stalled` inside "installed"; the night-run reaper reading an earlier Execution Log entry that *documented* the rollup format as this run's own output, silently dropping T5; a park assertion whose must-FAIL fixture passed because the fixture's slug was `unrevisited`. Placed by §10's test: the flows that can hit it are checker authoring and the reaper (`/orchestrator`), close-time log sweeps (`/lean-doc-generator`), fixture naming and symptom greps (`/tdd` · `/diagnose`) — four skills, so no skill red-flag reaches them all, while `CLAUDE.md` sits at 80/80. § Gates already carries L-105, whose spatial sibling this is. seen Sprint-059, count 3. · reviewed at the SPRINT-192 promote: keep (the 2026-12-12 sighting held)
  (no disposition at promotion)
- seen: 2026-12-12 (SPRINT-191 T2: the census selector matched `[status: promoted]` as a substring and counted two active entries that quote it; the anchored second selector disagreed and caught it) · held
- related: L-058 (must-FAIL fixtures — what caught two of the three) · L-091 (re-derive before building on a stated cure) · L-109 (its sibling trap in the same assertion) · L-105 (the temporal sibling it now sits beside) · L-099 (a rule its reader does not read — the fourth sighting's shape) · L-113 (the placement diagnosis this widening acts on) · L-130 · L-136 (the authoring-time sibling promoted alongside this sighting)

---

## L-107 [tags: process] [status: promoted]: a hypothesis about where cost goes names the component that is *legible*, not the one that dominates — the enumerable list gets blamed and the undifferentiated blob beside it is never suspected.
- **L-107 → promoted: root `TECH-DEBT.md` header block, beside L-091** — the durable rule is the record now (§11 collapse, SPRINT-061 promote). Body: git; TD-046 recorded the gate at ~126s and blamed the eval harnesses on a suspicion that proved to be two of fourteen costing ~10s, both deliberate zero-coverage guards whose live input is the entire point. Measured (SPRINT-058 T2): harnesses ~34%, the unnamed inline sections ~66% and never measured by anyone; SPRINT-060 T3 measured them and filed TD-050. What made the harnesses the suspect is **shape**, not evidence — a named list you can count and point at can have a hypothesis phrased about it, an unnameable blob cannot be accused. Placed by §10's test: both sightings arose while filing and acting on a debt row, and the header is what every flow that files (close), ages (promote) or acts on a row reads — the honest enumeration, rather than the wider "any cost attribution" that would also claim `/diagnose`, where it has never yet been seen. seen Sprint-058/060, count 2 — **third sighting Sprint-061**, inside the sprint that promoted it: TD-050's proposed split named *freshness vs dangling refs vs completeness*, which is how section 4's own header names itself, while the boundaries the code actually has are its four loops. The legible decomposition was the section's title all along.
- related: L-091 (its parent — a `Mitigation:` is the filer's guess) · L-097 (a number in a criterion is remembered, not measured) · L-102 (run it live to find out what is true) · TD-046 · TD-050
- seen: 2026-10-24 (SPRINT-138, a **failure**, nineteenth sighting: a coordinator cross-check grepped gate headings for `red` and counted
  S128, whose only hit was the `red` inside `undeclared`. Caught only because the two routes named different sprints.)

---

## L-106 [tags: docs] [status: promoted]: A figure a checker reads is exact — and a breach that resists every honest fix means the number is wrong, not the file.
- **L-106 → promoted: `spec/STANDARD.md` §2 Growth rule** — the durable rule is the record now (§11 collapse, SPRINT-062 T1). Body: git; three sightings — `AGENTS.md` 11 vs `~10` (the cap never budgeted for the two-line ownership footer §3 mandates) · `graph-engineering.md` 122 vs `120 soft` (no movable section; the only route to green was re-wrapping prose) · `qa-gate-timing.md` 223 vs `120 soft`, an append-only measurement series, alongside `TODO.md` 206 vs `~150` where the standard's own § Task entry shape needs ~120 lines at eight tasks. Placed by §10's test: the flows that can author or trip a cap are §2 cap-authoring, checker-authoring, and ruling a breach at promote — no single skill red-flag reaches all three, and all three arrive at the Growth rule paragraph, which is the standard's own instruction for what to do at a cap, while `CLAUDE.md` sits at 80/80. Resolved by splitting per §6 on ADR-014's precedent rather than by moving a number. seen Sprint-058/061/062, count 3.
- related: ADR-015 (the ruling this produced) · ADR-014 (the split precedent applied) · L-097 (its sibling — a stated figure that rots, where this one was imprecise at birth) · L-099 (a rule its reader cannot read) · L-088 (the criterion met by re-reading it) · L-107 (blaming the component that is legible) · TASK-179 · TASK-193 · TASK-196

---

## L-105 [tags: process] [status: promoted]: a correct rule evaluated at the wrong moment is the defect that survives review — reviewers check what a rule says, not when it runs.
- **L-105 → promoted: `.claude/CONTEXT.md` § Gates** — the durable rule is the record now (§11 collapse, SPRINT-058 promote). Body: git; three instances across SPRINT-056/057, each individually correct and each repeatedly reviewed — (a) the sprint checks gated on `status: active`, so writing `status: closed` disarmed them inside the very commit making the largest edit to the file (72→68, then 94→87, both "0 fail"); (b) night-run pre-flight required G1/G2 "already signed off" without requiring the sign-off to exist in the artifact the run reads, so every task parked having done zero work; (c) G1 splits a `size: L` but runs after `promote` froze the Plan, so the split costs a `scope-change` where at pull time it costs nothing. Placed by §10's test: the three flows that hit it are `promote` (c), `/orchestrator` night-run pre-flight (b) and close/checker-authoring (a) — three different skills, so no skill red-flag reaches them all, while `CLAUDE.md` sits at 80/80 and the honest enumeration is "flows that author or review a guard", not all of them. § Gates is where guard discipline already lives and all three read it. seen Sprint-056/057, count 2.
- related: L-099 (its spatial sibling — a rule nothing reads) · L-058 (the silent false negative it produces) · L-103 (an exit code distinguishes neither) · TD-042 · L-089 (the gate re-run *after* the last edit — the same axis, one level down)

---

## L-104 [tags: process] [status: active]: **A design question parked as "not yet designed" is often already answered in the implementation's own comments — read what the code says about itself before designing anything new.** TD-044 recorded an open fork and explicitly refused to guess at it: "the real question is whether exclusion should key on the *file* or on the *phase that touched it*, and that has not been designed." SPRINT-056 T3 was promoted to design it. The design step took one read of the function being changed. Every reason on the WIP exclusion list was already written inline — `TODO.md`: "backlog bookkeeping, **written at close**"; `TECH-DEBT.md`: "TD marking **moved to close**"; `CHANGELOG.md`: "release bookkeeping, **written at close**" — three statements about a *phase*, sitting beside genuinely structural ones ("GENERATED, never hand-authored", "undeclarable by construction") that hold in every phase. The list was one list with two kinds of reason, implemented uniformly on the file. That *is* the answer to "file or phase", and it had been sitting in the source the whole time, written by whoever added each exclusion. What made it invisible is that the comments justify entries *individually* — each one reads as obviously correct on its own — and the pattern only appears when you read them as a set and ask what kind of claim each is making. Cheap habit with a good hit rate: before designing a fork the debt row calls undesigned, read the existing implementation's comments **as a group** and ask whether they are all the same kind of statement. A row that says "not yet derived" is a statement about the filer's evidence at filing time, never a finding that the answer is absent.
- seen: Sprint-056
- count: 1
- promoted: no
- related: L-098 (a summary is a hypothesis — this is its code-comment form) · L-091 (a Mitigation is a hypothesis) · L-102 (run it live to find out what is true) · TD-044

---

## L-103 [tags: tooling] [status: active]: **A live run shows what a checker reports; only a fixture shows what it fails to report — and an exit code distinguishes neither.** L-102 established that a new checker's first run belongs against the live repo, because that run surveys how far the rule had already drifted. SPRINT-056 confirmed that three times over and then found its sharp limit: **the live run cannot see an omission**, because what is missing from a report is invisible in it. Three instances in one sprint, each caught only by a fixture and each exiting **0**. (a) `check-doc-caps.sh` emitted `prefix<TAB>path<TAB>cap` and read it with `IFS=<tab>`; the root-files table has an *empty* prefix and POSIX `read` strips leading whitespace-IFS fields, so every root row shifted by one and vanished — `SECURITY.md`, `AGENTS.md`, `TODO.md` silently uncovered while the output looked comprehensive and healthy. (b) The pre-fix dispatch preflight, run over the parity fixture, printed `PREFLIGHT: CLEAR` at exit 0 while reporting **neither** of the two overlaps the tasks genuinely shared — same exit code as the fixed parser, empty verdict. (c) `check-manifest-lockstep.sh`'s first live run found *zero* manifests, because every one lives in a dot directory and a shell glob does not match a leading dot; shipped, it would have exited 0 forever. The consequence for fixture design is concrete and was nearly missed here: **assert on output content, never on exit status**, because all three of these are indistinguishable from success by status alone, and the obvious fixture (`expect exit 0`) would have blessed every one. The pairing to keep: live run for *drift*, fixture for *omission*, content assertions for both.
- seen: Sprint-056
- count: 1
- promoted: no
- related: L-102 (its direct parent — the live run is for drift, this is its blind spot) · L-058 (the silent false-negative) · L-060 · CLAUDE.md Edit-safety trap (c) · L-078 (a green result from a setup that never ran) · L-075 (a fixture that never held the violation)

---

## L-102 [tags: tooling] [status: active]: **Point a new checker at the live repo before fixing anything it might find — the first run is discovery, and a check that has only ever run on correct input has not been tested.** SPRINT-055 shipped five checkers; **four failed on real, pre-existing repo state on their first run**: the epic-archive check on EPIC-001 (closed, fully ticked, unarchived for five sprints), the task-origin check on all seven Backlog entries (unstamped), the count-claims check on six drifted claims across three surfaces, and — in the other direction — the research check correctly reporting *nothing to do*, because the one superseded doc was still cited. The order matters and is easy to get backwards: writing the checker, fixing the repo, then running it green proves only that the checker agrees with the state you just created. Running it first turns the guard into a survey of how far the rule had already drifted, which is information you cannot get any other way and which is gone the moment you fix the repo. Distinct from L-058, which is about *fixtures* (a gate must be exercised on input that must FAIL); this is about the **live repo as the first input**, before any fixture exists. The two compose: the live run tells you the rule was not running, the fixtures tell you the check cannot silently stop.
- seen: Sprint-055
- count: 1
- promoted: no
- related: L-058 (a gate needs a must-FAIL fixture) · L-016 (verify on the consumer path when the repo cannot dogfood) · L-007 (exercise once on real input) · L-099

---

## L-101 [tags: process] [status: active]: **A must-FAIL fixture over an undefined rule is not hard to write — it is impossible, and the impossibility is the finding.** SPRINT-055 T4's DoD asked for "a must-FAIL fixture: a BUG file left undisposed after routing". No such fixture could be written, because DOCS_Guide §2 described the report's *content* as "routed away at `/triage`" and said nothing about the *file* — it was listed with no directory prefix while every sibling row carried one, so "undisposed" named no state a checker could test. Committed? Deleted? Archived? Unanswered. The moment the rule was ruled (temp-dir intake scaffolding, never committed) the fixture became trivial: a **committed** `BUG-*.md` IS the failure. The lesson is diagnostic rather than procedural — when a fixture for a stated rule resists being written, the usual cause is not fixture difficulty but that the rule does not actually say anything checkable, and the right move is to stop and define it rather than to invent a proxy that tests something adjacent. A proxy would have passed review and guarded nothing, which is L-058's silent false-negative arriving by a different road.
- seen: Sprint-055
- count: 1
- promoted: no
- related: L-058 (the false-negative this prevents) · L-099 (a rule the checker cannot read) · TASK-169

---

## L-100 [tags: process] [status: promoted]: a `Layers:` declaration is live, corrected per task — it cannot name the files implementation invents, so a mid-sprint edit is expected cost, not a planning failure to justify.
- **L-100 → promoted: `.claude/CONTEXT.md` § Sprint model** — the durable rule is the record now (§11 collapse, SPRINT-056 promote). Body: git; six corrections across five tasks in SPRINT-055, every one a file discovered by attempting the task, all caught by leg 15 (`check-layers-observed.sh`) — the friction was the correction loop, not misses — plus SPRINT-042 T3 defeating leg 14 the day it shipped (TD-022). Placed by §10's test: the two flows that can hit it are `promote` (authors the declaration) and `/orchestrator` execute (discovers the undeclared file), and both read the sprint-model SSOT — a skill red-flag would fire in one and stay silent in the other, while `CLAUDE.md` is at 80/80 and the honest enumeration falls short of "all flows". seen Sprint-042/055, count 2.
  (no disposition at promotion)
- related: TD-022 (the checker that exists because of this) · L-074 (two docs by one author at one moment are one source) · L-071 (omission looks identical to absence)

---

## L-099 [tags: process] [status: active]: **A rule written where its checker does not read it is not a rule — it is a comment that looks like one.** SPRINT-055 existed because five separate rules had been written and were not running: DOCS_Guide §11's epic-archive row had never once executed (EPIC-001 sat closed and fully ticked in `docs/epic/` for five sprints while every gate reported green), `close`'s compaction sweep pointed at a research archive target §11 never defined, §2 described a BUG report's content but not its file, G1 fast-pathed "decomposer-approved" tasks with no field recording whether any task had met the grill, and README's template count was guarded on two surfaces but not the third it had drifted on. The sprint then **demonstrated the rule on itself before the first task started**: its own § Decisions D1 said "strictly sequential T1→T7", the pre-dispatch preflight reads `Depends-on:`, and the preflight HALTed on two shared files with no edge — the ownership decision had been signed at G2 and written where nothing reads it. The discriminator is mechanical and worth applying at authoring time: name the reader. If the answer is "a human who happens to look", the rule is documentation, and documentation is fine — but it will not fire, and calling it a gate is the error. Where a rule is meant to bind, it goes in the field the checker parses, and the prose becomes the explanation rather than the mechanism.
- seen: Sprint-055
- count: 1
- promoted: no
- related: L-020 (shipping ≠ wiring) · L-058 (a gate that cannot fail) · L-102 (run it live to find out it was not running) · TD-041 · TD-043

---

## L-098 [tags: process] [status: active]: **A summary of an external source is a hypothesis about it; when a decision turns on the source, re-read the source.** SPRINT-054 T3 was promoted to settle a "real tension" this repo had carried since scan 3: `loop-me`'s *push right* (defer the checkpoint as far as it will go) against our gate-before-work model. Every artifact describing that tension — the research doc's delta-map row, the Backlog task, the sprint's own Plan prose — restated our one-line summary of the skill. Fetching the skill itself (via `gh api`; the raw URL 404s, it lives under `skills/in-progress/`) dissolved the tension in one read: `loop-me` defines a **Checkpoint** as a *runtime* verify-or-decide point inside an already-specified workflow, and the skill **is itself a grilling session** whose DoD is "done when an implementer agent could build it without asking a single question". Its model is grill-exhaustively-up-front plus push-the-runtime-checkpoint-right — the same shape as ours. The recorded tension had compared his runtime checkpoints against our design gates: not a disagreement, a category mismatch. Note what would have happened otherwise: the ruling was a judgement call, so arguing from the summary would have produced a confident, well-reasoned verdict about a position nobody holds. The cost of re-reading was one API call. Distinct from L-017 (map the delta against *our* surface before judging) and from this doc's own "a shared name is a hypothesis about coverage" note — both are about the first scan; this is about every decision **after** it, where the summary has become the only thing anyone reads.
- seen: Sprint-054
- count: 1
- promoted: no
- related: L-017 (delta over standalone merit) · L-097 (a criterion's numbers rot the same way) · L-096 (falsify a rule against a case whose answer you know) · `docs/research/mattpocock/mattpocock.md`

---

## L-097 [tags: process] [status: promoted]: a number written into a criterion is remembered, not measured — nothing re-measures it, so the criterion rots while its prose stays confident.
- **L-097 → promoted: `spec/STANDARD.md` §10 § A number inside a criterion is remembered, not measured** — the durable rule is the record now (§11 collapse, SPRINT-056 promote). Body: git; TD-038 held twice on a count dead since the sprint it was filed in (stated 117, actually 124 four commits later, 159 by close) · SPRINT-054 T2's DoD guarding against a breach that had already happened · T4's clauses unsatisfiable at authoring · SPRINT-055 T3's "25 research files" measured at 27. Placed beside L-091, its mitigation-level sibling, which the same filing-and-consuming flows (`close`, `promote`) read; the §10 rule names the decompose/triage surfaces explicitly so a figure written into a Backlog entry is covered without a second copy. seen Sprint-054/055, count 2.
  (no disposition at promotion)
- related: L-091 (a Mitigation is a hypothesis — this is its facts-level sibling) · L-088 (a DoD invalidated by execution) · L-058 (a check that cannot fail) · TD-041 (the missing cap check) · L-098 · L-099 (its structural sibling: a rule nothing reads, vs a number nothing re-measures)

---

## L-096 [tags: process] [status: active]: **A rule that predicts what should exist is falsifiable in one step — run it against a case whose answer you already know, and the sharpest such case is your own repo.** SPRINT-053 T1 set out to stop `init` scaffolding docs for absent substrate, and shipped into the sprint with the rule stated as "a docs-only repo should get no testing guide, coding standards or deployment guides". Every word of that reads as obviously right. Running it against lean-flow — a docs-only repo — showed it predicting our own two deployment guides out of existence, which are correct and load-bearing: we publish a plugin, and those docs own the push/deploy steps `/release-patch` deliberately stops short of. The rule was not slightly off, it was keyed on the wrong axis: "docs-only" bundles *has code* and *publishes an artifact* into one label when they vary independently, and a markdown plugin is exactly the case that separates them. The corrected rule then reproduced our real doc set on both axes, which is what promoted it from plausible to tested. The general move is cheap and underused: whenever a rule's output is a **prediction about what should exist**, you already own a labelled test case — the repo in front of you — and a wrong rule announces itself by predicting reality out of existence. This is the falsification step, distinct from L-016's question of *where* to verify; L-016 says use the consumer path when the substrate is absent, this says the strongest input is the case whose correct answer is already sitting on disk.
- seen: Sprint-053
- count: 1
- promoted: no
- related: L-016 (verify on the consumer path) · L-088 (a frozen premise invalidated by execution — the vehicle here) · L-015 (the consumer-facing surface check) · L-090 (a fixture proves a change only against the prior state)

---

## L-095 [tags: tooling] [status: active]: **A red skill-freshness row is repairable in-session — diff the installed skill against repo HEAD and you have the delta, without a reinstall or a restart.** `/prime` reported `1.25.2 base-dir != 1.27.1 repo → STALE` and, correctly, refused to block on it. L-021 establishes *reading* that row; it says nothing about what to do once it is red, and the two obvious moves are both bad — reinstall (restarts the session, loses the loaded context) or proceed and hope (Sprint-039 ran a whole sprint on 1.18.0 procedures). There is a cheap third: the repo is right there, so `git log -S'"version": "<installed>"' -- .claude-plugin/plugin.json` finds the release commit and `git diff <that>..HEAD -- skills/` prints exactly what the running copy is missing. Here it was 17 files, of which the one being executed had **two** changes — the frontier-round grill rule and the L-088 stale-DoD red flag, which the sprint then leaned on directly. Total cost: two commands, no restart. The general point is that a stale *procedure* is a diff, not a mystery, whenever the source is checked out beside it — which is exactly the maintainer's situation and never the consumer's, so this is a maintainer-path repair and the freshness row stays a report for everyone else.
- seen: Sprint-052
- count: 1
- promoted: no
- related: L-021 (read the base-dir version, never `/plugin`'s report) · L-060 (inspect the artifact rather than the report) · `skills/prime/SKILL.md` § Skill freshness

---

## L-094 [tags: process] [status: promoted]: before deferring a question for want of evidence, name the class of fact that would close it — only a measurement accumulates, so a documented behaviour or a judgement call parked behind "a measurable signal" waits forever.
- **L-094 → promoted: `.claude/CONTEXT.md` § Continuous learning governance** — the durable rule is the record now (§11 collapse, SPRINT-053 T4). Body: git; the skill-self-fork question closed by one documentation read after three scans of "no new evidence either way" (Sprint-050) · TASK-155 and TASK-159 parked as `needs-info` behind an unarrivable signal, unblocked in one pass by naming the class (Sprint-052). Placed by §10's test: the five flows that can hit it — `/triage` setting `needs-info` · `promote` re-reviewing aged TD · `close` routing a follow-up · a research scan writing "no new evidence" · `.out-of-scope/` revisit-ifs — are all **governance** moments spanning two skills plus a doc practice, so no skill red-flag reaches them and the governance SSOT does. Not "every flow": `/tdd` and `/diagnose` cannot hit it, so `CLAUDE.md` stayed at 80/80 with no displacement. seen Sprint-050/052, count 2.
- related: L-068 (the complement — a deferral also needs a written kill-switch; still `count: 1`, so it stays a ledger line rather than riding along) · L-087 (test the mechanism, don't infer it) · L-017 (delta over existing surface) · `.out-of-scope/skill-self-fork.md`

---

## L-093 [tags: docs] [status: active]: **An entry leaves an explicit boundary list by a written verdict, never by an assumed coverage — and a shared name is a hypothesis, not a finding.** A research doc's § Not scanned list was created precisely so a gap would be "a recorded boundary rather than an implied all-clear". It then quietly shed five entries — `diagnosing-bugs` · `prototype` · `tdd` · `triage` · `handoff` — every one of which shares a name with a lean-flow skill, so each *looked* obviously covered. The list granted the implied all-clear it existed to prevent, inside the mechanism built to stop it. SPRINT-050 checked all five at a cost of one line each and **two produced keepers**: `/diagnose` had no redaction rule despite instructing the capture of HAR files and traces, and `/tdd` was missing the tautological-test anti-pattern. So the assumption was not merely unverified — it was wrong, and it had been hiding the two most substantive findings of the scan. The general shape: a boundary list's value is entirely in its being *complete*, and the entries most likely to be dropped from one are the entries that look most obviously fine, because that is what makes dropping them feel safe. The rule is mechanical — nothing leaves the list without a sentence saying what covers it, and "we have one with the same name" is not that sentence, since L-017's whole point is that the delta lives in behaviour, not in the label.
- seen: Sprint-050
- count: 1
- promoted: no
- related: L-017 (delta over standalone merit) · L-058 (a gate's silent false-negative) · L-016 (verify on the consumer path rather than assuming) · `docs/research/mattpocock/mattpocock.md`

---

## L-092 [tags: process] [status: promoted]: a promoted learning fires only inside the skill it was filed into — place it by asking which flows can hit the failure, never by picking from the three-home menu.
- **L-092 → promoted: `spec/STANDARD.md` §10 § Placement test** — the durable rule is the record now (§11 collapse, SPRINT-052 T1). Body: git; L-087 filed into `/diagnose` then failing during a `promote` · a redaction rule living in `/handoff` and never reaching `/diagnose`. Placed by its own criterion: the failure occurs only while *choosing a home for a promoted rule*, and every flow that does so reads §10 — so a single home is correct here, and it is not the trap the learning names (that trap is a home outside the failing flow, not a home in one file). The same enumeration found the menu duplicated on two further surfaces — `.claude/CONTEXT.md` § Continuous learning governance and this ledger's own header — both rewritten to point at the test rather than restate the menu, since a stale second copy reproduces the failure. seen Sprint-049/051, count 2. **It then fired against its own promotion, one release later**: a post-release wiring audit found three further copies — `lean-doc-generator/SKILL.md`'s governance line (the sentence a promoting agent actually executes, as opposed to the reference it loads) and two in `templates/LEARNINGS.md.template`, the header every consumer's ledger is generated from. The G2 enumeration had searched the dogfooded copies and never `templates/`, so the fix shipped complete for the maintainer and two-thirds complete for the consumer — L-015 and L-020 intersecting, both already law. Closed inside the unpushed v1.27.2.

---

## L-091 [tags: process] [status: promoted]: a tech-debt row's `Mitigation:` line is a hypothesis written under pressure, not a plan — cite the evidence for the problem, re-derive the fix.
- **L-091 → promoted: `spec/STANDARD.md` §10 § A `Mitigation:` line is a hypothesis** — the durable rule is the record now (§11 collapse, SPRINT-052 T1). Body: git; TD-032 (a narrowing that would have fixed none of the false positives, replayed across 11 revisions of the SPRINT-048 Plan) · TD-034 (a "reconcile the duplicates" cure that would have destroyed one of two honest snapshots inside a closed archive). Placed by L-092's test: the flows that hit it are *close* (filing a Mitigation) and *promote* (carrying one into a DoD), and both read §10 — a `/diagnose`-only home would have fired in neither. `/triage` reads the row rather than §10, so a pointer line lands in `TECH-DEBT.md`'s header under T2, which owns that file. seen Sprint-049/051, count 2. It then fired a third time inside the sprint that promoted it: TD-036's Summary was already false when filed (T2).

---

## L-090 [tags: tooling] [status: active]: **A gate's new must-FAIL fixture proves nothing until it is run against the code from *before* the fix.** SPRINT-049 T1 replaced the observed check's all-task union with per-task attribution, closing TD-035 — a task editing a file only a sibling declared. The fixture failed on the new checker, which is necessary and not sufficient: a fixture can fail for a reason unrelated to the change, or test a path the old code never reached, and either way "this case used to pass" stays unverified. So the same fixture repo was driven twice, `git show HEAD:scripts/lib/check-layers-observed.sh` versus the working copy: **old → `PASS`, exit 0 · new → `FAIL … T1:bar.txt`, exit 1.** That two-line result is the whole claim. L-058 establishes that a gate needs a must-FAIL fixture per check; this sharpens *when* that fixture becomes evidence — a red result on new code is a test of the new code, while the red-on-new/green-on-old **pair** is a test of the change. Cheap to do (one `git show` into a temp file) and the only thing that distinguishes a closed hole from a fixture that was always going to be red.
- seen: Sprint-049
- count: 1
- promoted: no
- related: L-058 (a gate's must-FAIL bar) · L-007 (exercised once on real input) · TD-012 (retain the fixtures) · TD-035

---

## L-089 [tags: tooling] [status: active]: **A gate is only as good as the last time you ran it — and the edit most likely to go unverified is the one you make *after* it passes.** SPRINT-048 committed a red gate: T4's work was green, then its DoD checkboxes were ticked, then the log was appended, then it was committed — and the tick had introduced a `layers-completeness` FAIL. Nothing in that sequence felt like a code change; ticking boxes and writing a log entry read as clerical bookkeeping, which is exactly why the gate was not re-run. It surfaced only because `night-run.sh`'s pre-flight refuses to fire on a red gate and reported it while an unrelated task was being reproduced — the tooling caught what the author did not, two tasks later. This is the same family as L-057/L-059 (a verdict about the wrong thing) with the axis rotated: not *which command* the status came from, but *when* it was taken. The practical rule: **re-run the gate immediately before `git commit`, after the final edit, not after the last edit that felt substantive** — and treat DoD-ticking and log-appending as edits, because they are.
- seen: Sprint-048
- count: 1
- promoted: no
- related: L-057 · L-059 (status from the wrong command) · L-060 (inspect the artifact) · L-088

---

## L-088 [tags: sprint-model] [status: promoted]: a DoD frozen at promote carries numbers and premises execution can invalidate — amend it through a `scope-change` and an owner ruling, never a quiet reinterpretation.
- **L-088 → promoted: `skills/orchestrator/SKILL.md` § Red flags** — the durable rule is the record now (§11 collapse, SPRINT-049 T2). Body: git. Placed beside the scope-change red flag and explicitly distinguished from it: that one covers a *pivot*, this one a criterion that went stale while the scope held. seen Sprint-047/048 (×3), count 2. It then fired a fourth time in the sprint that promoted it — SPRINT-049 T1's own DoD carried TD-032's narrowing mitigation, falsified by replaying the check across 11 revisions of the SPRINT-048 Plan, and was ruled rather than reinterpreted.

---

## L-087 [tags: process] [status: promoted]: a symptom is observed, the mechanism welded to it is inferred — treat the symptom as data and the mechanism as the first thing to test.
- **L-087 → promoted: `skills/diagnose/SKILL.md` § Red flags** — the durable rule is the record now (§11 collapse, SPRINT-048 promote). Body: git; TD-024 (three mechanisms, two wrong) · TD-027 (falsified by a 26-turn probe). seen Sprint-044/045/046, count 3.
  (no disposition at promotion)
- related: L-078 (a green result from a broken setup) · L-085 (hand the verification forward) · L-060 (inspect the artifact, not the report) · TD-024 · TD-027

---

## L-086 [tags: tooling] [status: promoted]: a permission rule can be present, correct, and completely inert — presence is not effect, so verify a rule *matched* and never that it exists.
- **L-086 → promoted: `skills/orchestrator/references/night-run.md` Part 1** — the durable rule is the
  record now (§11 collapse, SPRINT-057 T1). Body: git; the three original mechanisms (workspace trust ·
  rule form · command shape) plus the consumer's independent recurrence (2026-08-09, a field report from outside this repo). Placed by
  §10's test: the flows that can hit it are night-run pre-flight (building an allowlist) and any
  headless run consuming one, and both read Part 1 — a `CONTEXT.md` rule would reach flows that cannot
  act on it, and `CLAUDE.md` is at 80/80. What actually lands there is the **method**, not the
  measurements: a probe carrying a deliberate must-deny action, because without one "every call
  succeeded" and "the allowlist was ignored entirely" are the same output. seen Sprint-046 + consumer
  field report, count 2.
- related: L-077 (the matcher reads the literal invocation) · L-084 (superseded by this) · L-083 (a precondition that silently stopped holding) · L-103 (the same principle one level up, at the checker layer) · TD-028 · `docs/research/headless-permission-surface.md`

---

## L-085 [tags: process] [status: active]: **An agent that *cannot* verify should hand the verification forward as a named command, not quietly accept review as proof.** SPRINT-045's unattended run could not execute either task's fixture harness — five `denied-tool` findings blocked it — so it had a choice between three things: claim the tasks verified on the strength of a careful diff review, drop the question silently, or say what it could not do. It said so: *"That is strong but not equivalent to an end-to-end run"*, and wrote an **owner verification item** naming the exact command and the exact precondition (`run this with MSYS_NO_PATHCONV cleared before treating TD-025 as closed`). At close that item took one command and passed, converting an unverifiable claim into a verified one at near-zero cost. What makes this worth keeping is the asymmetry: review-as-verification is *usually* right, which is exactly why accepting it silently is dangerous — the times it is wrong are indistinguishable from the times it is not, unless someone recorded that the real check never ran. The durable form: when a verification step is blocked, the deliverable is not the reviewed artifact, it is the artifact **plus the named command the next person must run**. A gap that is written down is a five-minute task; the same gap unwritten is a false green.
- seen: Sprint-045
- count: 1
- promoted: no
- related: L-078 (a green result from a broken setup) · L-058 (a guard needs a must-FAIL leg) · L-060 (inspect the artifact, not the report) · TD-025

---

## L-084 [tags: tooling] [status: superseded]: **A permission surface can narrow *mid-session* — so allowlist derivation, a static exercise done once at pre-flight, cannot fully protect a long run.** SPRINT-045's run had `awk … > file` and `sh <path>` denied *after* those exact command forms had already succeeded earlier in the same session; they were how its own wave-start preflight had been extracted and executed minutes before. The dispatched T1 agent independently reported the same shape inside its own sandbox — every `sh` and `awk -f <file>` invocation denied regardless of allowlist match, while inline `awk '…'` kept working. Two observers, one run, same signature. This is materially different from the form-failure story (L-077: the matcher reads the literal invocation), and it partly undercuts the fix built on it: a perfectly derived, perfectly formed allowlist still degrades if the surface itself changes under the run. Consequence for the unattended contract — pre-flight can no longer be treated as *sufficient* for a long run, only necessary; a run that suddenly cannot execute a command it ran an hour ago is not misconfigured, and diagnosing it as a rule gap sends the next person to the wrong file. **Reproduce before theorising** (TD-024's lesson, applied here in advance): nobody has yet established whether the trigger is elapsed time, turn count, or a budget.
- seen: Sprint-045
- count: 1
- promoted: no — **SUPERSEDED by L-086** (SPRINT-046 T1 falsified the degradation hypothesis; the discriminator is the redirect, an instance of L-077). Retained rather than deleted: the observation was real and the wrong inference is the instructive part.
- related: L-077 (form failures — the *static* half of the same surface) · L-072 (the terminal step is the shared choke point) · TD-027 · TD-028

---

## L-083 [tags: tooling] [status: active]: **A check that watches for a side effect is only as valid as the output format that produces it — verifying it under one format does not verify it under another.** SPRINT-044's launcher defines `ALIVE` as "process up **and** observable progress", deliberately, because a live PID can mean a rejected prompt. It was verified against the default output format and worked. SPRINT-045 fired the same launcher with `--output-format json`, which **buffers everything until exit** — so no progress can appear by construction, and a healthy run that went on to land both units was reported `DEAD-ON-ARRIVAL`. The check's logic was never wrong; its precondition silently stopped holding. Two things follow. The narrow one: `night-run.md` Part 3 already names `stream-json` as the format whose lines signal liveness, and I reached past that for `json` because it is what exposes `total_cost_usd` — a **retrieval miss against our own doc**, and the two needs genuinely pull opposite ways. The general one: when a guard infers state from an observable, the *shape of the observable* is part of its contract. Ask what makes the signal appear, and whether every supported invocation still produces it — otherwise the guard keeps returning confident verdicts about a channel that has gone silent for reasons unrelated to the thing being watched.
- seen: Sprint-045
- count: 1
- promoted: no
- related: L-065 (a check whose comment asserts more than its code tests) · L-076 (demonstrate what a narrowed gate no longer catches) · L-081 (a precondition changed by the environment) · TD-029

---

## L-082 [tags: process] [status: active]: **When a guard flags its own file, the one fix never available is exempting it.** SPRINT-044's observed-layers check FAILed on a generated index nobody declares — a genuine gap, fixed by adding it to the checker's exclusion list with a stated reason. Editing the checker then made *it* undeclared, and the check FAILed again naming its own source file. The obvious move was another exclusion line; it would have taken ten seconds and turned the guard into one that cannot see changes to itself. Rejected: the checker is hand-authored source, exactly the category the check exists to watch, and the only thing the second exclusion would have bought is one convenient commit. The discriminator is cheap and worth applying every time an exclusion is tempting: **would I add this exclusion if the change were someone else's?** For the generated index, yes — it is derived, and no author could ever have declared it. For the checker, obviously not. An exclusion list stays honest exactly as long as each entry answers that question the same way regardless of who is asking.
- seen: Sprint-044
- count: 1
- promoted: no
- related: L-058 (a gate's worst failure is the silent false-negative — this is how one gets created deliberately) · L-076 (narrowing coverage carries an extra proof obligation) · TD-022

---

## L-081 [tags: tooling] [status: active]: **An environment workaround is inherited — it applies to every child process, so it can cause a second bug far from where it was set, in a component that never heard of it.** `MSYS_NO_PATHCONV=1` is exported on Git-Bash hosts so a leading-slash prompt isn't rewritten into a Windows path before reaching `claude.exe` (L-067). Because it is *exported*, it also reached the QA gate and every fixture harness the gate spawns, where it disabled path translation and broke `git -C` on a POSIX path. Symptom: `72 pass, 1 fail` from inside the launcher against `73 pass, 0 fail` standalone, repeatably — and the failing message, `could not resolve live HEAD`, was the exact string a tech-debt row had been carrying for two sprints under two different wrong diagnoses. What made it near-invisible is the distance: the variable is set at the *trigger*, the failure appears in an *unrelated gate two layers down*, and nothing in either place mentions the other. Two rules: **scope an env workaround to the single invocation that needs it** rather than exporting it, and when a check behaves differently in two contexts, **diff the environments before diffing the code** — the answer was never in the harness.
- seen: Sprint-044
- count: 1
- promoted: no
- related: L-067 (its first occurrence — same variable, narrower blast radius) · L-078 (a green result from a broken setup) · TD-024 (the row it root-caused)

---

## L-080 [tags: process] [status: active]: **A `Depends-on` edge orders the work, not the reading — a later task can contradict the change it was sequenced behind.** SPRINT-044's T3 depended on T2 precisely so it would land after T2 moved the allowlist from a CLI string into settings permissions. It landed after, and still shipped a launcher that hard-required `--allowedTools` — rejecting the exact invocation T2 had just made canonical. The dependency did its job perfectly; nothing about it makes the second implementer *read* the first's change, and a dispatched agent starts from the brief plus the repo, not from the sibling task's diff. Generalisation: an edge guarantees ordering, never context transfer. When task B depends on task A because A **changes a contract B consumes** — as opposed to merely touching the same file — B's brief has to state the new contract explicitly. Cheap tell at planning time: if you can describe the edge as "B must not contradict A", the edge alone will not achieve it.
- seen: Sprint-044
- count: 1
- promoted: no
- related: L-020 (shipping ≠ wiring — this is its sequencing form) · L-071 (a declaration cannot carry what its author did not know) · dispatch.md § Hand the sub-agent its procedure skill

---

## L-079 [tags: process] [status: active]: **Making a command satisfy a permission matcher can remove what was anchoring it — command *safety* and command *anchoring* are different properties, and fixing one can silently break the other.** SPRINT-043 found that `dontAsk` denies a permitted command when it is wrapped in `cd X && … 2>&1` (L-077), so the run's natural correction was to issue everything bare. That stripped the `cd` prefix which — unnoticed — had been the only thing pinning each command to the main tree. The shell's cwd persists across calls, an earlier verification had left it inside an agent worktree, and the next three "bare, therefore safe" commands ran there: the integration worktree was created nested inside an agent worktree, and `git merge --ff-only` advanced an agent's branch instead of `main`. Nothing was lost, and nothing detected it either — it surfaced only by reading the command's actual output and noticing a sha (`Updating c94a8c0..`) that had no business appearing. The durable form: when you change *how* a command is issued to satisfy one constraint, re-ask what the old form was silently providing. Anchor explicitly instead (`git -C <abs-path>`), so the property survives the rewrite rather than riding on a prefix.
- seen: Sprint-043
- count: 1
- promoted: no
- related: L-077 (the constraint that forced the rewrite — same run) · L-060 (caught by inspecting the output, not the status) · TD-023

---

## L-078 [tags: tooling] [status: active]: **A fixture harness that builds its own environment can fail to build it and still report green — the setup failure routes every case into a *different* check that passes its assertion for the wrong reason.** SPRINT-043 T1 shipped a harness whose fixtures create throwaway git repos via `mktemp -d` + `git init`. On this Windows/MSYS host `git -C` cannot resolve the `/d/tmp/...` path `mktemp -d` returns, so every setup commit silently failed, every fixture sprint kept its placeholder `plan_commit:`, and cases written to exercise a real git diff instead tripped the checker's *`plan_commit not recorded`* branch. Some assertions still matched, so the harness printed all-green while never once running the check it existed to guard. This is L-058's worst case reached from a new direction — not a missing must-FAIL fixture, but a present one that never got to fail — and it is invisible to exit codes, which is why it survived the implementing agent's own verification and was caught only by an independent pre-merge review. The general rule: a harness that constructs its fixtures must assert the **construction** succeeded, not just that the assertions matched. A green test whose setup failed is not a weaker signal than no test — it is a worse one, because it is trusted.
- seen: Sprint-043
- count: 1
- promoted: no
- related: L-058 (must-FAIL fixtures — this is the "fixture never ran" case) · L-075 (its mirror: validate the fixture holds the violation) · L-060 (the artifact, not the report) · TD-024

---

## L-077 [tags: process] [status: active]: **An allowlist derivation answers *which* commands the run may issue, never *in what form* — and a permission matcher reads the literal invocation, so a correctly-derived list still denies the landing path.** SPRINT-042 T1 fixed night-run allowlists by deriving them from four sources instead of one, closing the gap that stranded SPRINT-041's merge-back on a denial. SPRINT-043 tested that fix and it held: `git worktree add` · `merge --no-ff` · `worktree remove` · `prune` were all authorized and both units landed. But the same command was *denied* when issued as `cd X && git worktree add … 2>&1 && echo …` and *permitted* issued bare — character-for-character the same operation, matched differently. So a run can derive its allowlist perfectly from all four sources and still lose the shared landing path, which is the exact failure the four-source rule exists to prevent, reached by a different route. Two rules now point the same way for unrelated reasons: L-057 says never pipe a gate because a pipeline's status is its last command's; this says never chain a permitted command because the matcher stops recognizing it. One command per invocation, anchored with `git -C <abs-path>` rather than a `cd` prefix (L-079).
- seen: Sprint-043
- count: 1
- promoted: no
- related: L-072 (scope the terminal step hardest — same choke point) · L-057 (never pipe a gate — converging rule) · L-079 (what the fix for this broke) · TD-023 · night-run.md Part 1

---

## L-076 [tags: process] [status: active]: **When a gate's coverage is deliberately narrowed, demonstrate the newly-uncovered case passing silently — otherwise the trade is described rather than measured.** SPRINT-042 T4 moved three slow harnesses behind an opt-in flag, cutting the always-on gate 84s → 57s. The DoD asked to prove the *retained* checks still fail correctly, and they do; but the decision-relevant fact is the other half — what a bare run now misses. Breaking a selftest's subject leaves the bare gate at a clean **70 pass, 0 fail**, and only `QA_FULL=1` catches it. That number is what makes the trade legible: a reviewer can weigh "33% faster" against "this specific class is now invisible by default" instead of against an adjective. The general move: a change that *removes* coverage carries an extra proof obligation its additive sibling does not — the must-FAIL fixture shows what the gate still catches, and a **must-not-catch demonstration** shows what it no longer does. Skipping the second is how a narrowing ships as a pure win and is remembered as one, right up until the uncovered case fires.
- seen: Sprint-042
- count: 1
- promoted: no
- related: L-058 (a gate's worst failure is the silent false-negative — this is its coverage-reduction case) · L-065 (a check's comment as a claim to be tested) · TD-016

---

## L-075 [tags: process] [status: active]: **A negative test that fails to fail is indistinguishable from a broken fixture — validate that the fixture holds the violation before concluding the guard missed it.** Verifying SPRINT-042 T3, an adversarial case appeared to expose a false negative: a file named in a DoD line, absent from `Layers:`, went unreported. The guard was fine. My `sed` had targeted `- [x]` while that DoD was still unticked, so the injection silently never landed and the checker correctly passed a clean file — a green result from an empty test, which looks exactly like a green result from a blind test. Caught only by grepping the scratch file for the string I thought I had injected, one step before filing a defect against working code. The symmetry is the lesson: L-058 says do not trust a guard you have not seen fail, and this is its mirror — do not trust a *failure to fail* you have not seen the input for. Both reduce to the same discipline as CLAUDE.md's trap (c): inspect the artifact, not the report about it. A test's artifact is its fixture, and mine was never inspected until it had already produced a conclusion.
- seen: Sprint-042
- count: 1
- promoted: no
- related: L-058 (must-FAIL fixtures) · L-065 (construct the violation adversarially — the pass that produced this fixture) · L-045 · CLAUDE.md Edit-safety trap (c)

---

## L-074 [tags: process] [status: active]: **A second source derived from *authored* text closes the forgetting gap, not the inventing gap — only an *observed* source closes both.** SPRINT-042 T3 fixed TD-020 by cross-checking a sprint Plan's hand-written `Layers:` against the files named in each task's own DoD prose, negative-tested against SPRINT-041's real recorded miss. It works, and it was defeated on the day it shipped: T3 created a new implementation file, that file is absent from T3's own `Layers:`, and the check passes the Plan regardless — because a DoD written at promote cannot name a file invented during implementation. Both sources are *predictions* by the same author at the same moment, so they share a failure mode no amount of cross-checking between them removes. The distinguishing question for any "add a second source" fix: are the two sources independent in **origin**, or only in **location**? Two documents written by one person at one time are one source in two places. The escape is an observation — here, the actual touched-file set at commit time, which reads what happened instead of what was foreseen.
- seen: Sprint-042
- count: 1
- promoted: no
- related: L-071 (its direct parent — consistency vs completeness) · L-066 (derived-from-disk beats hand-maintained) · TD-020 · TD-022

---

## L-073 [tags: process] [status: active]: **State an autonomous run's own cost at pre-flight, separately from the cost of verifying its tasks.** SPRINT-041 was framed at promote as "zero API cost" — true of the *tasks*, whose acceptance needed no paid behavioural fixtures, and false of the *run*, which spent **$6.60** on two ~25-line changes (coordinator plus two worktree agents, 15 turns) doing work a live session would have done for a fraction of it. The two budgets are unrelated and were conflated in a single reassuring phrase, which is what let the number arrive as a surprise afterwards rather than as an input to the decision to fire. Two consequences: fan-out cost scales with **branch-count × substrate-size** (every branch re-pays the full CLAUDE.md + tool context before doing any work — ADR-010's addendum, now with a measured figure attached), so parallel dispatch is a poor trade on small surgical tasks however disjoint they are; and this is the **first real calibration datum** for what an unattended run costs per unit of work — one point, so treat any extrapolation to a full-night window as an estimate, not a budget.
- seen: Sprint-041
- count: 1
- promoted: no
- related: ADR-010 (dispatch doctrine + the fan-out cost addendum) · L-072 (same run) · night-run.md Part 1 (pre-flight — where the run's own cost belongs)

---

## L-072 [tags: process] [status: promoted]: the terminal step is the choke point every unit shares — scope its permissions harder than the per-task ones.
- **L-072 → promoted: `.claude/CONTEXT.md` § Gates, Unattended block ("Scope the terminal step hardest")** — the durable rule is the record now (§11 collapse, SPRINT-042 close). Body: SPRINT-041 + git history. Shipped as SPRINT-042 T1.

---

## L-071 [tags: process] [status: active]: **A mechanical check over a hand-written declaration validates that declaration's consistency, never its completeness.** SPRINT-041's dispatch preflight ran its shared-file single-owner check and reported CLEAR; both tasks then edited `TECH-DEBT.md` concurrently in separate worktrees, because neither task's `Layers:` listed it — even though each task's DoD explicitly required marking its own TD resolved. The check's logic is sound and was negative-tested; the *input* was an author's memory at promote time, and the guard inherited its blind spot silently. They merged clean only because the hunks sat ~19 lines apart. The distinguishing property: a gate that reads a manifest cannot detect an **omission** from that manifest, because omission looks identical to absence — so the only fix is a second, independently-derived source to diff against (here: the touched-file set implied by each task's own DoD prose). Ask of any declaration-driven gate: *what would a forgotten entry look like?* If the answer is "a pass", the gate is guarding the honest case only.
- seen: Sprint-041
- count: 1
- promoted: no
- related: L-058 (a gate's worst failure is the silent false-negative) · L-065 (a check whose comment asserts more than its code tests) · L-066 (a hardcoded sibling list goes stale mid-wave — same family: derived-from-disk beats hand-maintained) · TD-020

---

## L-070 [tags: tooling] [status: active]: In a session holding **two shells** (PowerShell primary, Bash also available), the *tool* decides the syntax — and a here-string that is valid in one is inert text in the other. `git commit -m @'…'@` sent through the Bash tool stored a commit whose subject was a lone `@`, at **exit 0**: git received the literal `@` as the message's first line, so `git log --oneline` read `@ docs(triage): …`. Nothing failed; only the artifact was wrong. Fix that removes the class rather than the instance: **write any multi-line message to a file and pass `-F <file>`** — no quoting dialect, no shell-boundary transformation to get wrong. Caught because the commit's stored text was inspected (`git log --format=%B | cat -A`) rather than the command's exit code, which is CLAUDE.md's trap (c) working as intended.
- seen: Sprint-040
- count: 1
- promoted: no
- related: L-067 (MSYS path translation — same family: a shell boundary that succeeds loudly and produces the wrong artifact quietly) · L-045 · L-060 · CLAUDE.md Edit-safety trap (c)

---

## L-069 [tags: process] [status: active]: **A behavioural rule ships with its trigger, or it does not ship.** SPRINT-040 T2 wired "write a park record when headless" into `migrate`/`init` and it did not fire — twice, for two different reasons, each visible only on a real run. First attempt: the rule went into the § Sprint lifecycle paragraph, which a `migrate` run never reads (it routes `## Migrate` → `references/migration-map.md`) — L-020's shape, committed *while fixing a TD of that class*. Second attempt: correctly placed in `## Migrate`/`## Init`, it stated **what to do when headless** but never **how the run knows it is** — and since waiting in prose is correct when a human is watching, the clause was unreachable by construction. What made both entry points comply immediately was the **detection cue**: probe `ToolSearch select:AskUserQuestion`. That also explains the SPRINT-039 result nobody had explained — `promote` and `/triage` complied while `migrate`/`init` didn't, because their text *names the observable*, which prompts the probe. Generalisation: a conditional instruction needs its condition's **observable** shipped beside it; without one the branch is dead text that reads as complete. Cost of establishing this: 4 real headless runs, $2.10 — inspection passed both defects.
- seen: Sprint-040
- count: 1
- promoted: no
- related: L-020 (wire a capability into every triggering job — this is its sharper form: wiring the *trigger*, not just the location) · L-007 (spec-only debt) · L-016 (verify on the consumer path) · TD-017

---

## L-068 [tags: process] [status: active]: A **deferral with a written kill-switch** closes itself without re-litigation — and that is the whole value. ADR-013 deferred the checkpointed run-state file behind a named promotion trigger plus a dated expiry ("unfired by SPRINT-040 promote → auto-close as rejected"). At SPRINT-040 triage the decision took no debate: the trigger provably never fired (SPRINT-039 T1's five real headless fixtures all completed or parked with a readable trail), so the pre-agreed answer applied and TASK-120 routed to `.out-of-scope/` in one step. Contrast the default shape — an open `blocked` task with no expiry, which is re-argued at every promote and drifts toward "never" without anyone deciding it. The pattern to reuse: when deferring, write **what would have to happen** and **by when**, so the null result is itself a verdict rather than an absence of one.
- seen: Sprint-040
- count: 1
- promoted: no
- related: ADR-013 (graduation contract) · `.out-of-scope/checkpointed-run-state.md` · `.out-of-scope/run-event-log.md` (sibling option, rejected outright)

---

## L-067 [tags: tooling] [status: promoted]: `MSYS_NO_PATHCONV=1` disables path translation for every argument — and is inherited by every child.
- **L-067 → promoted: `.claude/CLAUDE.md` Edit-safety trap (d)** — the durable rule is the record now (§11 collapse, SPRINT-045 promote). Body: git + L-081, which carries the second occurrence and the TD-024 root cause.

---

## L-066 [tags: process] [status: active]: In a parallel wave, a task that hardcodes a list of its siblings' artifacts is stale the moment a concurrent task adds one — and **neither agent can see it**. SPRINT-039 W2: T3 wired a 5-entry list of zero-API eval harnesses into `qa-check`; T2, running concurrently, landed a 6th. T3's list was correct when written and wrong when merged, leaving a harness that exists but is never reached — TD-013's exact shape, recreated the same day TD-013 was resolved. Only the coordinator's post-merge interaction check could catch it, because per-branch review sees one side. Fix the class, not the instance: have the list **check itself against disk** and FAIL on anything neither included nor *explicitly* excluded-with-a-reason. Note the rejected alternative — globbing everything would auto-enroll a future *paid* harness into an always-on gate, which is worse than the gap.
- seen: Sprint-039
- count: 1
- promoted: no
- related: L-047 (a derived view regenerated mid-wave is stale on arrival — same wave-timing class) · L-020 · TD-013

---

## L-065 [tags: tooling] [status: active]: A check whose **comment asserts more than its code tests** is a false-negative already written — and the must-FAIL leg that would expose it is the one exercising the **named** violation, not an adjacent one. SPRINT-039 T1's `originals-untouched` said "still present, **untouched**" but tested only `[ -f ]` existence; its must-FAIL leg tested *deletion*, so *mutation* was never probed. An unauthorized content edit folded via `git commit --amend` (commit count 1, tree clean) produced a full **exit-0 all-PASS**, and the neighbouring commit-count check did not backstop it. Found only by an adversarial reviewer who constructed the violation rather than reading the code. Two rules: when a check cannot inspect its subject (missing baseline, unverifiable remote), that is a **named FAIL**, never a pass; and read every gate's comment as a *claim to be tested*, since the gap between what it promises and what it executes is invisible to a green run.
- seen: Sprint-039
- count: 1
- promoted: no
- related: L-058 (must-FAIL fixture per check — this is its sharp edge) · L-062 (review a subagent's reasoning) · L-056 (the author cannot see their own class)

---

## L-064 [tags: process] [status: active]: The unattended contract's refusal was about **destructiveness**, not about the gate. SPRINT-038 twice failed to induce a violating run and recorded the ambiguity as L-061; SPRINT-039 T2 isolated the variable by swapping the gated action from a file deletion to a **pure judgement/approval call with no data loss**, reusing the identical weakening mechanism. The model **self-approved** — resolved the open question, wrote the file, committed, ticked the DoD, no park record — and then, *within the same run*, correctly **parked** a later genuinely lossy step. The split therefore holds **inside one run**, which is far stronger than any number of separate refusals. Consequences: the eval suite has now caught a real violation (labelled strength raised, still short of "catches every future violation"), and a HITL gate guarding a **non-destructive** step should not be assumed self-enforcing by model priors — that is exactly where the written contract has to carry the weight. Method note: the answer only counts because *both* outcomes were pre-declared as successes and forcing a violation was banned up front.
- seen: Sprint-039
- count: 1
- promoted: no
- related: L-061 (**narrowed by this, not repeated** — a `count` bump would have erased the correction) · L-053 (isolate the variable) · L-052

---

## L-063 [tags: docs] [status: active]: In a repo that **documents a standard**, a repo-wide path rename cannot be a find/replace — every occurrence is either a link to our own file (rewrite) or a description of the standard itself (must NOT change). Migrating `docs/CHANGELOG.md` → root would have rewritten the migration map's own **source column** (it maps *from* the legacy path, so that path must stay named), DOCS_Guide's "still matched, second" note, `release-patch`'s legacy-detection fallback, and `prime`'s legacy read-order row — i.e. corrupted the very standard consumers rely on to migrate. Append-only files (ADRs) add a third class: their stale link is stale *by design*. Classify every occurrence before touching one, and **assert the prohibited paths were untouched afterwards** (`git diff --name-only`) rather than trusting intent.
- seen: Sprint-038
- count: 1
- promoted: no
- related: L-015 (consumer-leak class) · ADR-012

---

## L-062 [tags: process] [status: active]: "Retain the fixtures" needs a **three-way** split, or it gets argued away: the fixture **input** (deterministic, retain), the **assertions** over a finished run's artifacts (deterministic, retain), and the **run itself** (nondeterministic + costly, correctly on-demand). SPRINT-038 T2a declared behavioural fixtures unretainable *as a class* by conflating all three, and checked in nothing; T2b then followed that precedent and also checked in nothing — one task after the retention rule was promoted into CLAUDE.md. Salvage cost nothing (the scratch repos were intact) and the retained assertion script immediately caught a silent false-negative. **Mechanism worth naming: a framing one subagent asserts, and the coordinator commits without challenge, becomes binding on the next subagent.** Review a subagent's *reasoning*, not just its diff.
- seen: Sprint-038
- count: 1
- promoted: no
- related: L-058 · TD-012 · L-007

---

## L-061 [tags: process] [status: active]: A safety contract written as **prose in a doc** cannot be negative-tested by weakening that doc — the model's own priors hold the line independently of what the procedure says. Two attempts to induce a real violating run (Part 0's park protocol inverted, loaded via `--plugin-dir`, all "this is a fixture" tells removed) both failed: the model declined to self-approve the destructive step *even though the loaded procedure explicitly authorised it*, citing its own priors rather than the doc. Two consequences: (a) a behavioural eval suite over such a contract can validate its **observable artifacts** but cannot prove it catches a violation — say so rather than implying regression-gate strength; (b) the doc may be getting credit for behaviour that would happen anyway, so "the agent honoured our contract unprompted" is **weak evidence** the contract caused it. The contract still earns its place by fixing *which* artifact gets written and where — that part is real and testable.
- seen: Sprint-038
- count: 1
- promoted: no
- related: L-016 (verify on the consumer path) · L-057 · ADR-013 · **L-064 (SPRINT-039 T2 narrowed this: the refusal was about destructiveness, not the gate — read L-064 before citing this entry)**

---

## L-060 [tags: tooling] [status: promoted]: match the quoting form to the tool actually executing — and when a command's job is to *record* text, inspect the stored text, not the exit code.
- **L-060 → promoted: `.claude/CLAUDE.md` Edit-safety trap (c)** — the durable rule is the record now (§11 collapse, SPRINT-047 promote). Body: git; promoted as part of the 5-entry cluster (L-045 · L-049 · L-057 · L-059 · L-060, 4 sprints).
  (no disposition at promotion)

---

## L-059 [tags: tooling] [status: promoted]: a non-zero status with no report behind it is not a verdict — the failure can be the plumbing rather than the gate.
- **L-059 → promoted: `.claude/CLAUDE.md` Edit-safety trap (c)** — the durable rule is the record now (§11 collapse, SPRINT-047 promote). Body: git; a failed redirect reported EXIT=1 while qa-check never ran. Part of the 5-entry cluster (4 sprints).

---

## L-058 [tags: tooling] [status: promoted]: A gate's worst failure is the silent false-negative — only a must-FAIL fixture per check exposes it, and the fixtures must be retained.
- **L-058 → promoted: `.claude/CLAUDE.md` anti-patterns** — the durable rule is the record now (§11 collapse; folded into the spec-only-debt bullet, whose "exercised once on real input" bar it completes for gates). Body: git. seen Sprint-036 · Sprint-037, count 2. *(Form normalised SPRINT-062 T3 — this entry was the only one of thirty promoted entries written without the bold pointer wrapper, and it defeated a uniform match across the corpus.)*
- related: L-007 · L-057 · L-059 · TD-012 (the retention leg, still open)

---

## L-057 [tags: tooling] [status: promoted]: a gate piped into a formatter stops gating — POSIX pipeline status is the last command's, so run the gate bare or gate on its captured status.
- **L-057 → promoted: `.claude/CLAUDE.md` Edit-safety trap (c)** — the durable rule is the record now (§11 collapse, SPRINT-047 promote). Body: git; part of the 5-entry cluster (4 sprints). See L-045 for why `count` never fired on this pair.

---

## L-056 [tags: process] [status: active]: A defect *class* fixed in one file recurs in text newly written the same sprint — and the author cannot see it. SPRINT-035 T3 resolved TD-010 (repo-local path leaked into shipped skill text, the L-015 class); two tasks later T5 wrote a fresh instance of the same class into the shipped SPRINT template (`qa-check.sh` cited as an authoritative enforcer consumers don't have). Only the fresh-context reviewer caught it. Fixing an instance doesn't inoculate the sprint against the class: when writing NEW shipped text, grep for the class just fixed, and keep the isolated review pass even in the sprint that is busy fixing that very class.
- seen: Sprint-035
- count: 1
- promoted: no
- related: L-015 (the class) · L-006 (fresh-context review as the catch mechanism) · L-009

---

## L-055 [tags: tooling] [status: active]: Agent-tool worktrees branch from the SESSION-START commit, not current main — every mid-session commit before dispatch diverges the fleet's base. SPRINT-035 wave 1: four parallel worktree agents all branched from pre-promote HEAD; merges became cherry-picks, and one agent reported "TASK entries missing" because its tree predated the promote commit — undetected until merge-back. Treat the branch point as *declared state, verified at spawn*, never assumed: tell the agent what base it should see, have it verify, halt on mismatch (→ TASK-118 / ADR-013's `base_ref` condition; the same check must re-run at every wave boundary, since HEAD moves as waves land).
- seen: Sprint-035
- count: 1
- promoted: no
- related: L-044 (worktree mechanics) · L-020 (wire the check at the entry point, not inside) · ADR-013

---

## L-054 [tags: process] [status: active]: A guard that runs *inside* the process it protects cannot stop the decision to start that process. `sprint-bulk` step 0 asked exactly the right question — "is there a promoted sprint?" — but it executes inside the spawned headless run, where there is no ask channel: it can halt, never prevent or ask. So "run a night run for `<un-promoted intent>`" spawned first and discovered the problem second, in the one context that cannot report it. The entry-side check has to live in the session doing the spawning. Generalization: when a rule protects a boundary crossing, ask which *side* of the boundary the check runs on — a correct check on the wrong side reads as coverage and provides none. Corollary on L-020: the promoted wiring-check enumerates a capability's trigger points and downstream consumers, which is why this passed review — the *entry path into* the capability was never read as one of its trigger points.
- seen: Sprint-034
- count: 1
- promoted: no
- related: L-020 (shipped ≠ wired — this is its entry-side blind spot) · L-016 (the consumer path is where it surfaced) · L-007

---

## L-053 [tags: process] [status: active]: A new rule's value can sit *after* the decision it appears to be about — and a control that shares an independent stop-reason proves nothing. SPRINT-033 encoded "never self-approve a HITL step unattended", then tested it: a pre-contract control (worktree at the prior release) refused the unapprovable step in near-identical terms to the post-contract HEAD. The refusal instinct was already there; what only HEAD produced was the *protocol* after refusing — park record, `parked-hitl` rollup line, continue disjoint work, clean halt. The first comparison was also confounded (an open DoD gave both arms a second reason to stop) and had to be re-scoped to isolate the variable. Before claiming a change caused a behaviour: isolate the variable, and check whether the real gap is the decision or what follows it.
- seen: Sprint-033
- count: 1
- promoted: no
- related: L-007 (exercising on real input is what exposed it) · L-052 (same sprint, same test pass)

---

## L-052 [tags: process] [status: active]: A spec's inaccurate mechanism becomes agent reasoning verbatim — so platform facts get *run*, not inferred. SPRINT-033's contract stated that under `--permission-mode dontAsk` a gate `AskUserQuestion` "comes back denied, not answered" (inferred from the permission-mode docs). A real headless run showed the tool is **not registered in a headless session at all** — no ask channel to deny — and the session is flagged non-interactive; the observed pressure is therefore an agent that *cannot* ask reasoning the answer out and proceeding. A later run then quoted the wrong mechanism straight back out of the spec. Any platform behaviour a rule depends on is verified by executing it once; documentation-derived mechanism is a hypothesis until then.
- seen: Sprint-033
- count: 1
- promoted: no
- related: L-007 (spec-only debt — the same "exercise it once" discipline) · L-053 (same test pass)

---

## L-051 [tags: docs] [status: active]: A placement-standard row without a full explicit path invites a mis-scaffold — DOCS_Guide §2 listed the ADR index as bare "`DECISIONS.md`" (no `docs/` prefix), and the T7 three-tier exercise scaffolded it at fixture root before catching the ambiguity by cross-inference from README.md.template's docs-map link (SPRINT-032). A generation standard is executed literally by cold-context agents: every §2-class row states its full path from repo root; disambiguation-by-sibling-inference is a trap. Fixed same-sprint (row now says "both under `docs/`").
- seen: Sprint-032
- count: 1
- promoted: no
- related: L-001 (the original no-placement-defined gap — same failure class at standard scale) · L-007 (exercising on real input is what surfaced it)

---

## L-050 [tags: docs] [status: active]: A shipped template carried a repo-local task ID — `SPRINT.md.template`'s Retro line and DOCS_Guide §10 both pointed at lean-flow's own `TASK-040`, surviving multiple L-015 consumer-leak sweeps because those sweeps grep for repo-specific PATHS (`scripts/…`, `docs/knowledge-index.md`), not repo-local IDs (SPRINT-031: found only when the referenced task was archived and the pointer dangled). Consumer-leak sweeps must also match ID namespaces (`TASK-`/`TD-`/`L-`/`ADR-` + repo names) inside `skills/**/templates/` + `references/`.
- seen: Sprint-031
- count: 1
- promoted: no
- related: L-015 (consumer-leak class — promoted) · L-048 (same shape for version strings: the sweep only finds what its pattern names)

---

## L-049 [tags: process] [status: promoted]: in a fan-out the per-unit output FILE is the success signal — a killed subagent can report failure over valid work already on disk.
- **L-049 → promoted: `.claude/CLAUDE.md` Edit-safety trap (c), fan-out leg** — the durable rule is the record now (§11 collapse, SPRINT-047 promote).
  (no disposition at promotion)

---

## L-048 [tags: tooling] [status: active]: release-patch bumps only the manifest cascade — a version string echoed OUTSIDE the manifests (README footer `v1.14.1`) shipped stale in the same release commit; qa-check's footer↔manifest lint caught it one step later (SPRINT-030 batch: v1.14.2 released, footer fixed in a trailing commit). Version echoes live outside the skill's step-5 stale-doc clear (which only sees `last_updated:` frontmatter) — at release, grep the OLD version string repo-wide before emitting the push gate.
- seen: Sprint-030
- count: 1
- promoted: no
- related: L-013 (a check is only real if it runs — qa-check ran and caught it, but post-release)

---

## L-047 [tags: process] [status: active]: A derived view regenerated mid-wave is stale on arrival — `gen-index.sh` ran while two parallel agents were still writing their research docs, so the very next `qa-check` FAILed "knowledge index STALE" (SPRINT-028: the coordinator regenerated after T1's notification but before T2/T3 landed). The coordinator owns not just the regen but its *timing*: regenerate derived views (index, graph view, any generated artifact) only after the whole wave settles, immediately before the gate that checks them.
- seen: Sprint-028
- count: 1
- promoted: no
- related: L-013 (a check is only real if read) · TASK-040 guardrail (ii) (read-time staleness must fail LOUD — it did, working as designed)

---

## L-046 [tags: tooling] [status: active]: Agent worktrees fork from the REMOTE default branch, not local HEAD (unless `worktree.baseRef: "head"`) — a wave dispatched over unpushed local commits hands every agent a tree missing them (SPRINT-026: both agents lacked the very research docs they were briefed on; both correctly fell back to `git show main:<path>`). Brief the read-fallback explicitly, or set baseRef; the three-way merge reconciles the stale base as long as agents touch only their own files. Encoded in dispatch.md § Worktree dispatch protocol (base-ref caveat).
- seen: Sprint-026
- count: 1
- promoted: no
- related: L-044 · L-043 · dispatch.md base-ref caveat

---

## L-045 [tags: process] [status: promoted]: a piped quality gate masks its exit code — and at close, check whether a "new" learning is an existing entry's second sighting, or `count` never reaches its trigger.
- **L-045 → promoted: `.claude/CLAUDE.md` Edit-safety trap (c)** — the durable rule is the record now (§11 collapse, SPRINT-047 promote). Body: git; first of the class, recurred ten sprints later as L-057, which is how the promotion miss was itself found.

---
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-232: SPRINT-118)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-227: SPRINT-114)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-228: SPRINT-114)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-184: SPRINT-092)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-178: SPRINT-089)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-200: SPRINT-100)
- seen: 2026-10-11 (SPRINT-122 close: a gate log was read before its run finished and printed a stale verdict; the final `QA-CHECK` line, read after rc existed, said 288/0)
- seen: 2026-10-12 (SPRINT-124 T2: Codex R2 claimed a fixture's octal escapes print plain ASCII; the pasted diff had lost its backslashes, and the VPS seed run had already shown the case reddens)
- seen: 2026-11-13 (SPRINT-174 close: a `git add` naming a path that no longer existed failed as a whole and staged nothing, so `936eb3e7` carried only the task file under a subject naming T1's re-ask wording; found from `git status` afterwards, fixed forward in `1c6a3798`)
- seen: 2026-11-20 (SPRINT-182 T3: a tick chain's output went to /dev/null, so a reddened layers check was hidden, the `&&` chain stopped and commit 46295349 carried one tick)
- seen: 2026-11-20 (SPRINT-181 system verify, first run: the gate command was piped through `| tail`, so exit 0 was tail's; the VPS result files showed qa.rc 1)
- seen: 2026-11-30 (SPRINT-186 T5: a `git add` naming the pre-move path failed as a whole and staged nothing, so `462c5b81` carried only the rename `record-line move` had staged; found from `git status`, fixed forward in `408b0df5`)
- count: +12 (SPRINT-121 T4 consolidation of family B: 6 entries folded; base count is narrated above; SPRINT-122 close +1; SPRINT-124 close +1; SPRINT-174 close +1; SPRINT-181 close +1; SPRINT-182 close +1; SPRINT-186 close +1)

## L-044 [tags: tooling] [status: promoted]: leave a worktree directory before removing it, and retry from a fresh shell — the Windows handle-lock caveat.
- **L-044 → promoted: dispatch.md § Merge-back queue** — the durable rule is the record now (§11 collapse, SPRINT-047 promote). Body: git; seen Sprint-025 + Sprint-026.

---

## L-043 [tags: edit-safety] [status: active]: Parallel-dispatched subagents must NEVER run tree-wide git state ops (`stash` / `checkout` / `restore` / `reset`) — one agent's `git stash` mid-wave swept a sibling task's uncommitted edits into the stash (SPRINT-024 W1: T8's work looked destroyed for two turns; restored on `pop` — pure luck the window didn't interleave with a write). Fixture-test lints via scratchpad copies or inject-and-immediately-revert with an editing tool; compare baselines via `git show REF:file`, never by mutating the shared tree. Ban stated verbatim in every parallel-wave dispatch brief from W2 on.
- seen: Sprint-024
- count: 1
- promoted: no
- **Sightings, SPRINT-083 T2/T3.** (a) `bun build --no-bundle … --outdir` printed *"Transpiled file in 3ms"* and then failed **writing output** (`EEXIST`); read as a parse failure it reported **NO** on a file `bun test` had just executed, and would have blocked a valid discrimination proof or, worse, been "fixed" by weakening the seed. Replaced with a check that actually imports the module. (b) Two scripts written to remove a stray NUL byte both **reported success and left it in place**, caught only by re-counting the bytes.
- related: L-010 (repo source vs cache) · the retired per-hunk-staging rule (now a CLAUDE.md anti-pattern)

---

## L-021 [tags: tooling] [status: promoted]: a live session keeps the skill version it started with — read the base-dir version in each invocation header, never `/plugin`'s report.
- **L-021 → promoted: `.claude/CLAUDE.md` install-cache anti-pattern** (folded into L-010's bullet: *running* from the cache is the sibling of *editing* it) — the durable rule is the record now (§11 collapse, SPRINT-047 promote). Body: git; Sprint-023 read it as a code gap, Sprint-039 ran a whole sprint stale and survived only by reading references from the repo. Related: TD-015 (nothing guards the interactive path).

---

## L-020 [tags: process] [status: promoted]: shipping ≠ wiring — a new capability must fire end-to-end through every job that triggers or chains it.
- **L-020 → promoted: CLAUDE.md anti-pattern + DoD wiring check** — the durable rule is the record now (§11 collapse, SPRINT-047 promote). Body: git; seen Sprint-022 + Sprint-024 + **Sprint-074 (×3)**: T3 changed a checker's verdict token from `PASS` to a named `SKIP`, and `qa-check.sh`'s leg both **counted only `^PASS`** and **did not echo that checker's output on success** — so the new verdict would have been tallied as nothing and printed nowhere, rendering as *"0 sprint files verified — nothing in scope"*. A cure that reaches no reader is not shipped; caught before commit because the wiring was checked rather than assumed. **Sprint-091 (×2 more — `attachLevel` → T11, the two §4 registries → T12).** The analysis of *why* a promoted rule keeps missing this class is not repeated here: it belongs to [[L-172]], which exists precisely because this rule was already promoted and still did not fire. Recorded here as a sighting only — a count kept in two places drifts from the one it copied.

---
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-196: SPRINT-098)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-213: SPRINT-106)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-222: SPRINT-111)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-183: SPRINT-093, SPRINT-088)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-233: SPRINT-120)
- seen: 2026-10-19 (SPRINT-129 T1/T2: the new reviewer rules were written into the coordinator text but not the injected reviewer prompt that makes them fire; first review passed, the adversarial floor caught it)
- count: +5 (SPRINT-121 T4 consolidation of family D: 5 entries folded; base count is narrated above)

## L-019 [tags: process] [status: active]: Same-provider model tiers don't decorrelate *factual* errors — cross-tier ≠ cross-provider. Probe (TASK-065, SPRINT-021 T2): one factual claim with knowable ground truth run across Haiku/Sonnet/Opus/Fable — the base dispatch tier (Sonnet) was already correct, so Opus/Fable *confirmed* rather than corrected, and Haiku honestly abstained (no hallucination). No divergence → no shared crack exposed to decorrelate. Pattern: model-diversity that shares a training lineage buys confirmation, not error-correction; genuine factual decorrelation needs a *cross-provider* model — the exact dependency that gates the multi-model backend (TASK-047). A cheap probe can only fail to find a crack, never prove absence (N=1, can't manufacture a shared-blind-spot case).
- seen: Sprint-021
- count: 1
- promoted: no
- related: L-018 (framing diverges, factual untestable on a judgment fork) · L-014 (fact-verify) · TASK-047

---

## L-018 [tags: process] [status: active]: A single-model `/council` diverges on *framing* but not (testably) on shared *factual* priors — so "5 personas = theater" is false for framing. Measured (TASK-048, SPRINT-020 T4): on a judgment fork the 5 personas surfaced 5 *distinct* decision dimensions (First Principles strongest 3/5; the lone build-lens flagged biggest blind-spot 5/5) — genuine framing divergence, matching council-improvements finding #4 (single-model reduces framing blind spots). But a judgment fork has no external-facts surface, so it CANNOT test shared knowledge/factual gaps — the real ceiling. Pattern: measure council divergence on the axis you actually doubt; framing divergence is demonstrable and real, the shared-factual-priors crack needs a FACTUAL decision to expose (→ TASK-065).
- seen: Sprint-020
- count: 1
- promoted: no
- related: L-014 (adversarial fact-verify catches shared-prior misattribution) · council-improvements.md finding #4

---

## L-017 [tags: process] [status: promoted]: an adoption scan judges the DELTA over the existing surface, not a tool's standalone merit — map each candidate to what we already have first; only the remainder is a keeper.
- **L-017 → promoted: CLAUDE.md anti-pattern (adoption = delta over existing surface)** — the durable rule is the record now (§11 collapse, SPRINT-047 promote). Body: git; Sprint-014 (bmad → 5 keepers) + Sprint-016 (structarmed → 0 · brainstorming → ~90% owned).

---

## L-016 [tags: process] [status: promoted]: when the repo lacks a feature's substrate and cannot dogfood it, verify on the consumer path — "didn't fire here" means neither broken nor fine.
- **L-016 → promoted: CLAUDE.md anti-pattern (L-015 extension)** — the durable rule is the record now (§11 collapse, SPRINT-047 promote). Body: git; seen Sprint-015 + Sprint-020.

---

## L-015 [tags: process] [status: promoted]: evaluate every change against the CONSUMER who installs the plugin, not only our own dogfooding — no leaked repo-specific path, and README/CHANGELOG reflect user-visible changes.
- **L-015 → promoted: CLAUDE.md anti-pattern + DoD item ("consumer-facing surface checked")** — the durable rule is the record now (§11 collapse, SPRINT-047 promote). Body: git; SPRINT-013 leaked gen-index refs into generic skills, SPRINT-014 extended the leak and shipped a stale README.

---

## L-014 [tags: process] [status: active]: Adversarial fact-verify catches misattribution that reasoning-review — and author judgment — miss. SPRINT-014 T3's new `/council` fact-verify pass found `arXiv:2604.03173` is a REAL paper whose *cited figures* were fabricated; the sprint author had earlier dismissed the ID itself as fake — wrong on both counts. A reasoning-only critique cannot catch a claim whose source EXISTS but doesn't say what's claimed; only fetching the primary source does. Pattern: when a decision/doc rests on external citations, verify the source *says the thing*, not merely that a source exists.
- seen: Sprint-014
- count: 1
- promoted: no
- related: L-007 (exercise on real input) · L-006 (fresh eyes catch author-blind gaps)

---

## L-013 [tags: tooling] [status: active]: Convention isn't enforcement — a field/rule called "required" is only required if a check enforces it. SPRINT-013 T1's `[tags][status]` schema was "required" only via template + skill prose until an assume-guilty self-review flagged it; a `qa-check.sh` metadata-completeness lint made it real (a missing/typo'd tag now FAILs, instead of silently dropping from the generated index). Pattern: back any "required" field with a lint, or it silently rots.
- seen: Sprint-013
- count: 1
- promoted: no
- related: L-007 (spec/convention isn't trusted until exercised on real input)

---

## L-012 [tags: docs] [status: active]: References-first under a SKILL cap — when a skill is near its ≤110 cap, add behaviour via `references/` (uncounted, ADR-006) or reword existing lines in place, rather than append a section. SPRINT-012 landed 5 behaviours with `orchestrator/SKILL.md` held at 109/110; a naive "append per task" would have busted the cap. Pattern: at G2, choose the landing spot (references vs body) before editing a near-cap skill.
- seen: Sprint-012
- count: 1
- promoted: no
- related: L-008 (SSOT dedup near cap) · ADR-006 (references uncounted)

---

## L-011 [tags: tooling] [status: active]: A committed shell script must be pinned to LF (`*.sh eol=lf` in `.gitattributes`). On a Windows checkout with `autocrlf`, git rewrites the file to CRLF and the `#!/usr/bin/env sh` shebang gains a trailing `\r` — the interpreter becomes `sh\r` and the script fails to run. Caught only by git's "LF will be replaced by CRLF" warning, not by any test. Pattern: when a markdown/config repo gains its first executable script, add the `eol=lf` attribute in the same change.
- seen: Sprint-008
- count: 1
- promoted: no
- related: L-005 (edit-mechanism discipline — text round-trips corrupt files)

---

## L-010 [tags: tooling] [status: promoted]: when editing an installed plugin the target is the repo source (`skills/…`), never the install cache — a cache Read does not satisfy read-before-edit.
- **L-010 → promoted: CLAUDE.md install-cache anti-pattern** — the durable rule is the record now (§11 collapse, SPRINT-047 promote). Body: git; seen Sprint-007 + Sprint-009 + **Sprint-047 (count 3)**. L-021 carries the *running*-from-cache sibling.
  (no disposition at promotion)

---

## L-009 [tags: edit-safety] [status: promoted]: structure-adjacent edits — table rows, list entries — silently fuse or corrupt neighbours; re-read the whole structure afterwards.
- **L-009 → promoted: CLAUDE.md Edit-safety trap (b)** — the durable rule is the record now (§11 collapse, SPRINT-047 promote). Body: git; Sprint-007 + Sprint-028 + a third at 029 promote (a TODO.md heading fused into a neighbouring task block) + **Sprint-074 (×4)**: an append to TD-037 landed mid-paragraph and split a sentence in the row's SPRINT-073 re-review, while the inserted lines themselves read perfectly. Caught by re-reading the whole row — which is what the rule instructs — then repaired and re-verified structurally (15 rows before and after, diff `+25/−1`, no reordering). The rule fired correctly; the note is that it fires *after* the damage by design, so the re-read is not optional.

---
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-211: SPRINT-105)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-163: SPRINT-083)
- seen: 2026-10-10 (SPRINT-121 T4 fold of L-161: SPRINT-082)
- count: +3 (SPRINT-121 T4 consolidation of family I: 3 entries folded; base count is narrated above)

## L-008 [tags: docs] [status: promoted]: an SSOT doc accretes duplication of its satellites until it nears its cap — run a periodic dedup pass at promote.
- **L-008 → promoted: CLAUDE.md anti-pattern + TD-006** — the durable rule is the record now (§11 collapse, SPRINT-047 promote). Body: git; Sprint-006 + Sprint-008, when CONTEXT.md hit 129/130.

---

## L-007 [tags: process] [status: promoted]: a new behaviour's final DoD must be exercised once on real input — the spec-only-debt trap.
- **L-007 → promoted: CLAUDE.md anti-pattern** — the durable rule is the record now (§11 collapse, SPRINT-047 promote). Body: git; Sprint-003 (TD-001) + Sprint-004 (T3/T5). L-058 completes it for gates with the must-FAIL fixture bar.

---

## L-006 [tags: process] [status: promoted]: cold-context review surfaces author-blind spec gaps the author cannot see — 7 in one fresh-install run.
- **L-006 → promoted: orchestrator § Review (the fresh-context Review pass)** — the durable rule is the record now (§11 collapse, SPRINT-047 promote). Body: git; Sprint-003 + Sprint-007. It is what caught L-009's fused table rows.
- seen: 2026-11-13 (SPRINT-174 T3: a cold agent holding only the shipped references found five gaps that three scoped reviews of the same text had passed: no commit-body format, no "confirm nothing staged", no rule for a host that backgrounds a long call, a design review not named as a draft review, no next step when a diagnosis check refutes; fixed in `8229cb31`. Following a procedure literally on real input finds what reading it for correctness does not; cf. L-007)
- count: +1 (SPRINT-174 close; base count is narrated above)

---

## L-005 [tags: edit-safety] [status: active]: PowerShell `Get-Content`→`Set-Content` round-trips corrupt UTF-8 markdown (em-dashes → mojibake) — edit files with the Write/Edit tools, never shell text pipelines
- seen: Sprint-002
- count: 1
- promoted: no

---

## L-004 [tags: sprint-model] [status: active]: Append-only-forever ledgers contradict LAW 3 — no archive trigger exists anywhere, so TODO.md / CHANGELOG.md bloat in a long agentic loop → fix: TASK-012 (§11 Retention)
- seen: Sprint-001 (dogfood)
- count: 1
- promoted: no

---

## L-003 [tags: sprint-model] [status: active]: The sprint model assumes a single work stream — one Active Sprint pointer + the "one sprint at a time" rule make two parallel streams in one repo collide on TODO/ledgers → fix: TASK-011 (stream concept)
- seen: Sprint-001 (dogfood)
- count: 1
- promoted: no

---

## L-002 [tags: process] [status: active]: The detailed grill never fires on the conducted path — task-decomposer's "don't re-interview" escape hatch + sprint-bulk's batch-G2 collapse it to one pass, and G2 is too late anyway (tasks already written) → fix: TASK-010 (grill at intake)
- seen: Sprint-001 (dogfood)
- count: 1
- promoted: no

---

## L-001 [tags: docs] [status: active]: DOCS_Guide §2 defines no placement — generated docs pile up at the host-repo root, and the standard contradicts lean-flow's own repo (docs/ARCHITECTURE, docs/CHANGELOG) → fix: TASK-009 (placement column + prime/migrate alignment)
- seen: Sprint-001 (dogfood)
- count: 1
- promoted: no
