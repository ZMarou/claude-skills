# Audit mode

Read after SKILL.md, whose rules (language, 24-item checklist) still apply.

1. Explore without asking: README, CLAUDE.md, dependencies, structure, CI, deployment, tests, database schema, routes. Ask at most 3 questions, about what the code does not tell you (users, volume, sensitive data, purpose of the audit).
2. Table of the 24 items: `Area | Finding | ✅ / ⚠️ / ❌ / N/A | Action`. Each finding cites `file:line`; without evidence, write "not found".
3. For item 22, audit the agent docs: CLAUDE.md present and under 200 lines; commands that actually run; paths and links that exist; concrete, checkable instructions (flag vague ones such as "write clean code"); every rule CLAUDE.md states (BRs, conventions) actually applied in the code, and no contradiction between CLAUDE.md files, rules and code; docs/ matching the code (routes, schema, BRs); ADRs for structural choices; backlog status matching what is built. If the environment offers an instruction-file audit command, its report can complement this check.
4. Top 5 actions by risk × effort, security first; an exposed secret is revoked before anything else.
5. If the functional side is written nowhere, offer `reverse-US` to rebuild US and BRs from the code.
6. The audit changes no file. Fixes go through `fix action n` (Coding mode).
