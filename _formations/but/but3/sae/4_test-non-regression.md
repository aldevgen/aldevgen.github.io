---
layout: page
type: formation
title: Séance 4
description: Tests de non-régression
category: BUT 3 - SAÉ migration vers NoSQL
visible: false
img: assets/img/but/but3/sae/tests.webp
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

# Tests de non-régression

<!-- prettier-ignore -->
> **En bref.** La base NoSQL est remplie. Reste à le **prouver** à Lucia ORSINI : la nouvelle base doit répondre aux 13 questions de la séance 1 exactement comme avec SQLite.
{: .block-example }

À la fin de cette séance, vous devez avoir :

- réécrit les **13 requêtes** en MongoDB ;
- comparé automatiquement chaque résultat à sa **référence** ;
- **expliqué** chaque écart, et corrigé ceux qui relèvent d'une erreur ;
- montré que vos tests sont capables de **détecter** une migration défaillante.

## Qu'est-ce qu'un test de non-régression ?

Une **régression**, c'est une fonctionnalité qui marchait et qui ne marche plus après une modification. Un **test de non-régression** vérifie qu'une modification n'a rien cassé, en comparant le comportement du système après la modification à un comportement de référence, enregistré avant.

Ici, la modification est la migration, et le comportement de référence est l'ensemble des fichiers `references/q1.csv` à `q13.csv`, figés à la séance 1. Pour chaque requête :

```mermaid
flowchart LR
    S[("SQLite")] -- "requête SQL<br/>(séance 1)" --> R["references/qN.csv"]
    M[("MongoDB")] -- "requête NoSQL<br/>(séance 3)" --> D["DataFrame qN"]
    R --> C{"compare(qN, N)"}
    D --> C
    C -- "identique" --> OK["✅"]
    C -- "différent" --> KO["❌ chercher la cause"]
```

<!-- prettier-ignore -->
> :warning: Les fichiers de référence ne doivent **jamais** être modifiés pour faire passer un test.
> Si une référence vous semble fausse, elle ne doit pas être modifiée manuellement. Une référence corrigée après coup ne prouve plus rien.
{:.block-warning}

# 1. Repartir d'une base propre

## 1.1 Récupérer le notebook de tests

Le notebook `non_regression.ipynb` a été ajouté au dépôt d'origine. Ouvrez la page de **votre** dépôt `sae-groupeXX` sur GitHub, cliquez sur `Sync fork`, puis sur `Update branch`

{% include figure.liquid loading="eager" path="assets/img/but/but3/nosql/cassandra/git-sync-fork.png" title="GitHub sync fork" class="img-fluid rounded z-depth-1 mx-auto d-block" %}

Puis, mettez à jour votre copie locale :

```bash
cd <chemin/vers/sae-groupeXX>
git pull
```

## 1.2 Relancer la migration

Avant de réécrire les requêtes, vérifiez que votre migration est **reproductible** :

1. Ouvrez `migration.ipynb` et choisissez `Kernel > Restart Kernel and Run All Cells`. Le notebook doit s'exécuter sans erreur jusqu'au bout.
2. Le tableau de volumétrie doit être entièrement à `True`, et les contrôles identiques dans les deux bases.

Si la migration échoue ou n'est plus reproductible, corrigez-la en priorité : les tests n'ont de sens que sur une base que l'on sait reconstruire.

# 2. La fonction de comparaison

Le notebook fournit la fonction `compare(result, number, sort_by=None)`. Elle compare le `DataFrame` `result` au fichier `references/q<number>.csv` et vérifie, dans l'ordre :

1. les **noms et l'ordre des colonnes** ;
2. le **nombre de lignes** ;
3. le **contenu**, ligne par ligne.

```python
q3 = ...                          # votre requête MongoDB, sous forme de DataFrame
results[3] = compare(q3, 3)
# ✅ q3 : X lignes identiques à la référence
```

Lorsque l'ordre des lignes n'est pas entièrement déterminé par la requête (deux artistes avec le même nombre de diffusions, par exemple), SQLite et MongoDB peuvent renvoyer les ex æquo dans un ordre différent. Passez alors dans `sort_by` les colonnes qui identifient une ligne, pour trier les deux tableaux de la même façon avant la comparaison :

```python
results[5] = compare(q5, 5, sort_by=["artist_id"])
```

<!-- prettier-ignore -->
> :bulb: N'utilisez `sort_by` que lorsque l'ordre est réellement indéterminé. Si la requête de la séance 1 précisait un ordre (`ORDER BY`), votre requête NoSQL doit le respecter.
{:.block-tip}

# 3. Réécrire les 13 requêtes

Dans la section 3 du notebook `non_regression.ipynb`, réécrivez chaque requête en NoSQL. Le résultat doit être un `DataFrame` avec **les mêmes colonnes, dans le même ordre** que la référence.

Vous pouvez utiliser `find` et `aggregate`, ainsi que `pandas` pour une **mise en forme** finale (réordonner les colonnes, pivoter un tableau croisé). En revanche, les filtres, regroupements et calculs doivent être faits par la base : c'est elle que l'on teste.

Voici, pour certaines requêtes, les points auxquels faire attention :

