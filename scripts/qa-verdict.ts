// scripts/qa-verdict.ts -- TD-143: makes a verdict-less qa-check.sh run FAIL loudly.
//
// scripts/qa-check.sh prints its verdict as a single line, `QA-CHECK: N pass, M fail` (see its own
// Summary leg). A run that dies mid-flight -- SPRINT-096's system-verify was killed for memory at
// 147 lines, 0 FAIL, no verdict line -- never reaches that line. Read through a shell `&&` or a raw
// exit code, that presents as "0 FAIL so far", which is L-120's shape: the number to act on is the
// one the gate PRINTS, and its absence is not `M=0`.
//
// This wraps any command (in practice, `sh scripts/qa-check.sh`, package.json's real caller) and
// reports its own PASS/FAIL from the presence of that line, never from the child's exit code alone.
// Scoped to the reporting only -- it does not touch the gate's cost (TD-090/TD-117 are out of scope).

import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";

export const VERDICT_RE = /^QA-CHECK: (\d+) pass, (\d+) fail$/m;

// SPRINT-099 T2 (TD-117 + TD-128): truncation is a THIRD outcome, not a flavour of failure.
// qa-check.sh prints this line IN ADDITION to the verdict line above, never instead of it --
// VERDICT_RE is anchored at both ends, so editing the verdict line would make every run read as
// verdict-less, which is the exact failure TD-143's cheap half shipped to prevent.
// Without this, the only AUTOMATED reader of the gate reports a run that skipped 27 guards as
// "an ordinary red gate", which is the conflation T2 exists to end.
// Matches ANY truncation line, including the shell side's "unrun set came back EMPTY" defect
// message. Widened after adversarial review: the original required `(\d+) item(s) UNRUN` right
// after "budget --", so the ONE case qa-budget-check.sh deliberately reports as impossible fell
// through to the fail>0 branch and was announced as "an ordinary red gate ... not truncated" -- the
// exact conflation this feature exists to end, arriving through the guard's own alarm.
export const TRUNCATED_RE =
  /^QA-CHECK: TRUNCATED at (.+?) after (\d+)s against a (\d+)s budget -- (.*)$/m;

// The well-formed tail. When this does NOT match a truncation line's tail, the gate truncated but
// could not derive WHAT it skipped, which is strictly worse than a normal truncation and is reported
// as such rather than as a missing number.
export const UNRUN_COUNT_RE = /^(\d+) item\(s\) UNRUN/;

export interface VerdictOutcome {
  readonly ok: boolean;
  readonly pass?: number;
  readonly fail?: number;
  /** Present only when the run truncated: it stopped early and did not reach every check. */
  readonly truncated?: { readonly at: string; readonly elapsed: number; readonly budget: number; readonly unrun: number | null };
  readonly reason: string;
}

/** Reads the SAME line a human reads. Never trusts the caller's raw exit code (L-120). */
export function judgeOutput(output: string, runId?: string): VerdictOutcome {
  const verdicts = [...output.matchAll(new RegExp(VERDICT_RE.source, "gm"))];
  if (verdicts.length === 0) {
    return {
      ok: false,
      reason:
        "qa-verdict: no QA-CHECK line found in output -- the run ended before printing its own " +
        "verdict (TD-143). A verdict-less run is reported as a failure, never inferred as 0 fail.",
    };
  }
  // Only the outer qa-check retains the id; nested checks cannot bind their output (TD-282).
  // Without an id, preserve the historical last-line parser for callers reading bare logs.
  const m = verdicts.filter((v) => runId === undefined ||
    output.slice(v.index! + v[0].length).split(/\r?\n/, 2)[1] === `QA-CHECK-RUN: ${runId}`
  ).at(-1);
  if (!m) return { ok: false, reason: "qa-verdict: verdict not bound to this run -- missing or mismatched QA-CHECK-RUN line" };
  const pass = Number(m[1]);
  const fail = Number(m[2]);

  // Truncation is checked BEFORE the fail>0 branch, because a truncated run also carries fail>0 (the
  // budget finding itself is a FAIL). Checking fail first would report every truncated run as an
  // ordinary red gate -- which is precisely the conflation this block exists to end. Order is the
  // whole fix here, not the regex.
  const t = TRUNCATED_RE.exec(output);
  if (t) {
    const c = UNRUN_COUNT_RE.exec(t[4]!);
    const truncated = {
      at: t[1]!,
      elapsed: Number(t[2]),
      budget: Number(t[3]),
      unrun: c ? Number(c[1]) : null,
    };
    const tail =
      truncated.unrun === null
        ? `and it could NOT DERIVE what it skipped -- the gate truncated and cannot say which checks ` +
          `never ran, which is worse than a normal truncation, not a missing detail. Its ${pass} pass / ` +
          `${fail} fail describes an unknown fraction of the suite.`
        : `-- ${truncated.unrun} check(s) NEVER RAN. This is not an ordinary red gate: the run is ` +
          `INCOMPLETE, so its ${pass} pass / ${fail} fail says nothing about the ${truncated.unrun} ` +
          `unrun item(s). A skipped harness is an unrun guard (TD-117).`;
    return {
      ok: false,
      pass,
      fail,
      truncated,
      reason:
        `qa-verdict: QA-CHECK reported TRUNCATED at ${truncated.at} after ${truncated.elapsed}s ` +
        `against a ${truncated.budget}s budget ${tail}`,
    };
  }

  if (fail > 0) {
    return {
      ok: false,
      pass,
      fail,
      reason: `qa-verdict: QA-CHECK reported ${fail} fail (verdict present, run complete -- an ordinary red gate, not verdict-less and not truncated)`,
    };
  }
  return { ok: true, pass, fail, reason: `qa-verdict: QA-CHECK reported ${pass} pass, 0 fail (run complete)` };
}

