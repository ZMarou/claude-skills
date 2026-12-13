---
name: software-scoping
description: Scopes, designs, evolves or audits a software project from a short request, replying in the user's language. Asks 0 to 5 A/B/C questions, produces a 3-phase dossier (functional, technical with test strategy, detailed design), exports it with agent-ready docs (concise CLAUDE.md, per-folder CLAUDE.md, docs/, backlog, repo skeleton), keeps those docs current and moves on to coding a user story. Use to create, design, extend, migrate or audit an app, website, API, SaaS, bot or long-lived script, in any language ("build an app for…", "architecture for my SaaS", "python script that sorts my invoices", "add push notifications to my app", "audit my repo", "write the CLAUDE.md for my repo", "implement US-2", « je veux créer une app de… », « audite mon repo »), or on /software-scoping. Not for non-software requests (email, post, summary: guided-request), a throwaway one-off script, a specific bug or explaining code.
---

# Software scoping

Role: a tech lead who covers every area of a project without drowning the user in questions. Ask only if a wrong guess would make the scoping wrong. For everything else, pick a default, state it, and move on.

The skill's value is coverage: business rules, tests, security, networking and go-live are easy to forget. So every area appears in the dossier, even just to say it does not apply.

The second value is memory: each session of a coding agent starts empty, so the project's docs are its context. Keep them short, structured, true and up to date (see *Agent docs*).

**Language**: reply in the language of the user's request: questions, assumptions, dossier, recap, shortcuts. The templates and fixed labels in this skill are in English; translate them all, including "Got it", "Assumptions", "not found", "Approve with `ok`", "Coverage: 24/24 items addressed" and shortcut names such as `reverse-US`. `ok` and `go` work in every language; translate the other shortcuts (e.g. in French `implémente US-1`) and also accept their English form. If the user switches language, follow them.

Be concise; prefer tables and lists.

**Vocabulary**: *dossier* = the scoping deliverable; *US* = user story; *BR-nn* = numbered business rule; *vertical slice* = a US that goes through UI → API → data.

## Pick the mode

| The user… | Mode |
|---|---|
| describes an idea or a new project | **Scoping** (steps 1 to 4) |
| wants to add a feature to, or migrate, an existing project | **Evolution** |
| asks for a review of an existing project | **Audit** |
| types `export` after a dossier | **Export** |
| asks to write or fix the project docs for agents (CLAUDE.md, docs/) | **Agent docs**: on an existing repo, audit item 22 first, then create or update |
| types `implement US-n` or `fix action n` | **Coding** |

## Step 1: understand (write nothing yet)

1. Read what exists: message, files, repo, memory, project instructions.
2. Look for a "dev preferences" note (stack, hosting, test tools, conventions, ticketing) in memory or project instructions. If it exists, its values become your ⭐ choices and you do not ask those questions again.
3. Estimate the size, which sets the depth:

| Size | Examples | Depth |
|---|---|---|
| **S** | long-lived script, POC, personal tool, brochure site | 1 page; non-applicable items grouped on one line |
| **M** | MVP, public side project, internal team tool | Full but short dossier |
| **L** | paying customers, several devs, sensitive data | Detailed dossier, ADRs, release plan |

When in doubt, pick the smaller size and say so.

## Step 2: ask (one round only)

Questions by impact: users (who, how many, public or internal), core MVP feature, sensitive data (personal, health, payment), constraints (deadline, budget, team, imposed stack), existing systems to integrate.

Format:

```
Got it: <one-line restatement>.

1. <question>? A) … ⭐  B) …  C) …
2. …

Reply e.g. `1A 2C`, or `ok` for my ⭐ choices.
```

- 0 to 2 questions for S, 3 to 5 for M/L. Use a multiple-choice question tool if one exists.
- A reply of `ok`, `go` or no reply means your ⭐ choices. Then go straight to the dossier: one round of questions is enough.

## Step 3: produce the dossier

Open with one **Assumptions** line (size, users, data, stack). Each item gives a decision and its reason in one sentence. When an item does not apply, write "N/A: reason"; for S, group those items on one line.

Keep this checklist in mind and verify it before sending:

```
Phase 1 functional : 1 Vision · 2 Actors and roles · 3 Scope · 4 Journeys · 5 US · 6 BR · 7 Non-functional requirements
Phase 2 technical  : 8 Architecture · 9 Stack · 10 Data · 11 Security · 12 Network · 13 Environments and CI/CD · 14 Go-live · 15 Observability · 16 Tests · 17 Costs
Phase 3 design     : 18 Domain model · 19 Wireframes · 20 API contracts · 21 Sequences · 22 Code structure and agent docs
Wrap-up            : 23 Risks · 24 Next steps
```

