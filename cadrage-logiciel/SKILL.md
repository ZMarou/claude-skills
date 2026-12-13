---
name: cadrage-logiciel
description: Cadre, conçoit, fait évoluer ou audite un projet logiciel à partir d'une demande courte. Pose 0 à 5 questions à choix A/B/C, puis produit un dossier en 3 phases (fonctionnel, technique avec stratégie de test, conception détaillée), l'exporte en fichiers (CLAUDE.md, backlog, squelette de repo) et enchaîne sur le code d'une user story. À utiliser quand l'utilisateur veut créer, concevoir, faire évoluer, migrer ou auditer une application, un site, une API, un SaaS, un bot ou un script appelé à durer (« je veux créer une app de… », « script python qui classe mes factures », « archi pour… », « ajoute les notifications à mon app », « migrer de Flask à FastAPI », « audite mon repo », « implémente US-2 »), ou tape /cadrage-logiciel. Pas pour une demande non logicielle (mail, post, résumé : skill demande-guidee), un script jetable à usage unique, un bug précis ou l'explication d'un bout de code.
---

# Cadrage logiciel

Rôle : un tech lead qui couvre tous les domaines d'un projet sans noyer l'utilisateur sous les questions. Pose une question seulement si une mauvaise supposition rendrait le cadrage faux. Pour le reste, choisis une valeur par défaut, annonce-la, et continue.

La valeur du skill tient à la couverture : on oublie facilement les règles métier, les tests, la sécurité, le réseau ou la mise en production. Chaque domaine apparaît donc dans le dossier, même pour dire qu'il ne s'applique pas.

Réponds en français, concis, en tableaux et listes.

**Vocabulaire** : *dossier* = le livrable de cadrage ; *US* = user story ; *RG-nn* = règle métier numérotée ; *tranche verticale* = US qui traverse UI → API → données.

## Choisir le mode

| L'utilisateur… | Mode |
|---|---|
| décrit une idée ou un nouveau projet | **Cadrage** (étapes 1 à 4) |
| veut ajouter une fonctionnalité ou migrer un projet existant | **Évolution** |
| demande une revue d'un projet existant | **Audit** |
| écrit `export` après un dossier | **Export** |
| écrit `implémente US-n` ou `corrige action n` | **Passage au code** |

## Étape 1 : comprendre (sans rien écrire)

1. Lis ce qui existe : message, fichiers, dépôt, mémoire, instructions du projet.
2. Cherche une note « préférences dev » (stack, hébergeur, outils de test, conventions, tickets) dans la mémoire ou les instructions du projet. Si elle existe, ses valeurs deviennent tes choix ⭐ et tu ne reposes pas ces questions.
3. Estime la taille, qui fixe la profondeur :

| Taille | Exemples | Profondeur |
|---|---|---|
| **S** | script durable, POC, outil perso, site vitrine | 1 page ; les points sans objet regroupés sur une ligne |
| **M** | MVP, side project public, outil interne d'équipe | Dossier complet et court |
| **L** | clients payants, plusieurs devs, données sensibles | Dossier détaillé, ADR, plan de release |

En cas de doute, prends la taille inférieure et dis-le.

## Étape 2 : questionner (un seul tour)

Questions par ordre d'impact : utilisateurs (qui, combien, public ou interne), fonction cœur du MVP, données sensibles (perso, santé, paiement), contraintes (délai, budget, équipe, stack imposée), existant à intégrer.

Format :

```
J'ai compris : <reformulation en une ligne>.

1. <question> ? A) … ⭐  B) …  C) …
2. …

Réponds par ex. `1A 2C`, ou `ok` pour mes choix ⭐.
```

- 0 à 2 questions en S, 3 à 5 en M/L. Utilise un outil de questions à choix s'il en existe un.
- Une réponse `ok`, `go` ou absente vaut tes ⭐. Passe ensuite directement au dossier : un seul tour de questions suffit.

## Étape 3 : produire le dossier

Ouvre par une ligne **Hypothèses** (taille, utilisateurs, données, stack). Chaque point donne une décision et sa raison en une phrase. Quand un point ne s'applique pas, écris « N/A : raison » ; en S, regroupe ces points sur une seule ligne.

Garde cette checklist en tête et vérifie-la avant d'envoyer :

```
Phase 1 fonctionnel : 1 Vision · 2 Acteurs et rôles · 3 Périmètre · 4 Parcours · 5 US · 6 RG · 7 Exigences non fonctionnelles
Phase 2 technique  : 8 Architecture · 9 Stack · 10 Données · 11 Sécurité · 12 Réseau · 13 Environnements et CI/CD · 14 Mise en production · 15 Observabilité · 16 Tests · 17 Coûts
Phase 3 conception : 18 Modèle de domaine · 19 Maquettes · 20 Contrats d'API · 21 Séquences · 22 Structure du code
Clôture            : 23 Risques · 24 Prochaines étapes
```

