#!/usr/bin/env sh
# check-review-depth.sh -- a sprint Execution Log must not record `self-review` against a change whose
# consequence demanded an independent pass (SPRINT-082 T2).
#
# Why this exists. Review depth used to be chosen by FILE TYPE: `review-scoping.md`'s skip table
# exempted "docs / config / trivial diff" from every agent pass. One line of spec/STANDARD semantics, an
# ADR that binds implementation, or a permission config can carry more consequence than fifty lines of
# implementation -- and each reads as "docs" or "config". So the cheap path was handed out by extension,
# and the changes least examined were sometimes the ones governing everything else. T2 re-keyed the
# routing onto consequence (§ Two dimensions: behaviour impact + governance impact).
#
# A rule alone would have been unenforceable. The routing decision is a judgement made while reviewing,
# and nothing wrote it down -- so no fixture could assert on it and the cheap path stayed
# self-certifying. night-run.md Part 4 now defines the record this checker reads:
#
#   review · Tn · <depth> · behaviour:<low|material> · governance:<low|high>
#
# The recorded shape is a CONTRACT, not a private guess -- this checker's regex and Part 4's documented
# line must stay in exact agreement (L-058). A checker asserting on a format no procedure tells anyone
# to write would false-positive every honest run the moment it is wired into qa-check.sh.
#
# --- the thing this check actually guards ---------------------------------------------------------
# NOT whether the review was any good, and not whether the classification was correct. The guarded
# failure is a review depth that contradicts the consequence recorded beside it:
#
#   no `review ·` line at all            -> see TD-085 below: FAIL if a task's own rollup line names
#                                           governance:high/behaviour:material, else nothing to verify.
#   unknown depth (even superseded)      -> FAIL review-depth-unknown-type; not graded further.
#   latest review below latest consequence -> FAIL review-depth-classification-downgrade (both lines).
#   documented independent depth         -> PASS if not downgraded; § Scale depth chooses which one.
#   self-review + behaviour:low
#     + governance:low                   -> PASS. The control: the cheap path, correctly earned.
#   self-review + governance:high        -> FAIL review-depth-governance-self-reviewed.
#   self-review + behaviour:material     -> FAIL review-depth-material-self-reviewed.
#   self-review + either class missing   -> FAIL review-depth-unclassified. A missing marker is not a
#     claim that the change was trivial -- same reasoning as `no-gate-risk-unmarked` (ADR-033): absence
#     read as consent is how the defect returns silently, for every run that simply forgot the marker.
#
# --- the LATEST line per task is the one graded (TASK-559, SPRINT-151 T8 / L-268) -------------------
# A task can legitimately log `self-review` and then a `scoped-reviewer` (or deeper) pass; logs are
# append-only, so the superseded draft stays in the file. Only the last `review · Tn` line per task id
# is graded above. A self-review that is the latest line is graded exactly as before; another task's
# later line never clears this one. Every depth token is validated, including superseded records.
# The latest consequence is the classification, regardless of its position relative to the review;
# appending a lower consequence reclassifies the task, with no checked reason (TASK-726).
#
# --- TD-085: the absence branch itself was the blind spot -----------------------------------------
# The block above only ever grades a `review ·` line that EXISTS. A governance:high/behaviour:material
# task that closes with no `review ·` line at all used to fall straight through to "nothing to verify"
# and exit 0 -- SPRINT-082 closed 38 of 38 that way, and SPRINT-084's own live log reproduced it on
# itself. "No review line" is not evidence of "nothing owed"; it is silence, and silence about a
# governance/material task is exactly the shape `review-depth-unclassified` already refuses one line
# up (a missing marker is not a claim of low impact).
#
# The one other place a task's consequence class gets written down, independent of a `review ·` line,
# is its own rollup/state line -- `Tn · <state> · <unblock condition / next action>`, the format
# night-run.md Part 4 already defines and freezes. Real precedent for exactly this shape recording a
# classification while review was owed and not yet done:
#   docs/sprint/archive/logs/SPRINT-082-foundation-hardening.md:283
#     T5 · parked-hitl · review parked: `governance:high`, no independent reviewer available this session
#
#   no `review ·` line anywhere for Tn, but a `Tn · <state> · ...` line for Tn backtick-quotes
#   `governance:high`                    -> FAIL review-depth-governance-absent.
#   no `review ·` line anywhere for Tn, but a `Tn · <state> · ...` line for Tn backtick-quotes
#   `behaviour:material`                 -> FAIL review-depth-material-absent.
#   no `review ·` line and no rollup line naming either class, for any Tn
#                                         -> nothing to verify (genuinely no evidence to act on).
#
# The rollup line is matched anchored at column 1 (`^T[0-9]+ · `), same discipline as `^review · `,
# because sprint logs discuss both markers in prose constantly -- a paragraph explaining *why* a task
# is governance:high is not a record that it IS, and must not match. The backtick-quoting requirement
# is a second anchor on top of the line anchor: real usage always writes the literal value quoted
# (`` `governance:high` ``), never bare, when recording it as data rather than discussing the concept.
#
# This is a heuristic, not an oracle -- a task can be governance:high with neither a review line nor a
# rollup line ever saying so, and no dependency-free shell script can see that. What this closes is the
# blind spot TD-085 named: when the record DOES say so, the checker no longer looks away.
#
# --- TD-092: the rollup line above is the UNATTENDED carrier only ---------------------------------
# `^T[0-9]+ · <state> · ...` is night-run.md Part 4's frozen contract, written by an unattended run.
# Every sprint this repository actually runs is attended, and attended entries are
# `### DATE | event | Tn -- summary` headers with the classification stated in prose -- so the rollup
# check above was proven correct and unreachable in the same session (SPRINT-085 T6's own surprise
# entry; SPRINT-084's live log reproduced the miss on itself). Tested directly, not assumed: copying
# SPRINT-084's archived log to a live path still printed `no review line -- nothing to verify`, exit 0,
# with real `governance:high` work in the file.
#
# The fix is a schema, not a better pattern (matching the classification stated in prose is the exact
# substring-heuristic shape that produced TD-085's siblings and fails green -- L-108). Attended entries
# now carry a second structured carrier, defined once in `review-scoping.md` § Two dimensions and
# written at the moment review depth is decided -- independent of whether a review then fires, which is
# what makes it reachable even when the review itself is never logged:
#
#   consequence · Tn · behaviour:low|material · governance:low|high
#
# Unlike the rollup line, this schema needs no backtick-quoting discipline to stay un-matchable by
# prose -- its own fixed field positions ARE the anchor. It is matched as a *whole line*
# (`^consequence · T[0-9]+ · behaviour:(low|material) · governance:(low|high)$`), not a prefix, so a
# sentence that happens to start a line with the word "consequence" still cannot trip it.
#
#   no `review ·` line anywhere for Tn, but a `consequence · Tn · ...` line for Tn records
#   `governance:high`                    -> FAIL review-depth-governance-absent (same named finding
#                                            as the rollup branch -- one failure class, two carriers).
#   no `review ·` line anywhere for Tn, but a `consequence · Tn · ...` line for Tn records
#   `behaviour:material`                 -> FAIL review-depth-material-absent.
#   consequence line records low/low and no review line                -> nothing to verify (correct;
#                                                                          the cheap path earned it).
#
# --- TD-244: a record-shaped line outside the vocabulary --------------------------------------------
#   consequence · Tn · behaviour:med · ...   (any `consequence · T<digits> · ` line not matching the
#   strict schema)                       -> FAIL review-depth-consequence-vocab, naming each bad token
#                                            (`behaviour:med`, `governance:<missing>`, ...). The strict
#                                            whole-line anchors below silently dropped such a line, so a
#                                            governance-high task with a misspelled class owed no review.
#                                            No `review ·` shortcut: a malformed record fails regardless.
#
# --- Ruling: the archive-skip half (TD-085's other named gap) -------------------------------------
# RULED: archived paths stay unread by this checker; recording a review INTO an archived log is what's
# forbidden, not the skip itself. `*/archive/*` is a shared convention across three checkers
# (check-system-verify-block.sh, check-night-run-rollup.sh, this one) -- making archived paths readable
# by name would be a convention change touching all three, out of this task's Layers, and would still
# leave the other two blind to whatever this one newly reads. The cheaper, sufficient fix: a review
# owed on a task belongs on the LIVE log, appended before the sprint archives -- never appended to the
# archive copy afterward, which is what put SPRINT-082's four review lines somewhere this checker (by
# design, matching its siblings) will never look. Filed here rather than left implicit.
#
# Usage: sh check-review-depth.sh <sprint-log.md> [<sprint-log.md> ...]
# Archived logs are skipped by path (docs/sprint/archive/) -- closed history is not re-litigated, same
# convention as check-system-verify-block.sh and check-night-run-rollup.sh.
# Prints one PASS/FAIL/note line per file; exits 1 if any FAIL line was printed.
# Dependency-free POSIX sh -- no jq, no bashisms.
set -u

