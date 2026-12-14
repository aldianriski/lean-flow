// evals/build-release-branch.test.ts -- SPRINT-189 T4 (TASK-713): retained fixtures for
// scripts/build-release-branch.ts (Tier X). Each case builds a throwaway git repo, so the real repo
// and its refs are never touched. Expected file lists are literals from the allowlist.
import { afterEach, describe, expect, setDefaultTimeout, test } from "bun:test";
import { spawnSync } from "node:child_process";
import { chmodSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { buildRelease } from "../scripts/build-release-branch.ts";

// Integration tests: each case spawns real git in a temp repo (~15 calls per build), slow on Windows,
// so this file says so with a longer per-test timeout than bunfig.toml's unit-test 5 s.
setDefaultTimeout(20000);

const dirs: string[] = [];
afterEach(() => {
  for (const d of dirs.splice(0)) rmSync(d, { recursive: true, force: true });
});

function git(root: string, ...args: string[]): string {
  const r = spawnSync("git", args, { cwd: root, encoding: "utf8" });
  if (r.status !== 0) throw new Error(`git ${args.join(" ")}: ${r.stderr}`);
  return r.stdout.trim();
}

const manifest = (v: string) => `{ "name": "p", "version": "${v}" }\n`;

/** A repo shaped like lean-flow: plugin files plus the things that must NOT ship. */
function fixture(files: Record<string, string> = {}): string {
  const root = mkdtempSync(join(tmpdir(), "lf-rel-test-"));
  dirs.push(root);
  const all: Record<string, string> = {
    ".claude-plugin/plugin.json": manifest("1.2.3"),
    ".claude-plugin/marketplace.json": `{ "plugins": [ { "version": "1.2.3" } ] }\n`,
    ".codex-plugin/plugin.json": manifest("1.2.3"),
    ".antigravity-plugin/plugin.json": manifest("1.2.3"),
    "skills/a/SKILL.md": "# a\n",
    "skills/a/references/r.md": "r\n",
    "spec/STANDARD.md": "# standard\n",
    "spec/CHANGELOG.md": "# spec changelog\n",
    LICENSE: "MIT\n",
    "README.md": "# readme\n",
    "package.json": "{}\n",
    "bun.lock": "{}\n",
    "docs/sprint/SPRINT-001-x.md": "sprint\n",
    "evals/x.test.ts": "test\n",
    "scripts/qa-check.sh": "#!/bin/sh\n",
    ...files,
  };
  for (const [p, c] of Object.entries(all)) {
    mkdirSync(dirname(join(root, p)), { recursive: true });
    writeFileSync(join(root, p), c);
  }
  git(root, "init", "-q");
  git(root, "config", "user.email", "t@example.invalid");
  git(root, "config", "user.name", "t");
  git(root, "config", "core.autocrlf", "false");
  git(root, "add", "-A");
  git(root, "commit", "-q", "-m", "seed");
  return root;
}

const shipped = (root: string) => git(root, "ls-tree", "-r", "--name-only", "dist").split("\n").sort();

describe("build-release-branch", () => {
  test("release holds exactly the allowlist plus .gitattributes", () => {
    const root = fixture();
    const r = buildRelease(root);
    expect(r.ok).toBe(true);
    expect(shipped(root)).toEqual([
      ".claude-plugin/plugin.json",
      ".gitattributes",
      "LICENSE",
      "skills/a/SKILL.md",
      "skills/a/references/r.md",
      "spec/STANDARD.md",
    ]);
    expect(r.files).toBe(6);
    expect(git(root, "show", "dist:.gitattributes")).toBe("* text=auto eol=lf");
    expect(git(root, "log", "-1", "--format=%s", "dist")).toStartWith("release: 1.2.3 from ");
    expect(git(root, "status", "--porcelain")).toBe(""); // working tree and index untouched
  });

  test("a dirty tree refuses by name and writes no ref", () => {
    const root = fixture();
    writeFileSync(join(root, "skills/a/SKILL.md"), "# changed\n");
    const r = buildRelease(root);
    expect(r.ok).toBe(false);
    expect(r.message).toContain("working tree is dirty");
    expect(spawnSync("git", ["rev-parse", "--verify", "-q", "refs/heads/dist"], { cwd: root }).status).not.toBe(0);
  });

  test("a manifest out of lockstep refuses by name", () => {
    const root = fixture({ ".codex-plugin/plugin.json": manifest("1.2.4") });
    const r = buildRelease(root);
    expect(r.ok).toBe(false);
    expect(r.message).toContain("out of lockstep");
    expect(r.message).toContain(".codex-plugin/plugin.json says 1.2.4");
  });

  test("an Antigravity manifest out of lockstep refuses by name", () => {
    const root = fixture({ ".antigravity-plugin/plugin.json": manifest("1.2.4") });
    const r = buildRelease(root, { dryRun: true });
    expect(r.ok).toBe(false);
    expect(r.message).toBe(
      "refused: manifests out of lockstep (.antigravity-plugin/plugin.json says 1.2.4, plugin.json says 1.2.3)",
    );
  });

  test("a second build parents on the first; an unchanged tree adds no commit", () => {
    const root = fixture();
    const first = buildRelease(root).commit!;
    expect(buildRelease(root).commit).toBe(first); // same plugin files: no new commit
    writeFileSync(join(root, "skills/a/SKILL.md"), "# a v2\n");
    git(root, "commit", "-q", "-am", "edit skill");
    const second = buildRelease(root).commit!;
    expect(second).not.toBe(first);
    expect(git(root, "rev-parse", `${second}^`)).toBe(first);
  });

  test("a manifest with no version refuses by name", () => {
    const root = fixture({ ".codex-plugin/plugin.json": `{ "name": "p" }\n` });
    const r = buildRelease(root);
    expect(r.ok).toBe(false);
    expect(r.message).toContain(".codex-plugin/plugin.json has no version");
  });

  test("a non-ASCII path under skills/ ships (no quoted-path loss)", () => {
    const root = fixture({ "skills/a/references/café.md": "c\n" });
    expect(buildRelease(root).ok).toBe(true);
    expect(git(root, "-c", "core.quotepath=false", "ls-tree", "-r", "--name-only", "dist")).toContain("skills/a/references/café.md");
  });

  test("an unreachable origin refuses and writes no ref", () => {
    const root = fixture();
    git(root, "remote", "add", "origin", join(root, "no-such-remote"));
    const r = buildRelease(root);
    expect(r.ok).toBe(false);
    expect(r.message).toContain("cannot read origin's dist branch");
    expect(spawnSync("git", ["rev-parse", "--verify", "-q", "refs/heads/dist"], { cwd: root }).status).not.toBe(0);
  });

  test("a matching origin/dist with no local branch creates the local ref", () => {
    const root = fixture();
    const bare = mkdtempSync(join(tmpdir(), "lf-rel-bare-"));
    dirs.push(bare);
    git(bare, "init", "-q", "--bare");
    git(root, "remote", "add", "origin", bare);
    const first = buildRelease(root).commit!; // origin confirms no dist branch yet -> orphan
    git(root, "push", "-q", "origin", "dist");
    git(root, "update-ref", "-d", "refs/heads/dist");
    const r = buildRelease(root);
    expect(r.ok).toBe(true);
    expect(r.commit).toBe(first);
    expect(git(root, "rev-parse", "refs/heads/dist")).toBe(first);
  });

  test("an executable file keeps its mode", () => {
    const root = fixture({ "skills/a/run.sh": "#!/bin/sh\n" });
    // Set the bit on disk as well as in the index: with core.fileMode=true (Linux) an index-only
    // change leaves the tree dirty, and the builder rightly refuses a dirty tree.
    chmodSync(join(root, "skills/a/run.sh"), 0o755);
    git(root, "update-index", "--chmod=+x", "skills/a/run.sh");
    git(root, "commit", "-q", "-m", "exec bit");
    expect(buildRelease(root).ok).toBe(true);
    expect(git(root, "ls-tree", "dist", "skills/a/run.sh")).toStartWith("100755 ");
  });
});
