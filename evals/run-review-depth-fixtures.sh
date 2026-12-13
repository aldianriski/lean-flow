#!/bin/sh
# run-review-depth-fixtures.sh -- fixtures for scripts/lib/check-review-depth.sh (SPRINT-082 T2).
#
# The checker exists because review depth is now chosen from a change's CONSEQUENCE rather than its
# file type (review-scoping.md § Two dimensions), and the old extension-keyed rule failed green: a
# one-line semantic edit to spec/STANDARD.md matched "docs / config / trivial diff" and no agent pass
# ever fired. Retained per L-058 (a gate is exercised once on input that must FAIL, with its own named
# finding) and TD-012 (fixtures survive the prototype rather than being deleted with it).
#
# Each FAIL case asserts on the checker's OWN NAMED FINDING, not merely on a non-zero exit (L-058).
# Case 4 is the load-bearing control: without it, a checker that simply failed every `self-review`
# record would be indistinguishable from one that routes on consequence -- and the correction would
# have swapped a silent pass for a blanket block. Cases 1 and 4 differ in exactly one token.
# Case 5 guards the checker's per-line reading: one log, several tasks, one violation.
# Cases 8-9 (TD-085, SPRINT-085 T6) guard the absence branch: a file with ZERO `review ·` lines used
# to read as "nothing to verify" unconditionally, which is exactly what let SPRINT-082 close 38 of 38
# with governance:high work and no review record. Case 8 is governance, case 9 is behaviour -- kept as
# separate fixtures on purpose, same reasoning as the governance/material split above.
#
# Cases 11-13 (TD-092, SPRINT-086 T4) guard the SAME absence branch reached through the ATTENDED
# carrier. Case 8/9's rollup line (`^Tn · <state> · ...`) is night-run.md Part 4's unattended
# contract; every sprint this repository runs is attended, and SPRINT-084's own live log proved the
# rollup branch unreachable there (T6's own surprise entry). The `consequence · Tn · behaviour:X ·
# governance:Y` line (review-scoping.md § Two dimensions) is the structured carrier attended entries
# now write. Case 11 is governance, case 12 is behaviour, case 13 is the load-bearing low/low control
# -- without it, a checker that FAILs on any `consequence ·` line lacking a `review ·` line, whatever
# it classifies, would be indistinguishable from one that routes on consequence.
#
# Cases 14-18 (SPRINT-086 T4 revise) guard the same carrier against BENIGN FORMATTING DRIFT an
# independent review found: this line is hand-written by agents into narrative markdown, so
# transcription drift is the expected case, not the exception, and the original fixed-string anchor
# treated every one of the four drift shapes below as "no consequence line here" -- a silent false
# negative on exactly the governance:high/behaviour:material work the branch exists to catch. Each
# is its own fixture so a future change that re-tightens the anchor reddens the specific class it
# broke, not a bundled catch-all. Case 18 is the negative control: the schema string embedded inside
# an ordinary sentence, spelled with the SAME drift the other four exercise, must still not match --
# without it, tolerating drift and reintroducing L-108's substring match would be indistinguishable.
#
# POSIX sh; cancelled-member cases use git and Bun to seed an isolated history.
# Run bare: sh evals/run-review-depth-fixtures.sh
set -u

here=$(CDPATH= cd -- "$(dirname -- "$0")" && pwd)
repo_root=$(CDPATH= cd -- "$here/.." && pwd)
checker="$repo_root/scripts/lib/check-review-depth.sh"
fx="$here/fixtures/review-depth"
. "$here/lib/harness-common.sh"

fail=0

# --- case 1: governance:high, self-reviewed -> FAIL, named --------------------------------------
# The change the extension-keyed rule waved through: zero behaviour, high governance, `.md`.
run_case_anywhere "governance-self-reviewed-fails" 1 "review-depth-governance-self-reviewed" -- \
  sh "$checker" "$fx/governance-self-reviewed/docs/sprint/logs/SPRINT-950-governance.md"

# --- case 2: behaviour:material, self-reviewed -> FAIL, named ------------------------------------
# The other dimension on its own -- either alone must be able to demand depth.
run_case_anywhere "material-self-reviewed-fails" 1 "review-depth-material-self-reviewed" -- \
  sh "$checker" "$fx/material-self-reviewed/docs/sprint/logs/SPRINT-951-material.md"

