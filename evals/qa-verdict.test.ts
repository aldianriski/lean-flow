import { describe, expect, test } from "bun:test";
import { execFileSync, spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chainSkipNotice, judgeOutput, runAndJudge } from "../scripts/qa-verdict.ts";

const QA_VERDICT_TS = fileURLToPath(new URL("../scripts/qa-verdict.ts", import.meta.url));
const RUN_LINE = 'printf "QA-CHECK-RUN: %s\\n" "$LF_QA_RUN_ID"';

describe("outer-run regressions (TASK-728)", () => {
  test("nested green then exit 7 fails with the exit reason", () => {
    const r = runCli(["sh", "-c", "printf 'QA-CHECK: 5 pass, 0 fail\\n'; exit 7"]);
    expect(r.code).toBe(1);
    expect(r.stderr).toContain("exit code 7");
  });

  test("nested green at rc 0 without the outer verdict fails as not bound", () => {
    const r = runCli(["sh", "-c", "printf 'QA-CHECK: 5 pass, 0 fail\\n'; exit 0"]);
    expect(r.code).toBe(1);
    expect(r.stderr).toContain("verdict not bound to this run");
  });

  test("bound green at rc 0 passes", () => {
    const r = runCli(["sh", "-c", 'printf "QA-CHECK: 5 pass, 0 fail\\nQA-CHECK-RUN: %s\\n" "$LF_QA_RUN_ID"']);
    expect(r.code).toBe(0);
    expect(r.stderr).toBe("");
  });

  test("bound green cannot rescue exit 7", () => {
    const r = runCli(["sh", "-c", `printf 'QA-CHECK: 5 pass, 0 fail\\n'; ${RUN_LINE}; exit 7`]);
    expect(r.code).toBe(1);
    expect(r.stderr).toContain("exit code 7");
  });

  test("bound green cannot rescue a terminated child", async () => {
    const r = await runAndJudge(process.execPath, ["--no-env-file", "-e",
      'console.log("QA-CHECK: 5 pass, 0 fail\\nQA-CHECK-RUN: " + process.env.LF_QA_RUN_ID); process.kill(process.pid, "SIGTERM")',
    ]);
    expect(r.ok).toBe(false);
    expect(r.exitCode !== 0 || r.signal !== null).toBe(true);
    expect(r.reason).toMatch(/exit code|signal/);
    if (r.signal !== null) expect(r.reason).toContain(`signal ${r.signal}`);
  });
});

describe("judgeOutput -- per-run binding (TASK-728)", () => {
  const green = "QA-CHECK: 5 pass, 0 fail\n";
  for (const [name, tail] of [
    ["missing", ""],
    ["mismatched", "QA-CHECK-RUN: another-run\n"],
    ["not adjacent", "noise\nQA-CHECK-RUN: outer\n"],
    ["id prefix only", "QA-CHECK-RUN: outer-extra\n"],
  ]) {
    test(`${name} marker fails with the binding reason`, () => {
      const r = judgeOutput(green + tail, "outer");
      expect(r.ok).toBe(false);
      expect(r.reason).toContain("verdict not bound to this run");
    });
  }

  test("selects the last matching bound verdict, ignoring other runs on either side", () => {
    const log = "QA-CHECK: 1 pass, 1 fail\nQA-CHECK-RUN: outer\n" +
      green + "QA-CHECK-RUN: outer\nQA-CHECK: 9 pass, 1 fail\nQA-CHECK-RUN: nested\n";
    expect(judgeOutput(log, "outer")).toMatchObject({ ok: true, pass: 5, fail: 0 });
    expect(judgeOutput(log.replaceAll("\n", "\r\n"), "outer").ok).toBe(true);
  });

  test("missing, bound red and bound truncated retain their distinct reports", async () => {
    for (const [sample, reason] of [
      ["PASS x\n", "no QA-CHECK line"],
      ["QA-CHECK: 5 pass, 1 fail\n", "ordinary red gate"],
      ["QA-CHECK: TRUNCATED at leg 2 after 9s against a 5s budget -- 2 item(s) UNRUN\nQA-CHECK: 5 pass, 1 fail\n", "2 check(s) NEVER RAN"],
    ] as [string, string][]) {
      const r = await runAndJudge("sh", ["-c", `printf '${sample}'; ${RUN_LINE}; exit 1`]);
      expect(r.ok).toBe(false);
      expect(r.reason).toContain(reason);
      expect(r.reason).toContain("exit code 1");
    }
  });
});

