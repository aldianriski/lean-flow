---
owner: Maintainer
last_updated: 2026-12-14
update_trigger: An install command or a harness's skill spelling changes
status: current
---

# Install lean-flow

Choose your agent below for installation and skill invocation.

**Installing this for someone?** Run the commands you can run yourself, then tell them each step only
they can do, such as starting a new session or choosing the plugin in a menu.

## Claude Code

Add the marketplace and install the plugin:

```bash
claude plugin marketplace add https://github.com/aldianriski/lean-flow
claude plugin install lean-flow@lean-flow
```

Start a new Claude Code session, then invoke skills with slash commands: the full form is `/lean-flow:prime`,
and `/prime` is shorthand for it.

The install holds only the plugin (about 100 files), built from the repository's `dist` branch. To update to
a new version, refresh the marketplace, update the plugin, then start a new session:

```bash
claude plugin marketplace update lean-flow
claude plugin update lean-flow@lean-flow
```

## Codex

Add the GitHub repository as a Codex marketplace:

```bash
codex plugin marketplace add aldianriski/lean-flow
```

Then start Codex, enter `/plugins`, select the **lean-flow** marketplace, and install and enable
**Lean Flow**. Start a new Codex session so its bundled skills are loaded.

Codex invokes skills with `$` mentions rather than custom slash commands. Plugin skills are
namespaced, so use `$lean-flow:prime` instead of `/prime`:

```text
$lean-flow:prime Prime this repository.
```

You can also enter `/skills` and select any `lean-flow:*` skill. The README's first example uses Claude Code's
full `/lean-flow:skill-name` form and the rest its `/skill-name` shorthand; in Codex, use the corresponding
`$lean-flow:skill-name` mention for either.

## Antigravity

Install from GitHub. Antigravity uses the repository's default branch, `main`.

```bash
agy plugin install https://github.com/aldianriski/lean-flow
```

To use a local checkout, pass its repository root to the installer.

```bash
agy plugin install /path/to/lean-flow
```

Type `/<skill-name>` in Antigravity, for example `/orchestrator`.

Run `agy plugin validate --strict /path/to/lean-flow` to check the checkout. Strict mode treats
warnings about ignored files such as the root `AGENTS.md` as errors.

## Skills-folder hosts: DeepSeek Harness and Deep Code CLI

Copy or symlink each directory under `skills/*` from a lean-flow checkout of `main` into one of
your host's skills folders. Keep each skill directory intact, with its `SKILL.md` and references.
Project folders are relative to the project where you run the agent.

- **DeepSeek Harness (`dsh`)** — Use `~/.dsh/skills/` for user scope, or `.dsh/skills/` or
  `.agents/skills/` for project scope. Type `/<skill-name>`, for example `/orchestrator`.
  Unconfirmed pending the observed run in TASK-744.
- **Deep Code CLI** — Use `.deepcode/skills/` or `.agents/skills/` for project scope, or
  `~/.deepcode/skills/` or `~/.agents/skills/` for user scope. The first match wins. Type
  `/skills` to list skills and `/<skill-name>` to invoke one, for example `/orchestrator`.
  Unconfirmed pending the observed run in TASK-744.
