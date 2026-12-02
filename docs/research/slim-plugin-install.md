---
owner: Maintainer
last_updated: 2026-12-02
update_trigger: Claude Code changes how it copies or versions a plugin, or the plugin's shipped surface (skills/, spec/) changes
status: current
id: slim-plugin-install
tags: [tooling, process]
domain: governance
related: EPIC-027, TASK-712, ADR-023
---

# Research — how can a GitHub install ship only what the plugin needs?

> **Question.** Today `claude plugin install lean-flow@lean-flow` caches the whole repository plus a
> `node_modules`: 3,024 files, 52 MB, while `skills/` is 96 files, 0.7 MB. Which mechanism brings the
> install under EPIC-027's cap of 150 files / 2 MB with the least damage to existing users?
> **Verdict.** A generated `release` branch (mechanism ii): measured 99 files / 0.81 MB. The owner
> picks at G2; five decisions are listed at the end.

## Why this matters
An outside developer's first install is the first impression, and 99.7% of its bytes are not the
plugin. A wrong pick either leaves the weight, or moves `skills/` and `spec/` under every script and
eval that names them, or adds a release step that can silently go stale.

## Measurements
Method. Each row is a real `claude plugin install` from a git source with a `file://` URL pinned to a
commit, under its own `CLAUDE_CONFIG_DIR` in a scratch dir outside the repo (Claude Code 2.1.334; no
login needed). Numbers are the resolved cache dir: `find <dir> -type f | wc -l` (hidden files
included) and `du -sb <dir>`. The commit is the repo HEAD `bb9c5bc0`; variants were committed in
throwaway scratch clones, never in the repo. Network transfer was not measured (file:// only).

| Install (source config) | Files | Bytes | Under 150 / 2 MB |
|---|---|---|---|
| **Control**: unchanged tree, `url` source | 3,042 | 52,595,462 | no |
| of which `node_modules` | 1,041 | 36,467,992 | |
| (iv) toolchain moved to `tools/` | 2,001 | 16,127,470 | no |
| (iv-b) only `bun.lock` removed | 2,000 | 16,120,770 | no |
| (i-a) `git-subdir` path `skills` | 96 | 708,007 | yes, but no `spec/` |
| (i-b) as i-a, `STANDARD.md` copied into `skills/` | 97 | 807,353 | yes |
| (ii) `url` source, `ref: release`, slim tree | 99 | 808,799 | **yes** |
| (ii-b) as ii, plus `conformance.sh` closure | 106 | 1,100,892 | yes |
| (iii) `git-subdir` path `plugin`, `skills/` + `spec/` moved | 99 | 852,181 | yes |

Cache paths: `<CLAUDE_CONFIG_DIR>/plugins/cache/<marketplace>/lean-flow/2.29.0`. The control's 3,042 is
2,001 tracked files at HEAD plus 1,041 `node_modules`. This reconciles the earlier baseline split: the
owner's real 2.29.0 cache (counted read-only) is 3,024 = 1,983 + 1,041, and the `v2.29.0` tag has
1,977 tracked files; the 6-file gap to the cache and the 24-file gap to HEAD are commits after the tag,
not a counting difference. Release-branch variants (ii) need one more file, `.gitattributes` (below),
so their real totals are 100 and 107.

## Findings
- **`node_modules` comes from Claude Code's dependency step, not from lean-flow.** When it copies a
  plugin into the cache it runs the matching package manager if the root holds both a `package.json`
  and a supported lockfile (`bun.lock` → Bun, frozen, scripts off). The control got 1,041 files:
  `typescript`, `@types/bun`, `bun-types`, `undici-types`, `@typescript/*` (the root `devDependencies`).
  Moving both files (iv) or only `bun.lock` (iv-b) removes it; it cannot be turned off by setting.
  *Source:* code.claude.com/docs/en/plugins/loading.md § Node.js package dependencies.
- **A copied plugin gets only its own directory.** Files outside the plugin root are not copied; a
  `git-subdir` source copies one subdirectory; a plugin with no `plugin.json` is described by the
  marketplace entry. *Source:* loading.md § In-place and copied plugins; marketplace-reference.md §
  Plugin sources. `sparsePaths` and `.gitattributes export-ignore` do not apply: the first slims the
  marketplace clone, not the plugin cache; the second only affects `git archive`.
- **An update reaches users only on a version change.** Verified: pointing an installed 2.29.0 at
  the slim source with the same version printed `already at the latest version (2.29.0)`; with the
  version bumped to 2.29.1 it installed a new 99-file dir, left the old dir marked `.orphaned_at`
  (removed after 14 days), and `claude plugin details` showed all 16 skills. A third-party
  marketplace does not auto-update by default, so a user must refresh it and run `claude plugin update`.
- **All four slim installs load all 16 skills** (`claude plugin details`).
- **Codex and Kimi install the default branch from the repo root** (Codex `marketplace add owner/repo`,
  `.codex-plugin/plugin.json`; Kimi `/plugins install <url>`, `.kimi-plugin/plugin.json`), both with
  `"skills": "./skills/"`. Neither reads the Claude marketplace entry, so mechanisms (i) and (ii)
  leave them untouched and (iii) breaks both paths. *Sources:* developers.openai.com/codex/plugins/build;
  kimi.com/code/docs/en/kimi-code-cli/customization/plugins.html (docs thin; not run here).

## Inventory: what skills/ reaches outside skills/
474 path hits in `skills/**`: 345 `docs/…`, 76 root files, 26 `scripts/…`, 11 `../`, 9 `evals|test`,
7 `spec/`, 1 `.claude-plugin`. No skill names `conformance.sh`.

| Reference (examples) | Class |
|---|---|
| `spec/STANDARD.md`: lean-doc-generator SKILL.md:13,31,70 ("read first"), epic-coverage.md:4 | **plugin-required** |
| `spec/STANDARD.md` in orchestrator SKILL.md:111, review-scoping.md:174,186 | documentary citation |
| `.claude-plugin/plugin.json`: prime SKILL.md:63 (host's manifest) | host-provided |
| prime SKILL.md:68 `<base>/../../.claude-plugin/plugin.json` | live checkouts only; no cache install reaches it |
| `scripts/*`: `record-line.ts`, `check-sprint-by-reference.ts`, `check-verify-reaches.ts`, `merge-check.ts`, `qa-check.sh`, `night-run.sh`, `gen-index.sh` | host-provided / example: each is "lean-flow's own", with a host-writer fallback (dispatch.md:137-147, night-run.md:15) |
| `evals/…`, `test/` | documentary citation |
| `docs/…` (work, sprint, adr, architecture, product, …) | host-provided: the adopter's own tree; ~10 lean-flow research notes are citations |
| root `README/CHANGELOG/SECURITY/AGENTS/TECH-DEBT/HANDOFF-LEDGER/package.json` | host-provided |
| `../…` inside `templates/` | text written into host docs |

Two layout dependencies that are not path mentions: night-run-checks.md:75-135 (pre-flight leg 3)
diffs `<installPath>/skills` against the repo's `skills/`, so it needs the plugin root to contain
`skills/` (mechanism i-a/i-b breaks it; iii breaks the repo side); release-patch SKILL.md:29-31 detects
`.claude-plugin/plugin.json` at the repo root and derives its lockstep set with
`grep -l '"version"' .*-plugin/*.json`.

**Retained entry point, if shipped: `conformance.sh`** (GUIDE.md:159 documents `sh conformance.sh
<repo>` with "no install required", so today it runs from a lean-flow checkout). Closure, proven by
running the (ii-b) install: `conformance.sh` → `scripts/lib/conformance-engine.sh` (3,597 lines) →
sources `archive-path.sh`, reads `read-spec-rules.sh` and `../../spec/STANDARD.md` (resolved beside
itself); on a `docs/work/` tree it calls Bun on `sprint-members-cli.ts` → `sprint-members.ts` and
`check-sprint-by-reference.ts` (node built-ins only, so no `node_modules`). Runtimes: POSIX `sh`,
`awk`, `git`; `bun` ≥ 1.3 only for 2.x trees (otherwise a named `bun-required` finding). That is 6
files under `scripts/lib/` + `conformance.sh` + `STANDARD.md` = +7 files, +0.29 MB. Run from the
(ii-b) install and from the control against a tiny repo and against a 2.x tree (a scratch clone of
this repo, Bun 1.3.14, no `node_modules`), the output was identical apart from the rule-source path
line (169 lines, same findings on the 2.x tree).

## Options considered
- **(i) `git-subdir` / `ref` source in marketplace.json** — one entry edit, no repo change. *Trade-off:*
  the plugin root becomes `skills/`; `spec/STANDARD.md` is outside it, so lean-doc-generator loses its
  first read (i-a), and a copy into `skills/` (i-b) duplicates the standard that ADR-023 keeps in one
  versioned place; pre-flight leg 3 breaks (no `<installPath>/skills`). Existing 2.29.0 installs:
  update on a version bump. Codex/Kimi/`--plugin-dir`/release-patch: unaffected. **Viable but
  incomplete.**
- **(ii) Generated release branch** — an orphan `release` branch holds only the plugin; the entry says
  `{"source":"url","url":…,"ref":"release"}`. *Trade-off:* a generation step plus a second push per
  release. Existing installs: as above (bump 2.29.1 or they stay on 2.29.0). Codex/Kimi: unaffected
  (they use the default branch). `--plugin-dir <checkout>`: unaffected. release-patch: unaffected
  (still bumps the root manifests; `release` is built after, owner pushes). **Recommended.**
  Required content: `.claude-plugin/plugin.json`, `skills/`, `spec/STANDARD.md`, `LICENSE`, and
  `.gitattributes` — without it Windows autocrlf rewrote the shipped `.sh` to CRLF (measured: (ii-b)'s
  `conformance.sh` arrived CRLF while the control's was LF).
- **(iii) Plugin moved under `plugin/`** — cleanest permanent shape, widest blast radius. `skills/` or
  `spec/` are named by 8 scripts, 33 evals, 4 root files, both Codex and Kimi manifests and 365 docs;
  the engine's `../../spec` and the leg-3 repo side change; `--plugin-dir <repo>` must become
  `<repo>/plugin`; release-patch's root detection needs `plugin/.claude-plugin/plugin.json` or a
  root copy. Existing installs: same version-bump rule. **Viable; rejected for now** on churn. (A
  relative `./plugin` source copies the same subtree as the git-subdir measured; not run separately.)
- **(iv) Toolchain relocated** — kills `node_modules` (−69% of bytes) but leaves 2,001 files / 16 MB:
  13× the file cap. It also breaks root `bun install` / `bun run gate` and GUIDE.md:256. **Rejected**
  as insufficient alone; unnecessary in combination, since (i)–(iii) already exclude the root manifest.

## Recommendation
Adopt **(ii)**: `release-patch` stays unchanged and stops before push; a small Bun script builds the
`release` tree from an allowlist after the patch commit, and the owner pushes the tag and the branch.
Measured: **100 files / ~0.81 MB** (without conformance) or **107 / ~1.10 MB** (with), both far under
150 files / 2 MB. Pin `ref` only, not `sha`, so a release needs no marketplace edit. The patch that
switches the entry must bump the version, or no one receives it. New machinery needs one of the five
justifications; here: measured cost (3,042 → 100 files) and consumer evidence.

Owner decisions:
1. Mechanism: (ii), or (i-b) if the owner accepts a copy of `STANDARD.md` under `skills/`.
2. Does `conformance.sh` ship? Recommend **no**: no skill calls it, so it would be an unwired passenger
   (L-172), and a cache path is not a path an adopter can type. Then GUIDE.md:159 gets one line saying
   to run it from a lean-flow checkout. If yes: +7 files, and GUIDE names the cache path.
3. Ship `spec/STANDARD.md` (yes, plugin-required) but not `spec/CHANGELOG.md` (44 KB, unread by skills)?
4. Who builds and pushes `release`, and does a stale branch block the release (a gate leg vs a
   checklist line in release-patch's push message)?
5. Do Codex and Kimi stay full-repo installs? Recommend yes: their docs give no slim path and their
   install text is out of EPIC-027's scope.

**Owner ruling (2026-12-02, TASK-712 G2 popup):** mechanism (ii) release branch; `conformance.sh` does not
ship (GUIDE.md says to run it from a checkout); a small Bun script builds `release` from an allowlist and
release-patch's push message names the branch, with no new gate leg. Coordinator, within scope: `spec/CHANGELOG.md`
does not ship; Codex and Kimi stay full-repo installs (EPIC-027 scope-out). Built as branch `dist`, not `release`: an old
`release/2.0.0-rc.1` branch blocks that name (owner popup, T4).

## Out of scope / open questions
- Not run: a network install (partial-clone behaviour of `git-subdir`, GitHub transfer size); no paid
  `claude -p` run, so whether a model finds `spec/STANDARD.md` from a cache install is unproven.
- Kimi's manifest filename is inconsistent across its docs (`kimi.plugin.json` vs
  `.kimi-plugin/plugin.json`); lean-flow ships the latter.
- Whether the first-hour trial wants `defaultEnabled` or `engines` set in the slim manifest.
