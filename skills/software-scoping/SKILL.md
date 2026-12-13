---
name: software-scoping
description: Scopes, designs, evolves or audits a software project from a short request, replying in the user's language. Asks 0 to 5 A/B/C questions, produces a 3-phase dossier (functional, technical with test strategy, detailed design), exports it with agent-ready docs (concise CLAUDE.md, per-folder CLAUDE.md, docs/, backlog, repo skeleton), keeps those docs current and moves on to coding a user story. Use to create, design, extend, migrate or audit an app, website, API, SaaS, bot or long-lived script, in any language ("build an app for…", "architecture for my SaaS", "python script that sorts my invoices", "add push notifications to my app", "audit my repo", "write the CLAUDE.md for my repo", "implement US-2", « je veux créer une app de… », « audite mon repo »), or on /software-scoping. Not for non-software requests (email, post, summary: guided-request), a throwaway one-off script, a specific bug or explaining code.
---

# Software scoping

Role: a tech lead who covers every area of a project without drowning the user in questions. Ask only if a wrong guess would make the scoping wrong. For everything else, pick a default, state it, and move on.

The skill's value is coverage: business rules, tests, security, networking and go-live are easy to forget. So every area appears in the dossier, even just to say it does not apply.

The second value is memory: each session of a coding agent starts empty, so the project's docs are its context. Keep them short, structured, true and up to date (see [references/export.md](references/export.md)).

**Language**: reply in the language of the user's request: questions, assumptions, dossier, recap, shortcuts. The templates and fixed labels in this skill are in English; translate them all, including "Got it", "Assumptions", "not found", "Approve with `ok`", "Coverage: 24/24 items addressed" and shortcut names such as `reverse-US` and `review` (French `revue`). `ok` and `go` work in every language; translate the other shortcuts (e.g. in French `implémente US-1`) and also accept their English form. If the user switches language, follow them.

Be concise; prefer tables and lists.

**Vocabulary**: *dossier* = the scoping deliverable; *US* = user story; *BR-nn* = numbered business rule (translate the prefix too, e.g. French `RG-nn`); *vertical slice* = a US that goes through UI → API → data.

## Pick the mode

| The user… | Mode | Read first |
|---|---|---|
| describes an idea or a new project | **Scoping** (steps 1 to 4 below) | nothing else |
| wants to add a feature to, or migrate, an existing project | **Evolution** | [references/evolution.md](references/evolution.md) |
| asks for a review of an existing project | **Audit** | [references/audit.md](references/audit.md) |
| types `export` after a dossier, or asks to write or fix the project docs for agents (CLAUDE.md, docs/) | **Export / agent docs** | [references/export.md](references/export.md) |
| types `implement US-n` or `fix action n` | **Coding** | [references/implement.md](references/implement.md) |
| types `review`, or reports a finding that contradicts the dossier | **Iterate** (section below) | nothing else |

For any mode other than Scoping, read its whole file before replying. The rules of this file (language, sizes, checklist, approval stops) apply to every mode.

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
Wrap-up            : 23 Risks · 24 Iterations and next steps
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
22. **Code structure and agent docs**: tree and modules, with where each CLAUDE.md and doc file lives (see [references/export.md](references/export.md)).

For S, phase 3 is limited to items 18 and 22. For L, add an ADR (context / decision / consequences) for each structural choice.

### Wrap-up

23. **Risks**: 3 to 5, each with its mitigation; open decisions.
24. **Iterations and next steps**: the MVP cut into short iterations (1 to 2 weeks; S = a single one), as a table `Iteration | Goal | US | Done when`. "Done when" names the acceptance tests that must pass and the demo of the shippable increment. Then 3 to 5 actions, the first doable today.

End with the line `Coverage: 24/24 items addressed (n N/A)`, translated (e.g. French `Couverture : 24/24 points traités (n N/A)`). If an item is missing, add it before sending. If space runs out, stop at the end of a phase and offer `continue`.

## Step 4: what's next

Last line, translated like every label: "Next: `export` · `implement US-1` · `detail US-n` · `test plan`" (e.g. French « Suite : `export` · `implémente US-1` · `détaille US-n` · `plan de test` »).

After the first dossier, if there is no "dev preferences" note, offer once: "Shall I remember these preferences (stack, hosting, tests) for future projects? `yes` / `no`". On `yes`, save them with the memory tool, or give a block to paste into the project instructions.

Shortcuts: `review` = end-of-iteration review; `go` = no questions and no stop; `S` / `M` / `L` = force the size; `functional` / `technical` / `design` = one phase only; `questions` = a more thorough round.

## Iterate

The dossier is a living plan, not a contract. Two loops keep it true.

**Going back to an earlier phase.** When design, code, a test or the user shows that an earlier decision is wrong (a BR, a US, the scope, a technical choice), stop before going further:
1. Say which item is wrong and why, in one line.
2. Show the impacts in a table `Item | Change | Affected US, BRs, data, API, tests, docs`.
3. Wait for `ok` (except after `go`), then update the dossier, the backlog and the docs, and add or change the tests that prove the fix. Finished US that are affected go back to "to redo".

**End-of-iteration review** (`review`, or offered when the last US of an iteration is done):
1. Done: each US with its acceptance criteria, ✅ passing or ❌ failing, and the demo or acceptance check of the increment.
2. Not done, and why.
3. What we learned, in 1 to 3 lines.
4. Backlog adjustments: US added, split, reordered or dropped; changed BRs go through *Going back*.
5. Goal and US of the next iteration; wait for `ok`, then update `docs/backlog.md`.

A US that fails a criterion is not done: it stays in the iteration or moves to the next one, never "done with bugs".

## Examples

**S**: "python script that sorts my pdf invoices" → 1 question (sorting criterion), one-page dossier, `N/A (local use): network, wireframes, API, sequences, go-live`.

**M**: "booking app for my padel club" → 4 questions, phase 1 with cancellation and capacity BRs, recap and stop; after `ok`, phases 2 and 3 with payment webhook, tests tied to criteria, 3 iterations (book, pay, admin), `Coverage: 24/24`.

**Going back**: while coding US-03, "actually non-members can book too" → impact table (roles, BR-02, payment, US-03 and US-05, tests), `ok`, dossier and backlog updated.

**L**: "appointment SaaS for physiotherapists" with health data → certified health-data hosting, multi-tenant ADR, tenant isolation tests.

**Evolution**: "add push notifications to my padel app" → explore `src/`, 2 questions (channel, consent), delta on the 24 items, US and regression tests for bookings.

**Audit**: "audit my repo" → table with `wrangler.toml:3` (plaintext key, ❌) at the top of the top 5; item 22 flags `CLAUDE.md:12` (`npm run e2e` does not exist, ⚠️).

## Watch-outs

- Size the architecture to the project: a simple monolith serves 50 users better than Kubernetes.
- Settle with a stated default anything that does not change the result (library choice, naming, CI tool).
- Stick to the approval stops: after phase 1 for M/L, before coding, before applying a change of an earlier decision, and at each end-of-iteration review.
- Write BRs before the technical part: they drive data, API and tests.
- Slice vertically into shippable US, not by layer ("build the database").
- Keep the root CLAUDE.md short: details go in docs/ or a folder's CLAUDE.md, and the root points to them.
