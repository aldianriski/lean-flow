# TASK-708 — fresh reader of the README's first 60 lines

Run 2026-12-01 (SPRINT-188 T2). A Sonnet sub-agent with no other context read only `head -60 README.md` (the new
front door, before the push) and answered three questions, quoting the line that told it. Verbatim:

1. Who: Anyone using a coding agent, specifically Claude Code, Codex or Kimi Code CLI users. Quote: "Stops your coding
   agent saying 'Done' before it is true" and "Works in Claude Code, Codex and Kimi Code CLI."
2. Gets them: An agent that can't claim "Done" early, because you sign off on the scope and design and a failing test is
   written before the code. Quote: "you sign the scope and the design, and a failing test comes before the code."
3. Adoption: They can use one part alone. Quote: "Use one skill on its own, or let `/flow` run the whole loop." Also:
   "Every skill also runs **alone**."

Confusing (its words): "Skill", "G1 / G2 gates", "sprint-bulk", "TASK-NNN" and "governed close" are used without
definition. "Before and after" is cut off at line 60. It's unclear what the "loop" is until the Quickstart.

Verdict: all three answered correctly from the first screen. The undefined terms are input for EPIC-027's short-path and
outside-trials slices, not a TASK-708 box.