# Shared archive predicate (SPRINT-099 T3, TD-145 · TD-151). Ten checkers each carried the same
# string glob `case "$x" in */archive/*)`, which admits `docs/sprint/Archive/...` -- the SAME
# directory, one inode, on any case-insensitive filesystem. One predicate, asked of the filesystem.
# Missing file is FATAL rather than a local fallback: a fallback copy here would rebuild the ten
# copies this task exists to remove.
_lf_ap=$(dirname -- "$0")/archive-path.sh
[ -f "$_lf_ap" ] || { printf 'FAIL  %s\n' "review depth: shared archive predicate not found at $_lf_ap"; exit 2; }
. "$_lf_ap"

fail=0
ok()   { printf 'PASS  %s\n' "$1"; }
bad()  { fail=1; printf 'FAIL  %s\n' "$1"; }
note() { printf '      %s\n' "$1"; }

# TASK-726 / TD-320: cancellation excuses BOTH absence carriers only with positive evidence.
# The sibling Plan's first Cites TASK identifies the member. Git reads use the docs root and
# preserve GIT_DIR: record-line precheck supplies a staged-docs snapshot with no .git of its own.
# Any unavailable Plan, freeze commit or history leaves the ordinary absence findings in force.
cancelled_unbuilt() (
  cb_tid=$1
  cb_sp="$(dirname -- "$lg")/../$(basename -- "$lg")"
  [ -r "$cb_sp" ] || exit 1
  cb_root=$(CDPATH= cd -- "$(dirname -- "$cb_sp")/../.." && pwd) || exit 1
  cb_sn=$(basename -- "$cb_sp" | sed -n 's/^SPRINT-\([0-9][0-9]*\)-.*\.md$/\1/p')
  [ -n "$cb_sn" ] || exit 1
  cb_task=$(awk -v tid="$cb_tid" '
    { sub(/\r$/, "") }
    /^## / { plan = ($0 == "## Plan"); member = 0 }
    plan && /^### / { member = ($2 == tid) }
    plan && member && /^Cites:/ {
      if (match($0, /TASK-[0-9]+/)) print substr($0, RSTART, RLENGTH)
      exit
    }
  ' "$cb_sp")
  [ -n "$cb_task" ] || exit 1
  cb_cancelled=0
  for cb_file in "$cb_root/docs/work/cancel/$cb_task"-*.md "$cb_root/docs/work/cancel/$cb_task.md"; do
    [ ! -f "$cb_file" ] || cb_cancelled=1
  done
  [ "$cb_cancelled" -eq 1 ] || exit 1
  cb_plan=$(awk '
    NR == 1 { sub(/\r$/, ""); if ($0 != "---") exit; next }
    { sub(/\r$/, "") }
    /^---$/ { exit }
    /^plan_commit:[ \t]*/ { sub(/^plan_commit:[ \t]*/, ""); sub(/[ \t]+$/, ""); print; exit }
  ' "$cb_sp")
  case "$cb_plan" in ''|*[!0-9a-fA-F]*) exit 1 ;; esac
  cb_commit=$(git -C "$cb_root" rev-parse --verify "$cb_plan^{commit}" 2>/dev/null) || exit 1
  cb_history=$(git -C "$cb_root" log --format='%s%x09%(trailers:key=Task,valueonly,separator=%x09)' "$cb_commit..HEAD" 2>/dev/null) || exit 1
  # Git before 2.22 can echo this unsupported atom instead of failing the command.
  case "$cb_history" in *'%(trailers:'*) exit 1 ;; esac
  # Only subjects and actual Task trailers attribute a commit, never mentions in body prose.
  printf '%s\n' "$cb_history" | awk -F '\t' -v sn="$cb_sn" -v tn="$cb_tid" -v task="$cb_task" '
    # Cover attribute() in check-layers-observed.ts in its subject priority order.
    function subject_task(s, prefix, sprint, member, ref) {
      if (match(s, /^sprint\([0-9]+\) +T[0-9]+/)) {
        prefix = substr(s, RSTART, RLENGTH)
        sprint = prefix; sub(/^sprint\(/, "", sprint); sub(/\).*/, "", sprint)
        member = prefix; sub(/^sprint\([0-9]+\) +/, "", member)
      }
      if (sprint + 0 == sn + 0 && s ~ /^sprint\([0-9]+\) +T[0-9]+:/) return member
      if (match(s, /^merge\([^)]*\): *T[0-9]+[^0-9]/)) {
        ref = substr(s, RSTART, RLENGTH - 1)
        sub(/^merge\([^)]*\): */, "", ref)
        return ref
      }
      if (match(s, /.*\(SPRINT-[0-9]+ +T[0-9]+\)/)) {
        ref = substr(s, RSTART, RLENGTH)
        sub(/^.* +/, "", ref); sub(/\)$/, "", ref)
        return ref
      }
      # Preserve the older exemption check rejecting qualifiers such as "follow-up" too.
      if (sprint + 0 == sn + 0 && s ~ /^sprint\([0-9]+\) +T[0-9]+ +[^:]+:/) return member
      return ""
    }
    subject_task($1) == tn { built = 1 }
    {
      for (i = 2; i <= NF; i++) {
        n = split($i, ids, /[,[:space:]]+/)
        for (j = 1; j <= n; j++) if (ids[j] == task) built = 1
      }
    }
    END { exit built ? 1 : 0 }
  '
)

