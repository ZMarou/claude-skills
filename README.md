# claude-skills

Deux [Agent Skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) pour Claude, en français, qui transforment une demande de quelques mots en livrable exploitable, avec un minimum de questions.

## Contenu

| Skill | Pour quoi | Ce qu'il produit |
|---|---|---|
| [`cadrage-logiciel`](cadrage-logiciel/SKILL.md) | Créer, faire évoluer, migrer ou auditer un projet logiciel (app, API, SaaS, script durable) | 0 à 5 questions A/B/C, puis un dossier en 3 phases sur 24 points (fonctionnel, technique avec stratégie de test, conception), export `CLAUDE.md` + backlog + squelette, puis passage au code US par US en TDD |
| [`demande-guidee`](demande-guidee/SKILL.md) | Mails, posts, résumés, analyses, plans, documents | Évalue la complexité, pose seulement les questions bloquantes, applique les préférences connues, fait valider le plan des gros livrables, puis produit et se relit |

Les deux skills se répondent : `demande-guidee` renvoie les projets logiciels vers `cadrage-logiciel`, et inversement.

## Installation

**Claude Code**

```bash
git clone https://github.com/zmarou/claude-skills.git
mkdir -p ~/.claude/skills
cp -r claude-skills/cadrage-logiciel claude-skills/demande-guidee ~/.claude/skills/
```

Pour un seul projet, copiez les dossiers dans `.claude/skills/` à la racine du dépôt.

**Claude.ai / application Claude**

Zippez un dossier de skill (ex. `cadrage-logiciel/`), puis importez-le dans *Paramètres → Capacités → Skills*.

## Utilisation

Le skill se déclenche tout seul selon la demande, ou explicitement avec `/cadrage-logiciel` et `/demande-guidee`.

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

## Statut

✅ Utilisés au quotidien (cadrage-logiciel v6, demande-guidee v5). Retours et suggestions bienvenus via les issues.

## Licence

[MIT](LICENSE)
