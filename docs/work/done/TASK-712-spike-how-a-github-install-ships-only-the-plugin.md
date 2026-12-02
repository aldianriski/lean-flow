---
id: TASK-712
title: "Research how a GitHub install can ship only what the plugin needs"
type: feature
epic: EPIC-027
priority: P1
size: M
risk: low
autonomy: HITL
class: decision
tier: P
authority: J1
origin: decomposer
sprint: SPRINT-189
state: ready
depends-on: []
---

# TASK-712 — Research how a GitHub install can ship only what the plugin needs

## Why

EPIC-027's slim-install condition and its open question (how a GitHub install ships only the plugin). Today's install is 3,024 files / 57 MB while skills/ is ~0.7 MB.

## Done when

- [x] A research note under docs/research/ compares mechanisms (i)–(iv) in writing; a mechanism may be rejected with a stated reason and no install, and each viable one (or combination) is measured. ✓ docs/research/slim-plugin-install.md § Options considered: (i)-(iv) compared; (iv) rejected as insufficient (2,001 files) and measured; (i-a), (i-b), (ii), (ii-b), (iii) measured
- [x] Each measurement is a copied, versioned install (e.g. a git source with a file:// URL) under an isolated CLAUDE_CONFIG_DIR, recording the resolved cache path, source config, CLI version, file count, byte size and counting method (hidden files included); an unchanged-tree control is measured the same way. ✓ § Measurements: real claude plugin install from file:// git sources pinned to bb9c5bc0, one scratch CLAUDE_CONFIG_DIR each, CLI 2.1.334, cache path, find -type f (hidden incl.) and du -sb; control unchanged tree 3,042 files / 52,595,462 B
- [x] The note confirms or refutes where node_modules comes from (root package.json, bun.lock, or another step), naming the trigger. ✓ § Findings 1: Claude Code's dependency step runs when the plugin root has package.json + a supported lockfile (bun.lock); control 1,041 node_modules files; gone in (iv) and (iv-b)
- [x] The note classes every reference from a shipped skill to a file outside skills/ as plugin-required, host-provided/example, or documentary citation, and lists the transitive files and runtimes of each retained entry point (incl. conformance.sh's engine, helpers and Bun selector). ✓ § Inventory: 474 hits classed plugin-required (spec/STANDARD.md only) / host-provided / documentary; conformance.sh closure (engine, archive-path, read-spec-rules, STANDARD, Bun sprint selector) with runtimes, run from (ii-b)
- [x] For each viable mechanism the note states its effect on existing installs, on Codex and Kimi (their ./skills/ path), on --plugin-dir live checkouts and on release-patch's root-based manifest discovery. ✓ § Options considered: per viable mechanism, existing installs (update only on a version bump, verified 2.29.0 → 2.29.1), Codex/Kimi ./skills/, --plugin-dir, release-patch root discovery
- [x] The note recommends one mechanism with its measured result against the 150 files / 2 MB cap and lists the owner decisions it needs (incl. whether conformance.sh ships or GUIDE.md points elsewhere); the owner picks at G2. ✓ § Recommendation: (ii) 100 files / ~0.81 MB vs 150 / 2 MB, 5 owner decisions; owner picked at G2 popup 2026-12-02: (ii), conformance.sh not shipped, Bun build script + push-message line (recorded in the note)
- [x] Negative: the owner's real ~/.claude (plugin list and cache) is unchanged, no push, GitHub setting or release is made, and any prototype change to the repo is disposable and not committed. ✓ real config before/after T3 identical: claude plugin list, marketplace list, cache listing (cmp); no push, setting or release; prototypes only in scratch clones under D:/scr-lf712 (outside the repo; deletion left to the owner, a safety check blocked it); worktree held only the note

## Touches

docs/research/ (one note). Disposable local prototypes only; no committed code or manifest change.

## Assumes

- Mechanisms: (i) git-subdir/ref source in marketplace.json · (ii) a generated release branch · (iii) plugin moved under plugin/ · (iv) root package.json + bun.lock toolchain relocated.
- Open: node_modules is created at install from root package.json / bun.lock. This spike settles it.
- Open: which files a slim install keeps, including conformance.sh's dependency closure. Settled at this task's G2.
- The 2026-12-01 baseline split (about 1,983 tracked + 1,041 node_modules files, 38 MB) is unreconciled with the v2.29.0 tag's 1,977 tracked files; the unchanged-tree control resolves it.

## Tracker

EPIC-027 condition "a GitHub install puts only what the plugin needs in the cache" and its open question · owner popups 2026-12-02 (Q5, Q6, Q7)
