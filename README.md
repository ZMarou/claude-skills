# claude-skills

Two [Agent Skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) for Claude that turn a few-word request into a usable deliverable, with as few questions as possible. Written in English, they **reply in the user's language** (English, French, German…).

## Contents

| Skill | Use it for | What it produces |
|---|---|---|
| [`software-scoping`](software-scoping/SKILL.md) | Creating, extending, migrating or auditing a software project (app, API, SaaS, long-lived script) | 0 to 5 A/B/C questions, then a 3-phase dossier on 24 items (functional, technical with test strategy, detailed design), export to `CLAUDE.md` + backlog + repo skeleton, then test-first implementation story by story |
| [`guided-request`](guided-request/SKILL.md) | Emails, posts, summaries, analyses, plans, documents | Gauges complexity, asks only blocking questions, applies known preferences, gets large deliverables' outline approved, then produces and self-checks |

The two skills hand off to each other (software project ↔ general request).

## Installation

**Claude Code**

```bash
git clone https://github.com/zmarou/claude-skills.git
mkdir -p ~/.claude/skills
cp -r claude-skills/software-scoping claude-skills/guided-request ~/.claude/skills/
```

For a single project, copy the folders into `.claude/skills/` at the repo root.

**Claude.ai / Claude app**: zip a skill folder (e.g. `software-scoping/`) and upload it in *Settings → Capabilities → Skills*.

## Usage

Skills trigger automatically from the request, or explicitly with `/software-scoping` and `/guided-request`.

```text
> build a booking app for my padel club
→ 4 A/B/C questions, functional phase (user stories, business rules), approve with `ok`,
  then technical and design phases, ending with `Coverage: 24/24`.

> audite mon repo
→ (in French) 24-item table with `file:line` evidence, top 5 actions.

> reply to an angry customer
→ 1 question (the complaint), or `go` for a template right away.
```

Shared shortcuts: `ok` = recommended choices ⭐, `go` = produce without questions.

## En français

Les skills sont rédigés en anglais mais répondent en français si la demande est en français (libellés et raccourcis traduits, vouvoiement par défaut pour les mails).

## Status

✅ Used daily (v1, successor of the French-only `cadrage-logiciel` v6 and `demande-guidee` v5). Feedback welcome via issues.

## License

[MIT](LICENSE)