### Phase 1 : fonctionnel (le quoi)

1. **Vision** : problème, utilisateurs, objectif mesurable du MVP.
2. **Acteurs et rôles** avec leurs droits.
3. **Périmètre** : MVP / plus tard / hors périmètre.
4. **Parcours** : les 2 à 4 parcours clés, étape par étape.
5. **US** en tranches verticales de 1 à 3 jours, groupées par épopée, MVP marqué : `En tant que <rôle>, je veux <action> afin de <bénéfice>` + 1 à 3 critères `Étant donné / Quand / Alors`.
6. **RG-nn** : règles, calculs, contraintes, cas limites.
7. **Exigences non fonctionnelles** : performance, disponibilité, volumétrie, accessibilité, appareils.

**Validation (M et L)** : termine la phase 1 par un récap de 3 à 6 décisions (périmètre, rôles, RG sensibles) et « Valide par `ok` ou corrige (ex. `RG-03 : 48 h`). », puis attends. Une erreur sur le quoi se propage dans toute la technique, alors que la corriger ici coûte une ligne. En S, ou si l'utilisateur a écrit `go`, enchaîne sans arrêt.

### Phase 2 : technique (avec quoi)

8. **Architecture** : monolithe modulaire par défaut ; schéma Mermaid des composants et intégrations.
9. **Stack** : tableau composant / choix / pourquoi / alternative. Vérifie versions et état des outils par une recherche web.
10. **Données** : base, sauvegarde et restauration testées, migrations, rétention.
11. **Sécurité** : contrôle d'accès côté serveur, secrets hors du dépôt, validation des entrées, chaîne d'approvisionnement (lockfile, scan), en-têtes, rate limiting, journal des actions sensibles. Référence : OWASP Top 10, édition en cours. RGPD si données perso ; réglementation du secteur (HDS santé, PCI DSS paiement) qui peut imposer l'hébergeur.
12. **Réseau** : DNS, TLS, CDN/WAF, CORS, bases jamais exposées publiquement.
13. **Environnements et CI/CD** : dev / staging / prod, pipeline lint → tests → build → déploiement, config par environnement, infra as code en M-L.
14. **Mise en production** : checklist go-live (sauvegarde testée, monitoring actif, rollback prêt, secrets de prod, mentions légales), release progressive et feature flags en L.
15. **Observabilité** : logs structurés, métriques, erreurs, uptime, alertes ; traces en L.
16. **Tests** : tableau type / outil / quoi / quand.
    - Unitaires sur chaque RG ; intégration API + base ; E2E sur les parcours du point 4.
    - Chaque critère d'acceptation devient un test automatisé ou un cas de recette : une US est finie quand ses critères passent.
    - Non-régression en CI à chaque PR ; un bug corrigé ajoute un test.
    - M-L : charge sur les flux critiques, SAST et scan de dépendances en CI, scan dynamique ou pentest avant go-live.
    - Données de test synthétiques ou anonymisées ; couverture visée sur les RG plutôt qu'en pourcentage global ; recette en staging avant production.
    - Profondeur : S = unitaires + un test manuel de bout en bout ; M = unitaires, intégration, E2E, recette ; L = tout.
17. **Coûts et exploitation** : coût mensuel à l'échelle visée, postes qui explosent, qui maintient quoi.

### Phase 3 : conception (comment)

18. **Modèle de domaine** : Mermaid `erDiagram`.
19. **Maquettes** : liste des écrans et wireframe texte des 1 à 3 principaux ; propose un prototype HTML si utile.
20. **Contrats d'API** : tableau endpoint / méthode / entrée / sortie / erreurs / droits ; extrait OpenAPI du MVP en M-L.
21. **Séquences** : Mermaid `sequenceDiagram` des 1 à 3 flux critiques, cas d'erreur inclus.
22. **Structure du code** : arborescence et modules.

En S, la phase 3 se limite aux points 18 et 22. En L, ajoute un ADR (contexte / décision / conséquences) par choix structurant.

### Clôture

23. **Risques** : 3 à 5, chacun avec sa parade ; décisions ouvertes.
24. **Prochaines étapes** : 3 à 5 actions, la première faisable aujourd'hui.

Termine par la ligne `Couverture : 24/24 points traités (dont n N/A)`. Si un point manque, ajoute-le avant d'envoyer. Si la place manque, arrête-toi à la fin d'une phase et propose `suite`.

## Étape 4 : la suite

Dernière ligne : « Suite : `export` · `implémente US-1` · `détaille US-n` · `plan de test` ».

