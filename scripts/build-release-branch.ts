// scripts/build-release-branch.ts -- SPRINT-189 T4 (TASK-713): build the `dist` branch the Claude Code
// marketplace installs from, holding only what the plugin needs.
//   bun scripts/build-release-branch.ts            build (or confirm) refs/heads/dist from HEAD
//   bun scripts/build-release-branch.ts --dry-run  print what would ship, write nothing
//
// WHY: a GitHub install copied the whole repo plus a node_modules (3,024 files, 57 MB; EPIC-027); the
// plugin itself is ~100 files (docs/research/slim-plugin-install.md). Git plumbing only: a temporary
// index, never the working tree or the real index. Refuses a dirty tree and manifests out of lockstep.
// Parent = local `dist`, else `origin/dist` (fetched), else an orphan first commit -- the orphan
// only when origin is absent or CONFIRMS it has no dist branch; a transport failure refuses.
// The branch is `dist`, not `release`: an old `release/2.0.0-rc.1` branch blocks that name (git refs
// cannot hold both). Push order (docs/deployment/deployment-guide.md): `git push origin dist` BEFORE `main`, because
// main's marketplace.json points installs at `dist`.
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const SHIP_FILES = [".claude-plugin/plugin.json", "spec/STANDARD.md", "LICENSE"];
export const SHIP_PREFIXES = ["skills/"];
export const GITATTRIBUTES = "* text=auto eol=lf\n";

export interface Result {
  ok: boolean;
  message: string;
  files?: number;
  bytes?: number;
  commit?: string; // the dist tip after the run
}

type Opts = { env?: Record<string, string>; input?: string };

function git(root: string, args: string[], opts: Opts = {}) {
  const r = spawnSync("git", args, { cwd: root, encoding: "utf8", input: opts.input, env: { ...process.env, ...opts.env } });
  return { status: r.status ?? -1, raw: r.stdout ?? "", out: (r.stdout ?? "").trim(), err: (r.stderr ?? "").trim() };
}

function must(root: string, args: string[], opts: Opts = {}): string {
  const r = git(root, args, opts);
  if (r.status !== 0) throw new Error(`git ${args.join(" ")} failed: ${r.err}`);
  return r.out;
}

const versionsIn = (json: string) => [...json.matchAll(/"version"\s*:\s*"([^"]+)"/g)].map((m) => m[1] ?? "");

/** Every tracked `.*-plugin/*.json` at HEAD must carry a version, all equal to `.claude-plugin/plugin.json`'s. */
export function lockstepProblem(root: string): string | null {
  const files = must(root, ["ls-tree", "-r", "-z", "--name-only", "HEAD"])
    .split("\0")
    .filter((p) => /^\.[^/]+-plugin\/[^/]+\.json$/.test(p));
  const want = versionsIn(must(root, ["show", "HEAD:.claude-plugin/plugin.json"]))[0];
  if (!want) return "no version in .claude-plugin/plugin.json";
  for (const f of files) {
    const vs = versionsIn(must(root, ["show", `HEAD:${f}`]));
    if (vs.length === 0) return `${f} has no version`;
    for (const v of vs) if (v !== want) return `${f} says ${v}, plugin.json says ${want}`;
  }
  return null;
}

interface Entry { mode: string; type: string; sha: string; size: number; path: string }

/** `ls-tree -r -l -z`: NUL-separated records, `<mode> <type> <sha> <size>\t<path>` with the path unquoted. */
function treeEntries(root: string): Entry[] {
  const raw = git(root, ["ls-tree", "-r", "-l", "-z", "HEAD"]);
  if (raw.status !== 0) throw new Error(`git ls-tree failed: ${raw.err}`);
  return raw.raw.split("\0").filter(Boolean).map((rec) => {
    const tab = rec.indexOf("\t");
    const [mode = "", type = "", sha = "", size = "0"] = rec.slice(0, tab).trim().split(/\s+/);
    return { mode, type, sha, size: Number(size), path: rec.slice(tab + 1) };
  });
}

