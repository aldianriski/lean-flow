---
name: release-patch
description: Use when releasing a patch on any project — auto-detects the manifest (plugin / npm / python / cargo / go / flat), or falls back to a changelog-only entry when no manifest exists; bumps the PATCH version, prepends a CHANGELOG entry, then HARD STOPS before push. Skips the bump entirely if only docs changed. Never runs git push; emits a ready-to-push message and exits. Self-contained.
argument-hint: ""
allowed-tools: Read, Write, Edit, Bash(git diff *), Bash(git log *), Bash(git tag *), Glob, Grep
user-invocable: true
version: "0.1.0"
---

# release-patch

Patch-release orchestrator. Auto-detects the project type via a manifest cascade. The last
step is a hard human gate before push — this skill never pushes.

## When to invoke

- A bug fix or hotfix has landed and you need a PATCH bump + changelog.

Do **not** use for MINOR (new feature/skill) or MAJOR (breaking) bumps — those are governance
decisions; bump those manifests by hand with an explicit changelog entry.

At **sprint close** the close step routes here **only for a fixes-only sprint** (PATCH); a sprint that
shipped new capabilities is a **MINOR by-hand** bump (it scans `plan_commit..HEAD` to tell — see step 1).

## Mode-detection cascade

First match wins. Priority: plugin > npm > python > cargo > go > flat.

| Detected file | Mode | Bump target |
|---|---|---|
| `.claude-plugin/plugin.json` | plugin | lockstep set **derived**: every `*-plugin/*.json` carrying `"version"` (`grep -l '"version"' .*-plugin/*.json`) — all must stay equal |
| `package.json` | npm | `version` field |
| `pyproject.toml` | python | `[project]` or `[tool.poetry]` `version` |
| `Cargo.toml` | cargo | `[package] version` |
| `go.mod` | go | tag-based — prompt the user for the tag string |
| `VERSION` (flat file) | flat | overwrite with the new semver |
| none of the above | changelog-only | no manifest — prepend a dated CHANGELOG entry, **no** version bump (see below) |

## Steps

1. **Diff scan** — `git diff --name-only HEAD~1 HEAD` (or `HEAD` if uncommitted). **At sprint close → scan the whole sprint range `plan_commit..HEAD`** (read `plan_commit` from the just-closed sprint frontmatter) — else a multi-commit sprint is misjudged by its docs-only close commit. If every changed path is under `docs/`, abort: `[skip] docs-only diff — no version bump`. Exit.
2. **Mode detect** — run the cascade; save the mode + manifest path(s). No manifest → **changelog-only mode** (below); do not exit.
3. **PATCH bump** — increment the patch digit per mode. Plugin: derive the lockstep set, verify every file agrees, then bump all together. Single-manifest modes: read → bump → write. Go: prompt for the tag string.
3b. **Sibling references** — `git grep -nF '<old>'` (tracked text files); list the hits and bump every one that states the **current** version and that the project lints or displays (README footer/badge, a sibling manifest). Never CHANGELOG history, never another project's version. Report each in `[siblings]`.
4. **CHANGELOG entry** — detect root `CHANGELOG.md` (canonical placement, STANDARD §2, ADR-012), else legacy `docs/CHANGELOG.md` / `CHANGES.md` / `HISTORY.md` (default root `CHANGELOG.md`). Prepend a new block matching the file's existing entry shape; if empty/missing, use Keep-a-Changelog format. The entry describes the version as prepared and never says "released": it is published only when the push gate's steps are done.
   **Then pass the entry's prose through `/humanizer` embedded mode** (humanizer skill's `references/embedded.md`; format `markdown`; voice sample = the file's latest existing entry)
   — never changed: version strings and lines, headings, `[bump]` / version-label lines, the entry's structure. A failed pass writes the original entry plus the contract's one-line notice; it never blocks the release.
5. **Stale-doc clear** — any doc with `last_updated:` frontmatter that appears in the diff → bump it to today (`yyyy-MM-dd`).
6. **HARD STOP — push gate** — emit the message below and exit. **This skill never invokes `git push`.** The version is prepared, not published. When a deployment runbook exists (`docs/deployment/deployment-guide.md`; legacy `docs/DEPLOY.md` still matched), the manual step is the runbook's release section, never a single-branch push: its order can differ (a release branch before `main`, then a tag). The gate names that section and the `## Verify…` section by the runbook's own headings (the bundled template's release section is `## Deploy flow`). With no runbook the push command stays as below and publishing is the owner's step.

```
=== READY TO PUSH ===
Status:  prepared, not published
Mode:    <plugin|npm|python|cargo|go|flat>
Version: <old> → <new>
Run manually: <runbook> § <its release-section heading>, in its order (with a runbook) · git push origin <branch> (without one)
Verify:  <runbook> § <its ## Verify… heading> (with a runbook) · publishing and its check are your step (without one)
Rollback: docs/deployment/rollback-guide.md (if present)
=====================
```

## Output format

```
=== RELEASE-PATCH ===
[mode]      <plugin | npm | python | cargo | go | flat>
[diff]      <N> files changed
[bump]      <manifest>: 2.3.0 → 2.3.1  (all lockstep manifests if plugin)
[siblings]  <file:line bumped, or none>
[changelog] entry prepended for v2.3.1
[stale]     <N> docs touched; last_updated bumped
[push]      HARD STOP — prepared, not published; publish per the push gate
======================
```

## Changelog-only mode (no manifest)

When the cascade finds **no version manifest**, there is nothing to bump — but a code change still
deserves a CHANGELOG line. So instead of skipping outright:

1. The step-1 **docs-only abort still wins** — a docs-only diff exits there (nothing to log).
2. For a code diff: prepend a dated entry to root `CHANGELOG.md` (legacy `docs/CHANGELOG.md`; Keep-a-Changelog format — a `[YYYY-MM-DD]` or `Unreleased` block), **no version line, no bump**. Pass the entry's prose through `/humanizer` embedded mode exactly as in step 4 (this path skips the numbered steps).
3. Emit the push gate with `Version: n/a (changelog-only)` and exit. Still never pushes.

Gives manifestless repos (no `package.json` / `VERSION` / etc.) the changelog value without inventing a version scheme they don't use.

## Examples

- **Flat `VERSION`** — `cat VERSION` → `1.4.2`; bump → write `1.4.3`; prepend the `v1.4.3` block to root `CHANGELOG.md`; emit the push gate (`Version: 1.4.2 → 1.4.3`).
- **Changelog-only** (no manifest, code diff) — cascade finds nothing; prepend a dated root `CHANGELOG.md` entry summarising the change; emit the push gate (`Version: n/a (changelog-only)`).

## Constraints

- **Plugin lockstep**: every `*-plugin/*.json` manifest carrying `"version"` MUST stay equal — never bump a subset.
- CHANGELOG format follows the detected file's existing entries verbatim — never invent a new shape.
- The push gate is a hard text emit; exit immediately after.
- Run the cascade every invocation — never hardcode the mode.

## Red flags

❌ **Bumping a subset of the `*-plugin/*.json` manifests** — breaks the lockstep contract.
❌ **Skipping the diff check** — noisy version churn for docs-only commits.
❌ **MINOR / MAJOR bumps** — out of scope; those are governance-level decisions.
❌ **Invoking `git push`** — the skill stops at the gate, always.
