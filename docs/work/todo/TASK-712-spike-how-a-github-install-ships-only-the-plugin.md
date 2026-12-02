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

- [ ] A research note under docs/research/ compares mechanisms (i)–(iv) in writing; a mechanism may be rejected with a stated reason and no install, and each viable one (or combination) is measured.
- [ ] Each measurement is a copied, versioned install (e.g. a git source with a file:// URL) under an isolated CLAUDE_CONFIG_DIR, recording the resolved cache path, source config, CLI version, file count, byte size and counting method (hidden files included); an unchanged-tree control is measured the same way.
- [ ] The note confirms or refutes where node_modules comes from (root package.json, bun.lock, or another step), naming the trigger.
- [ ] The note classes every reference from a shipped skill to a file outside skills/ as plugin-required, host-provided/example, or documentary citation, and lists the transitive files and runtimes of each retained entry point (incl. conformance.sh's engine, helpers and Bun selector).
- [ ] For each viable mechanism the note states its effect on existing installs, on Codex and Kimi (their ./skills/ path), on --plugin-dir live checkouts and on release-patch's root-based manifest discovery.
- [ ] The note recommends one mechanism with its measured result against the 150 files / 2 MB cap and lists the owner decisions it needs (incl. whether conformance.sh ships or GUIDE.md points elsewhere); the owner picks at G2.
- [ ] Negative: the owner's real ~/.claude (plugin list and cache) is unchanged, no push, GitHub setting or release is made, and any prototype change to the repo is disposable and not committed.

## Touches

docs/research/ (one note). Disposable local prototypes only; no committed code or manifest change.

## Assumes

- Mechanisms: (i) git-subdir/ref source in marketplace.json · (ii) a generated release branch · (iii) plugin moved under plugin/ · (iv) root package.json + bun.lock toolchain relocated.
- Open: node_modules is created at install from root package.json / bun.lock. This spike settles it.
- Open: which files a slim install keeps, including conformance.sh's dependency closure. Settled at this task's G2.
- The 2026-12-01 baseline split (about 1,983 tracked + 1,041 node_modules files, 38 MB) is unreconciled with the v2.29.0 tag's 1,977 tracked files; the unchanged-tree control resolves it.

## Tracker

EPIC-027 condition "a GitHub install puts only what the plugin needs in the cache" and its open question · owner popups 2026-12-02 (Q5, Q6, Q7)
