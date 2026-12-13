// TASK-653: real CLI writes, real parsing checks, and git hash-object on every refusal.
// Run: bun --no-env-file evals/run-record-line-fixtures.ts
// Scratch repos stay inside the fixture directory; never mutate the host sprint/task store.
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, realpathSync, rmdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const FIXTURES = join(ROOT, "evals/fixtures/record-line");
const WRITER = join(ROOT, "scripts/lib/record-line.ts");
const LOG = "docs/sprint/logs/SPRINT-901-fixture.md";
const SPRINT = "docs/sprint/SPRINT-901-fixture.md";
const MEMBER = "docs/work/todo/TASK-901-fixture.md";
const started = performance.now();
let pass = 0;
let fail = 0;
const scratch = mkdtempSync(join(FIXTURES, ".tmp-"));
const env = { ...process.env, GIT_CONFIG_GLOBAL: process.platform === "win32" ? "NUL" : "/dev/null", GIT_CONFIG_NOSYSTEM: "1" };

function run(cwd: string, cmd: string, args: string[], extraEnv: Record<string, string> = {}) {
  const r = spawnSync(cmd, args, { cwd, env: { ...env, ...extraEnv }, encoding: "utf8" });
  return { code: r.status, out: `${r.stdout ?? ""}${r.stderr ?? ""}${r.error ?? ""}` };
}
function git(cwd: string, ...args: string[]) {
  const r = run(cwd, "git", ["-c", "user.name=Fixture", "-c", "user.email=fixture@example.invalid", "-c", "core.autocrlf=false", ...args]);
  if (r.code !== 0) throw new Error(r.out);
  return r.out.trim();
}
function check(name: string, condition: boolean, detail = "") {
  console.log(`${condition ? "PASS" : "FAIL"}  ${name}${condition ? "" : ` -- ${detail}`}`);
  condition ? pass++ : fail++;
}
function put(root: string, path: string, text: string) {
  mkdirSync(dirname(join(root, path)), { recursive: true });
  writeFileSync(join(root, path), text);
}
function fixture(name: string, history = false) {
  const root = join(scratch, name);
  put(root, LOG, "# Execution Log\n");
  put(root, MEMBER, readFileSync(join(FIXTURES, "member.md"), "utf8"));
  for (const folder of ["backlog", "todo", "in_progress", "review", "done", "cancel"]) mkdirSync(join(root, "docs/work", folder), { recursive: true });
  if (history) {
    const sprint = readFileSync(join(FIXTURES, "sprint.md"), "utf8");
    put(root, SPRINT, sprint.replace("__COMMIT__", "0000000"));
    git(root, "init", "-q");
    git(root, "add", ".");
    git(root, "commit", "-qm", "fixture baseline");
    put(root, SPRINT, sprint.replace("__COMMIT__", git(root, "rev-parse", "HEAD")));
    git(root, "commit", "-qam", "record freeze");
  }
  return root;
}
function writer(root: string, args: string[], extraEnv: Record<string, string> = {}) {
  return run(root, process.execPath, ["--no-env-file", WRITER, ...args, "--root", root], extraEnv);
}
function wrote(root: string, args: string[]) {
  const r = writer(root, args);
  if (r.code !== 0) throw new Error(`writer ${args[0]}: ${r.out}`);
  return r.out;
}
function review(root: string, log = LOG) {
  return run(root, "sh", [join(ROOT, "scripts/lib/check-review-depth.sh"), join(root, log)]);
}
function freeze(root: string, close = false) {
  return run(root, process.execPath, ["--no-env-file", join(ROOT, "scripts/lib/check-sprint-by-reference.ts"), join(root, SPRINT), "--scope-change", ...(close ? ["--close"] : [])]);
}
function scenario(name: string, fn: () => void) {
  try { fn(); } catch (e) { check(name, false, String(e)); }
}
// Include path inventory, raw blob hashes and the index: even a partial move/create must be visible.
function snapshot(root: string): string {
  const files: string[] = [];
  const directories: string[] = [];
  function walk(dir: string) {
    for (const e of readdirSync(dir, { withFileTypes: true })) {
      if (e.name === ".git") continue;
      const p = join(dir, e.name);
      if (e.isDirectory()) { directories.push(p); walk(p); }
      else if (e.isFile()) files.push(p);
    }
  }
  walk(root);
  if (existsSync(join(root, ".git/index"))) files.push(join(root, ".git/index"));
  files.sort();
  return directories.sort().join("\n") + "\n" + files.join("\n") + "\n" + git(root, "hash-object", "--no-filters", "--", ...files);
}
function refusal(root: string, name: string, args: string[], field: string, code = 2) {
  const before = snapshot(root);
  const r = writer(root, args);
  const unchanged = snapshot(root) === before;
  check(`refusal ${name}: exit ${code}, names ${field}, hash-object unchanged`, r.code === code && (r.out.includes(`record-line: ${field}:`) || (field === "box" && /^tick-box: TASK-\d+ .*\bbox\b/m.test(r.out))) && unchanged, r.out);
}

