# TASK-743 — Host install and guard checks

SPRINT-195 T7 · 2026-12-14 · Windows · Bun 1.3.14

## Host sources

- The Antigravity build guide snapshot from 2026-12-13 places the manifest at
  `<plugin-root>/plugin.json` or `<plugin-root>/.antigravity-plugin/plugin.json`. The provider
  directory takes precedence over the root manifest in a multi-provider repo, and component
  directories stay at the plugin root (line 98). CLI installation requires a lowercase kebab-case
  `name` (line 137). The `skills` field adds directories to the default root `skills/` (line 143).
  lean-flow omits that field. Strict mode fails on warnings (line 525), including the ignored
  root `AGENTS.md` in a multi-tool checkout (line 557).
  [Build plugins](https://antigravity.google/docs/build-plugins.md) ·
  [Manifest schema](https://antigravity.google/schemas/v1/plugin.json)
- The Antigravity plugins guide snapshot from 2026-12-13 gives `/<skill-name>` (line 41),
  `agy plugin install https://github.com/<owner>/<repo>` (line 147),
  `agy plugin install </path/to/local/plugin>` (line 150), and
  `agy plugin validate --strict <dir>` (line 236 uses `./my-plugin`). At G2/build,
  `gh repo view` reported `main` as the default branch for the GitHub URL.
  [Plugins](https://antigravity.google/docs/plugins.md)
- The third-party SkillHub guide gives DeepSeek Harness's `~/.dsh/skills/` user folder and
  `.dsh/skills/` or `.agents/skills/` project folders. The third-party skills reference describes a
  whitespace-delimited `/<skill-name>` token for direct invocation. The route is unconfirmed
  pending TASK-744. [SkillHub integration guide](https://raw.githubusercontent.com/iflytek/skillhub/master/docs/dsh-integration-en.md) ·
  [DeepSeek Harness skill invocation](https://deepseekdocs.com/en/docs/features/skills#model-invocation-via-tool-skill)
- The third-party Deep Code CLI guide gives `.deepcode/skills/` and `.agents/skills/` for project
  scope and `~/.deepcode/skills/` and `~/.agents/skills/` for user scope, with the first match
  winning. `/skills` lists skills and `/<skill-name>` invokes them. The route is unconfirmed
  pending TASK-744. [Deep Code CLI skills guide](https://deepseekv4pro.com/guides/deepseek-deep-code-skills)

## Red first

The layout fixture seeded an Antigravity manifest in a clean temporary tree with no root
`skills/`. The pre-change layout check had no Antigravity finding. The layers fixture ran the
existing working-tree exclusion rule on the new manifest path. Both fixture runs exited 1.

```text
FAIL  layout-fixture: runtime-manifest-antigravity-resolves-skills-missing-default -- missing finding: missing default skills/ SKILL.md: prime, triage, task-decomposer, lean-doc-generator, orchestrator, handoff, flow, council, diagnose, diagram, humanizer, insights, prototype, refactor-advisor, release-patch, tdd
layout-fixtures: 40 pass, 1 fail

FAIL  layers-observed: .antigravity-plugin/plugin.json is undeclared in working-tree Layers (expected manifest exclusion)
layers-observed-test-fixtures: 1 pass, 1 fail
```

Both unchanged lockstep guards already rejected the drifted Antigravity seed. The QA fixture
observed exit 1 and the exact finding. The builder fixture asserted `ok === false` and the full
refusal message. Both regression fixtures passed on the original guards.

```text
FAIL  manifest lockstep: .antigravity-plugin/plugin.json (1.2.4) != .claude-plugin/plugin.json (1.2.3)
refused: manifests out of lockstep (.antigravity-plugin/plugin.json says 1.2.4, plugin.json says 1.2.3)
```

## Green checks

- `bun --no-env-file evals/run-layout-fixtures.ts` → 43 pass, 0 fail. The seeded manifest failed
  with all 16 default skills missing. An extra-directory seed named the one missing directory.
  The actual Antigravity manifest resolved all 16 skills from root `skills/`.
- `sh evals/run-manifest-lockstep-fixtures.sh` → all six cases green.
  `sh scripts/lib/check-manifest-lockstep.sh` → all four live JSON manifests at 2.30.3. The README
  footer is v2.30.3 and the Antigravity description matches the README lead verbatim.
- `bun --no-env-file test evals/build-release-branch.test.ts` → 10 pass, 0 fail. The exact
  payload test used a matching Antigravity manifest in the source fixture.
- `bun --no-env-file evals/run-layers-observed-test-fixtures.ts` → 2 pass, 0 fail, including
  all 47 member-aware cases. The new exclusion covers just the manifest path. The real SPRINT-195
  checker run found no undeclared paths and reported its usual WIP attribution skip.
- `bun --no-env-file scripts/lib/check-doc-caps.ts` → exit 0. The architecture overview
  was 149 lines against the 150-line cap.
- `git diff --unified=0 -- INSTALL.md` showed an introduction edit and sections appended after
  Codex. Comparing the full Claude Code and Codex sections against HEAD found identical text.
  `git diff --check` exited 0.

## Dist dry run

`bun --no-env-file scripts/build-release-branch.ts --dry-run` ran with a temporary clean checkout
of HEAD `ec837587`. Listing the HEAD paths selected by the builder's allowlist, plus its generated
`.gitattributes`, reconciled to the dry-run total. Excerpt:

```text
dry run: 100 files, 809685 bytes
.claude-plugin/plugin.json
.gitattributes
LICENSE
skills/orchestrator/SKILL.md
skills/orchestrator/references/worker-brief.md
skills/prime/SKILL.md
spec/STANDARD.md
Reconciled listing: 100 files, 16 skill entry points
```

Claude Code's marketplace entry points to `dist`. Its plugin manifest, complete `skills/` tree,
standard, and license were listed. Antigravity installs from `main` or a local checkout. DeepSeek
Harness and Deep Code CLI copy or link skills from a local `main` checkout. The dist allowlist
therefore stays as it was.

The sandbox denied running `bun --no-env-file scripts/build-release-branch.ts --dry-run` and the
`bun --no-env-file -` listing with a separate temporary checkout as their working directory. The
escalation request failed to start. Creating and checking a clean snapshot in one sandboxed Bun
process succeeded. Bun emitted EPERM diagnostics about the parent repository and its TypeScript
config during the builder tests and the listing. The tests and listing exited 0.
PowerShell `Remove-Item` cleanup of the first temporary clone was rejected before execution.
`agy` was unavailable on PATH. Live host installation and invocation are tracked in TASK-744.
