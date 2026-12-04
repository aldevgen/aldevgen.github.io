# Migration de la base de données

<!-- prettier-ignore -->
> :exclamation: **Intelligence artificielle interdite.** Il est strictement interdit de transmettre
> tout ou partie de ce support (questions, scripts, captures d'écran) à une IA générative (ChatGPT,
> Claude, Gemini, Copilot, Mistral, etc.).
{:.block-danger}

<!-- prettier-ignore -->
> **En bref.** Vous disposez des résultats de référence des 13 requêtes. Il s'agit maintenant de choisir la base NoSQL de Radio Kiosque, de concevoir la structure de ses données, puis d'écrire le script Python qui y transfère tout le contenu de `RadioKiosque.sqlite`, sans rien perdre.
{:.block-example }

À la fin de cette séance, vous devez avoir :

- choisi et justifié le **type de base NoSQL** retenu ;
- décrit votre **modèle cible** : l'organisation des données, leurs liens et des exemples représentatifs ;
- écrit et exécuté le **script de migration** ;
- vérifié par des **contrôles de volumétrie** qu'aucune ligne n'a été perdue.

Cette séance correspond aux étapes 2 et 3 de la méthodologie :

```mermaid
flowchart LR
    E1["1. Requêtes SQL<br/>(séance 1)"] --> R[("references/<br/>q1.csv ... q13.csv")]
    E2["2. Modèle cible"] --> E3["3. Script de migration"]
    E3 --> N[("Base NoSQL")]
    N --> E4["4. Requêtes NoSQL<br/>(séance 3)"]
    R --> C{"Comparaison"}
    E4 --> C
    style E2 stroke-width:3px
    style E3 stroke-width:3px
```

<!-- prettier-ignore -->
> :warning: Avant de commencer, vérifiez que votre dépôt contient bien le dossier `references` avec les fichiers `q1.csv` à `q13.csv`. Ces fichiers ne doivent **plus être modifiés** : ils sont la mémoire de ce que contenait la base avant la migration.
{:.block-warning}

# 1. Choisir le type de base NoSQL

Vous avez étudié quatre familles de bases NoSQL : orientée documents, en colonnes, en graphe et clé-valeur. Chacune répond bien à certains besoins et mal à d'autres.

Relisez les 13 requêtes de la séance 1 et les contraintes métier de la radio, puis remplissez la grille suivante, avec `+`, `-` ou `~` et une courte justification pour chaque case :

| Critère                                                                | Documents | Colonnes | Graphe | Clé-valeur |
| ---------------------------------------------------------------------- | --------- | -------- | ------ | ---------- |
| Regroupements et agrégations variés sur les diffusions                 |           |          |        |            |
| Facilité d'adaptation à de nouveaux besoins de requêtes                |           |          |        |            |
| Relation N-N entre titres et artistes                                  |           |          |        |            |
| Structure des données de podcasts                                      |           |          |        |            |
| Volume des diffusions (200 000 aujourd'hui, plusieurs millions demain) |           |          |        |            |
| Gestion des contraintes métier [^1]                                    |           |          |        |            |

[^1]: Contrôle de la protection du jeune public, quota de nouveautés, déclaration aux sociétés de droits

---

Répondez ensuite aux questions suivantes :

1. Quelle famille retenez-vous ? Quelles sont ses **limites** pour Radio Kiosque ?
2. Une famille écartée pourrait-elle tout de même être utile à la radio, **en complément** ? Pour quel besoin ?

# 2. Concevoir le modèle cible

Une base relationnelle organise généralement les données en tables et reconstitue l'information au moment de la requête. Selon la famille retenue, les données et leurs liens peuvent être organisés différemment. Concevez votre modèle en fonction des requêtes et des contraintes métier, en justifiant vos choix.

Pour chaque requête de la séance 1, notez :

| Requête | Tables SQLite traversées        | Structures mobilisées dans le modèle cible | Informations nécessaires |
| ------- | ------------------------------- | ------------------------------------------ | ------------------------ |
| 1       | `Listeners`, `Requests`         |                                            |                          |
| 2       | `Broadcasts`, `Shows`, `Tracks` |                                            |                          |
| ...     |                                 |                                            |                          |
| 13      |                                 |                                            |                          |

Repérez les données et les liens nécessaires pour répondre à chaque requête. Identifiez les éléments communs entre requêtes et utilisez-les pour construire votre modèle cible.

<!-- prettier-ignore -->
> :raising_hand: **Point de passage.** Faites valider votre modèle avec moi avant d'écrire le script de migration. Un modèle mal adapté aux requêtes se paie au moment de les réécrire, en séance 3.
{:.block-example}