# --- case 3: no consequence classes at all, self-reviewed -> FAIL, named -------------------------
# Absence of a marker is not a claim of low impact (ADR-033's no-gate-risk-unmarked reasoning).
run_case_anywhere "unclassified-self-reviewed-fails" 1 "review-depth-unclassified" -- \
  sh "$checker" "$fx/unclassified-self-reviewed/docs/sprint/logs/SPRINT-952-unclassified.md"

# --- case 4: low on both, self-reviewed -> PASS (the control: cheap path preserved) --------------
# Also asserts the denominator is reported, so a vacuous pass is visible (L-156).
run_case_anywhere "low-self-reviewed-passes" 0 "examined and cleared on consequence" -- \
  sh "$checker" "$fx/low-self-reviewed/docs/sprint/logs/SPRINT-953-low.md"

# --- case 5: one log, three tasks, one violation -> FAIL on that task only -----------------------
# Guards per-line reading: an honest self-review must not mask a real violation elsewhere in the file.
run_case_anywhere "multi-task-mixed-fails" 1 "review-depth-governance-self-reviewed" -- \
  sh "$checker" "$fx/multi-task-mixed/docs/sprint/logs/SPRINT-954-mixed.md"

# --- case 6: an ARCHIVED log carrying a violation -> skipped, exit 0 -----------------------------
# Location-scoped, matching system-verify/night-run-rollup/gates-signed convention: a closed sprint is
# history and its record is not re-litigated.
mkdir -p "$fx/archived/docs/sprint/archive/logs"
cp "$fx/governance-self-reviewed/docs/sprint/logs/SPRINT-950-governance.md" \
   "$fx/archived/docs/sprint/archive/logs/SPRINT-955-archived.md" 2>/dev/null
out=$(sh "$checker" "$fx/archived/docs/sprint/archive/logs/SPRINT-955-archived.md" 2>&1); rc=$?
if [ "$rc" -eq 0 ] && [ -z "$out" ]; then
  printf 'PASS fixture(archived-out-of-scope): exit 0 with no output -- archived log not re-checked\n'
else
  printf 'FAIL fixture(archived-out-of-scope): expected exit 0 and no output -- got rc=%s: %s\n' "$rc" "$out"
  fail=1
fi

# --- case 8: no review line at all, rollup line names governance:high -> FAIL, named -------------
# TD-085's absence branch: the old checker read zero `review ·` lines as "nothing to verify" and
# exited 0, which is exactly what SPRINT-082 (38 of 38) and SPRINT-084's own live log did with
# governance:high work on the books. The fixture's own narrative discusses governance impact in plain
# sentences on purpose and never spells the marker as backtick-quoted data outside the one rollup line
# this asserts on, so a naive whole-file substring scan for the words would false-positive here first.
run_case_anywhere "absent-review-governance-high-fails" 1 "review-depth-governance-absent" -- \
  sh "$checker" "$fx/absent-review-governance-high/docs/sprint/logs/SPRINT-956-absent-governance.md"

# --- case 9: no review line at all, rollup line names behaviour:material -> FAIL, named -----------
# The behaviour half of the absence branch, kept separate from case 8 the same way the original
# self-review pair split governance from behaviour: either dimension alone must trip this.
run_case_anywhere "absent-review-behaviour-material-fails" 1 "review-depth-material-absent" -- \
  sh "$checker" "$fx/absent-review-behaviour-material/docs/sprint/logs/SPRINT-957-absent-material.md"

# --- case 10: no arguments -> the denominator note, never a silent pass ---------------------------
run_case_anywhere "no-input-reports-nothing-verified" 0 "nothing verified" -- \
  sh "$checker"

# --- case 11: attended schema, consequence line names governance:high, no review line -> FAIL -----
# TD-092's motivating shape: SPRINT-084's own live log carries this exact pattern (see § Round of
# proof in the sprint's Execution Log) and used to exit 0 because it has no `^Tn ·` rollup line at
# all -- attended entries never write one.
run_case_anywhere "attended-absent-governance-high-fails" 1 "review-depth-governance-absent" -- \
  sh "$checker" "$fx/attended-absent-review-governance-high/docs/sprint/logs/SPRINT-958-attended-absent-governance.md"

# --- case 12: attended schema, consequence line names behaviour:material, no review line -> FAIL --
run_case_anywhere "attended-absent-behaviour-material-fails" 1 "review-depth-material-absent" -- \
  sh "$checker" "$fx/attended-absent-review-behaviour-material/docs/sprint/logs/SPRINT-959-attended-absent-material.md"

