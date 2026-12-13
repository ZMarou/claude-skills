# claude-skills

[Agent Skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) pour Claude qui transforment une demande de quelques mots en livrable exploitable, avec un minimum de questions. Disponibles en deux versions : française et anglaise (multilingue).

*English below.*

## Contenu

| Skill (FR) | Skill (EN, multilingue) | Pour quoi | Ce qu'il produit |
|---|---|---|---|
| [`cadrage-logiciel`](cadrage-logiciel/SKILL.md) | [`software-scoping`](software-scoping/SKILL.md) | Créer, faire évoluer, migrer ou auditer un projet logiciel (app, API, SaaS, script durable) | 0 à 5 questions A/B/C, puis un dossier en 3 phases sur 24 points (fonctionnel, technique avec stratégie de test, conception), export `CLAUDE.md` + backlog + squelette, puis passage au code US par US en TDD |
| [`demande-guidee`](demande-guidee/SKILL.md) | [`guided-request`](guided-request/SKILL.md) | Mails, posts, résumés, analyses, plans, documents | Évalue la complexité, pose seulement les questions bloquantes, applique les préférences connues, fait valider le plan des gros livrables, puis produit et se relit |

- **Versions FR** : rédigées et répondant en français.
- **Versions EN** : rédigées en anglais, elles **répondent dans la langue de l'utilisateur** (français, anglais, allemand…) et traduisent leurs libellés et raccourcis.
- Les deux skills d'une même langue se renvoient la main (logiciel ↔ demande générale).

> Installez **une seule paire** (FR ou EN) : les deux paires couvrent les mêmes demandes et se déclencheraient en concurrence.

## Installation

**Claude Code**

```bash
git clone https://github.com/zmarou/claude-skills.git
mkdir -p ~/.claude/skills
# Paire FR
cp -r claude-skills/cadrage-logiciel claude-skills/demande-guidee ~/.claude/skills/
# ou paire EN (multilingue)
cp -r claude-skills/software-scoping claude-skills/guided-request ~/.claude/skills/
```

Pour un seul projet, copiez les dossiers dans `.claude/skills/` à la racine du dépôt.

**Claude.ai / application Claude** : zippez un dossier de skill (ex. `software-scoping/`), puis importez-le dans *Paramètres → Capacités → Skills*.

## Utilisation

Le skill se déclenche tout seul selon la demande, ou explicitement avec `/cadrage-logiciel`, `/demande-guidee`, `/software-scoping` ou `/guided-request`.

```text
> je veux créer une app de réservation pour mon club de padel
→ 4 questions A/B/C, phase fonctionnelle (US, règles métier), validation `ok`,
  puis technique, conception et `Couverture : 24/24`.

> audite mon repo
→ tableau des 24 points avec preuves `fichier:ligne`, top 5 des actions.

> réponse à un client mécontent
→ 1 question (motif), ou `go` pour un modèle directement.
```

Raccourcis communs : `ok` = choix recommandés ⭐, `go` = produire sans questions.

## English

Two skills that turn a few-word request into a usable deliverable with minimal back-and-forth:

- [`software-scoping`](software-scoping/SKILL.md): scopes, designs, evolves or audits a software project (24-item dossier: functional, technical with test strategy, detailed design), exports `CLAUDE.md`, backlog and repo skeleton, then implements user stories test-first.
- [`guided-request`](guided-request/SKILL.md): emails, posts, summaries, analyses, plans; asks only blocking A/B/C questions, applies known preferences, then produces and self-checks.

Both reply in the user's language. Install with `cp -r software-scoping guided-request ~/.claude/skills/` (Claude Code), or zip a folder and upload it in *Settings → Capabilities → Skills* (Claude.ai). Install either the EN or the FR pair, not both.

## Statut

✅ Utilisés au quotidien : cadrage-logiciel v6, demande-guidee v5, software-scoping v1, guided-request v1. Retours bienvenus via les issues.

## Licence

[MIT](LICENSE)