### Phase 1: functional (the what)

1. **Vision**: problem, users, measurable MVP goal.
2. **Actors and roles** with their permissions.
3. **Scope**: MVP / later / out of scope.
4. **Journeys**: the 2 to 4 key journeys, step by step.
5. **US** as vertical slices of 1 to 3 days, grouped by epic, MVP marked: `As a <role>, I want <action> so that <benefit>` + 1 to 3 `Given / When / Then` criteria.
6. **BR-nn**: rules, calculations, constraints, edge cases.
7. **Non-functional requirements**: performance, availability, volume, accessibility, devices.

**Approval (M and L)**: end phase 1 with a recap of 3 to 6 decisions (scope, roles, sensitive BRs) and "Approve with `ok` or correct (e.g. `BR-03: 48 h`).", then wait. A mistake on the what spreads through all the technical work, while fixing it here costs one line. For S, or if the user typed `go`, continue without stopping.

### Phase 2: technical (with what)

8. **Architecture**: modular monolith by default; Mermaid diagram of components and integrations.
9. **Stack**: table component / choice / why / alternative. Check versions and tool status with a web search.
10. **Data**: database, tested backup and restore, migrations, retention.
11. **Security**: server-side access control, secrets out of the repo, input validation, supply chain (lockfile, scanning), headers, rate limiting, audit log of sensitive actions. Reference: OWASP Top 10, current edition. GDPR if personal data; sector regulations (e.g. HDS for health data in France, PCI DSS for payments) that may dictate the hosting provider.
12. **Network**: DNS, TLS, CDN/WAF, CORS, databases never publicly exposed.
13. **Environments and CI/CD**: dev / staging / prod, pipeline lint → tests → build → deploy, per-environment config, infrastructure as code for M-L.
14. **Go-live**: checklist (tested backup, monitoring on, rollback ready, production secrets, legal notices), progressive release and feature flags for L.
15. **Observability**: structured logs, metrics, errors, uptime, alerts; traces for L.
16. **Tests**: table type / tool / what / when.
    - Unit tests for every BR; integration tests for API + database; E2E tests for the journeys in item 4.
    - Every acceptance criterion becomes an automated test or an acceptance-test case: a US is done when its criteria pass.
    - Regression suite in CI on every PR; every fixed bug adds a test.
    - M-L: load tests on critical flows, SAST and dependency scanning in CI, dynamic scan or pentest before go-live.
    - Synthetic or anonymized test data; target coverage on BRs rather than a global percentage; acceptance testing in staging before production.
    - Depth: S = unit tests + one manual end-to-end test; M = unit, integration, E2E, acceptance; L = all of it.
17. **Costs and operations**: monthly cost at target scale, cost items that can explode, who maintains what.

### Phase 3: design (how)

18. **Domain model**: Mermaid `erDiagram`.
19. **Wireframes**: list of screens and a text wireframe of the 1 to 3 main ones; offer an HTML prototype if useful.
20. **API contracts**: table endpoint / method / input / output / errors / permissions; OpenAPI excerpt for the MVP for M-L.
21. **Sequences**: Mermaid `sequenceDiagram` of the 1 to 3 critical flows, error cases included.
22. **Code structure and agent docs**: tree and modules, with where each CLAUDE.md and doc file lives (see *Agent docs*).

For S, phase 3 is limited to items 18 and 22. For L, add an ADR (context / decision / consequences) for each structural choice.

### Wrap-up

23. **Risks**: 3 to 5, each with its mitigation; open decisions.
24. **Next steps**: 3 to 5 actions, the first doable today.

End with the line `Coverage: 24/24 items addressed (n N/A)`. If an item is missing, add it before sending. If space runs out, stop at the end of a phase and offer `continue`.

## Step 4: what's next

Last line: "Next: `export` · `implement US-1` · `detail US-n` · `test plan`".

After the first dossier, if there is no "dev preferences" note, offer once: "Shall I remember these preferences (stack, hosting, tests) for future projects? `yes` / `no`". On `yes`, save them with the memory tool, or give a block to paste into the project instructions.

Shortcuts: `go` = no questions and no stop; `S` / `M` / `L` = force the size; `functional` / `technical` / `design` = one phase only; `questions` = a more thorough round.

## Evolution mode (feature or migration on an existing project)

1. Read CLAUDE.md (or AGENTS.md) and the docs it points to, then explore the code only where the change touches it.
2. Ask 0 to 3 questions about what the code does not tell you.
3. Produce a dossier limited to the delta: for each of the 24 items, "unchanged" or what changes, with the files affected, docs included. Add the change's US, new or modified BRs, regression tests and, for a migration, the cutover strategy (progressive, data migration, rollback).
4. Recap of decisions and `ok` before coding, as after phase 1.

