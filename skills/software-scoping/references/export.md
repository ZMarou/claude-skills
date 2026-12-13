# Export mode and agent docs

Read after SKILL.md. Covers `export`, and requests to write or fix a project's docs for agents (CLAUDE.md, docs/).

On an existing repo, first check the current docs and say what is wrong, with `file:line`: CLAUDE.md under 200 lines, commands that actually run, paths and links that exist, no contradiction with the code. Then create or update.

## Contents
- Export: the files to produce
- Agent docs: layout, root and per-folder CLAUDE.md, writing rules, sizes
- Living docs

## Export

Produce the files, or else code blocks with their path:

- **Agent docs** (see *Agent docs* below): root `CLAUDE.md`, per-folder `CLAUDE.md` for M-L, `docs/`.
- **`docs/backlog.md`**: iterations with their goal, then one section per US (story, criteria, linked BRs, estimate, epic, iteration, status: to do / in progress / done / to redo). With a GitHub, Linear or Jira connector and the user's approval, create one issue per US.
- **Skeleton**: tree from item 22, configs (packages, linter, tests), one passing test, `.gitignore` (with `CLAUDE.local.md`), `.env.example` without values, CI pipeline from item 13.

End with the start command (e.g. `npm i && npm test`).

## Agent docs

Agents load the root CLAUDE.md in every session, a folder's CLAUDE.md when they work in that folder, and the rest only when they open it. So: little always loaded, the details one hop away.

```
CLAUDE.md                  always loaded: under 200 lines (aim for ~80)
<folder>/CLAUDE.md         M-L: local rules of api/, web/, tests/…, loaded when working there
.claude/rules/<topic>.md   optional: rules scoped with `paths:` frontmatter (e.g. migrations)
docs/
  scoping.md               the dossier
  architecture.md          items 8, 18, 21: diagrams, components, flows
  business-rules.md        BR-nn, single source of truth
  api.md                   item 20 (or the OpenAPI file)
  testing.md               item 16: how and what to test
  runbook.md               items 13-15: deploy, rollback, go-live, alerts
  adr/NNN-title.md         one structural decision each (L, or M when useful)
  backlog.md               iterations, US and their status
```

- **Root CLAUDE.md**: 2-line vision, stack, exact commands (install, dev, test, lint, deploy), code map, conventions, definition of done, then a *Docs* section with one line per file: path + when to read it ("before touching billing: `docs/business-rules.md`").
- **Per-folder CLAUDE.md**: only what is true in that folder (patterns, local commands, traps). Never repeat the root.
- **Writing**: headings and bullets; concrete, checkable instructions ("run `pytest -q` before committing", "handlers live in `src/api/`"); one fact in one place, others point to it.
- Point with a plain path for progressive disclosure: an `@path` import loads the whole file into every session, so keep imports for small files needed every time.
- If other coding agents are used, put the shared content in `AGENTS.md` and import it from CLAUDE.md with `@AGENTS.md`.
- Size: S = root CLAUDE.md + `docs/scoping.md`; M = + architecture, business rules, testing, backlog; L = everything, per-folder CLAUDE.md and ADRs.

**Living docs**: the definition of done in CLAUDE.md includes "docs updated". After each US or fix, update what it changed: backlog status, BRs, API, architecture, new commands or conventions in CLAUDE.md, an ADR for any structural choice. Docs that lie are worse than no docs.