/** The parent for the next release commit, or a refusal when origin's state cannot be known. */
function findParent(root: string): { local: string; parent: string } | { refuse: string } {
  const local = git(root, ["rev-parse", "--verify", "-q", "refs/heads/dist"]).out;
  if (local) return { local, parent: local };
  if (git(root, ["remote", "get-url", "origin"]).status !== 0) return { local: "", parent: "" };
  const ls = git(root, ["ls-remote", "--exit-code", "--heads", "origin", "dist"]);
  if (ls.status === 2) return { local: "", parent: "" }; // origin confirms: no dist branch yet
  if (ls.status !== 0) return { refuse: `refused: cannot read origin's dist branch (${ls.err || `exit ${ls.status}`})` };
  const f = git(root, ["fetch", "-q", "origin", "refs/heads/dist:refs/remotes/origin/dist"]);
  if (f.status !== 0) return { refuse: `refused: fetching origin/dist failed (${f.err})` };
  return { local: "", parent: must(root, ["rev-parse", "--verify", "refs/remotes/origin/dist"]) };
}

export function buildRelease(root: string, opts: { dryRun?: boolean } = {}): Result {
  const st = git(root, ["status", "--porcelain"]);
  if (st.status !== 0) return { ok: false, message: `refused: git status failed (${st.err})` };
  if (st.out !== "") return { ok: false, message: "refused: the working tree is dirty; commit first so dist matches a commit" };
  const lock = lockstepProblem(root);
  if (lock) return { ok: false, message: `refused: manifests out of lockstep (${lock})` };

  const entries = treeEntries(root).filter(
    (e) => e.type === "blob" && (SHIP_FILES.includes(e.path) || SHIP_PREFIXES.some((p) => e.path.startsWith(p))),
  );
  const missing = SHIP_FILES.filter((f) => !entries.some((e) => e.path === f));
  if (missing.length) return { ok: false, message: `refused: HEAD lacks ${missing.join(", ")}` };

  const files = entries.length + 1;
  const bytes = entries.reduce((n, e) => n + e.size, 0) + GITATTRIBUTES.length;
  if (opts.dryRun) return { ok: true, message: `dry run: ${files} files, ${bytes} bytes`, files, bytes };

  const found = findParent(root);
  if ("refuse" in found) return { ok: false, message: found.refuse };
  const { local, parent } = found;

  const attrs = must(root, ["hash-object", "-w", "--stdin"], { input: GITATTRIBUTES });
  const dir = mkdtempSync(join(tmpdir(), "lf-release-"));
  const env = { GIT_INDEX_FILE: join(dir, "index") };
  let tree: string;
  try {
    must(root, ["read-tree", "--empty"], { env });
    const info = [`100644 ${attrs}\t.gitattributes`, ...entries.map((e) => `${e.mode} ${e.sha}\t${e.path}`)].join("\0") + "\0";
    must(root, ["update-index", "-z", "--add", "--index-info"], { env, input: info });
    tree = must(root, ["write-tree"], { env });
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }

  if (parent && must(root, ["rev-parse", `${parent}^{tree}`]) === tree) {
    if (!local) must(root, ["update-ref", "refs/heads/dist", parent, ""]); // so `git push origin dist` works
    return { ok: true, message: `dist already matches HEAD's plugin files (${files} files, ${bytes} bytes)`, files, bytes, commit: parent };
  }

  const version = versionsIn(must(root, ["show", "HEAD:.claude-plugin/plugin.json"]))[0];
  const head = must(root, ["rev-parse", "--short", "HEAD"]);
  const commit = must(root, ["commit-tree", tree, ...(parent ? ["-p", parent] : []), "-m", `release: ${version} from ${head}`]);
  must(root, ["update-ref", "refs/heads/dist", commit, local || ""]); // compare-and-swap: "" = must not exist yet
  return { ok: true, message: `dist -> ${commit.slice(0, 8)} (${version}, ${files} files, ${bytes} bytes)`, files, bytes, commit };
}

if (import.meta.main) {
  const root = must(process.cwd(), ["rev-parse", "--show-toplevel"]);
  const r = buildRelease(root, { dryRun: process.argv.includes("--dry-run") });
  console.log(r.message);
  if (r.ok && !process.argv.includes("--dry-run"))
    console.log("Push order: git push origin dist   then   git push origin main");
  process.exit(r.ok ? 0 : 1);
}