try {
  scenario("log commands", () => {
    const root = fixture("logs");
    wrote(root, ["consequence", "--log", LOG, "--tn", "T1", "--behaviour", "low", "--governance", "low"]);
    wrote(root, ["review", "--log", LOG, "--tn", "T1", "--depth", "self-review", "--behaviour", "low", "--governance", "low"]);
    check("consequence + review: exact parser contract", readFileSync(join(root, LOG), "utf8") === "# Execution Log\nconsequence · T1 · behaviour:low · governance:low\nreview · T1 · self-review · behaviour:low · governance:low\n");
    const r = review(root);
    check("consequence + review: real check passes with one record", r.code === 0 && /PASS.*1 review record\(s\), 1 self-review/.test(r.out), r.out);
    wrote(root, ["builder-check", "--log", LOG, "--tn", "T1", "--contradictions", "2", "--questions", "0", "--settled", "facts settled by the parser"]);
    check("builder-check: existing line shape", readFileSync(join(root, LOG), "utf8").endsWith("builder-check · T1 · 2 contradictions · 0 questions · facts settled by the parser\n"));
  });

  scenario("SPRINT-171 real replay", () => {
    const replay = JSON.parse(readFileSync(join(FIXTURES, "replay.json"), "utf8")) as { source: string; cases: { tn: string; line: string; finding: string }[] };
    const archive = readFileSync(join(ROOT, replay.source), "utf8").split(/\r?\n/);
    for (const c of replay.cases) {
      const actual = archive.filter((line) => line.startsWith(`consequence · ${c.tn} · `));
      if (actual.length !== 1 || actual[0] !== c.line) throw new Error(`archived ${c.tn} consequence changed: ${actual}`);
      const root = fixture(`replay-${c.tn}`);
      const fields = actual[0]!.split(" · ");
      const dims = ["--behaviour", fields[2]!.split(":")[1]!, "--governance", fields[3]!.split(":")[1]!];
      wrote(root, ["consequence", "--log", LOG, "--tn", c.tn, ...dims]);
      check(`SPRINT-171 ${c.tn}: original consequence, later reviews dropped`, readFileSync(join(root, LOG), "utf8") === `# Execution Log\n${c.line}\n`);
      const before = review(root);
      const failures = before.out.split(/\r?\n/).filter((l) => l.startsWith("FAIL"));
      check(`SPRINT-171 ${c.tn}: must-FAIL ${c.finding}`, before.code === 1 && failures.length === 1 && failures[0]!.includes(`${c.finding}:`) && failures[0]!.includes(c.tn), before.out);
      wrote(root, ["review", "--log", LOG, "--tn", c.tn, "--depth", "scoped-reviewer", ...dims]);
      const after = review(root);
      check(`SPRINT-171 ${c.tn}: written completed review clears finding`, after.code === 0 && /PASS.*1 review record/.test(after.out), after.out);
    }
  });

  scenario("scope-change", () => {
    const root = fixture("scope", true);
    put(root, MEMBER, readFileSync(join(root, MEMBER), "utf8").replace("first box", "amended criterion"));
    const before = freeze(root);
    check("scope-change: real freeze check reaches edited criterion", before.code === 1 && /FAIL  FREEZE-EDIT TASK-901/.test(before.out), before.out);
    wrote(root, ["scope-change", "--log", LOG, "--date", "2026-11-12", "--summary", "T1 amended criterion; owner reconfirmed G2"]);
    check("scope-change: exact heading", readFileSync(join(root, LOG), "utf8").endsWith("### 2026-11-12 | scope-change | T1 amended criterion; owner reconfirmed G2\n"));
    const after = freeze(root);
    check("scope-change: Tn resolves through frozen Cites, real check clears", after.code === 0 && /covered by a scope-change entry/.test(after.out) && /1 scope-change entry checked/.test(after.out), after.out);
  });

  scenario("tick delegation", () => {
    const root = fixture("tick", true);
    const initial = readFileSync(join(root, MEMBER), "utf8").replace(/\r?\n/g, "\r\n");
    put(root, MEMBER, initial);
    const r = wrote(root, ["tick", "TASK-901", "1", "reviewed with the real checks"]);
    check("tick: exact evidence suffix, CRLF and continuation preserved", readFileSync(join(root, MEMBER), "utf8") === initial.replace("- [ ] first box", "- [x] first box ✓ reviewed with the real checks"));
    check("tick: delegates both real checks", /check-sprint-by-reference: \d+ pass, 0 fail/.test(r) && /check-layers-completeness: \d+ pass, 0 fail/.test(r), r);
    refusal(root, "already ticked", ["tick", "TASK-901", "1", "again"], "box");
    refusal(root, "wrong box after successful tick", ["tick", "TASK-901", "3", "checked"], "box");
    const bad = writer(root, ["tick", "TASK-901", "2", "checked `undeclared.md`"]);
    check("tick: downstream FAIL stays visible, exit 1 preserves tick-box contract", bad.code === 1 && /FAIL  member-layers-incomplete/.test(bad.out) && /^tick-box: TASK-901 box 2 stays ticked, but a gate checker FAILed/m.test(bad.out) && /- \[x\] second box ✓ checked `undeclared.md`/.test(readFileSync(join(root, MEMBER), "utf8")), bad.out);
  });

  // TASK-727: sprint resolution must refuse before writing, through the real tick delegation.
  for (const count of [0, 2]) scenario(`tick with ${count} sprint matches`, () => {
    const root = fixture(`tick-sprint-${count}`);
    const sprint = readFileSync(join(FIXTURES, "sprint.md"), "utf8");
    for (let i = 0; i < count; i++) put(root, `docs/sprint/SPRINT-901-${i}.md`, sprint);
    const before = git(root, "hash-object", "--no-filters", MEMBER);
    const r = writer(root, ["tick", "TASK-901", "1", "must not be written"]);
    check(`tick ${count} sprint matches: exit 2`, r.code === 2, `exit ${r.code}: ${r.out}`);
    check(`tick ${count} sprint matches: named refusal with count and nothing written`, r.out.includes(`tick-box: SPRINT-901 resolves to ${count} top-level file(s) in docs/sprint/ -- expected exactly one -- nothing written`), r.out);
    check(`tick ${count} sprint matches: member hash-object unchanged`, git(root, "hash-object", "--no-filters", MEMBER) === before, r.out);
  });

  // A present but unusable sprint field is not an unstamped standalone task.
  for (const [name, stamp] of [
    ["typo", "sprint: SPRINT-90X"],
    ["empty", "sprint:"],
    ["duplicate", "sprint: SPRINT-901\nsprint: SPRINT-902"],
  ] as const) scenario(`tick with ${name} sprint field`, () => {
    const root = fixture(`tick-stamp-${name}`, true);
    const before = readFileSync(join(root, MEMBER), "utf8").replace(/^sprint:.*$/m, stamp);
    put(root, MEMBER, before);
    const r = writer(root, ["tick", "TASK-901", "1", "must not be written"]);
    check(`tick ${name}: sprint field refused before writing`, r.code === 2 &&
      /tick-box: .*sprint:.*nothing written/.test(r.out) && readFileSync(join(root, MEMBER), "utf8") === before, r.out);
  });

  scenario("tick with a bare-digit sprint stamp", () => {
    const root = fixture("tick-stamp-bare-digits", true);
    const initial = readFileSync(join(root, MEMBER), "utf8").replace(/^sprint: SPRINT-901$/m, "sprint: 901");
    put(root, MEMBER, initial);
    const r = wrote(root, ["tick", "TASK-901", "1", "bare-digit sprint evidence"]);
    check("tick bare digits: exact tick and evidence", readFileSync(join(root, MEMBER), "utf8") === initial.replace("- [ ] first box", "- [x] first box ✓ bare-digit sprint evidence"));
    check("tick bare digits: delegates both real checks", /check-sprint-by-reference: \d+ pass, 0 fail/.test(r) && /check-layers-completeness: \d+ pass, 0 fail/.test(r), r);
  });

  scenario("tick without sprint stamp", () => {
    const root = fixture("tick-no-stamp");
    const initial = readFileSync(join(root, MEMBER), "utf8").replace(/^sprint:.*\r?\n/m, "");
    put(root, MEMBER, initial);
    const r = wrote(root, ["tick", "TASK-901", "1", "no sprint evidence"]);
    check("tick no stamp: exact tick and evidence, checks skipped", readFileSync(join(root, MEMBER), "utf8") === initial.replace("- [ ] first box", "- [x] first box ✓ no sprint evidence") && r.includes("tick-box: no sprint: stamp on the member -- freeze and layers checks skipped") && !/check-sprint-by-reference:|check-layers-completeness:/.test(r), r);
  });

  // TASK-721 (L-326): several boxes in one call, each gate checker run once; every pair validated before any write.
  scenario("multi-box tick", () => {
    const root = fixture("tick-multi", true);
    const once = (out: string, re: RegExp) => (out.match(new RegExp(re.source, "gm")) ?? []).length === 1;
    refusal(root, "multi tick with one out-of-range box writes nothing", ["tick", "TASK-901", "1", "ok", "9", "ok"], "box");
    refusal(root, "multi tick naming a box twice writes nothing", ["tick", "TASK-901", "1", "ok", "1", "again"], "box");
    refusal(root, "multi tick with a dangling box writes nothing", ["tick", "TASK-901", "1", "ok", "2"], "arguments");
    const r = wrote(root, ["tick", "TASK-901", "1", "first evidence", "2", "second evidence"]);
    const text = readFileSync(join(root, MEMBER), "utf8");
    check("multi tick: both boxes ticked with their own evidence", text.includes("- [x] first box ✓ first evidence") && text.includes("- [x] second box ✓ second evidence"), text);
    check("multi tick: each checker's verdict line printed exactly once", once(r, /^check-sprint-by-reference: \d+ pass, 0 fail$/) && once(r, /^check-layers-completeness: \d+ pass, 0 fail$/), r);
  });

  // TASK-722: `precheck` gives a coordinator write the gate's own finding before it is committed. One must-FAIL per
  // class, each naming the checker's finding text, and one clean write that passes with exit 0 and no FAIL line.
  scenario("precheck", () => {
    const pre = (root: string, subject: string) => writer(root, ["precheck", "TASK-901", "--subject", subject]);
    const clean = fixture("precheck-clean", true);
    put(clean, MEMBER, readFileSync(join(clean, MEMBER), "utf8").replace("- [ ] first box", "- [x] first box ✓ checked"));
    git(clean, "add", MEMBER);
    const ok = pre(clean, "sprint(901) T1: tick the first box");
    check("precheck clean: a correct write passes, exit 0, no FAIL", ok.code === 0 && !/^FAIL/m.test(ok.out) && /^record-line precheck: PASS -- TASK-901 as T1/m.test(ok.out), ok.out);

    const a = fixture("precheck-a", true);
    put(a, MEMBER, readFileSync(join(a, MEMBER), "utf8").replace("- [ ] second box", "- [x] second box ✓ checked `undeclared.md`"));
    git(a, "add", MEMBER);
    const ra = pre(a, "sprint(901): tick note");
    check("precheck (a) record line: a tick note naming an undeclared path gets member-layers-incomplete", ra.code === 1 && /^FAIL  member-layers-incomplete/m.test(ra.out), ra.out);

    const b = fixture("precheck-b", true);
    put(b, "src/a.ts", "export {};\n");
    git(b, "add", "src/a.ts");
    const rb = pre(b, "fix: a change with no sprint subject");
    check("precheck (b) subject: an unattributed subject gets the gate's attribution finding", rb.code === 1 && /^FAIL  docs\/sprint\/SPRINT-901-fixture\.md layers observed: commit attributable to no task and not coordinator bookkeeping: \(pending\):src\/a\.ts$/m.test(rb.out), rb.out);

    const c = fixture("precheck-c", true);
    put(c, "src/a.ts", "export {};\n");
    git(c, "add", "src/a.ts");
    const rc = pre(c, "sprint(901) T1: touch a file T1 never declared");
    check("precheck (c) staged file: a file outside the task's Layers gets the gate's layers finding", rc.code === 1 && /^FAIL  docs\/sprint\/SPRINT-901-fixture\.md layers observed: changed by a task that never declared it: T1:src\/a\.ts$/m.test(rc.out), rc.out);

    const d = fixture("precheck-d", true);
    put(d, "docs/research/note.md", "---\nid: note\ndomain: x\nstatus: current\ntags: [process]\nrelated: [TASK-1]\n---\n# note\n");
    git(d, "add", "docs/research/note.md");
    const rd = pre(d, "sprint(901): file a research note");
    check("precheck (d) corpus ref: a related: id outside the corpus gets the gate's dangling-ref finding", rd.code === 1 && /^FAIL  corpus dangling refs: note\.md:TASK-1$/m.test(rd.out), rd.out);

    // The gate reads a member `Task:` trailer before the subject; precheck mirrors it (review finding, TASK-722).
    const t = fixture("precheck-trailer", true);
    put(t, "src/a.ts", "export {};\n");
    git(t, "add", "src/a.ts");
    const rt = writer(t, ["precheck", "TASK-901", "--subject", "wip: no sprint subject", "--trailer", "TASK-901"]);
    check("precheck trailer: a member trailer is checked against its governing Tn's Layers", rt.code === 1 && /^FAIL  docs\/sprint\/SPRINT-901-fixture\.md layers observed: member-out-of-layers: changed by a member outside its governing Tn's Layers: TASK-901\(T1\):src\/a\.ts$/m.test(rt.out), rt.out);
    const tc = fixture("precheck-trailer-clean", true);
    put(tc, MEMBER, readFileSync(join(tc, MEMBER), "utf8").replace("- [ ] first box", "- [x] first box ✓ checked"));
    git(tc, "add", MEMBER);
    const rtc = writer(tc, ["precheck", "TASK-901", "--subject", "wip: no sprint subject", "--trailer", "TASK-901"]);
    check("precheck trailer clean: the member's own file under its trailer passes, not UNATTRIBUTED", rtc.code === 0 && !/^FAIL/m.test(rtc.out), rtc.out);
  });

  // TASK-725: correcting disk without re-staging must never clear a staged finding.
  scenario("precheck staged snapshot", () => {
    const pre = (root: string, subject = "sprint(901): coordinator write") => writer(root, ["precheck", "TASK-901", "--subject", subject]);
    const cases = [
      { name: "member", path: MEMBER, file: "staged-invalid-member.md", finding: "member-layers-incomplete", fix: (text: string) => text.replace(" `undeclared.md`", "") },
      { name: "corpus", path: "docs/research/note.md", file: "staged-dangling-note.md", finding: "corpus dangling refs: note.md:TASK-1", fix: (text: string) => text.replace("[TASK-1]", "[]") },
    ];
    for (const c of cases) {
      const root = fixture(`precheck-snapshot-${c.name}`, true);
      const invalid = readFileSync(join(FIXTURES, c.file), "utf8");
      put(root, c.path, invalid);
      git(root, "add", c.path);
      const index = git(root, "write-tree");
      const before = pre(root);
      check(`precheck snapshot ${c.name}: staged defect gets ${c.finding}`, before.code === 1 && before.out.includes(`FAIL  ${c.finding}`), before.out);
      put(root, c.path, c.fix(invalid));
      const corrected = snapshot(root);
      const after = pre(root);
      check(`precheck snapshot ${c.name}: unstaged correction still gets ${c.finding}`, after.code === 1 && after.out.includes(`FAIL  ${c.finding}`), after.out);
      check(`precheck snapshot ${c.name}: index and working copy unchanged by precheck`, git(root, "write-tree") === index && snapshot(root) === corrected);
    }

    const log = fixture("precheck-snapshot-log", true);
    put(log, LOG, "# Execution Log\nconsequence · T1 · behaviour:material · governance:low\n");
    git(log, "add", LOG);
    put(log, LOG, readFileSync(join(log, LOG), "utf8") + "review · T1 · scoped-reviewer · behaviour:material · governance:low\n");
    const review = pre(log);
    check("precheck snapshot log: unstaged review cannot clear review-depth-material-absent", review.code === 1 && /^FAIL  review-depth-material-absent:/m.test(review.out), review.out);

    const plan = fixture("precheck-snapshot-plan", true);
    put(plan, "src/a.ts", "export {};\n");
    git(plan, "add", "src/a.ts");
    put(plan, SPRINT, readFileSync(join(plan, SPRINT), "utf8").replace("Layers:", "Layers: `src/a.ts`"));
    const layers = pre(plan, "sprint(901) T1: change source");
    check("precheck snapshot Plan: unstaged Layers cannot cover a staged file", layers.code === 1 && /^FAIL  .*layers observed: changed by a task that never declared it: T1:src\/a\.ts$/m.test(layers.out), layers.out);

    const clean = fixture("precheck-snapshot-control", true);
    put(clean, MEMBER, readFileSync(join(clean, MEMBER), "utf8").replace("- [ ] first box", "- [x] first box ✓ checked"));
    git(clean, "add", MEMBER);
    const before = pre(clean);
    // Both a tracked log and an untracked research note are unrelated to the staged member.
    put(clean, LOG, "# Execution Log\nconsequence · T1 · behaviour:material · governance:low\n");
    put(clean, "docs/research/unstaged.md", readFileSync(join(FIXTURES, "staged-dangling-note.md"), "utf8"));
    const after = pre(clean);
    check("precheck snapshot control: unrelated unstaged defects leave one identical PASS line", before.code === 0 && after.code === 0 && after.out === before.out && (after.out.match(/^record-line precheck: PASS/gm) ?? []).length === 1 && !/^FAIL/m.test(after.out), after.out);
  });

  scenario("precheck snapshot lifecycle", () => {
    const root = fixture("precheck-snapshot-lifecycle", true);
    const temp = join(scratch, "precheck-temp");
    mkdirSync(temp);
    const tempEnv = { TMPDIR: temp, TMP: temp, TEMP: temp };
    const args = ["precheck", "TASK-901", "--subject", "sprint(901): coordinator write"];
    const clean = writer(root, args, tempEnv);
    check("precheck snapshot: temporary root removed after PASS", clean.code === 0 && /^record-line precheck: PASS/m.test(clean.out) && readdirSync(temp).length === 0, clean.out);
    put(root, MEMBER, readFileSync(join(FIXTURES, "staged-invalid-member.md"), "utf8"));
    git(root, "add", MEMBER);
    const finding = writer(root, args, tempEnv);
    check("precheck snapshot: temporary root removed after finding", finding.code === 1 && /^FAIL  member-layers-incomplete/m.test(finding.out) && readdirSync(temp).length === 0, finding.out);
    // An index entry pointing at an absent blob makes checkout-index fail after partially copying docs/.
    git(root, "update-index", "--add", "--cacheinfo", "100644", "1".repeat(40), "docs/research/missing.md");
    const before = snapshot(root);
    const broken = writer(root, args, tempEnv);
    check("precheck snapshot: materialisation failure refuses by name, never PASS, and cleans up", broken.code === 2 && /record-line: staged-snapshot: cannot materialise/.test(broken.out) && !/precheck: PASS/.test(broken.out) && readdirSync(temp).length === 0 && snapshot(root) === before, broken.out);
  });

  scenario("precheck linked worktree", () => {
    const source = fixture("precheck-worktree-source", true);
    const root = join(scratch, "precheck-worktree");
    git(source, "worktree", "add", "--detach", root, "HEAD");
    put(root, MEMBER, readFileSync(join(FIXTURES, "staged-invalid-member.md"), "utf8"));
    git(root, "add", MEMBER);
    put(root, MEMBER, readFileSync(join(FIXTURES, "member.md"), "utf8"));
    const result = writer(root, ["precheck", "TASK-901", "--subject", "sprint(901): coordinator write"]);
    check("precheck linked worktree: reads its own index through the .git pointer", result.code === 1 && /^FAIL  member-layers-incomplete/m.test(result.out), result.out);
  });

  // Must-FAIL: a multi-box tick whose second box breaks layers completeness exits 1 and prints the FAIL.
  scenario("multi-box tick FAIL stays visible", () => {
    const root = fixture("tick-multi-fail", true);
    const bad = writer(root, ["tick", "TASK-901", "1", "fine", "2", "checked `undeclared.md`"]);
    const text = readFileSync(join(root, MEMBER), "utf8");
    check("multi tick: downstream FAIL prints and exits 1, both boxes stay ticked", bad.code === 1 && /FAIL  member-layers-incomplete/.test(bad.out) && /^tick-box: TASK-901 boxes 1, 2 stay ticked, but a gate checker FAILed/m.test(bad.out) && text.includes("- [x] first box ✓ fine") && /- \[x\] second box ✓ checked `undeclared.md`/.test(text), bad.out);
  });

  scenario("move", () => {
    const root = fixture("move", true);
    const head = git(root, "rev-parse", "HEAD");
    const hash = git(root, "hash-object", MEMBER);
    let from = MEMBER;
    for (const folder of ["backlog", "in_progress", "review", "cancel", "todo", "done"]) {
      wrote(root, ["move", "TASK-901", folder]);
      const to = `docs/work/${folder}/TASK-901-fixture.md`;
      check(`move: git mv into ${folder}, content preserved, no commit`, !existsSync(join(root, from)) && existsSync(join(root, to)) && git(root, "hash-object", to) === hash && git(root, "rev-parse", "HEAD") === head && git(root, "ls-files", "--", to) === to);
      from = to;
    }
    const closed = freeze(root, true);
    check("move: real freeze and close check resolve new status", closed.code === 0 && /PASS  close TASK-901 -- in done/.test(closed.out), closed.out);
    refusal(root, "move to current folder", ["move", "TASK-901", "done"], "folder");
  });

  scenario("move into a status folder absent from git", () => {
    const root = fixture("move-empty-folder", true);
    const folder = join(root, "docs/work/done");
    if (readdirSync(folder).length !== 0) throw new Error("fixture done directory is not empty");
    rmdirSync(folder); // git cannot retain empty directories; fresh clones omit them.
    const head = git(root, "rev-parse", "HEAD");
    wrote(root, ["move", "TASK-901", "done"]);
    check("move: creates absent status folder and stages rename without commit", git(root, "ls-files", "--", "docs/work/done/TASK-901-fixture.md") === "docs/work/done/TASK-901-fixture.md" && git(root, "rev-parse", "HEAD") === head);
  });

  scenario("ambiguous task resolution", () => {
    for (const folder of ["todo", "review"]) {
      const root = fixture(`ambiguous-${folder}`);
      put(root, `docs/work/${folder}/TASK-901-duplicate.md`, "duplicate\n");
      for (const args of [["tick", "TASK-901", "1", "checked"], ["move", "TASK-901", "done"]]) refusal(root, `${args[0]} duplicate in ${folder}`, args, "task");
    }
    const root = fixture("move-no-git");
    refusal(root, "move must not use parent repository", ["move", "TASK-901", "done"], "root");
    const untracked = fixture("move-untracked", true);
    git(untracked, "rm", "--cached", MEMBER);
    rmdirSync(join(untracked, "docs/work/done"));
    refusal(untracked, "move untracked source creates nothing", ["move", "TASK-901", "done"], "task");
    const locked = fixture("move-locked", true);
    rmdirSync(join(locked, "docs/work/done"));
    put(locked, ".git/index.lock", "fixture lock\n");
    refusal(locked, "move with locked index leaves no destination folder", ["move", "TASK-901", "done"], "move");
  });

  scenario("realpath containment", () => {
    const root = fixture("links", true);
    const outside = join(scratch, "outside-links");
    put(outside, "target.md", "must stay unchanged\n");
    put(outside, "TASK-902-outside.md", "## Done when\n- [ ] outside box\n");
    const before = snapshot(outside);
    symlinkSync(outside, join(root, "docs/sprint/logs/escape"), process.platform === "win32" ? "junction" : "dir");
    refusal(root, "log through directory link", ["consequence", "--log", "docs/sprint/logs/escape/target.md", "--tn", "T1", "--behaviour", "low", "--governance", "low"], "log");
    // Replace only our empty fixture status folder, never a real task directory.
    const folder = join(root, "docs/work/review");
    if (readdirSync(folder).length !== 0) throw new Error("fixture review directory is not empty");
    rmdirSync(folder);
    symlinkSync(outside, folder, process.platform === "win32" ? "junction" : "dir");
    refusal(root, "tick through status directory link", ["tick", "TASK-902", "1", "checked"], "task");
    refusal(root, "move through status directory link", ["move", "TASK-901", "review"], "task");
    check("realpath: outside target hashes unchanged", snapshot(outside) === before);
  });

  scenario("task file symlink", () => {
    // Release review: todo/TASK-904 symlinked to backlog/TASK-903 must not move or tick TASK-903 under TASK-904.
    const root = fixture("tasklink", true);
    put(root, "docs/work/backlog/TASK-903-real.md", "## Done when\n- [ ] real box\n");
    git(root, "add", "--", "docs/work/backlog/TASK-903-real.md"); // tracked, so only the symlink guard can refuse the move
    try {
      symlinkSync(join(root, "docs/work/backlog/TASK-903-real.md"), join(root, "docs/work/todo/TASK-904-alias.md"), "file");
    } catch (e) {
      if (process.platform !== "win32") throw e;
      console.log("NOTE  task file symlink: this Windows host cannot create a file symlink; the case runs on the off-host gate");
      return;
    }
    refusal(root, "move through a task file symlink", ["move", "TASK-904", "done"], "task");
    refusal(root, "tick through a task file symlink", ["tick", "TASK-904", "1", "checked"], "task");
  });

  scenario("append context", () => {
    const root = fixture("append");
    const args = ["scope-change", "--log", LOG, "--date", "2026-11-12", "--summary", "TASK-901 amended scope"];
    for (const opening of ["```", "<!--"]) {
      put(root, LOG, `# Log\n${opening}\n`);
      refusal(root, "hidden append position", args, "log");
    }
    put(root, LOG, "# Log without terminal newline");
    wrote(root, args);
    check("append: preserves prefix and starts heading at column 1", readFileSync(join(root, LOG), "utf8") === "# Log without terminal newline\n### 2026-11-12 | scope-change | TASK-901 amended scope\n");
    for (const depth of ["code-review", "security-review"]) wrote(root, ["review", "--log", LOG, "--tn", "T2", "--depth", depth, "--behaviour", "material", "--governance", "high"]);
    const r = review(root);
    check("review: remaining documented depths pass real check", r.code === 0 && /2 review record/.test(r.out), r.out);
    wrote(root, ["review", "--log", LOG, "--tn", "T3", "--depth", "self-review", "--behaviour", "material", "--governance", "low"]);
    const bad = review(root);
    check("review: writer preserves explicit values so insufficient depth still FAILs", bad.code === 1 && /review-depth-material-self-reviewed/.test(bad.out), bad.out);
  });

  scenario("log with CRLF prefix", () => {
    const root = fixture("crlf-log");
    put(root, LOG, "# Existing log\r\n");
    wrote(root, ["consequence", "--log", LOG, "--tn", "T1", "--behaviour", "material", "--governance", "low"]);
    check("log: old bytes preserved, new record has parser's LF terminator", readFileSync(join(root, LOG), "utf8") === "# Existing log\r\nconsequence · T1 · behaviour:material · governance:low\n");
    const before = review(root);
    check("log: CRLF prefix does not hide missing material review", before.code === 1 && /review-depth-material-absent/.test(before.out) && !/review-depth-consequence-vocab/.test(before.out), before.out);
    wrote(root, ["review", "--log", LOG, "--tn", "T1", "--depth", "code-review", "--behaviour", "material", "--governance", "low"]);
    const after = review(root);
    check("log: CRLF prefix plus written review passes unchanged checker", after.code === 0 && /PASS.*1 review record/.test(after.out), after.out);
  });

  scenario("refusals", () => {
    const root = fixture("refusals", true);
    put(root, "docs/sprint/logs/second.md", "# second log\n");
    const outside = join(scratch, "outside.md");
    writeFileSync(outside, "outside must stay unchanged\n");
    const beforeOutside = git(root, "hash-object", "--no-filters", outside);
    const cases = JSON.parse(readFileSync(join(FIXTURES, "refusals.json"), "utf8")) as { name: string; args: string[]; field: string; code?: number }[];
    for (const c of cases) {
      refusal(root, c.name, c.args.map((a) => a.replace("{log}", LOG).replace("{outside}", outside)), c.field, c.code);
      if (git(root, "hash-object", "--no-filters", outside) !== beforeOutside) throw new Error(`${c.name} changed outside target`);
    }
  });
} finally {
  const real = realpathSync(scratch);
  if (dirname(real) !== realpathSync(FIXTURES) || !relative(FIXTURES, real).startsWith(".tmp-")) throw new Error("refusing cleanup outside fixture scratch");
  rmSync(real, { recursive: true, force: true });
}
console.log(`record-line fixtures: ${pass} pass, ${fail} fail (${((performance.now() - started) / 1000).toFixed(2)}s)`);
process.exit(fail ? 1 : 0);
