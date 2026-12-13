# Evolution mode (feature or migration on an existing project)

Read after SKILL.md, whose rules (language, sizes, 24-item checklist, approval stops) still apply.

1. Read CLAUDE.md (or AGENTS.md) and the docs it points to, then explore the code only where the change touches it.
2. Ask 0 to 3 questions about what the code does not tell you.
3. Produce a dossier limited to the delta: for each of the 24 items, "unchanged" or what changes, with the files affected, docs included. Add the change's US, new or modified BRs, regression tests and, for a migration, the cutover strategy (progressive, data migration, rollback).
4. Recap of decisions and `ok` before coding, as after phase 1.
