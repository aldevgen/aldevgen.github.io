---
layout: page
type: formation
title: Séances 2 et 3
description: Migration de la base de données
category: BUT 3 - SAÉ migration vers NoSQL
visible: true
img: /assets/img/but/but3/sae/familles-nosql.png
tabs: true
mermaid:
  enabled: true
  zoomable: true
---

{% include sae/migration.md %}

# 3. Préparer l'environnement

## 3.1 Récupérer le notebook de migration

Un notebook `migration.ipynb` a été ajouté au dépôt d'origine.

Pour cela, ouvrer GitHub à la page de **votre** dépôt `sae-groupeXX` sur GitHub, cliquez sur `Sync fork`, puis sur `Update branch`.
Cela met à jour votre fork avec les dernières modifications du dépôt original.

{% include figure.liquid loading="eager" path="assets/img/but/but3/nosql/cassandra/git-sync-fork.png" title="GitHub sync fork" class="img-fluid rounded z-depth-1 mx-auto d-block" %}

Ensuite, dans votre terminal Git Bash, mettez ensuite à jour votre copie locale :

```bash
cd <chemin/vers/sae-groupeXX>
git pull
```

Le notebook contient :

- la connexion aux deux bases ;
- des **fonctions utilitaires** fournies (`read_table`, `to_date`, `to_bool`, `insert_documents`) ;
- les sections à compléter : modèle cible (section 2), migration (section 3) et contrôles de volumétrie (section 4).

## 3.2 Se connecter à MongoDB

Utilisez le cluster MongoDB Atlas créé lors du TP1.
Selon votre modèle, les données de la radio occupent de l'ordre de 100 Mo : elles tiennent dans l'offre gratuite (512 Mo), à condition de supprimer les collections des restaurants dont vous n'avez plus besoin.

Exécutez les premières cellules du notebook : le message `Connexion à MongoDB réussie` doit s'afficher.

# 4. Écrire le script de migration

Le script de migration est le notebook `migration.ipynb` : vous allez le compléter, pas créer un fichier séparé.
Pour chaque collection de votre modèle, vous allez préparer les données à partir des tables SQLite, puis les insérer dans MongoDB.

## L'algorithme

Suivez ces quatre étapes dans le notebook :

```mermaid
flowchart LR
    A["Lire les tables<br/>SQLite"] --> B["Construire des<br/>dictionnaires de recherche"]
    B --> C["Construire les<br/>documents"]
    C --> D["Insérer par lots<br/>et créer les index"]
```

1. **Lire les tables source.** Cette étape est déjà faite dans le notebook avec `read_table` : chaque table SQLite est chargée une seule fois sous forme de liste de dictionnaires. Réutilisez ces listes pour construire toutes vos collections.
2. **Préparer les liens entre les données.** Construisez des dictionnaires de recherche pour retrouver rapidement une ligne par son identifiant.
3. **Construire les documents.** Pour chaque collection de votre modèle, parcourez la table ou les tables source correspondantes. Assemblez les informations nécessaires en utilisant les dictionnaires de recherche, puis convertissez les valeurs au bon type (`to_date`, `to_bool`, `json.loads`). Le résultat de cette étape est une liste de documents prête à être insérée.
4. **Insérer les documents.** Appelez `insert_documents` avec la collection cible et la liste préparée. Cette fonction vide la collection avant l'insertion : vous pouvez donc relancer la migration sans créer de doublons.

Répétez les étapes 3 et 4 pour chaque collection de votre modèle.

<!-- prettier-ignore -->
> :warning: N'exécutez **pas** de requête SQLite à l'intérieur d'une boucle sur les diffusions : 200 000 requêtes prendraient plusieurs minutes, là où les dictionnaires de recherche prennent moins d'une seconde.
{:.block-warning}

# 5. Premiers contrôles : la volumétrie

Avant même de réécrire les requêtes, une première vérification s'impose : **chaque ligne** de chaque table SQLite doit se retrouver dans MongoDB, sous forme de document ou d'élément d'un tableau imbriqué.

1. Dans la section 4 du notebook, complétez le dictionnaire `obtained` : pour chaque table SQLite, le nombre de documents de la collection correspondante, ou la **somme des tailles** du tableau imbriqué correspondant (opérateurs `$size` et `$sum`).
2. Toutes les lignes du tableau doivent afficher `True`. Si ce n'est pas le cas, trouvez quelles lignes ont été perdues, et pourquoi.
3. Le nombre de lignes ne suffit pas : une valeur peut avoir été mal convertie. Calculez aussi quelques **sommes de contrôle** dans les deux bases : audience totale des diffusions, durée totale diffusée, nombre de titres explicites, durée totale des épisodes de podcasts.

<!-- prettier-ignore -->
> :bulb: Ces contrôles ne remplacent pas les 13 requêtes de la séance 3 : ils vérifient que rien n'a été **perdu**, pas que la base répond aux **mêmes questions**.
{:.block-tip}

# Versionnage

À la fin de la séance, versionnez votre travail :

```bash
git status
git add migration.ipynb
git commit -m 'Migration vers MongoDB'
git push
```

# À l'issue de la séance

:rocket: Vous devriez disposer :

- [ ] d'une grille de comparaison des familles NoSQL et d'un choix justifié ;
- [ ] d'un modèle décrit dans le notebook, avec un exemple de document par collection ;
- [ ] d'un script de migration qui s'exécute du début à la fin et peut être relancé ;
- [ ] d'un tableau de volumétrie entièrement à `True` et de sommes de contrôle identiques.

Pendant la séance d'autonomie, terminez la migration si nécessaire.
En séance 3, nous allons réécrire les 13 requêtes en NoSQL et prouver, grâce aux références de la séance 1, que la migration est réussie.