export interface RunOutcome extends VerdictOutcome {
  readonly exitCode: number | null;
  readonly signal: NodeJS.Signals | null;
}

/**
 * Spawns `cmd args…`, forwarding its stdout/stderr live to this process's own (so a human watching
 * `bun run gate` still sees legs stream by, exactly as a bare `sh scripts/qa-check.sh` did) while
 * ALSO capturing stdout to judge afterwards. Success needs a bound green verdict, exit 0, and no
 * signal; neither the printed verdict nor the child's exit code alone establishes success (L-120).
 *
 * Judges STDOUT ONLY (qa-check.sh's ok()/bad()/note() all `printf` unredirected, so the verdict line
 * is always stdout). stdout and stderr are two independent OS pipes with no ordering guarantee
 * relative to EACH OTHER; concatenating both into one buffer let a stderr chunk with no trailing
 * newline land next to a stdout write and desync VERDICT_RE's `^` anchor, reporting a real clean pass
 * as verdict-less (found by adversarial review). A single stream's own `data` events stay ordered, so
 * judging stdout alone removes the interleaving risk entirely rather than papering over one repro.
 *
 * A spawn that never starts (bad command, ENOENT, no permission) is reported as a failure rather than
 * left to hang or throw uncaught -- the one thing worse than "reports 0 fail incorrectly" is "reports
 * nothing and never exits" (found by adversarial review; this promise ALWAYS resolves).
 */
export function runAndJudge(cmd: string, args: readonly string[]): Promise<RunOutcome> {
  const runId = randomUUID();
  return new Promise((resolve) => {
    let out = "";
    let child: ReturnType<typeof spawn>;
    try {
      child = spawn(cmd, args, { stdio: ["inherit", "pipe", "pipe"], env: { ...process.env, LF_QA_RUN_ID: runId } });
    } catch (e) {
      resolve({
        ok: false,
        exitCode: null,
        signal: null,
        reason: `qa-verdict: failed to start '${cmd}' -- ${(e as Error).message}`,
      });
      return;
    }
    child.on("error", (e: Error) => {
      resolve({
        ok: false,
        exitCode: null,
        signal: null,
        reason: `qa-verdict: failed to start '${cmd}' -- ${e.message}`,
      });
    });
    // Optional-chained because Node types these as nullable (stdio may be redirected). If a stream
    // were ever absent, `out` stays empty and judgeOutput() reports "no QA-CHECK line found" --
    // ok: false. Fail-CLOSED, so `?.` here cannot turn a missing stream into a green gate (TD-143).
    child.stdout?.on("data", (d: Buffer) => {
      out += d.toString();
      process.stdout.write(d);
    });
    child.stderr?.on("data", (d: Buffer) => {
      process.stderr.write(d); // forwarded live for visibility only -- never judged (see above)
    });
    child.on("close", (exitCode, signal) => {
      const verdict = judgeOutput(out, runId);
      const exitReason = signal !== null ? `child terminated by signal ${signal}` :
        exitCode !== 0 ? `child exited with exit code ${exitCode}` : null;
      resolve({
        ...verdict, exitCode, signal,
        ok: verdict.ok && exitCode === 0 && signal === null,
        reason: exitReason === null ? verdict.reason : `${verdict.reason}; ${exitReason}`,
      });
    });
  });
}

/**
 * TD-155: a non-zero exit here short-circuits any `&&` stage chained after this wrapper in a
 * package.json script, silently. Bun exposes the running script's text as npm_lifecycle_script, so the
 * chained remainder can be named verbatim. Null when there is no chain (gate, direct run).
 */
export function chainSkipNotice(lifecycleScript: string | undefined): string | null {
  if (!lifecycleScript) return null;
  const at = lifecycleScript.indexOf("qa-verdict");
  const amp = lifecycleScript.indexOf("&&", at < 0 ? 0 : at);
  if (amp < 0) return null;
  const rest = lifecycleScript.slice(amp + 2).trim();
  if (!rest) return null;
  return `qa-verdict: exiting non-zero -- the stage chained after it with && (\`${rest}\`) will NOT run; run it separately to see its result (TD-155)`;
}

if (import.meta.main) {
  const [cmd, ...args] = process.argv.slice(2);
  if (!cmd) {
    console.error("usage: bun scripts/qa-verdict.ts <cmd> [args...]");
    process.exit(2);
  }
  const result = await runAndJudge(cmd, args);
  if (!result.ok) {
    console.error(result.reason);
    const notice = chainSkipNotice(process.env.npm_lifecycle_script);
    if (notice) console.error(notice);
  }
  process.exit(result.ok ? 0 : 1);
}
