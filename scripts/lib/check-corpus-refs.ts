// scripts/lib/check-corpus-refs.ts -- the gate's dangling-ref legs, moved unchanged out of scripts/qa-check.sh
// leg 4 (SPRINT-191 T5, TASK-722) so a coordinator's write can be checked before its commit lands. qa-check.sh calls
// this module and prints the same two verdict lines it printed before; `record-line precheck` calls it too.
//
// Rules, as the shell leg had them (ADR-009):
// - corpus = git-tracked docs/adr/ADR-*.md and docs/research/[<topic>/]*.md, minus research logs/ and archive/;
//   the glob fallback applies only outside a git work tree. A topic-folder doc with no `id:` is not research.
// - id universe = `## L-NNN` headers in docs/LEARNINGS.md + ADR ids in corpus paths + research `id:` values.
// - learnings refs = every (L|ADR)-NNN on a `- related:|supersedes:|superseded-by:` line of docs/LEARNINGS.md.
// - corpus refs = every token inside `[...]` on a frontmatter related/supersedes/superseded-by line.
// Output (one line each, tab-separated): `learnings\t<dangling>` and `corpus\t<dangling>`, where <dangling> is
// empty or begins with a space, exactly the string the shell leg appended to its FAIL message.

import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";

const uniqSorted = (xs: string[]) => [...new Set(xs)].sort();

function corpusFiles(root: string): string[] {
  const keep = (f: string) =>
    /^docs\/adr\/ADR-[0-9]+.*\.md$|^docs\/research\/([^/]+\/)?[^/]+\.md$/.test(f) && !/^docs\/research\/(logs|archive)\//.test(f);
  const r = spawnSync("git", ["ls-files", "--", "docs/adr", "docs/research"], { cwd: root, encoding: "utf8" });
  const tracked = r.status === 0 ? r.stdout.split("\n").filter((f) => f !== "" && keep(f)) : [];
  if (tracked.length > 0) return tracked;
  // Glob fallback outside a git work tree (TASK-060), the shell's `ls` order (sorted per glob).
  const out: string[] = [];
  const ls = (dir: string, re: RegExp) =>
    existsSync(join(root, dir)) ? readdirSync(join(root, dir)).filter((n) => re.test(n)).sort().map((n) => `${dir}/${n}`) : [];
  out.push(...ls("docs/adr", /^ADR-.*\.md$/), ...ls("docs/research", /\.md$/));
  if (existsSync(join(root, "docs/research")))
    for (const d of readdirSync(join(root, "docs/research"), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort())
      out.push(...ls(`docs/research/${d}`, /\.md$/));
  return out.filter((f) => !/^docs\/research\/(logs|archive)\//.test(f));
}

function frontmatter(text: string): { id: string; refs: string[] } {
  const lines = text.replace(/\r\n/g, "\n").split("\n");
  let id = "";
  const refs: string[] = [];
  if (lines[0] !== "---") return { id, refs };
  for (let i = 1; i < lines.length; i++) {
    const l = lines[i]!;
    if (l === "---") break;
    if (/^id:/.test(l)) id = l.replace(/^id:[ ]*/, "");
    if (/^(related|supersedes|superseded-by):/.test(l)) {
      for (const m of l.matchAll(/\[([^\]]*)\]/g)) refs.push(...m[1]!.replace(/,/g, " ").split(/\s+/).filter(Boolean));
    }
  }
  return { id, refs };
}

export function corpusRefs(root: string): { learnings: string; corpus: string } {
  const files = corpusFiles(root);
  const resids: string[] = [];
  const rows: { b: string; refs: string[] }[] = [];
  for (const f of files) {
    const p = join(root, f);
    if (!existsSync(p)) continue;
    const { id, refs } = frontmatter(readFileSync(p, "utf8"));
    if (/^docs\/research\/[^/]+\/[^/]+\.md$/.test(f) && id === "") continue; // copied skill folders are not research
    if (f.includes("/research/") && id !== "") resids.push(id);
    rows.push({ b: basename(f), refs });
  }
  const lpath = join(root, "docs/LEARNINGS.md");
  const ltext = existsSync(lpath) ? readFileSync(lpath, "utf8").replace(/\r\n/g, "\n") : "";
  const lids = uniqSorted([...ltext.matchAll(/^## (L-[0-9]+)/gm)].map((m) => m[1]!));
  const adrids = uniqSorted(files.filter((f) => f.includes("/adr/")).flatMap((f) => f.match(/ADR-[0-9]+/g) ?? []));
  const idset = new Set([...lids, ...adrids, ...uniqSorted(resids)]);
  let learnings = "";
  if (existsSync(lpath)) {
    const refs = uniqSorted(
      ltext.split("\n").filter((l) => /^- (related|supersedes|superseded-by):/i.test(l)).flatMap((l) => l.match(/(L|ADR)-[0-9]+/g) ?? []),
    );
    learnings = refs.filter((r) => !idset.has(r)).map((r) => ` ${r}`).join("");
  }
  const corpus = rows.flatMap(({ b, refs }) => refs.filter((r) => !idset.has(r)).map((r) => ` ${b}:${r}`)).join("");
  return { learnings, corpus };
}

if (import.meta.main) {
  const r = corpusRefs(process.argv[2] ?? process.cwd());
  console.log(`learnings\t${r.learnings}`);
  console.log(`corpus\t${r.corpus}`);
}
