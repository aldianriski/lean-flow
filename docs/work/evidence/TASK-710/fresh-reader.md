# TASK-710 — fresh reader of the README's first 60 lines

Run 2026-12-02 by the coordinator (SPRINT-189 T1). One Sonnet sub-agent with no other context was given only `head -60
README.md` of the final T1 text (after Codex R2) and told not to open any other file. Asked: the first install step and
the first-change command; what skill, G1, G2 and TASK-NNN mean; a walkthrough after the command; anything not understood.

## Its answer (condensed, wording kept)

1. **Install:** paste the quoted prompt into Claude Code, Codex or Kimi; it tells the agent to install lean-flow by following
   INSTALL.md. **First change:** start a new session in my repo and run `/orchestrator quick "<one small change>"`.
2. **Terms:** *skill* — a slash command such as /prime or /tdd. *G1* — my sign-off on a task's scope. *G2* — my sign-off on a
   task's design; nothing is built before I sign. *TASK-NNN* — a numbered task file under docs/work/; the first is TASK-001.
3. **Walkthrough:** it asks a few questions; shows a drafted task; I type `approve` and it saves the task under
   docs/work/backlog/; I choose "Build it now"; it shows the scope for me to sign (G1); it makes the change, checks it and
   commits it locally.
4. **Unsure about:** whether quick mode has a G2 gate; how G1 is signed (menu or typed); what "checks it" runs; whether a
   new session means a new terminal; what the other choices beside "Build it now" are; which branch the commit lands on;
   "the whole loop" and `/flow` are not defined in the first 60 lines; "backlog" and "Kimi Code CLI" are not explained;
   which of the three skill spellings to use.

## Verdict for box 5

PASS: the reader named the first command and stated each glossary term correctly. Its open points are recorded as input
for TASK-711's timed run (what the owner actually sees at G1 and at the hand-off) and the outside trials; none changes the
first command or a glossary definition. An earlier reader, run on the pre-Codex-R1 wording, gave the same answers for the
four terms and the first command.