describe("qa-check startup and summary snippets (TASK-728; no gate legs run)", () => {
  const src = readFileSync(new URL("../scripts/qa-check.sh", import.meta.url), "utf8");
  const startup = src.slice(0, src.indexOf("\nROOT="));
  const summary = src.slice(src.indexOf("\nprintf 'QA-CHECK: %s pass, %s fail"));

  for (const fail of [0, 1]) {
    for (const bound of [false, true]) {
      test(`${bound ? "bound" : "bare"} summary with ${fail} fail; nested child inherits no id`, () => {
        const env = { ...process.env };
        if (bound) env.LF_QA_RUN_ID = "outer";
        else delete env.LF_QA_RUN_ID;
        const r = spawnSync("sh", ["-c", `${startup}\nsh -c 'printf "nested-id: %s\\n" "\${LF_QA_RUN_ID-unset}"'\npass=5\nfail=${fail}\n${summary}`], {
          encoding: "utf8", env,
        });
        expect(r.error).toBeUndefined();
        expect(r.status).toBe(fail);
        expect(r.stdout).toBe(`nested-id: unset\nQA-CHECK: 5 pass, ${fail} fail\n${bound ? "QA-CHECK-RUN: outer\n" : ""}`);
        expect(r.stderr).toBe("");
      });
    }
  }

  test("early budget summary is bound before exit 1", () => {
    const early = src.match(/^      printf 'QA-CHECK: %s pass, %s fail[^]*?      exit 1/m)?.[0];
    expect(early).toBeDefined();
    const r = spawnSync("sh", ["-c", `${startup}\npass=5\nfail=1\n${early}`], {
      encoding: "utf8", env: { ...process.env, LF_QA_RUN_ID: "outer" },
    });
    expect(r.status).toBe(1);
    expect(r.stdout).toBe("QA-CHECK: 5 pass, 1 fail\nQA-CHECK-RUN: outer\n");
  });
});

// Under `bun run test` every child inherits npm_lifecycle_script and would print the TD-155 chain notice for a
// chain that is not its own; the chain-aware cases set it explicitly through runCliWithScript.
const CLEAN_ENV: NodeJS.ProcessEnv = { ...process.env };
delete CLEAN_ENV.npm_lifecycle_script;

/** Runs the real CLI as its own process (not the imported functions) and reports exit code + stderr. */
function runCli(args: readonly string[]): { readonly code: number; readonly stdout: string; readonly stderr: string } {
  try {
    const stdout = execFileSync("bun", ["--no-env-file", QA_VERDICT_TS, ...args], { encoding: "utf8", env: CLEAN_ENV });
    return { code: 0, stdout, stderr: "" };
  } catch (e) {
    const err = e as { status?: number; stdout?: string; stderr?: string };
    return { code: err.status ?? 1, stdout: err.stdout ?? "", stderr: err.stderr ?? "" };
  }
}

// TD-143: a qa-check.sh run that dies mid-flight (memory kill, external timeout, anything else that
// ends the process before its own Summary leg) currently presents to whatever reads it as "0 FAIL so
// far" -- indistinguishable from a clean partial. `judgeOutput` is the verdict-presence check: it
// reads the SAME line a human reads (`QA-CHECK: N pass, M fail`), never the child's raw exit code
// (L-120 -- exit code is evidence about the reporter, not the artifact).

describe("judgeOutput -- verdict-presence check (TD-143)", () => {
  // Must-FAIL: SPRINT-096's own shape -- the budget guard's PASS line printed, then nothing else.
  test("output with no QA-CHECK line is reported as a failure, named as verdict-less", () => {
    const partial = "PASS  qa-budget-default: 520s < 600s command ceiling (scripts/qa-check.sh)\n";
    const outcome = judgeOutput(partial);
    expect(outcome.ok).toBe(false);
    expect(outcome.reason).toMatch(/no.*QA-CHECK/i);
  });

  // Sibling control: a run that DOES print its verdict, and reports 0 fail, must stay green. This is
  // the case the wrapper must never break -- the whole point is to add a failure mode, not to make
  // every run fail.
  test("output ending with a clean QA-CHECK line is reported as ok, with pass/fail parsed", () => {
    const complete = "PASS  cap docs/QA.md (40 <= 320)\n\n----------------------------------------\nQA-CHECK: 214 pass, 0 fail\n";
    const outcome = judgeOutput(complete);
    expect(outcome.ok).toBe(true);
    expect(outcome.pass).toBe(214);
    expect(outcome.fail).toBe(0);
  });

  // Must-FAIL, distinct reason: the verdict line IS present but names real fails -- this is an
  // ordinary red gate, not a verdict-less one, and the wrapper must not conflate the two failure
  // modes under one message (each FAIL keeps its own named finding).
  test("output with a QA-CHECK line reporting fail>0 is reported as a failure, distinct from verdict-less", () => {
    const redGate = "FAIL  cap docs/QA.md (400 > 320)\n\n----------------------------------------\nQA-CHECK: 213 pass, 1 fail\n";
    const outcome = judgeOutput(redGate);
    expect(outcome.ok).toBe(false);
    expect(outcome.fail).toBe(1);
    expect(outcome.reason).not.toMatch(/no QA-CHECK line found/i);
  });
});

// runAndJudge spawns the REAL command and judges its REAL captured output -- never the child's own
// exit code alone (L-120: `gate | tail && commit` reads tail's status; the number to read is the one
// the gate prints). These exercise a real child process, not a canned string.
describe("runAndJudge -- spawns a real command and reads its printed verdict, not its exit code", () => {
  test("a command that exits 0 but never prints QA-CHECK is still reported as a failure", async () => {
    const result = await runAndJudge("sh", ["-c", "printf 'PASS  something\\n'; exit 0"]);
    expect(result.exitCode).toBe(0); // the child itself reported success --
    expect(result.ok).toBe(false); //   the wrapper must not trust that alone
    expect(result.reason).toMatch(/no.*QA-CHECK/i);
  });

  // Sibling control in the SAME suite: a command that exits 0 and does print QA-CHECK stays green.
  test("a command that prints a clean QA-CHECK line is reported as ok", async () => {
    const result = await runAndJudge("sh", ["-c", `printf 'QA-CHECK: 9 pass, 0 fail\\n'; ${RUN_LINE}; exit 0`]);
    expect(result.exitCode).toBe(0);
    expect(result.ok).toBe(true);
    expect(result.pass).toBe(9);
  });

  // Real kill mid-flight (DoD line 3, L-166/L-007): an external `timeout` sends the child a real
  // signal partway through, exactly SPRINT-096's shape (a live process ended before its own
  // Summary leg). Not a canned string -- a real subprocess that is genuinely killed.
  test("a command genuinely killed mid-flight (real `timeout`, real signal) is reported as a failure", async () => {
    const result = await runAndJudge("timeout", ["1", "sh", "-c", "printf 'PASS  qa-budget-default: ok\\n'; sleep 5; printf 'QA-CHECK: 1 pass, 0 fail\\n'"]);
    expect(result.ok).toBe(false);
    expect(result.reason).toMatch(/no.*QA-CHECK/i);
    expect(result.exitCode).not.toBe(0); // timeout's own kill exit code (124) -- confirmed, never relied upon
  });
});

// L-186: fixtures above only ever call the LIBRARY functions in-process. Population also includes
// the CLI process package.json's `gate` and `test` scripts actually invoke -- a different selection
// (argv parsing, `import.meta.main`, process.exit) that the library-level tests above never reach.
describe("CLI process -- the invocation surface package.json's gate/test scripts actually run", () => {
  test("CLI exits 1 and names the reason on stderr for a verdict-less wrapped command", () => {
    const result = runCli(["sh", "-c", "printf 'PASS  x\\n'; exit 0"]);
    expect(result.code).toBe(1);
    expect(result.stderr).toMatch(/no.*QA-CHECK/i);
  });

  // Sibling control, same invocation surface: CLI exits 0 for a wrapped command that does print
  // a clean verdict -- the `gate`/`test` scripts must not stop treating a real pass as a pass.
  test("CLI exits 0 for a wrapped command that prints a clean QA-CHECK line", () => {
    const result = runCli(["sh", "-c", `printf 'QA-CHECK: 4 pass, 0 fail\\n'; ${RUN_LINE}; exit 0`]);
    expect(result.code).toBe(0);
    expect(result.stderr).toBe("");
  });

  // Varies SELECTION again: package.json's `test` script is a two-stage `gate && bun test` chain
  // (the exact L-120 shape -- a status read through a shell operator). Reusing the CLI's own exit
  // code as the LEFT side of that operator must stop the chain before the second stage runs, for a
  // verdict-less first stage exactly as it already must for an ordinary red gate.
  test("wired into a `&& next-step` chain (test script's shape), a verdict-less first stage stops the chain", () => {
    const shellChain = `bun --no-env-file "${QA_VERDICT_TS}" sh -c "printf 'PASS x\\n'; exit 0" && echo SHOULD_NOT_RUN`;
    let chain: { code: number; out: string };
    try {
      chain = { code: 0, out: execFileSync("sh", ["-c", shellChain], { encoding: "utf8", env: CLEAN_ENV }) };
    } catch (e) {
      const err = e as { status?: number; stdout?: string };
      chain = { code: err.status ?? 1, out: err.stdout ?? "" };
    }
    expect(chain.code).not.toBe(0);
    expect(chain.out).not.toMatch(/SHOULD_NOT_RUN/);
  });

  // Sibling control for the chain shape: a clean verdict DOES let the chain proceed to its next stage.
  test("wired into the same chain shape, a clean verdict lets the chain proceed", () => {
    const shellChain = `bun --no-env-file "${QA_VERDICT_TS}" sh -c 'printf "QA-CHECK: 1 pass, 0 fail\\n"; ${RUN_LINE}; exit 0' && echo CHAIN_CONTINUED`;
    const out = execFileSync("sh", ["-c", shellChain], { encoding: "utf8", env: CLEAN_ENV });
    expect(out).toMatch(/CHAIN_CONTINUED/);
  });
});

// Adversarial review findings (worktree-isolated, dispatched against commit 3404422): a spawn
// failure must resolve loudly rather than hang forever -- the ONE thing worse than "reports 0 fail
// incorrectly" is "reports nothing and never exits", which is TD-143's own failure shape turned back
// on the wrapper itself.
describe("runAndJudge -- a command that never even starts must still resolve, not hang", () => {
  test("a nonexistent binary resolves (does not hang) and is reported as a failure", async () => {
    const result = await runAndJudge("totally-nonexistent-binary-xyz-qa-verdict-test", ["arg1"]);
    expect(result.ok).toBe(false);
    expect(result.reason).toMatch(/spawn|ENOENT|failed to start/i);
  }, 5000);
});

// Adversarial review finding: stdout and stderr are two independent OS pipes with NO ordering
// guarantee relative to each other. Concatenating both into one buffer for judging means a stderr
// chunk that lands between two stdout writes -- with no trailing newline -- can desync VERDICT_RE's
// `^` anchor and report a real, clean pass as verdict-less. The verdict line is always printed to
// STDOUT (qa-check.sh's ok()/bad()/note() all `printf` unredirected); judging must never depend on
// stderr's arrival order relative to stdout.
describe("runAndJudge -- stderr interleaving must never corrupt the judged verdict", () => {
  test("stderr noise with no trailing newline, arriving right before a clean stdout verdict, still judges ok", async () => {
    const result = await runAndJudge("sh", [
      "-c",
      `printf 'noise-no-newline' 1>&2; printf 'QA-CHECK: 1 pass, 0 fail\\n'; ${RUN_LINE}`,
    ]);
    expect(result.ok).toBe(true);
    expect(result.pass).toBe(1);
  });
});

// SPRINT-099 T2 (TD-117): truncation is a THIRD outcome. A run that trips the budget skips real
// guards and still prints `N pass, M fail`; T1 reproduced that five times out of five, once skipping
// 13 harnesses INCLUDING the two that guard the budget mechanism itself. Read as an ordinary red
// gate, that is coverage loss wearing the costume of a single known failure.
describe("judgeOutput -- truncation is distinct from failure (TD-117)", () => {
  // Real output, copied from the gate itself (QA_BUDGET_SECONDS=200), not hand-written to fit.
  const truncated =
    "      eval harness run-count-claims-fixtures.sh: skipped -- default-profile budget already exceeded\n" +
    "\n----------------------------------------\n" +
    "QA-CHECK: TRUNCATED at eval harness 'run-sprint-log-layout-fixtures.sh' after 255s against a 200s budget -- 27 item(s) UNRUN, named: run-sprint-log-layout-fixtures.sh | run-count-claims-fixtures.sh\n" +
    "QA-CHECK: 189 pass, 1 fail\n";

  // Must-FAIL of the scenario: the run is reported as truncated, with the unrun count carried
  // structurally rather than buried in prose a caller would have to re-parse.
  test("a truncated run is reported as truncated, naming where it stopped and how much never ran", () => {
    const outcome = judgeOutput(truncated);
    expect(outcome.ok).toBe(false);
    expect(outcome.truncated).toBeDefined();
    expect(outcome.truncated?.unrun).toBe(27);
    expect(outcome.truncated?.elapsed).toBe(255);
    expect(outcome.truncated?.budget).toBe(200);
    expect(outcome.truncated?.at).toMatch(/run-sprint-log-layout-fixtures\.sh/);
  });

  // The ORDER assertion, and the one that would have caught the obvious implementation. A truncated
  // run also carries fail>0, because the budget finding is itself a FAIL -- so checking fail first
  // reports every truncated run as an ordinary red gate and the new branch becomes unreachable.
  // This case fails if the branches are ever reordered, which no count- or field-based test would see.
  test("a truncated run is NOT described as an ordinary red gate, despite also having fail>0", () => {
    const outcome = judgeOutput(truncated);
    expect(outcome.fail).toBe(1);
    expect(outcome.reason).toMatch(/TRUNCATED/);
    // Discriminates on "run complete" -- the ordinary-red branch's own marker. The truncated message
    // contains the words "not an ordinary red gate", so matching that phrase would collide with the
    // very wording that makes the distinction to a human reader.
    expect(outcome.reason).not.toMatch(/run complete/);
  });

  // Sibling control: an ordinary red gate stays exactly what it was. The new branch must ADD an
  // outcome, never reclassify the existing two -- the same constraint TD-143's cheap half carried.
  test("an ordinary red gate is still an ordinary red gate, with no truncation reported", () => {
    const red = "FAIL  cap docs/QA.md (400 > 320)\n\n----------------------------------------\nQA-CHECK: 229 pass, 1 fail\n";
    const outcome = judgeOutput(red);
    expect(outcome.ok).toBe(false);
    expect(outcome.fail).toBe(1);
    expect(outcome.truncated).toBeUndefined();
    expect(outcome.reason).toMatch(/ordinary red gate/);
  });

  // Sibling control: a clean run is untouched and still green.
  test("a clean run stays green and reports no truncation", () => {
    const clean = "PASS  x\n\n----------------------------------------\nQA-CHECK: 230 pass, 0 fail\n";
    const outcome = judgeOutput(clean);
    expect(outcome.ok).toBe(true);
    expect(outcome.truncated).toBeUndefined();
  });
});

// Adversarial review of d498324 found this chain, and neither half was visible to the author:
// qa-budget-check.sh deliberately reports "the unrun set came back EMPTY" as a defect, but the
// original TRUNCATED_RE required `N item(s) UNRUN` right after "budget --", so that alarm fell
// through to the fail>0 branch and was announced as "an ordinary red gate ... not truncated".
// The guard's own distress signal was filed as the thing it was built to distinguish.
describe("judgeOutput -- a truncation whose unrun set could not be derived (review of d498324)", () => {
  const anomalous =
    "\n----------------------------------------\n" +
    "QA-CHECK: TRUNCATED at checkpoint 'leg 9' after 530s against a 520s budget -- but the unrun set came back EMPTY, which is impossible for a real truncation: the unreached set could not be derived, so this run reports nothing about what it skipped\n" +
    "QA-CHECK: 12 pass, 1 fail\n";

  test("is reported as truncated, not as an ordinary red gate", () => {
    const outcome = judgeOutput(anomalous);
    expect(outcome.ok).toBe(false);
    expect(outcome.truncated).toBeDefined();
    expect(outcome.reason).not.toMatch(/run complete/);
  });

  // `null` rather than 0: the gate did not skip zero checks, it could not say how many it skipped.
  // Reporting 0 here would be a number where there is no number -- the false-negative shape again.
  test("carries unrun as null -- unknown, never 0", () => {
    const outcome = judgeOutput(anomalous);
    expect(outcome.truncated?.unrun).toBeNull();
    expect(outcome.truncated?.elapsed).toBe(530);
    expect(outcome.truncated?.budget).toBe(520);
    expect(outcome.reason).toMatch(/could NOT DERIVE/i);
  });

  // Sibling control: a well-formed truncation still yields a real count, so widening the regex did
  // not collapse the two truncation shapes into one.
  test("a well-formed truncation still reports its real unrun count", () => {
    const wellFormed =
      "\n----------------------------------------\n" +
      "QA-CHECK: TRUNCATED at eval harness 'run-x.sh' after 255s against a 200s budget -- 27 item(s) UNRUN, named: run-x.sh\n" +
      "QA-CHECK: 189 pass, 1 fail\n";
    const outcome = judgeOutput(wellFormed);
    expect(outcome.truncated?.unrun).toBe(27);
    expect(outcome.reason).toMatch(/27 check\(s\) NEVER RAN/);
  });
});

// TD-155: under package.json's `test`, a non-ok verdict exits 1 and the `&& bun test` after it never
// runs, silently. Bun sets npm_lifecycle_script to the running script's text, so the wrapper can see
// the chain; the notice is printed only when a stage is chained after it and the run exits non-zero.
const TEST_SCRIPT = "bun scripts/qa-verdict.ts sh scripts/qa-check.sh && bun test";
const GATE_SCRIPT = "bun scripts/qa-verdict.ts sh scripts/qa-check.sh";

function runCliWithScript(script: string | undefined, sample: string) {
  const env: Record<string, string | undefined> = { ...process.env, npm_lifecycle_script: script };
  if (script === undefined) delete env.npm_lifecycle_script;
  try {
    const boundSample = sample.replace(/(QA-CHECK: \d+ pass, \d+ fail\n)/g, '$1QA-CHECK-RUN: %s\n');
    const stdout = execFileSync("bun", ["--no-env-file", QA_VERDICT_TS, "sh", "-c", `printf '${boundSample}' "$LF_QA_RUN_ID"; exit 0`], {
      encoding: "utf8",
      env: env as NodeJS.ProcessEnv,
      stdio: ["ignore", "pipe", "pipe"],
    });
    return { code: 0, stdout, stderr: "" };
  } catch (e) {
    const err = e as { status?: number; stdout?: string; stderr?: string };
    return { code: err.status ?? 1, stdout: err.stdout ?? "", stderr: err.stderr ?? "" };
  }
}

describe("chainSkipNotice -- names the stage a non-zero exit skips (TD-155)", () => {
  test("a script chaining `&& bun test` after the wrapper yields a notice naming `bun test`", () => {
    const n = chainSkipNotice(TEST_SCRIPT);
    expect(n).not.toBeNull();
    expect(n).toContain("`bun test`");
    expect(n).toMatch(/NOT run|did not run|will not run/i);
  });
  test("the gate script (no &&) yields null", () => {
    expect(chainSkipNotice(GATE_SCRIPT)).toBeNull();
  });
  test("an undefined script (direct run) yields null", () => {
    expect(chainSkipNotice(undefined)).toBeNull();
  });
});

describe("CLI process -- chain-skip notice wiring (TD-155)", () => {
  const FAIL = "QA-CHECK: 3 pass, 1 fail\n";
  const TRUNC =
    "QA-CHECK: 3 pass, 1 fail\nQA-CHECK: TRUNCATED at leg 2 after 9s against a 5s budget -- 2 item(s) UNRUN\n";
  const PASS = "QA-CHECK: 3 pass, 0 fail\n";

  test("failing sample under `test` prints the notice and exits 1", () => {
    const r = runCliWithScript(TEST_SCRIPT, FAIL);
    expect(r.code).toBe(1);
    expect(r.stderr).toContain("`bun test`");
  });
  test("truncated sample under `test` prints the notice and exits 1", () => {
    const r = runCliWithScript(TEST_SCRIPT, TRUNC);
    expect(r.code).toBe(1);
    expect(r.stderr).toContain("`bun test`");
  });
  test("passing sample under `test` prints no notice and exits 0", () => {
    const r = runCliWithScript(TEST_SCRIPT, PASS);
    expect(r.code).toBe(0);
    expect(r.stderr).not.toContain("`bun test`");
  });
  test("failing sample under `gate` prints no notice and exits 1", () => {
    const r = runCliWithScript(GATE_SCRIPT, FAIL);
    expect(r.code).toBe(1);
    expect(r.stderr).not.toContain("`bun test`");
  });
});

describe("judgeOutput -- the verdict is the LAST QA-CHECK line (TD-268)", () => {
  test("an earlier nested passing line before the real failing one reads the real one", () => {
    const o = judgeOutput("QA-CHECK: 1 pass, 0 fail\nQA-CHECK: 10 pass, 2 fail\n");
    expect(o.ok).toBe(false);
    expect(o.fail).toBe(2);
    expect(o.pass).toBe(10);
  });
  test("an earlier nested failing line before the real passing one reads the real one", () => {
    const o = judgeOutput("QA-CHECK: 1 pass, 1 fail\nQA-CHECK: 10 pass, 0 fail\n");
    expect(o.ok).toBe(true);
    expect(o.pass).toBe(10);
  });
});
