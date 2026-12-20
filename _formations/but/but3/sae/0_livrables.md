---
layout: page
type: formation
title: Livrables attendus
description: Consignes de l'oral et du code à rendre
category: BUT 3 - SAÉ migration vers NoSQL
visible: true
img: /assets/img/but/but3/sae/livrable.jpg
tabs: true
mermaid:
  enabled: true
  zoomable: true
---

<!-- prettier-ignore -->
> :exclamation: **Intelligence artificielle interdite.** Il est strictement interdit de transmettre
  tout ou partie de ce support (questions, scripts, captures d'écran) à une IA générative (ChatGPT,
  Claude, Gemini, Copilot, Mistral, etc.).
{:.block-danger}

# :package: Rendu final

<!-- prettier-ignore -->
> **En bref.** Une webradio indépendante vous confie sa base de données et vous demande de la faire passer d’un modèle relationnel (SQLite) à un modèle NoSQL.
> Cette première séance pose les fondations de tout le projet : comprendre la base, puis écrire les requêtes qui serviront de test de réussite à la migration.
{: .block-example }

Lucia ORSINI attend de vous une réponse claire à sa demande : **migrer la base de Radio Kiosque vers NoSQL, en prouvant que rien n'a été perdu ni déformé**. Pour cela, vous présenterez et justifierez votre migration lors d'une **soutenance orale**, et vous rendrez le **code** qui l'a réalisée et vérifiée.

| Livrable | Format                             | Modalités                                                                                       |
| -------- | ---------------------------------- | ----------------------------------------------------------------------------------------------- |
| **Oral** | Soutenance en binôme de 20 minutes | Support de présentation à déposer sur Moodle                                                    |
| **Code** | Notebooks Python                   | Dépôt GitHub `sae-groupeXX`, dont le lien est indiqué dans le fichier _Composition des groupes_ |

## :microphone: Oral

L'oral a pour objectif de présenter la migration : contexte, difficultés rencontrées, méthodologie, architecture cible, etc. Il doit aborder tout ce qui vous semble pertinent pour discuter de la migration d'une base de données relationnelle vers une base de données NoSQL.

Imaginez que vous présentez votre travail à la directrice de la radio : elle connaît son activité, mais pas forcément les détails techniques. Chaque choix doit donc être **justifié** par rapport à ses besoins, et pas seulement décrit.

Chaque groupe dispose de **20 minutes** :

| Temps      | Déroulé                    |
| ---------- | -------------------------- |
| 13 minutes | Présentation par le binôme |
| 7 minutes  | Questions                  |

Les deux membres du binôme prennent la parole. Appuyez-vous sur un support de présentation : schémas, exemples de documents et tableaux de résultats, etc. Toute figure doit être lisible et commentée.

Le support de présentation doit être **déposé sur Moodle** au plus tard le jour de la soutenance dans l'onglet _**SAÉ - Slides**_.

### Plan conseillé

Ce plan est une suggestion. Vous restez libres de l'organiser autrement, du moment que les points suivants sont couverts.

| Partie                          | Contenu attendu                                                                                                                                                                                                                  | Temps indicatif |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------- |
| **Contexte et enjeux**          | La radio, ses problèmes et ses contraintes métier, ainsi que le projet d'antenne consacrée aux podcasts.                                                                                                                         | 10 %            |
| **Méthodologie**                | Les différentes étapes de la SAÉ et la manière dont vous les avez menées. Comment vous avez travaillé en binôme.                                                                                                                 | 10 %            |
| **Choix du type de base NoSQL** | Le type de base que vous avez jugé le plus adapté aux besoins de la radio, **et pourquoi**. Comparez-le aux autres familles de bases NoSQL que vous avez envisagées : quels avantages et quelles limites pour _ce_ cas d'usage ? | 15 %            |
| **Architecture cible**          | La structure de vos données dans la base retenue : schéma et exemple concret pour chaque élément. **Justifiez vos choix** : qu'avez-vous regroupé, séparé, dupliqué par rapport au relationnel, et pourquoi ?                    | 20 %            |
| **Migration**                   | L'algorithme du script, les transformations réalisées et les difficultés rencontrées (et comment vous les avez résolues).                                                                                                        | 15 %            |
| **Vérification**                | La preuve que la migration est réussie : pour chaque requête, comparaison entre les résultats avant/après. Un tableau récapitulatif des 13 requêtes est bienvenu.                                                                | 20 %            |
| **Analyse critique**            | Ce que la migration apporte, et ce qu'elle coûte : revenez sur les problèmes de la directrice et dites lesquels sont réellement résolus par votre solution. Terminez par une recommandation claire à la directrice.              | 10 %            |

