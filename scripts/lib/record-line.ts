// TASK-653: write the records the kept checks already parse; never infer a classification.
// bun --no-env-file scripts/lib/record-line.ts <command> [--root <repo>] ...
// consequence --log <existing path> --tn Tn --behaviour low|material --governance low|high
// review     --log <existing path> --tn Tn --behaviour low|material --governance low|high --depth <depth>
// scope-change --log <existing path> --date YYYY-MM-DD --summary "Tn/TASK-N ..."
// builder-check --log <existing path> --tn Tn --contradictions <count> --questions <count> --settled "..."
// tick TASK-N <box#> "<evidence>" [<box#> "<evidence>" ...] | move TASK-N <status-folder>
// precheck TASK-N --subject "<commit subject>" [--trailer TASK-N] (the gate's checks on a coordinator write, before it is committed)
// Several tick pairs write in one call and run the gate checkers once (TASK-721, L-326).
// Depth vocabulary: night-run.md Part 4. Line schemas: check-review-depth.sh and
// check-sprint-by-reference.ts. Exit 2 refuses before writing; tick-box exit 1 means
// the tick WAS written but a downstream gate failed, and is passed through unchanged.
import { spawnSync } from "node:child_process";
import { appendFileSync, existsSync, lstatSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmdirSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { FOLDERS, parsePlan, resolveMembersChecked, scanBlocks, sprintNumber } from "./sprint-members.ts";
import { attribute, commitSprint, covers, isExcludedCommitted, isGovernanceCommit } from "./check-layers-observed.ts";
import { corpusRefs } from "./check-corpus-refs.ts";

function refuse(field: string, message: string): never {
  throw new Error(`${field}: ${message}`);
}
function value(field: string, input: string | undefined): string {
  if (!input?.trim()) refuse(field, "required; nothing written");
  if (/[\x00-\x1f\x7f\u2028\u2029]/.test(input)) refuse(field, "must be one line without control characters");
  return input;
}
function choice(field: string, input: string | undefined, allowed: readonly string[]): string {
  const v = value(field, input);
  if (!allowed.includes(v)) refuse(field, `unknown value '${v}'; expected ${allowed.join(" | ")}`);
  return v;
}
function integer(field: string, input: string | undefined): string {
  const v = value(field, input);
  if (!/^(0|[1-9]\d*)$/.test(v) || !Number.isSafeInteger(Number(v))) refuse(field, "expected a non-negative integer");
  return v;
}
function within(parent: string, target: string): boolean {
  const rel = relative(parent, target);
  return rel === "" || (!isAbsolute(rel) && rel !== ".." && !rel.startsWith(`..${sep}`));
}
function real(field: string, path: string): string {
  try { return realpathSync.native(path); }
  catch { return refuse(field, `path does not exist or is unreadable: ${path}`); }
}
// Both lexical and real paths must stay under the allowed directory. In particular, a
// symlink/junction for docs/work or logs cannot redefine the boundary outside --root.
function contained(root: string, area: string, target: string, field: string, directory = false): string {
  const boundary = resolve(root, area);
  const path = resolve(root, target);
  if (!within(boundary, path)) refuse(field, `target must be under ${area}/`);
  const canonical = real(field, path);
  const canonicalBoundary = real(field, boundary);
  if (!within(root, canonicalBoundary) || !within(boundary, canonicalBoundary) || !within(canonicalBoundary, canonical)) {
    refuse(field, `realpath escapes ${area}/ under root`);
  }
  if (directory ? !statSync(canonical).isDirectory() : !statSync(canonical).isFile()) refuse(field, directory ? "expected a directory" : "expected a regular file");
  return canonical;
}
function task(root: string, id: string): string {
  const work = contained(root, "docs/work", "docs/work", "task", true);
  const found: string[] = [];
  for (const folder of FOLDERS) {
    const dir = join(work, folder);
    if (!existsSync(dir)) continue;
    contained(root, "docs/work", dir, "task", true);
    for (const name of readdirSync(dir)) if (name.startsWith(`${id}-`) && name.endsWith(".md")) found.push(join(dir, name));
  }
  if (found.length !== 1) refuse("task", `${id} resolves to ${found.length} files; expected exactly one`);
  // A symlinked task file could resolve to ANOTHER task and move or tick it under this id (release review).
  if (lstatSync(found[0]!).isSymbolicLink()) refuse("task", `${id} is a symlink; a task file must be a regular file`);
  const canonical = contained(root, "docs/work", found[0]!, "task");
  if (!basename(canonical).startsWith(`${id}-`)) refuse("task", `${id} resolves to ${basename(canonical)}`);
  return canonical;
}
// precheck TASK-N --subject "<commit subject>": before a coordinator commit lands, run the checks the gate would run on
// it, with the gate's own rules (TASK-722, L-261, L-332): (a) the sprint's record lines -- check-layers-completeness and
// check-review-depth.sh, as the gate runs them; (b) the pending subject's attribution and (c) every staged file against
// the attributed task's Layers -- check-layers-observed's own attribute()/covers()/exclusions; (d) dangling corpus refs --
// check-corpus-refs.ts, which qa-check.sh also calls. No new rule: each finding is the gate's text. Exit 0 PASS, 1 findings.
function precheck(root: string, id: string, subject: string, trailer: string): number {
  const git = (...args: string[]) => spawnSync("git", args, { cwd: root, encoding: "utf8" });
  // --absolute-git-dir also resolves linked worktrees, whose .git is a pointer file.
  const repo = git("rev-parse", "--absolute-git-dir");
  const docs = git("ls-files", "-z", "--", "docs/");
  if (repo.error || repo.status !== 0 || docs.error || docs.status !== 0) refuse("staged-snapshot", "cannot read the git index");
  let snapshot: string;
  try { snapshot = mkdtempSync(join(tmpdir(), "record-line-precheck-")); }
  catch { return refuse("staged-snapshot", "cannot create a temporary directory"); }
  try {
    const checkout = spawnSync("git", ["checkout-index", `--prefix=${snapshot.replace(/\\/g, "/")}/`, "-z", "--stdin"], {
      cwd: root, input: docs.stdout, encoding: "utf8",
    });
    if (checkout.error || checkout.status !== 0) refuse("staged-snapshot", "cannot materialise docs/ from the git index");
    return precheckSnapshot(real("staged-snapshot", snapshot), root, repo.stdout.trim(), id, subject, trailer);
  } finally {
    rmSync(snapshot, { recursive: true, force: true });
  }
}
function precheckSnapshot(root: string, repoRoot: string, gitDir: string, id: string, subject: string, trailer: string): number {
  const member = task(root, id);
  const mtext = readFileSync(member, "utf8").replace(/\r\n/g, "\n");
  const fm = /^sprint:\s*(?:SPRINT-)?0*(\d+)\s*$/m.exec(mtext.split(/^---\s*$/m)[1] ?? "");
  if (!fm) refuse("task", "member carries no sprint: stamp -- nothing to precheck against");
  const sprintDir = join(root, "docs", "sprint");
  const cands = existsSync(sprintDir) ? readdirSync(sprintDir).filter((f) => new RegExp(`^SPRINT-0*${fm[1]}-.*\\.md$`).test(f)) : [];
  if (cands.length !== 1) refuse("task", `SPRINT-${fm[1]} resolves to ${cands.length} top-level sprint file(s)`);
  const rel = `docs/sprint/${cands[0]}`;
  const logRel = `docs/sprint/logs/${cands[0]}`;
  const findings: string[] = [];
  const lib = (f: string) => fileURLToPath(new URL(`./${f}`, import.meta.url));
  const runs: [string, string, string[]][] = [["layers-completeness", process.execPath, ["--no-env-file", lib("check-layers-completeness.ts"), rel]]];
  if (existsSync(join(root, logRel))) runs.push(["review-depth", "sh", [lib("check-review-depth.sh"), logRel]]);
  for (const [name, cmd, args] of runs) {
    // Content comes from the snapshot; any checker history/index queries still use the real repository.
    const r = spawnSync(cmd, args, { cwd: root, env: { ...process.env, GIT_DIR: gitDir }, encoding: "utf8" });
    const fails = `${r.stdout ?? ""}`.split(/\r?\n/).filter((l) => /^FAIL/.test(l));
    if (r.status !== 0 || r.error) findings.push(...(fails.length > 0 ? fails : [`FAIL  ${name}: exit ${r.status} ${r.error ?? ""}`.trimEnd()]));
  }
  const g = spawnSync("git", ["diff", "--cached", "--name-only", "--no-renames"], { cwd: repoRoot, encoding: "utf8" }); // both paths of a move, as the gate reads a commit
  if (g.status !== 0) refuse("staged", "git diff --cached failed");
  const staged = g.stdout.split(/\r?\n/).filter(Boolean);
  const plan = parsePlan(readFileSync(join(root, rel), "utf8").replace(/\r\n/g, "\n"));
  const decls = new Map<string, string[]>();
  const cites = new Map<string, string[]>();
  for (const b of plan.blocks) {
    if (b.carry !== "") decls.set(b.carry, [...(decls.get(b.carry) ?? []), ...b.layers]);
    if (b.tid !== "" && b.cites.lead.length > 0) cites.set(b.tid, [...(cites.get(b.tid) ?? []), ...b.cites.lead]);
  }
  const memberIds = new Set(resolveMembersChecked(root, join(root, rel)).members.map((m) => m.id));
  const ownsTaskFile = (f: string, ids: readonly string[]) => {
    const tid = /^docs\/work\/[^/]+\/(TASK-[0-9]+)-[^/]+\.md$/.exec(f)?.[1];
    return tid !== undefined && memberIds.has(tid) && ids.includes(tid);
  };
  // Path 1 of check-layers-observed, in its order: a sibling sprint's subject is skipped; a member `Task:` trailer is
  // checked against its governing Tn blocks' Layers union; otherwise attribute() decides (trailer passed through).
  const siblings = new Set<string>();
  for (const dir of [sprintDir, join(sprintDir, "archive")]) {
    if (!existsSync(dir)) continue;
    for (const n of readdirSync(dir)) {
      const m = /^SPRINT-0*([0-9]+)-.*\.md$/.exec(n);
      if (m && Number(m[1]) !== Number(fm[1])) siblings.add(String(Number(m[1])));
    }
  }
  const cSprint = commitSprint(subject);
  const files = staged.filter((f) => !isExcludedCommitted(f));
  const who = cSprint !== "" && siblings.has(String(Number(cSprint))) ? "SIBLING"
    : memberIds.has(trailer) ? "TRAILER"
    : attribute(subject, trailer, () => isGovernanceCommit(staged), sprintNumber(fm[1]!));
  if (who === "TRAILER") {
    const gov = [...cites].filter(([, ids]) => ids.includes(trailer)).map(([t]) => t);
    const toks = gov.flatMap((t) => decls.get(t) ?? []).join(" ");
    const miss = gov.length === 0 ? [] : files.filter((f) => !covers(toks, f) && !ownsTaskFile(f, [trailer]));
    if (miss.length > 0) findings.push(`FAIL  ${rel} layers observed: member-out-of-layers: changed by a member outside its governing Tn's Layers:${miss.map((f) => ` ${trailer}(${gov.join("+")}):${f}`).join("")}`);
  } else if (who === "UNATTRIBUTED" && files.length > 0) {
    findings.push(`FAIL  ${rel} layers observed: commit attributable to no task and not coordinator bookkeeping:${files.map((f) => ` (pending):${f}`).join("")}`);
  } else if (who !== "UNATTRIBUTED" && who !== "COORD" && who !== "GOVERNANCE" && who !== "SIBLING") {
    const toks = (decls.get(who) ?? []).join(" ");
    const miss = files.filter((f) => !covers(toks, f) && !ownsTaskFile(f, cites.get(who) ?? []));
    if (miss.length > 0) findings.push(`FAIL  ${rel} layers observed: changed by a task that never declared it:${miss.map((f) => ` ${who}:${f}`).join("")}`);
  }
  const refs = corpusRefs(root);
  if (refs.learnings !== "") findings.push(`FAIL  learnings dangling refs:${refs.learnings}`);
  if (refs.corpus !== "") findings.push(`FAIL  corpus dangling refs:${refs.corpus}`);
  for (const f of findings) console.log(f);
  console.log(findings.length === 0
    ? `record-line precheck: PASS -- ${id} as ${who}, ${staged.length} staged file(s); record lines, attribution, Layers and corpus refs clean`
    : `record-line precheck: ${findings.length} finding(s) -- the gate would FAIL this commit; fix before committing`);
  return findings.length === 0 ? 0 : 1;
}
function main(argv: string[]): number {
  const command = choice("command", argv.shift(), ["consequence", "review", "scope-change", "builder-check", "tick", "move", "precheck"]);
  const fields: Record<string, string[]> = {
    consequence: ["log", "tn", "behaviour", "governance"],
    review: ["log", "tn", "behaviour", "governance", "depth"],
    "scope-change": ["log", "date", "summary"],
    "builder-check": ["log", "tn", "contradictions", "questions", "settled"],
    tick: [], move: [], precheck: ["subject", "trailer"],
  };
  const options = new Map<string, string>();
  const positional: string[] = [];
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]!;
    if (!arg.startsWith("--")) { positional.push(arg); continue; }
    const key = arg.slice(2);
    if (key !== "root" && !fields[command]!.includes(key)) refuse(key, "unknown option");
    if (options.has(key)) refuse(key, "ambiguous: option supplied more than once");
    const next = argv[++i];
    if (next === undefined || next.startsWith("--")) refuse(key, "missing value");
    options.set(key, value(key, next));
  }
  const root = real("root", resolve(options.get("root") ?? process.cwd()));
  if (!statSync(root).isDirectory()) refuse("root", "expected a directory");
  if (command === "precheck") {
    if (positional.length !== 1 || !/^TASK-\d+$/.test(positional[0]!)) refuse("task", "expected one TASK-N id");
    const trailer = options.has("trailer") ? value("trailer", options.get("trailer")) : "";
    if (trailer !== "" && !/^(TASK|T)-?[0-9]+$/.test(trailer)) refuse("trailer", "expected the commit's Task: trailer value (TASK-N)");
    return precheck(root, positional[0]!, value("subject", options.get("subject")), trailer);
  }
  if (command === "tick" || command === "move") {
    if (command === "tick" ? positional.length > 3 && positional.length % 2 === 0 : positional.length > 2) refuse("arguments", "unexpected positional input");
    const id = value("task", positional[0]);
    if (!/^TASK-\d+$/.test(id)) refuse("task", "expected one TASK-N id");
    // Validate every argument before resolving or mutating any target.
    if (command === "tick") {
      const pairs: string[] = [];
      for (let i = 1; i < Math.max(positional.length, 3); i += 2) pairs.push(integer("box", positional[i]), value("evidence", positional[i + 1]));
      task(root, id); // realpath containment before tick-box's own resolution/write
      const r = spawnSync(process.execPath, ["--no-env-file", fileURLToPath(new URL("./tick-box.ts", import.meta.url)), id, ...pairs, "--root", root], { cwd: root, stdio: "inherit" });
      if (r.error || r.status === null) refuse("tick", `could not run tick-box: ${r.error ?? r.signal}`);
      return r.status;
    }
    const folder = choice("folder", positional[1], FOLDERS);
    const source = task(root, id);
    const work = contained(root, "docs/work", "docs/work", "folder", true);
    const targetDir = join(work, folder);
    const createFolder = !existsSync(targetDir); // empty status folders do not survive a clone
    if (!createFolder) contained(root, "docs/work", targetDir, "folder", true);
    const destination = join(targetDir, basename(source));
    if (existsSync(destination)) refuse("folder", "destination already exists (or task is already there)");
    const git = (...args: string[]) => spawnSync("git", args, { cwd: root, encoding: "utf8" });
    const top = git("rev-parse", "--show-toplevel");
    if (top.status !== 0 || real("root", top.stdout.trim()) !== root) refuse("root", "move requires a git repository rooted at --root");
    if (git("ls-files", "--error-unmatch", "--", relative(root, source)).status !== 0) refuse("task", "move requires a git-tracked member file");
    const args = ["mv", "--", relative(root, source), relative(root, destination)];
    if (createFolder) {
      try { mkdirSync(targetDir); }
      catch { refuse("folder", `cannot create ${targetDir}`); }
    }
    try {
      const dry = git("mv", "--dry-run", ...args.slice(1));
      if (dry.status !== 0) refuse("move", dry.stderr.trim() || "git mv dry-run failed");
      const moved = git(...args);
      if (moved.status !== 0) refuse("move", moved.stderr.trim() || "git mv failed");
    } catch (e) {
      if (createFolder) rmdirSync(targetDir); // failed git move leaves no newly created directory
      throw e;
    }
    console.log(`record-line: moved ${id} to docs/work/${folder}/ (not committed)`);
    return 0;
  }
  if (positional.length) refuse("arguments", "unexpected positional input; use named options");
  const get = (field: string) => value(field, options.get(field));
  let line: string;
  if (command === "scope-change") {
    const date = get("date");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(Date.parse(date)) || new Date(date).toISOString().slice(0, 10) !== date) refuse("date", "expected a valid YYYY-MM-DD date");
    const summary = get("summary");
    if (!/\b(?:T\d+|TASK-\d+)\b/.test(summary) || /<!--|-->|\|/.test(summary)) refuse("summary", "must visibly name Tn/TASK-N subjects without comments or pipe delimiters");
    line = `### ${date} | scope-change | ${summary}`;
  } else {
    const tn = get("tn");
    if (!/^T[1-9]\d*$/.test(tn)) refuse("tn", "expected exactly one Tn, e.g. T1");
    if (command === "builder-check") {
      const contradictions = integer("contradictions", options.get("contradictions"));
      const questions = integer("questions", options.get("questions"));
      const settled = get("settled");
      if (settled.includes(" · ")) refuse("settled", "must not inject record field separators");
      line = `builder-check · ${tn} · ${contradictions} contradictions · ${questions} questions · ${settled}`;
    } else {
      const behaviour = choice("behaviour", options.get("behaviour"), ["low", "material"]);
      const governance = choice("governance", options.get("governance"), ["low", "high"]);
      const depth = command === "review" ? choice("depth", options.get("depth"), ["self-review", "scoped-reviewer", "code-review", "security-review"]) : null;
      line = `${command} · ${tn} · ${depth === null ? "" : `${depth} · `}behaviour:${behaviour} · governance:${governance}`;
    }
  }
  const log = contained(root, "docs/sprint/logs", get("log"), "log");
  const before = readFileSync(log, "utf8");
  // New records use LF: POSIX grep's whole-line schema must not see a trailing CR.
  // Preserve the existing log prefix byte-for-byte, including any older CRLF lines.
  const suffix = (before.length && !before.endsWith("\n") ? "\n" : "") + line + "\n";
  // An unclosed code fence/comment makes a new scope-change invisible to the real parser.
  const scanned = scanBlocks(before + suffix);
  if (scanned[scanned.length - 2]?.hidden) refuse("log", "append position is inside an unclosed fence or comment");
  appendFileSync(log, suffix);
  console.log(line);
  return 0;
}

if (import.meta.main) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (e) { console.error(`record-line: ${String((e as Error).message)}`); process.exitCode = 2; }
}