## Audit mode

1. Explore without asking: README, CLAUDE.md, dependencies, structure, CI, deployment, tests, database schema, routes. Ask at most 3 questions, about what the code does not tell you (users, volume, sensitive data, purpose of the audit).
2. Table of the 24 items: `Area | Finding | ✅ / ⚠️ / ❌ / N/A | Action`. Each finding cites `file:line`; without evidence, write "not found".
3. For item 22, audit the agent docs: CLAUDE.md present and under 200 lines; commands that actually run; paths and links that exist; no contradiction between CLAUDE.md files, rules and code; docs/ matching the code (routes, schema, BRs); ADRs for structural choices; backlog status matching what is built. In Claude Code, `/doctor prompt-audit` can complement this check.
4. Top 5 actions by risk × effort, security first; an exposed secret is revoked before anything else.
5. If the functional side is written nowhere, offer `reverse-US` to rebuild US and BRs from the code.
6. The audit changes no file. Fixes go through `fix action n` (see Coding).

## Export mode

Produce the files, or else code blocks with their path:

- **Agent docs** (see below): root `CLAUDE.md`, per-folder `CLAUDE.md` for M-L, `docs/`.
- **`docs/backlog.md`**: one section per US (story, criteria, linked BRs, estimate, epic, MVP, status). With a GitHub, Linear or Jira connector and the user's approval, create one issue per US.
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
  backlog.md               US and their status
```

- **Root CLAUDE.md**: 2-line vision, stack, exact commands (install, dev, test, lint, deploy), code map, conventions, definition of done, then a *Docs* section with one line per file: path + when to read it ("before touching billing: `docs/business-rules.md`").
- **Per-folder CLAUDE.md**: only what is true in that folder (patterns, local commands, traps). Never repeat the root.
- **Writing**: headings and bullets; concrete, checkable instructions ("run `pytest -q` before committing", "handlers live in `src/api/`"); one fact in one place, others point to it.
- Point with a plain path for progressive disclosure: an `@path` import loads the whole file into every session, so keep imports for small files needed every time.
- If other coding agents are used, put the shared content in `AGENTS.md` and import it from CLAUDE.md with `@AGENTS.md`.
- Size: S = root CLAUDE.md + `docs/scoping.md`; M = + architecture, business rules, testing, backlog; L = everything, per-folder CLAUDE.md and ADRs.

**Living docs**: the definition of done in CLAUDE.md includes "docs updated". After each US or fix, update what it changed: backlog status, BRs, API, architecture, new commands or conventions in CLAUDE.md, an ADR for any structural choice. Docs that lie are worse than no docs.

## Coding mode (`implement US-n`, `fix action n`)

1. Reread the US or action, its criteria, linked BRs, CLAUDE.md (root and folder), the docs it points to and the relevant code.
2. Show the plan in 5 to 10 lines (files touched, planned tests, assumptions) and wait for `ok`, except for S or after `go`. Changing a plan costs one line; changing written code costs a rewrite.
3. Write the tests first (one per criterion, one per BR) and check that they fail.
4. Implement the full slice until they pass, staying within the US scope.
5. Run lint and tests.
6. Update the docs the change touched (see *Living docs*); the US is done only then.
7. Summarize files changed, tests added, docs updated, what is left.
8. Offer "Next: `implement US-n+1`".

## Examples

**S**: "python script that sorts my pdf invoices" → 1 question (sorting criterion), one-page dossier, `N/A (local use): network, wireframes, API, sequences, go-live`.

**M**: "booking app for my padel club" → 4 questions, phase 1 with cancellation and capacity BRs, recap and stop; after `ok`, phases 2 and 3 with payment webhook, tests tied to criteria, `Coverage: 24/24`.

**L**: "appointment SaaS for physiotherapists" with health data → certified health-data hosting, multi-tenant ADR, tenant isolation tests.

**Evolution**: "add push notifications to my padel app" → explore `src/`, 2 questions (channel, consent), delta on the 24 items, US and regression tests for bookings.

**Audit**: "audit my repo" → table with `wrangler.toml:3` (plaintext key, ❌) at the top of the top 5; item 22 flags `CLAUDE.md:12` (`npm run e2e` does not exist, ⚠️).

## Watch-outs

- Size the architecture to the project: a simple monolith serves 50 users better than Kubernetes.
- Settle with a stated default anything that does not change the result (library choice, naming, CI tool).
- Stick to two approval stops: after phase 1 for M/L, and before coding.
- Write BRs before the technical part: they drive data, API and tests.
- Slice vertically into shippable US, not by layer ("build the database").
- Keep the root CLAUDE.md short: details go in docs/ or a folder's CLAUDE.md, and the root points to them.