# --- case 13: attended schema, consequence line names low/low, no review line -> PASS (control) ---
run_case_anywhere "attended-consequence-low-passes" 0 "nothing to verify" -- \
  sh "$checker" "$fx/attended-consequence-low-passes/docs/sprint/logs/SPRINT-960-attended-low.md"

# --- case 14: drift -- double space inside the consequence line -> FAIL, named (SPRINT-086 T4 revise)
run_case_anywhere "drift-spacing-governance-absent-fails" 1 "review-depth-governance-absent" -- \
  sh "$checker" "$fx/drift-spacing-governance-absent/docs/sprint/logs/SPRINT-961-drift-spacing.md"

# --- case 15: drift -- capitalised field names (`Behaviour:` / `Governance:`) -> FAIL, named --------
run_case_anywhere "drift-casing-material-absent-fails" 1 "review-depth-material-absent" -- \
  sh "$checker" "$fx/drift-casing-material-absent/docs/sprint/logs/SPRINT-962-drift-casing.md"

# --- case 16: drift -- trailing space after the line, defeating the `$` anchor -> FAIL, named -------
run_case_anywhere "drift-trailing-space-governance-absent-fails" 1 "review-depth-governance-absent" -- \
  sh "$checker" "$fx/drift-trailing-space-governance-absent/docs/sprint/logs/SPRINT-963-drift-trailing-space.md"

# --- case 17: drift -- leading indentation (list/blockquote), defeating the `^` anchor -> FAIL ------
run_case_anywhere "drift-indentation-material-absent-fails" 1 "review-depth-material-absent" -- \
  sh "$checker" "$fx/drift-indentation-material-absent/docs/sprint/logs/SPRINT-964-drift-indentation.md"

# --- case 18: negative control -- the schema, drifted, embedded in a sentence -> PASS (must NOT match)
# Load-bearing for cases 14-17: proves tolerating drift did not loosen the anchor into a substring
# match (L-108). Without this, a checker that matched the schema anywhere in a longer line would
# pass every case above too.
run_case_anywhere "drift-prose-mention-passes" 0 "nothing to verify" -- \
  sh "$checker" "$fx/drift-prose-mention-passes/docs/sprint/logs/SPRINT-965-drift-prose-mention.md"

# --- case 19: a Codex loop ended CLEAR in prose, no `review ·` line -> FAIL, named (TASK-401) -------
# SPRINT-114's release gate failed 7x review-depth-*-absent: loops that closed CLEAR left no record line
# because no procedure step said to write one. The reviewer's name is irrelevant to the checker; only
# the line counts (L-151, L-225).
run_case_anywhere "codex-clear-no-review-line-fails" 1 "review-depth-governance-absent" --   sh "$checker" "$fx/codex-clear-no-review-line-fails/docs/sprint/logs/SPRINT-966-codex-clear.md"

# --- case 20: identical log plus `review · T1 · scoped-reviewer · ...` -> PASS (the control) --------
# Differs from case 19 in exactly that one line; an external reviewer records as `scoped-reviewer`.
run_case_anywhere "codex-clear-with-review-line-passes" 0 "examined and cleared on consequence" --   sh "$checker" "$fx/codex-clear-with-review-line-passes/docs/sprint/logs/SPRINT-966-codex-clear.md"

# --- cases 21-23: TD-244 -- a record-shaped consequence line outside the vocabulary -> FAIL, named ----
# The strict whole-line anchors dropped `behaviour:med` / `governance:med` silently, so a governance-high
# task with a misspelled class owed no review. The governance case carries a `review ·` line for the same
# task to prove the vocabulary loop has no review shortcut; the valid-line case is the control.
run_case_anywhere "vocab-behaviour-med-fails" 1 "behaviour:med" -- \
  sh "$checker" "$fx/vocab-behaviour-med/docs/sprint/logs/SPRINT-967-vocab-behaviour-med.md"
run_case_anywhere "vocab-governance-med-fails" 1 "governance:med" -- \
  sh "$checker" "$fx/vocab-governance-med/docs/sprint/logs/SPRINT-968-vocab-governance-med.md"
run_case_anywhere "vocab-valid-passes" 0 "nothing to verify" -- \
  sh "$checker" "$fx/vocab-valid-passes/docs/sprint/logs/SPRINT-969-vocab-valid.md"

