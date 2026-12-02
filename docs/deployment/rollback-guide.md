---
owner: Maintainer
last_updated: 2026-12-02
update_trigger: Rollback process changes
status: current
---

<!-- Companion to deployment-guide.md, which owns the forward deploy flow. -->

# lean-flow — Rollback Guide

> The standard rollback procedure — the one reliable way back when a release goes bad.

## Rollback process
lean-flow is a Claude Code plugin — markdown only, no server, no build, no runtime state. There is
nothing to migrate back.
1. On `main`, restore the known-good plugin content: revert the changes that broke it, not the version bump.
   Keep the marketplace entry on `ref: release`.
2. Bump to a version above the bad one (a bad 2.29.1 is fixed by 2.29.2): installed users move only on a new
   version. Rebuild `release` with `bun scripts/build-release-branch.ts`, then push `release` before `main`.

## Rollback verification — by a real signal, not a proxy
- [ ] Confirm the restored behaviour is *actually* live under the new version — check `plugin.json` on
  `origin/release`, **not** "it pushed"; a stale cache can still resolve the old install. [L-013]
- [ ] No data/state check needed — markdown-only, nothing to leave half-migrated.