| Requête | Point d'attention                                                                                                                                                                                                                      |
| ------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1       | Comment reconnaître, avec votre modèle, un·e auditeur·ice sans demande ?                                                                                                                                                               |
| 3       | L'ordre des tranches horaires est un ordre **métier** (matin, après-midi, soirée, nuit), pas l'ordre alphabétique.                                                                                                                     |
| 4 et 5  | Les titres et les artistes **jamais diffusés** doivent apparaître, avec des valeurs à 0. Partir de la collection des diffusions ne suffit pas (`$lookup`, `$unionWith`...).                                                            |
| 5       | Le tri de la séance 1 laisse-t-il des ex æquo ?                                                                                                                                                                                        |
| 6 et 7  | La décennie se calcule à partir de la date de sortie de l'album (`$year`). Le tableau croisé peut être construit avec `pivot_table`, comme en séance 1. Si votre référence contient une colonne `decade`, comparez `q6.reset_index()`. |
| 8       | Une moyenne est un nombre à virgule : la comparaison tolère les infimes écarts d'arrondi.                                                                                                                                              |
| 9       | L'horodatage doit avoir exactement le même format que dans la référence.                                                                                                                                                               |
| 10      | « Tous les titres de l'album ont été diffusés » : que vaut cette condition pour un album **sans aucun titre** ? Votre requête doit donner le même résultat que la requête SQL.                                                         |
| 11 à 13 | Les classements et les épisodes sont-ils imbriqués dans votre modèle ? Pensez à `$unwind`.                                                                                                                                             |
| 13      | SQLite et MongoDB n'arrondissent pas toujours de la même façon : comparez `ROUND` et `$round` sur une valeur comme `12.25`.                                                                                                            |

## Interpréter un échec

Un ❌ n'est pas une faute : c'est une **information**. Lisez le message de `compare`, puis cherchez la cause avant de modifier quoi que ce soit.

| Symptôme                            | Causes possibles                                                                                                                                    |
| ----------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Colonnes différentes                | nom de colonne, ordre des colonnes, colonne en trop (`_id`)                                                                                         |
| Nombre de lignes différent          | lignes perdues pendant la migration (identifiant non unique), lignes sans correspondance oubliées (l'équivalent d'un `LEFT JOIN`), filtre différent |
| Valeurs décalées de quelques unités | double comptage après un `$unwind`, comptage de valeurs distinctes oublié, condition sur un booléen ou une date mal convertie                       |
| Mêmes valeurs, dans un autre ordre  | tri incomplet, ex æquo, ordre métier                                                                                                                |
| Écart à la dernière décimale        | arrondi, division entière                                                                                                                           |
| `NaN` au lieu de `0`                | valeur absente non remplacée (`$ifNull`)                                                                                                            |

Pour chaque écart, décidez s'il vient :

- de la **requête NoSQL** : corrigez-la ;
- de la **migration** : corrigez le script, relancez toute la migration, puis **tous** les tests ;
- de la **référence** elle-même (ordre indéterminé, choix discutable à la séance 1) : expliquez-le, sans modifier le fichier.

# 4. Prouver que les tests sont utiles

Un test qui ne peut pas échouer ne prouve rien. Pour montrer que vos tests détectent une migration défaillante, simulez l'un des problèmes de la radio : **une diffusion perdue** lors d'un plantage.

Travaillez dans la section 4 du notebook.

1. Supprimez une diffusion de MongoDB, en conservant le document supprimé dans une variable.
2. Relancez les 13 comparaisons. Lesquelles échouent ? Lesquelles réussissent quand même ?
3. Remettez la diffusion en place, et vérifiez que toutes les comparaisons réussissent de nouveau.
4. Recommencez avec une autre erreur de migration, au choix : un titre dont le booléen `explicit` a été inversé, une date de sortie d'album décalée d'un an, un épisode de podcast supprimé...
5. Certaines erreurs ne sont détectées par **aucune** des 13 requêtes. Donnez-en un exemple. Quel test faudrait-il ajouter pour les détecter ?

# 5. Pour aller plus loin : mesurer

La directrice se plaignait de la **lenteur** des requêtes de programmation musicale.
Dans la section 5 du notebook, mesurez avec `time.perf_counter()` le temps de quelques requêtes (par exemple la déclaration aux sociétés de droits) dans SQLite et dans MongoDB.

Interprétez les résultats avec prudence. Qu'est-ce qui, dans votre modèle, rend les requêtes plus simples ou plus rapides ? Qu'est-ce qui les rend plus coûteuses ?

# Versionnage et rendu

```bash
git status
git add migration.ipynb non_regression.ipynb
git commit -m 'Tests de non-régression'
git push
```

Avant de rendre, vérifiez que les deux notebooks s'exécutent de bout en bout (`Kernel > Restart Kernel and Run All Cells`), d'abord `migration.ipynb`, puis `non_regression.ipynb`, et relisez la liste de contrôle de la page [Livrables attendus]({{ '/formations/but/but3/sae/livrables/' | relative_url }}).

# À l'issue de la séance

:tada: Vous devriez disposer :

- [ ] des 13 requêtes réécrites en NoSQL, chacune comparée à sa référence ;
- [ ] d'un tableau récapitulatif des tests, avec une explication pour chaque écart ;
- [ ] d'au moins une erreur de migration simulée, détectée par vos tests ;
- [ ] de deux notebooks, `migration.ipynb` et `non_regression.ipynb`, qui s'exécutent du début à la fin.