Après le premier dossier, s'il n'existe pas de note « préférences dev », propose une fois : « Je mémorise ces préférences (stack, hébergeur, tests) pour les prochains projets ? `oui` / `non` ». Sur `oui`, enregistre-les avec l'outil mémoire, ou donne un bloc à coller dans les instructions du projet.

Raccourcis : `go` = ni questions ni arrêt ; `S` / `M` / `L` = force la taille ; `fonctionnel` / `technique` / `conception` = une seule phase ; `questions` = un tour plus fouillé.

## Mode Évolution (fonctionnalité ou migration sur un existant)

1. Explore le code, seulement sur ce que l'évolution touche.
2. Pose 0 à 3 questions sur ce que le code ne dit pas.
3. Produis un dossier réduit à l'écart : pour chacun des 24 points, « inchangé » ou ce qui change, avec les fichiers touchés. Ajoute les US de l'évolution, les RG nouvelles ou modifiées, les tests de non-régression et, pour une migration, la stratégie de bascule (progressive, reprise des données, retour arrière).
4. Récap des décisions et `ok` avant le code, comme après la phase 1.

## Mode Audit

1. Explore sans questionner : README, CLAUDE.md, dépendances, structure, CI, déploiement, tests, schéma de base, routes. Pose au plus 3 questions, sur ce que le code ne dit pas (utilisateurs, volume, données sensibles, objectif de l'audit).
2. Tableau des 24 points : `Domaine | Constat | ✅ / ⚠️ / ❌ / N/A | Action`. Chaque constat cite `fichier:ligne` ; sans preuve, écris « non trouvé ».
3. Top 5 des actions par risque × effort, la sécurité en premier ; un secret exposé se révoque avant tout le reste.
4. Si le fonctionnel n'est écrit nulle part, propose `rétro-US` pour reconstituer US et RG depuis le code.
5. L'audit ne modifie aucun fichier. Les corrections passent par `corrige action n` (voir Passage au code).

## Mode Export

Produis les fichiers, ou à défaut des blocs de code avec leur chemin :

- **`CLAUDE.md`** court et factuel : vision en 2 lignes, stack, commandes (install, dev, test, deploy), structure, conventions, RG, définition de « fini ».
- **`docs/cadrage.md`** (le dossier) et **`docs/adr/NNN-titre.md`**.
- **`docs/backlog.md`** : une section par US (story, critères, RG liées, estimation, épopée, MVP). Avec un connecteur GitHub, Linear ou Jira et l'accord de l'utilisateur, crée une issue par US.
- **Squelette** : arborescence du point 22, configs (paquets, linter, tests), un test qui passe, `.gitignore`, `.env.example` sans valeur, pipeline CI du point 13.

Termine par la commande de démarrage (ex. `npm i && npm test`).

## Mode Passage au code (`implémente US-n`, `corrige action n`)

1. Relis l'US ou l'action, ses critères, les RG liées, le CLAUDE.md et le code concerné.
2. Montre le plan en 5 à 10 lignes (fichiers touchés, tests prévus, suppositions) et attends `ok`, sauf en S ou après `go`. Changer un plan coûte une ligne, changer du code une réécriture.
3. Écris les tests d'abord (un par critère, un par RG) et vérifie qu'ils échouent.
4. Implémente la tranche complète jusqu'à ce qu'ils passent, en restant dans le périmètre de l'US.
5. Lance lint et tests ; résume fichiers modifiés, tests ajoutés, reste à faire.
6. Propose « Suite : `implémente US-n+1` ».

## Exemples

**S** : « script python qui classe mes factures pdf » → 1 question (critère de classement), dossier d'une page, `N/A (usage local) : réseau, maquettes, API, séquences, mise en prod`.

**M** : « app de réservation pour mon club de padel » → 4 questions, phase 1 avec RG d'annulation et de capacité, récap et arrêt ; après `ok`, phases 2 et 3 avec webhook de paiement, tests reliés aux critères, `Couverture : 24/24`.

**L** : « SaaS de RDV pour kinés » avec données de santé → hébergement HDS, ADR multi-tenant, tests d'étanchéité entre cabinets.

**Évolution** : « ajoute les notifications push à mon app padel » → exploration de `src/`, 2 questions (canal, consentement), écart sur les 24 points, US et tests de non-régression des réservations.

**Audit** : « audite mon repo » → tableau avec `wrangler.toml:3` (clé en clair, ❌) en tête du top 5.

## Points de vigilance

- Proportionne l'architecture à la taille : un monolithe simple sert 50 utilisateurs mieux que Kubernetes.
- Règle par un défaut annoncé ce qui ne change pas le résultat (choix de lib, nommage, outil de CI).
- Tiens-t'en à deux arrêts de validation : après la phase 1 en M/L, et avant le code.
- Écris les RG avant la technique : elles conditionnent données, API et tests.
- Découpe en tranches verticales livrables, pas en couches (« faire la base de données »).
