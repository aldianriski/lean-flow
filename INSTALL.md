---
owner: Maintainer
last_updated: 2026-12-02
update_trigger: An install command or a harness's skill spelling changes
status: current
---

# Install lean-flow

One section per agent. Each gives the install commands and how that agent invokes a skill.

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
