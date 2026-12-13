# claude-skills

Two [Agent Skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) for Claude that turn a few-word request into a usable deliverable, with as few questions as possible.

## Why

Short prompts give vague results; long prompts take time to write. These skills sit in between: Claude asks only the questions that would change the result (as quick A/B/C choices), states sensible defaults for everything else, and checks its own output before delivering. They work in any language: the skills are written in English and reply in the language of the request.

## The skills

### [`software-scoping`](software-scoping/SKILL.md)

A tech lead in a skill, for creating, extending, migrating or auditing a software project (app, API, SaaS, bot, long-lived script).

- 0 to 5 A/B/C questions, depth scaled to project size (S / M / L).
- A 3-phase dossier covering 24 items: functional (user stories, business rules), technical (architecture, security, CI/CD, test strategy, costs) and detailed design (domain model, API contracts, sequence diagrams).
- Export to `CLAUDE.md`, backlog and repo skeleton, then test-first implementation story by story.
- Evolution and audit modes for existing codebases, with `file:line` evidence.

### [`guided-request`](guided-request/SKILL.md)

For everyday deliverables: emails, posts, summaries, analyses, plans, documents, decisions.

- Gauges complexity: simple requests are answered directly, complex ones get one round of questions plus an outline to approve.
- Applies known preferences (tone, length, audience) without asking again.
- Uses recent sources for facts that change, and self-checks before sending.

The two skills hand off to each other: a software request in `guided-request` goes to `software-scoping`, and vice versa.

## Who it's for

Developers, freelancers and product people who use Claude daily and want structured, reliable output from short requests.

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
→ 4 A/B/C questions, functional phase, approve with `ok`,
  then technical and design phases, ending with `Coverage: 24/24`.

> audit my repo
→ 24-item table with `file:line` evidence, top 5 actions.

> reply to an angry customer
→ 1 question (the complaint), or `go` for a template right away.
```

Shortcuts: `ok` = accept the recommended choices ⭐, `go` = produce right away without questions.

## License

[MIT](LICENSE)