[ "$#" -gt 0 ] || { note "review depth: no sprint logs given -- nothing verified"; exit 0; }

for lg in "$@"; do
  [ -f "$lg" ] || { bad "review depth: file not found: $lg"; continue; }
  lf_is_archived_path "$lg" && continue

  filefail=0

  # TD-244 vocabulary check: a record-shaped line (`consequence · T<digits> · `) that is NOT the strict
  # schema is a classification that was written down and then silently dropped by the whole-line
  # anchors below -- a governance-high task with a misspelled class read as owing no review. Own loop,
  # no `review ·` shortcut (a review line for the task must not excuse a malformed record), runs on the
  # normalised lines. Prose that mentions the schema uses a literal `Tn`, never `T<digits>`, so it
  # cannot match the record shape. Each offending token is named; trailing text is named by its first
  # non-vocabulary token.
  cnorm=$(awk '{
    line = $0
    gsub(/^[ \t]+/, "", line)
    gsub(/[ \t]+$/, "", line)
    gsub(/[ \t]+/, " ", line)
    gsub(/[Bb][Ee][Hh][Aa][Vv][Ii][Oo][Uu][Rr]/, "behaviour", line)
    gsub(/[Gg][Oo][Vv][Ee][Rr][Nn][Aa][Nn][Cc][Ee]/, "governance", line)
    print line
  }' "$lg" 2>/dev/null)
  while IFS= read -r vline; do
    [ -n "$vline" ] || continue
    printf '%s\n' "$vline" | grep -qE '^consequence · T[0-9]+ · behaviour:(low|material) · governance:(low|high)$' && continue
    # TD-099 key check: the record's key (text from the first ` · ` to the next ` · ` or end of line)
    # must be exactly one `T<digits>`. `pre-T1` / `T2,T3` / `T1-T5` / `close` / empty were dropped by the
    # T<digits>-only selectors (here and in the absence check, which looks up `review · Tn`). One finding
    # per line: the key finding only, since the token check below assumes a `T<digits>` key.
    vkey=$(printf '%s\n' "$vline" | awk '{ rest = $0; sub(/^consequence ·( |$)/, "", rest); i = index(rest, " · "); print (i ? substr(rest, 1, i - 1) : rest) }')
    if ! printf '%s\n' "$vkey" | grep -qE '^T[0-9]+$'; then
      bad "review-depth-consequence-vocab: $lg key '$vkey' is not one task id -- a consequence line must read exactly 'consequence · Tn · behaviour:(low|material) · governance:(low|high)'; a record keyed by anything but one T<digits> is invisible to the absence check, so the review it owed would never be demanded"
      filefail=1
      continue
    fi
    vtid=$(printf '%s' "$vline" | sed -E 's/^consequence · (T[0-9]+) · .*/\1/')
    vtoks=$(printf '%s\n' "$vline" | awk '{
      rest = $0; sub(/^consequence · T[0-9]+ · /, "", rest)
      n = split(rest, a, " · "); out = ""
      split("behaviour governance", nm, " ")
      split("low|material low|high", ok, " ")
      for (i = 1; i <= 2; i++) {
        t = (i <= n) ? a[i] : ""
        split(t, w, " ")
        if (t == "" || w[1] !~ ("^" nm[i] ":")) tok = nm[i] ":<missing>"
        else if (w[1] !~ ("^" nm[i] ":(" ok[i] ")$")) tok = w[1]
        else if (w[2] != "") tok = w[2]
        else tok = ""
        if (tok != "") out = out (out == "" ? "" : " ") tok
      }
      if (n > 2) { split(a[3], w, " "); out = out (out == "" ? "" : " ") w[1] }
      print out
    }')
    [ -n "$vtoks" ] || vtoks="<malformed>"
    bad "review-depth-consequence-vocab: $lg $vtid out-of-vocabulary token(s): $vtoks -- a consequence line must read exactly 'consequence · Tn · behaviour:(low|material) · governance:(low|high)'; a misspelled class is silently dropped by the absence check, so the review it owed would never be demanded"
    filefail=1
  done <<EOF