# --- cases 24-25: TD-099 -- a consequence line whose key is not exactly one task id -> FAIL, named ---
# The T<digits>-only selector dropped `pre-T1` / `T2,T3` silently. The second case carries a `review ·`
# line to prove the key check has no review shortcut; vocab-valid-passes above is the sibling control.
run_case_anywhere "vocab-key-pre-t1-fails" 1 "key 'pre-T1' is not one task" -- \
  sh "$checker" "$fx/vocab-key-pre-t1/docs/sprint/logs/SPRINT-970-vocab-key-pre-t1.md"
run_case_anywhere "vocab-key-multi-with-review-fails" 1 "key 'T2,T3' is not one task" -- \
  sh "$checker" "$fx/vocab-key-multi-with-review/docs/sprint/logs/SPRINT-971-vocab-key-multi-with-review.md"

# --- cases 26-28: TASK-559 -- the LATEST `review · Tn` line per task is the one judged ---------------
# SPRINT-151 T8 logged self-review then scoped-reviewer and failed on the superseded line (L-268).
# 26 and 27 differ only in line order: a later self-review FAILs even after an independent pass, a
# later independent pass clears an earlier self-review. 28 varies the selection: another task's later
# line must not clear this one.
run_case_anywhere "latest-self-review-after-scoped-fails" 1 "review-depth-material-self-reviewed" -- \
  sh "$checker" "$fx/latest-self-review-after-scoped/docs/sprint/logs/SPRINT-972-latest-self-review.md"
run_case_anywhere "latest-scoped-after-self-review-passes" 0 "examined and cleared on consequence" -- \
  sh "$checker" "$fx/latest-scoped-after-self-review/docs/sprint/logs/SPRINT-973-latest-scoped.md"
run_case_anywhere "interleaved-other-task-later-fails" 1 "T1 records 'self-review' against behaviour:material" -- \
  sh "$checker" "$fx/interleaved-other-task-later/docs/sprint/logs/SPRINT-974-interleaved.md"

# TASK-726: latest review versus latest consequence, and every depth token.
for case_name in behaviour-downgrade governance-downgrade later-consequence interleaved \
    miscased-independent bare-independent missing-class; do
  run_case_anywhere "$case_name-fails" 1 "review-depth-classification-downgrade" -- \
    sh "$checker" "$fx/classification/$case_name.md"
  if ! printf '%s\n' "$out" | grep -qE 'review line [0-9]+ \[review .*consequence line [0-9]+ \[consequence '; then
    echo "FAIL fixture($case_name-lines): downgrade must name both records and line numbers"
    fail=1
  fi
  case "$case_name" in
    bare-independent|missing-class)
      for tid in T1 T2 T3; do
        if ! printf '%s\n' "$out" | grep -q "review-depth-classification-downgrade: .* $tid review line"; then
          echo "FAIL fixture($case_name-$tid): each review must report its missing class"
          fail=1
        fi
      done ;;
  esac
  if [ "$case_name" = missing-class ] && ! printf '%s\n' "$out" | grep -q 'review-depth-unclassified:'; then
    echo "FAIL fixture(missing-class-self-review): preserve the unclassified finding"
    fail=1
  fi
done
for case_name in unknown-type unknown-superseded; do
  run_case_anywhere "$case_name-fails" 1 "review-depth-unknown-type" -- \
    sh "$checker" "$fx/classification/$case_name.md"
  if printf '%s\n' "$out" | grep -qE 'review-depth-(classification-downgrade|unclassified|.*-self-reviewed)'; then
    echo "FAIL fixture($case_name-not-graded): unknown depth was graded further"
    fail=1
  fi
done
for case_name in reclassified independent superseded-downgrade; do
  run_case_anywhere "$case_name-passes" 0 "examined and cleared on consequence" -- \
    sh "$checker" "$fx/classification/$case_name.md"
done