<!-- prettier-ignore -->
> :bulb: Un résultat différent entre SQL et NoSQL n'est pas une faute en soi : c'est une information. Ce qui est évalué, c'est votre capacité à **l'identifier, l'expliquer et le corriger**.
{:.block-example}

Citez les sources (documentation, tutoriels, outils) que vous avez utilisées.

## :computer: Code

Pour ce qui est du code, vous devez rendre le code (commenté, propre et clair) des trois séances :

- **Séance 1** : les requêtes SQL sur la base `RadioKiosque.sqlite`, ainsi que le dossier `references` contenant le résultat de chaque requête (`q1.csv`, `q2.csv`, etc.) ;
- **Séance 2** : le code ayant permis la migration de SQLite vers la base NoSQL que vous aurez retenue, ainsi que les contrôles de volumétrie ;
- **Séance 3** : les requêtes réécrites en NoSQL et leur comparaison avec les références, qui permettent de vérifier la migration.

Il est préférable de rendre un notebook Python (les fichiers Python seront également acceptés).

Votre dépôt devrait ressembler à ceci :

```text
sae-groupeXX/
├── queries.ipynb        # séance 1 : requêtes SQL
├── references/          # q1.csv ... q13.csv
├── migration.ipynb      # séance 2 : migration et contrôles de volumétrie
├── non_regression.ipynb # séance 3 : requêtes NoSQL et tests de non-régression
└── ...
```

Le code doit être mis sur un repo GitHub dont vous mettrez le lien sur le fichier _Composition des groupes_.

<!-- prettier-ignore -->
> :warning: Ne publiez jamais de mot de passe ou d'identifiant de connexion dans votre dépôt (par exemple l'adresse d'un serveur ou d'un cluster de base de données).
{:.block-warning}

## :white_check_mark: Avant de rendre

Prenez quelques minutes pour vérifier ces points :

- [ ] L'oral justifie le type de base NoSQL retenu et les choix de structure des données.
- [ ] Le support est lisible (schémas, tableaux, exemples de documents).
- [ ] Le support de présentation a été déposé sur Moodle.
- [ ] Le dépôt GitHub contient le code des trois séances avec le dossier `references`, et le lien figure dans le fichier _Composition des groupes_.
- [ ] Le code est commenté, propre et clair, et les notebooks s'exécutent du début à la fin.
- [ ] Aucun mot de passe ni identifiant n'apparaît dans le dépôt.

## :date: Dates

| Groupe | Rendu du code               | Oral                  |
| ------ | --------------------------- | --------------------- |
| VCOD   | 23 janvier 2027 à 19 heures | 28 ou 29 janvier 2027 |
| EMS    | 30 janvier 2027 à 19 heures | 04 ou 05 février 2027 |

Pour les oraux, l'horaire de passage de chaque groupe vous sera communiqué.

<!-- prettier-ignore -->
> :warning: Attention, tout rendu du code en retard sera pénalisé par 1 point par heure de retard, calculé par rapport à la date limite de votre groupe. Au-delà de 2 heures de retard, plus aucun rendu ne sera accepté.
{:.block-warning}