$(printf '%s\n' "$cnorm" | grep -E '^consequence ·( |$)')
EOF

  # TD-085 absence check: a task's own rollup line can record `governance:high` /
  # `behaviour:material` while no `review ·` line was ever appended for it -- review owed, and the
  # record is silent rather than clean. Runs for every task with a rollup line, whether or not the
  # file holds review lines for OTHER tasks, so a partially-reviewed log can't hide the one task that
  # wasn't.
  while IFS= read -r rline; do
    [ -n "$rline" ] || continue
    rtid=$(printf '%s' "$rline" | sed -E 's/^(T[0-9]+) ·.*/\1/')
    grep -qE "^review · $rtid · " "$lg" 2>/dev/null && continue
    cancelled_unbuilt "$rtid" && continue
    case "$rline" in
      *'`governance:high`'*)
        bad "review-depth-governance-absent: $lg $rtid's rollup line records \`governance:high\` and no review · line was ever appended for $rtid -- review was owed and silence is not a clean record"
        filefail=1 ;;
    esac
    case "$rline" in
      *'`behaviour:material`'*)
        bad "review-depth-material-absent: $lg $rtid's rollup line records \`behaviour:material\` and no review · line was ever appended for $rtid -- review was owed and silence is not a clean record"
        filefail=1 ;;
    esac
  done <<EOF