# Cancellation needs real history, including an attributed commit that revokes the exemption.
# Keep all git state local; inherited precheck variables must not redirect these fixture reads.
unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_COMMON_DIR GIT_OBJECT_DIRECTORY GIT_ALTERNATE_OBJECT_DIRECTORIES
export GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_GLOBAL=/dev/null
temp_root=$(CDPATH= cd -- "${TMPDIR:-/tmp}" && pwd) || fatal "review-depth fixture temp root"
box=$(mktemp -d "$temp_root/lf-review-depth.XXXXXXXX") || fatal "review-depth fixture tempdir"
trap 'case "$box" in "$temp_root"/lf-review-depth.*) rm -rf -- "$box" ;; esac' EXIT
trap 'exit 2' HUP INT TERM
cp -R "$fx/cancelled/." "$box/" || fatal "copy cancelled fixture"
# Run the standalone builder beside its output so Bun does not load the host repo's config.
cp "$fx/make-history.ts" "$box/make-history.ts" || fatal "copy history builder"
(cd "$box" && bun --no-env-file ./make-history.ts .) || fatal "seed cancelled history"
plan=$(cat "$box/plan-commit")
sprint=docs/sprint/SPRINT-975-cancelled.md
log=docs/sprint/logs/SPRINT-975-cancelled.md
sed "s/__PLAN_COMMIT__/$plan/" "$fx/cancelled/$sprint" > "$box/$sprint"
git -C "$box" fsck --no-reflogs >/dev/null 2>&1 || fatal "invalid fixture git history"
check_cancelled() (cd "$box" && sh "$checker" "$log")
for history in unbuilt other_sprint body_mention merge_other suffix_last_other subject_before_suffix; do
  printf 'ref: refs/heads/%s\n' "$history" > "$box/.git/HEAD"
  run_case_anywhere "cancelled-$history-passes" 0 "nothing to verify" -- check_cancelled
done
for history in subject qualifier suffix trailer merge multispace qualifier_multispace suffix_embedded \
    padded_sprint trailer_comma trailer_space; do
  printf 'ref: refs/heads/%s\n' "$history" > "$box/.git/HEAD"
  run_case_anywhere "cancelled-built-$history-fails" 1 "review-depth-governance-absent" -- check_cancelled
done

# The staged-docs precheck runs outside the worktree, with only GIT_DIR pointing back at its repo.
mkdir -p "$box/snapshot"
cp -R "$box/docs" "$box/snapshot/" || fatal "copy precheck snapshot"
check_snapshot() (cd "$box/snapshot" && GIT_DIR="$box/.git" sh "$checker" "$log")
for history in unbuilt trailer; do
  printf 'ref: refs/heads/%s\n' "$history" > "$box/.git/HEAD"
  case "$history" in
    unbuilt) want=0; finding="nothing to verify" ;;
    trailer) want=1; finding="review-depth-governance-absent" ;;
  esac
  run_case_anywhere "snapshot-$history" "$want" "$finding" -- check_snapshot
done

# Missing cancellation evidence must never grant the exemption.
printf 'ref: refs/heads/unbuilt\n' > "$box/.git/HEAD"
# Older Git prints unsupported trailer atoms literally. Source the real checker in a child
# with its own $0 so the archive helper resolves, intercepting only the history read.
check_literal_trailers() (
  cd "$box" && sh -c '
    git() {
      if [ "$3" = log ]; then
        printf "sprint(975) T10: another task\t%s\n" "%(trailers:key=Task,valueonly,separator=%x09)"
      else
        command git "$@"
      fi
    }
    . "$0"
  ' "$checker" "$log"
)
run_case_anywhere "cancelled-literal-trailers-fails" 1 "review-depth-governance-absent" -- check_literal_trailers
mv "$box/$sprint" "$box/saved-sprint"
run_case_anywhere "cancelled-missing-sprint-fails" 1 "review-depth-governance-absent" -- check_cancelled
sed '/^plan_commit:/d' "$box/saved-sprint" > "$box/$sprint"
run_case_anywhere "cancelled-missing-plan-fails" 1 "review-depth-governance-absent" -- check_cancelled
sed 's/^plan_commit:.*/plan_commit: deadbeef/' "$box/saved-sprint" > "$box/$sprint"
run_case_anywhere "cancelled-unreadable-plan-fails" 1 "review-depth-governance-absent" -- check_cancelled
cp "$box/saved-sprint" "$box/$sprint"
check_no_git() (cd "$box" && GIT_DIR="$box/missing.git" sh "$checker" "$log")
run_case_anywhere "cancelled-unavailable-git-fails" 1 "review-depth-governance-absent" -- check_no_git
mv "$box/docs/work/cancel/TASK-975-cancelled.md" "$box/saved-member"
run_case_anywhere "not-cancelled-fails" 1 "review-depth-governance-absent" -- check_cancelled

echo "----------------------------------------"
if [ "$fail" -eq 0 ]; then echo "REVIEW-DEPTH FIXTURES: all green"; else echo "REVIEW-DEPTH FIXTURES: at least one FAIL"; fi
exit $fail
