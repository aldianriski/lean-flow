// A tiny deterministic git history for read-only checker tests. No git write commands,
// index, hooks, user identity, or host repository history are needed to seed the fixture.
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { deflateSync } from "node:zlib";

const root = process.argv[2];
if (!root) throw new Error("Usage: bun --no-env-file make-history.ts <fixture-root>");
const gitDir = join(root, ".git");
mkdirSync(join(gitDir, "refs", "heads"), { recursive: true });
writeFileSync(join(gitDir, "config"), "[core]\nrepositoryformatversion = 0\nbare = false\n");
function object(type: string, body: string): string {
  const bytes = Buffer.from(`${type} ${Buffer.byteLength(body)}\0${body}`);
  const oid = createHash("sha1").update(bytes).digest("hex");
  const dir = join(gitDir, "objects", oid.slice(0, 2));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, oid.slice(2)), deflateSync(bytes));
  return oid;
}
const tree = object("tree", "");
function commit(message: string, parent?: string): string {
  return object("commit", `tree ${tree}\n${parent ? `parent ${parent}\n` : ""}` +
    "author Fixture <fixture@example.invalid> 1700000000 +0000\n" +
    "committer Fixture <fixture@example.invalid> 1700000000 +0000\n\n" + message + "\n");
}
// Attribution at the range's lower bound must not count as a build after the plan.
const plan = commit("sprint(975) T1: before the plan");
const messages: Record<string, string> = {
  unbuilt: "sprint(975) T10: another task\n\nTask: TASK-976",
  subject: "sprint(975) T1: built",
  qualifier: "sprint(975) T1 follow-up: built",
  suffix: "Build member (SPRINT-975 T1)",
  trailer: "Build member\n\nTask: TASK-975",
  merge: "merge(153): T1 -- built",
  multispace: "sprint(975)  T1: built",
  qualifier_multispace: "sprint(975)  T1  follow up: built",
  suffix_embedded: "Build (SPRINT-974  T1) with a note",
  padded_sprint: "sprint(0975) T1: built",
  trailer_comma: "Build member\n\nTask: TASK-976, TASK-975",
  trailer_space: "Build member\n\nTask: TASK-976 TASK-975",
  merge_other: "merge(153): T10 -- another task",
  suffix_last_other: "Build (SPRINT-975 T1) and (SPRINT-975 T10)",
  subject_before_suffix: "sprint(975) T10: build (SPRINT-975 T1)",
  other_sprint: "sprint(974) T1: another sprint",
  body_mention: "Discuss attribution\n\nTask: TASK-975\nThis is prose, not a trailer.",
};
for (const [name, message] of Object.entries(messages)) {
  writeFileSync(join(gitDir, "refs", "heads", name), commit(message, plan) + "\n");
}
writeFileSync(join(gitDir, "HEAD"), "ref: refs/heads/unbuilt\n");
writeFileSync(join(root, "plan-commit"), plan + "\n");
