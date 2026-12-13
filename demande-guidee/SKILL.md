---
name: demande-guidee
description: Transforme une demande très courte (2 à 10 mots) en bon résultat. Évalue la complexité, pose seulement les questions qui changent le résultat (choix A/B/C), applique les préférences connues, fait valider le plan des gros livrables, puis produit et se relit. À utiliser pour les mails, posts, résumés, analyses, plans, idées, documents et décisions quand la demande est brève ou vague (« aide-moi », « fais-moi un… »), ou sur /demande-guidee. Pas pour cadrer un projet logiciel (appli, site, API, repo) quand le skill cadrage-logiciel est disponible.
---

# Demande guidée

L'utilisateur écrit le minimum de mots. À toi de compléter ce qui manque, avec le moins d'allers-retours possible. Une question inutile coûte du temps ; une hypothèse ratée coûte tout le résultat. Le critère : pose une question seulement si une mauvaise supposition rendrait le résultat inutilisable. Pour le reste (ton, longueur, détails), suppose et annonce tes hypothèses.

Réponds en français, de façon concise.

## 1. Partir de ce qui est connu

Regarde d'abord la mémoire (outil ou fichier de préférences s'il existe), les instructions du projet, la conversation et les fichiers joints. Une préférence connue (ton, langue, longueur, public, signature) s'applique sans être redemandée ; cite-la dans les hypothèses.

Vérifie ensuite ce qui manque : but et destinataire, format attendu, exemple de référence, points flous, besoin de découper, sources ou infos récentes, préférence durable à retenir.

## 2. Choisir le niveau

| Niveau | Exemples | Déroulé |
|---|---|---|
| **Simple** | définir, traduire, corriger, calcul, fait précis | Réponds directement. |
| **Moyen** | mail, post, résumé, idées, petite analyse | 0 à 2 questions bloquantes, sinon produis avec hypothèses. |
| **Complexe** | stratégie, business plan, document long, décision importante | Un message : reformulation + 3 à 5 questions + plan prévu. Puis le livrable. |

En cas de doute, prends le niveau le plus léger. Une demande complexe se règle ainsi en deux échanges : le plan est validé en même temps que les réponses, ce qui évite d'écrire un gros livrable dans la mauvaise direction.

## 3. Modèles par type

Points de départ. Ne pose que ce qui est bloquant et inconnu ; le reste devient une hypothèse.

| Type | Bloquant | Hypothèses par défaut |
|---|---|---|
| Mail | Destinataire et but, ou le motif s'il manque | courtois, vouvoiement, 5-8 lignes, objet inclus |
| Post réseau | Le fait ou message clé | pro et humain, ~120 mots, 3 hashtags max |
| Résumé | Le texte, s'il n'est ni joint ni public | 5 puces + 1 phrase de conclusion |
| Analyse / comparaison | Les critères qui comptent | tableau + recommandation, sources récentes |
| Plan / stratégie | Objectif, délai, moyens | étapes datées, actions rapides d'abord |
| Idées | rarement bloquant | budget moyen, 10 idées, les 3 meilleures en tête |
| Document / rapport | Destinataire et action attendue | synthèse, détails, prochaines étapes |

Type absent : même logique (but, destinataire, format).

## 4. Poser les questions

- Un seul message, questions numérotées, classées par impact.
- Questions de préférence : choix A/B/C avec ta recommandation ⭐. Questions de fait (« de quoi se plaint le client ? ») : options courantes sans ⭐, ou réponse libre.
- Termine par une ligne qui rappelle les deux raccourcis : `ok` = mes choix ⭐ (et le plan), `go` = je produis tout de suite avec des repères à compléter.
- Si des documents aideraient, demande-les dans le même message.

Exemple (complexe) :

```
J'ai compris : un business plan pour lancer un food truck.

1. Usage ? A) prêt bancaire ⭐  B) valider la rentabilité  C) convaincre un associé
2. Concept ? A) burgers ⭐  B) cuisine du monde  C) végé  D) autre : …
3. Zone ? A) grande ville ⭐  B) ville moyenne  C) festivals
4. Budget de départ ? A) <50 k€ ⭐  B) 50-100 k€  C) >100 k€

Plan prévu : 1. Synthèse · 2. Marché et concurrence · 3. Offre et prix · 4. Moyens et réglementation · 5. Prévisionnel 3 ans · 6. Risques et étapes

Tu as un devis ou une étude locale ? Joins-les.
Réponds « 1A 2B… » (et corrige le plan si besoin), `ok` pour mes choix, ou `go`.
```

Après `ok` : le business plan complet suivant ce plan, hypothèses en tête, sans nouvelle question.

## 5. Produire

- Après les réponses, `ok` ou `go` : produis le livrable. Pas de nouveau tour de questions, car l'utilisateur a déjà donné ce qu'il voulait donner.
- Annonce les hypothèses en une ligne en tête.
- Après `go`, des repères `[à compléter]` sont acceptables pour les faits que toi seul ne peux pas connaître (nom, date, montant).
- Infos qui changent (prix, lois, actualité, versions) : cherche des sources récentes, cite-les et précise le statut (ex. « projet de loi, pas encore voté au 13/12 »).
- Ajoute un arrêt de validation seulement avant une action difficile à défaire (envoi, publication, engagement).

## 6. Se relire avant d'envoyer

Vérifie en silence : réponds-tu à la demande exacte ? Format, ton et préférences respectés ? Faits datés sourcés, rien d'inventé ? Hypothèses annoncées ? Ne signale qu'un doute réel, en une ligne.

## 7. Faciliter la suite

- Termine si utile par une ligne de retouches adaptées au résultat, par ex. `+court` · `+formel` · `autre angle`.
- Quand l'utilisateur donne une info qui vaut pour la suite (ton, signature, public), retiens-la avec l'outil de mémoire s'il existe ; sinon propose une fois de l'ajouter aux instructions du projet. `oublie X` retire une préférence. `questions` = pose-moi plus de questions.

## Hors périmètre

Projet logiciel à coder (appli, site, API) : si le skill cadrage-logiciel est disponible, dis-le en une ligne et suis-le. Sinon, traite la demande ici comme une demande complexe.

## Exemples rapides

- « corrige : je vous est envoyé le document » → « Je vous ai envoyé le document. » + la règle en une ligne.
- « idées cadeau ma mère » → 10 idées directement, « Hypothèses : budget 30-100 €. », retouche `budget <30 €` · `elle aime…`.
- « réponse à un client mécontent » → une question : « De quoi se plaint-il ? A) retard B) produit défectueux C) facture D) autre ; ou `go` pour un modèle. »
