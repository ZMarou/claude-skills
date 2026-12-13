> **Note:** This repository contains community skills for Claude. For information about the Agent Skills standard, see [agentskills.io](https://agentskills.io).

# Skills
Skills are folders of instructions, scripts, and resources that Claude loads dynamically to improve performance on specialized tasks. The skills in this repository focus on one problem: turning a short, vague request into a structured, reliable deliverable, with as few questions as possible.

For more information, check out:
- [What are skills?](https://support.claude.com/en/articles/12512176-what-are-skills)
- [Using skills in Claude](https://support.claude.com/en/articles/12512180-using-skills-in-claude)
- [How to create custom skills](https://support.claude.com/en/articles/12512198-creating-custom-skills)

# About This Repository

Short prompts give vague results; long prompts take time to write. These skills sit in between: Claude asks only the questions that would change the result (as quick A/B/C choices), states sensible defaults for everything else, and checks its own output before delivering. The skills are written in English and reply in the language of the request.

Each skill is self-contained in its own folder with a `SKILL.md` file containing the instructions and metadata that Claude uses.

- [`software-scoping`](./skills/software-scoping): scopes, designs, extends, migrates or audits a software project (app, API, SaaS, bot, long-lived script). Produces a 3-phase dossier covering 24 items (functional, technical with test strategy, detailed design), exports it with agent-ready docs and a repo skeleton, then implements user stories test-first. Includes evolution and audit modes with `file:line` evidence.
- [`guided-request`](./skills/guided-request): handles everyday deliverables (emails, posts, summaries, analyses, plans, documents, decisions). Gauges complexity, asks only blocking questions, applies known preferences, gets the outline of large deliverables approved, then produces and self-checks. Reference documents meant to be reused as context (guidelines, processes, instructions for an agent) get a structured, reusable format.

## Docs as agent context

Each coding-agent session starts with an empty context, so the project's docs are its memory. `software-scoping` writes and maintains them following the [Claude Code memory guidance](https://code.claude.com/docs/en/memory) and Anthropic's [context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) principles:

- **Concise root `CLAUDE.md`** (under 200 lines): commands, code map, conventions, definition of done, and a *Docs* section that says which file to read when.
- **Per-folder `CLAUDE.md`** (M-L projects): local rules, loaded only when the agent works in that folder; optional path-scoped `.claude/rules/`.
- **Progressive disclosure**: details live in `docs/` (architecture, business rules, API, testing, runbook, ADRs, backlog), one fact in one place.
- **Living docs**: "docs updated" is part of the definition of done for every user story.
- **Audit**: checks that docs exist, stay short, point to real files and commands, and match the code.

## Disclaimer

**These skills are provided as-is.** Behavior may vary between Claude models and surfaces. Always review the output before relying on it for critical tasks.

# Evaluations

[`evals/`](./evals) holds the test cases (Anthropic's `query` / `files` / `expected_behavior` format) and the test repo they use. Replay them on Haiku, Sonnet and Opus before each release.

# Skill Sets
- [./skills](./skills): the `software-scoping` and `guided-request` skills
- [./evals](./evals): evaluations for both skills
- [./.claude-plugin](./.claude-plugin): Claude Code plugin marketplace definition

# Try in Claude Code, Claude.ai, and the API

## Claude Code
You can register this repository as a Claude Code Plugin marketplace by running the following command in Claude Code:
```
/plugin marketplace add zmarou/claude-skills
```

Then install the skills:
```
/plugin install guided-skills@zmarou-skills
```

Alternatively, copy the whole skill folders (`software-scoping` includes a `references/` folder it reads on demand) into `~/.claude/skills/` (all projects) or `.claude/skills/` (one project):
```
git clone https://github.com/zmarou/claude-skills
cp -r claude-skills/skills/* ~/.claude/skills/
```

After installing, the skills trigger automatically from your request, for example "build a booking app for my padel club" or "audit my repo". You can also call them explicitly with `/software-scoping` and `/guided-request`.

## Claude.ai

Zip each whole skill folder (e.g. `skills/software-scoping`, with its `references/` folder; uploading `SKILL.md` alone is not enough) and upload it by following the instructions in [Using skills in Claude](https://support.claude.com/en/articles/12512180-using-skills-in-claude).

## Claude API

You can upload custom skills via the Claude API. See the [Skills API Quickstart](https://docs.claude.com/en/api/skills-guide#creating-a-skill) for more.

# Usage

```text
> build a booking app for my padel club
→ 4 A/B/C questions, functional phase, approve with `ok`,
  then technical and design phases, ending with `Coverage: 24/24`.

> export
→ CLAUDE.md (short, with a Docs section), docs/ (architecture, business rules,
  API, testing, runbook, backlog, ADRs), repo skeleton.

> audit my repo
→ 24-item table with `file:line` evidence (including stale or broken agent docs), top 5 actions.

> reply to an angry customer
→ 1 question (the complaint), or `go` for a template right away.
```

Shortcuts: `ok` accepts the recommended choices ⭐, `go` produces right away without questions.

# License

[MIT](LICENSE)
