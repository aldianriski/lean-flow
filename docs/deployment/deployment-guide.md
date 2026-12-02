---
owner: Maintainer
last_updated: 2026-12-02
update_trigger: Release process or environment changes
status: current
---

# lean-flow — Deploy / Release Runbook

> How a lean-flow version ships. lean-flow is a Claude Code plugin (markdown only) — "deploy" = a
> versioned git release of the marketplace source; users pull it via `claude plugin install`. No
> server, no build. These are the operational steps that aren't in code. `/release-patch` bumps the
> version + CHANGELOG and **stops before push** — everything from the push on lives here.

## Pre-flight
- [ ] **Lockstep check** — every versioned manifest (derive the set: `grep -l '"version"' .*-plugin/*.json`) and the
  README footer carry the **same** version. This is *the* recurring gotcha — they must never drift (release-patch
  checks the manifests; nothing checks the footer).
- [ ] CHANGELOG entry for the version written; the sprint is closed (Retro routed per §10).
- [ ] Consistency grep clean — skill count, the loop diagram, version strings agree across README · GUIDE /
  CONTEXT / manifests (the v1.0 checklist, TASK-017).

## Release steps
1. **Version bump** — `/release-patch` for a PATCH (auto-detects the plugin manifests, bumps them in
   lockstep, prepends `CHANGELOG.md`) — *it stops before push*. For a MINOR/MAJOR (new skill or
   breaking change), bump every manifest and the README footer by hand with an explicit CHANGELOG entry.
2. Commit the release (`release: X.Y.Z <PATCH|MINOR> -- <summary>`).
3. **Build `release`** — `bun scripts/build-release-branch.ts` writes the plugin-only branch Claude Code installs
   from (it refuses a dirty tree or manifests out of lockstep).
4. Push `release` **first** (`git push origin release`), then `main` — main's `marketplace.json` points installs at
   `release`, so pushing main first sends users to a stale or missing branch.
5. **Tag and release** (every MINOR or MAJOR) — `git tag -a vX.Y.Z <release commit> -m vX.Y.Z`, `git push origin vX.Y.Z`,
   then `gh release create vX.Y.Z --title vX.Y.Z --notes-file <that version's CHANGELOG block>`. Tagging starts at v2.29.0;
   earlier releases stay untagged (owner ruling 2026-12-01).
6. Propagation — new users get it via `claude plugin install lean-flow@lean-flow`; existing users run
   `claude plugin marketplace update lean-flow` and `claude plugin update lean-flow@lean-flow` (only a new version updates).

## Verify — by a real signal, not a proxy
- [ ] Every manifest's version on the remote == the CHANGELOG head (the real signal — not "it pushed"; for a
  MINOR or MAJOR, its tag and GitHub release are the second signal). [L-013]
- [ ] `release` on the remote carries the same version (`git show origin/release:.claude-plugin/plugin.json`).
- [ ] A fresh `claude plugin install` (or a cold `/prime` in a test repo) resolves the new version.

Rollback process → [`docs/deployment/rollback-guide.md`](rollback-guide.md).

## Ops traps
- **The live trap is lockstep version drift** (pre-flight above) — the one footgun this project actually has.
- The server-snapshot reconcile (L-010) and bulk-LLM / watcher footguns (L-030) in the template are
  **N/A here** — lean-flow has no server or batch step; they stay in the template for host projects that do.
