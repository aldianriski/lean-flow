---
id: TASK-743
title: "Add Google Antigravity, DeepSeek Harness and Deep Code CLI"
type: feature
epic: EPIC-028
priority: P1
size: M
risk: med
autonomy: HITL
class: execution
tier: G
authority: J1
sprint: SPRINT-195
origin: decomposer
state: ready
depends-on: [TASK-738, TASK-741, TASK-742]
---

# TASK-743 — Add Google Antigravity, DeepSeek Harness and Deep Code CLI

## Why

Owner ruling EPIC-028 D4. Antigravity installs Agent Plugins (a manifest plus `skills/`); DeepSeek Harness documents no
plugin manifest and, like Deep Code CLI, loads SKILL.md folders from a skills folder. Tier G, other G: the lockstep,
layers-exclusion and skill-resolution fixtures change.

## Done when

- [x] An Antigravity manifest, at the path and shape Antigravity's docs give (cited in evidence), carries the lockstep ✓ .antigravity-plugin/plugin.json per antigravity.google/docs/build-plugins (cited in evidence/TASK-743): 2.30.3, D2 description, default skills/; layout case runtime-manifest-antigravity-resolves-skills red first on a plugin root with no skills/, then 43/0
      version and D2's description and resolves all 16 skills, shown by a fixture like the runtime-manifest
      resolves-skills case that runs red first on a manifest pointing nowhere.
- [x] Every versioned manifest stays in lockstep in both the QA leg and the dist builder, with the README footer equal; ✓ live lockstep: four manifests 2.30.3 incl. Antigravity; QA leg fixture antigravity-version-drift and builder test 'Antigravity manifest out of lockstep refuses by name' fail by name; layers-observed excludes the manifest with a retained case; README footer equal
      layers-observed excludes the new manifest; each changed guard has a retained must-FAIL case with its named finding.
- [x] INSTALL.md has an Antigravity section and one skills-folder section covering DeepSeek Harness and Deep Code CLI ✓ INSTALL: Antigravity section (GitHub main or local path, /orchestrator, validate) and one skills-folder section for DeepSeek Harness and Deep Code CLI (folders, /<skill>, unconfirmed until TASK-744); dist dry-run lists the Claude Code route's 100 files
      (copy or link `skills/*` into the host's skills folder), each with its invocation form and the branch it installs
      from; a dist dry-run listing shows the files each documented dist route needs.
- [x] Negative: a manifest that resolves no skill, or a version-drifted manifest, fails its fixture; the Claude Code and ✓ seeded no-skills and missing-extra manifests and a version-drifted manifest each FAIL by name; Claude Code and Codex INSTALL commands unchanged (evidence diff)
      Codex install routes are unchanged.

## Touches

new Antigravity manifest dir · INSTALL.md · README.md (host list) · GUIDE.md · docs/architecture/overview.md ·
scripts/lib/check-layers-observed.ts · scripts/build-release-branch.ts · evals (layout, lockstep and layers fixtures) ·
examples/second-session/TRY-IT.md · CHANGELOG.md

## Assumes

- **settled (G2 2026-12-13):** INSTALL names both candidates marked unconfirmed; TASK-744's observed run decides and fixes the line. The manifest path stays `.antigravity-plugin/plugin.json` until this task's build reads Antigravity's docs (unreachable at G2) and cites them; a different path is logged as a scope-change first. DeepSeek Harness's skills folder (`~/.agents/skills` or `~/.dsh/skills`) comes from unofficial sources and is confirmed
  in TASK-744's run; if DeepSeek documents a plugin manifest by G2, G2 may add one.
- Fact: the dist build ships only `.claude-plugin/plugin.json` today (`SHIP_FILES`), so each host's install branch is
  stated, not assumed.

## Tracker

docs/research/second-session-review-prd.md § Host set · EPIC-028 D4 · Closed-when 3