$(grep -E '^T[0-9]+ · ' "$lg" 2>/dev/null)
EOF

  # TD-092 absence check: the attended-mode carrier. Each `consequence ·` line is matched as a whole
  # line, not a prefix, so this cannot be tripped by a paragraph that merely opens with the word.
  #
  # SPRINT-086 T4 revise: the line is hand-written by agents into narrative markdown, so benign
  # transcription drift (an extra space, a capitalised field name, a trailing space, list/blockquote
  # indentation) is the EXPECTED case, and the old single fixed-string anchor treated every one of
  # those as "no consequence line here" -- a silent false negative on exactly the governance:high /
  # behaviour:material work this branch exists to catch. Each candidate line is normalised (leading
  # /trailing whitespace stripped, internal whitespace runs collapsed to one space, `behaviour`/
  # `governance` field-name casing folded to lower) BEFORE the anchor is applied. The anchor itself
  # does not loosen -- normalisation cannot turn a longer sentence that merely mentions the schema
  # into an exact whole-line match, so prose about the format still cannot trip it (L-108).
  while IFS= read -r cline; do
    [ -n "$cline" ] || continue
    ctid=$(printf '%s' "$cline" | sed -E 's/^consequence · (T[0-9]+) ·.*/\1/')
    grep -qE "^review · $ctid · " "$lg" 2>/dev/null && continue
    cancelled_unbuilt "$ctid" && continue
    case "$cline" in
      *' governance:high'*)
        bad "review-depth-governance-absent: $lg $ctid's consequence line records governance:high and no review · line was ever appended for $ctid -- review was owed and silence is not a clean record"
        filefail=1 ;;
    esac
    case "$cline" in
      *' behaviour:material'*)
        bad "review-depth-material-absent: $lg $ctid's consequence line records behaviour:material and no review · line was ever appended for $ctid -- review was owed and silence is not a clean record"
        filefail=1 ;;
    esac
  done <<EOF
$(printf '%s\n' "$cnorm" | grep -E '^consequence · T[0-9]+ · behaviour:(low|material) · governance:(low|high)$')
EOF

  if ! grep -qE '^review · ' "$lg" 2>/dev/null; then
    [ "$filefail" -eq 0 ] && note "review depth: $lg has no review line -- nothing to verify"
    continue
  fi

  # Vocabulary is checked on EVERY review, including an earlier record that was superseded.
  while IFS= read -r unknown; do
    [ -n "$unknown" ] || continue
    bad "review-depth-unknown-type: $lg:$unknown -- depth must be self-review, scoped-reviewer, code-review or security-review"
    filefail=1
  done <<EOF
