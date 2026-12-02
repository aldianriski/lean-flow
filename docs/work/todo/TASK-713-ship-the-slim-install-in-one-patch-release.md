---
id: TASK-713
title: "Ship the owner-picked slim install mechanism in one PATCH release"
type: feature
epic: EPIC-027
priority: P1
size: M
risk: high
autonomy: HITL
class: execution
tier: X
authority: J2
origin: decomposer
sprint: SPRINT-189
state: blocked
depends-on: [TASK-712, TASK-711]
---

# TASK-713 — Ship the owner-picked slim install mechanism in one PATCH release

## Why

EPIC-027's slim-install condition. TASK-712 recommends a mechanism; this task builds the one the owner picks, and its release also carries TASK-711's short-path fixes and TASK-710's final README.

## Done when

- [ ] The picked mechanism is in place, and an isolated, copied local install of the changed tree measures at most 150 files and 2 MB, with no node_modules, ledgers, evals or sprint archive (TASK-712's counting method).
- [ ] Every file TASK-712 classes plugin-required is present in that install, and named smoke operations that read them (`/prime`, a `/lean-doc-generator` step that reads spec/STANDARD.md, `/orchestrator quick` intake, and conformance if retained) run from it in an unrelated throwaway repo; commands, resolved paths and results are saved.
- [ ] An isolated v2.29.0 → candidate upgrade under the existing marketplace and plugin identity replaces the cached copy; INSTALL.md documents the update steps, and INSTALL.md, README.md, GUIDE.md and CHANGELOG.md state the user-visible change.
- [ ] Claude Code, Codex and Kimi installs still resolve from the manifests; a PATCH bump via /release-patch (stops before push) leaves every versioned manifest and the README footer equal; the off-host gate prints its pass line.
- [ ] Negative: if the slim install lacks a plugin-required file, a smoke operation fails naming that file and the task does not close.
- [ ] Negative: this task pushes nothing and changes nothing on GitHub; the owner pushes, and for a release-branch mechanism every ref to publish is named in the task.

## Touches

.claude-plugin/marketplace.json and the manifests, root package.json / bun.lock or layout as the picked mechanism requires · INSTALL.md · README.md · GUIDE.md · CHANGELOG.md. No new skill, check or ledger (D1).

## Assumes

- **blocked-by:** the owner's mechanism pick at TASK-712's G2 (unblock: the owner names the mechanism in writing), and TASK-711's fixes landed so one release carries both.
- Claude Code replaces a cached plugin only on a changed version, then needs an update and a session reload; third-party marketplace auto-update is not guaranteed. A PATCH suits a compatible packaging/defect change, not a breaking layout. This task tests one isolated v2.29.0 → candidate upgrade and documents the update steps.
- If the pick is (iii) plugin/, release-patch's root manifest discovery (skills/release-patch/SKILL.md:29), version checks and live-checkout paths are adjusted in this task.
- Re-tier to consequential G at G2 if it edits conformance.sh or an adopter-run script.
- The owner accepts the effect on existing installs when picking (public, irreversible; named here).

## Tracker

EPIC-027 condition "a GitHub install puts only what the plugin needs in the cache" · owner popups 2026-12-02 (Q5, Q7)