$(awk -F ' · ' '/^review · / && $3 !~ /^(self-review|scoped-reviewer|code-review|security-review)$/ { print NR ": " $0 }' "$lg")
EOF

  consequences=$(printf '%s\n' "$cnorm" | awk -F ' · ' '
    /^consequence · T[0-9]+ · behaviour:(low|material) · governance:(low|high)$/ {
      last[$2] = NR " · " $0
    }
    END { for (tid in last) print last[tid] }
  ')

  # TASK-559: only the LATEST `review · Tn` line per task is graded (last in file order, keyed by the
  # token between the first two ` · `). A self-review followed by a scoped-reviewer line for the same
  # task is a superseded draft, not a violation; logs are append-only so the earlier line stays.
  # Per-task, so another task's later line never clears this one. TASK-726 compares independent
  # reviews too: a deeper review does not excuse contradicting the task's classification.
  # Use the same normalisation as consequences before reading the review classes.
  latest=$(printf '%s\n' "$cnorm" | awk '
    /^review · [^ ]+ · / {
      split($0, a, " · ")
      if (!(a[2] in last)) order[++n] = a[2]
      last[a[2]] = NR " · " $0
    }
    END { for (i = 1; i <= n; i++) print last[order[i]] }
  ')

  # Examine each latest review record on its own line: one log holds many tasks, and a governance
  # violation on T3 must not be masked by an honest self-review on T1 (the whole-file grep that would
  # do exactly that is the bug this loop exists to avoid).
  selfn=0
  while IFS= read -r line; do
    [ -n "$line" ] || continue
    rnum=${line%% · *}
    line=${line#* · }
    tid=$(printf '%s' "$line" | sed -E 's/^review · ([^ ]+) ·.*/\1/')
    depth=$(printf '%s\n' "$line" | awk -F ' · ' '{ print $3 }')
    case "$depth" in
      self-review|scoped-reviewer|code-review|security-review) ;;
      *) continue ;; # Already failed vocabulary; never grade an unknown type further.
    esac

    case "$line" in
      *' · governance:high'*) gov=high ;;
      *' · governance:low'*)  gov=low ;;
      *)                      gov=missing ;;
    esac
    case "$line" in
      *' · behaviour:material'*) beh=material ;;
      *' · behaviour:low'*)      beh=low ;;
      *)                         beh=missing ;;
    esac

    consequence=$(printf '%s\n' "$consequences" | awk -F ' · ' -v tid="$tid" '$3 == tid { print }')
    if [ -n "$consequence" ]; then
      cnum=${consequence%% · *}
      cline=${consequence#* · }
      downgrade=0
      # Missing classes are below even low; self-review also retains its unclassified finding.
      if [ "$beh" = missing ] || [ "$gov" = missing ]; then downgrade=1; fi
      case "$beh/$cline" in low/*' · behaviour:material · '*) downgrade=1 ;; esac
      case "$gov/$cline" in low/*' · governance:high') downgrade=1 ;; esac
      if [ "$downgrade" -eq 1 ]; then
        bad "review-depth-classification-downgrade: $lg $tid review line $rnum [$line] is below consequence line $cnum [$cline]"
        filefail=1
      fi
    fi

    [ "$depth" = self-review ] || continue
    selfn=$((selfn + 1))
    if [ "$gov" = missing ] || [ "$beh" = missing ]; then
      bad "review-depth-unclassified: $lg $tid records 'self-review' without both consequence classes -- a missing marker is not a claim that the change was trivial, so it cannot buy the cheap path"; filefail=1
    elif [ "$gov" = high ]; then
      bad "review-depth-governance-self-reviewed: $lg $tid records 'self-review' against governance:high -- a change to a rule, contract or decision that other work is measured against does not earn the self-review floor, whatever its file extension"; filefail=1
    elif [ "$beh" = material ]; then
      bad "review-depth-material-self-reviewed: $lg $tid records 'self-review' against behaviour:material -- the running system does something different and no independent pass examined it"; filefail=1
    fi
  done <<EOF
$latest
EOF

  # A negative assertion needs a positive witness (L-156): report the denominator, so a control that
  # examined nothing is visibly untested rather than quietly green.
  total=$(grep -cE '^review · ' "$lg" 2>/dev/null)
  if [ "$filefail" -eq 0 ]; then
    ok "review depth $lg ($total review record(s), $selfn self-review examined and cleared on consequence)"
  fi
done

exit "$fail"
