// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-formations",
          title: "Formations",
          description: "Ressources pédagogiques pour les étudiant·es du BUT Science des Données (IUT de Paris - Rives de Seine) et les auditeurices du certificat CS103 Intelligence Artificielle en Santé (Cnam)",
          section: "Navigation",
          handler: () => {
            window.location.href = "/formations/";
          },
        },{id: "formations-ide",
          title: 'IDE',
          description: "Installation de PyCharm et configuration de l&#39;IDE",
          section: "Formations",handler: () => {
              window.location.href = "/formations/but/but2/poo/installation/";
            },},{id: "formations-tp1",
          title: 'TP1',
          description: "Fondamentaux de la Programmation Orientée Objet",
          section: "Formations",handler: () => {
              window.location.href = "/formations/but/but2/poo/introduction/";
            },},{id: "formations-tp2",
          title: 'TP2',
          description: "Utilisation des méthodes spéciales et des décorateurs en Python.",
          section: "Formations",handler: () => {
              window.location.href = "/formations/but/but2/poo/decorateurs/";
            },},{id: "formations-tp3",
          title: 'TP3',
          description: "Relations entre objets (héritage, composition, agrégation).",
          section: "Formations",handler: () => {
              window.location.href = "/formations/but/but2/poo/relations/";
            },},{id: "formations-tp4",
          title: 'TP4',
          description: "Gestion des exceptions et création de tests",
          section: "Formations",handler: () => {
              window.location.href = "/formations/but/but2/poo/exceptions/";
            },},{id: "formations-tp5",
          title: 'TP5',
          description: "Révisions sur les notions de base de la programmation orientée objet",
          section: "Formations",handler: () => {
              window.location.href = "/formations/but/but2/poo/revisions/";
            },},{id: "formations-tp6",
          title: 'TP6',
          description: "TP noté",
          section: "Formations",handler: () => {
              window.location.href = "/formations/but/but2/poo/examen-fa/";
            },},{id: "formations-tp6",
          title: 'TP6',
          description: "TP noté",
          section: "Formations",handler: () => {
              window.location.href = "/formations/but/but2/poo/examen-fi/";
            },},{id: "formations-tp1",
          title: 'TP1',
          description: "Requêtage et agrégation avec MongoDB",
          section: "Formations",handler: () => {
              window.location.href = "/formations/but/but3/nosql/mongodb/";
            },},{id: "formations-tp2",
          title: 'TP2',
          description: "Modéliser les données et écrire des requêtes CQL avec Apache Cassandra",
          section: "Formations",handler: () => {
              window.location.href = "/formations/but/but3/nosql/cassandra/";
            },},{id: "formations-tp3",
          title: 'TP3',
          description: "Modélisation de graphs avec Neo4j",
          section: "Formations",handler: () => {
              window.location.href = "/formations/but/but3/nosql/neo4j/";
            },},{id: "formations-tp4",
          title: 'TP4',
          description: "Gestion du cache avec Redis",
          section: "Formations",handler: () => {
              window.location.href = "/formations/but/but3/nosql/redis/";
            },},{id: "formations-tp5",
          title: 'TP5',
          description: "Mini-projet",
          section: "Formations",handler: () => {
              window.location.href = "/formations/but/but3/nosql/mini-projet/";
            },},{id: "formations-tp6",
          title: 'TP6',
          description: "TP noté",
          section: "Formations",handler: () => {
              window.location.href = "/formations/but/but3/nosql/exam/";
            },},{id: "formations-livrables-attendus",
          title: 'Livrables attendus',
          description: "Consignes de l&#39;oral et du code à rendre",
          section: "Formations",handler: () => {
              window.location.href = "/formations/but/but3/sae/livrables/";
            },},{id: "formations-planning",
          title: 'Planning',
          description: "Organisation des séances",
          section: "Formations",handler: () => {
              window.location.href = "/formations/but/but3/sae/planning/";
            },},{id: "formations-séance-1",
          title: 'Séance 1',
          description: "Découverte et requêtage des données",
          section: "Formations",handler: () => {
              window.location.href = "/formations/but/but3/sae/queries/";
            },},{id: "formations-séance-2",
          title: 'Séance 2',
          description: "Migration de la base de données",
          section: "Formations",handler: () => {
              window.location.href = "/formations/but/but3/sae/migration/";
            },},{id: "formations-séances-2-et-3",
          title: 'Séances 2 et 3',
          description: "Migration de la base de données",
          section: "Formations",handler: () => {
              window.location.href = "/formations/but/but3/sae/migration-document/";
            },},{id: "formations-séance-4",
          title: 'Séance 4',
          description: "Tests de non-régression",
          section: "Formations",handler: () => {
              window.location.href = "/formations/but/but3/sae/test-non-regression/";
            },},{id: "formations-tp1",
          title: 'TP1',
          description: "Introduction à MongoDB",
          section: "Formations",handler: () => {
              window.location.href = "/formations/cnam/cs103/mongodb/";
            },},{id: "formations-tp2",
          title: 'TP2',
          description: "Introduction à Apache Cassandra et au langage de requête CQL",
          section: "Formations",handler: () => {
              window.location.href = "/formations/cnam/cs103/apache-cassandra/";
            },},{id: "formations-dm",
          title: 'DM',
          description: "Devoir Maison sur MongoDB et Apache Cassandra",
          section: "Formations",handler: () => {
              window.location.href = "/formations/cnam/cs103/devoir-maison/";
            },},{id: "formations-introduction-à-git",
          title: 'Introduction à Git',
          description: "Comprendre le versionnage et les concepts fondamentaux de Git et GitHub",
          section: "Formations",handler: () => {
              window.location.href = "/formations/git/introduction/";
            },},{id: "formations-premiers-pas-avec-git",
          title: 'Premiers pas avec Git',
          description: "Configuration de Git et création d&#39;un dépôt sur GitHub",
          section: "Formations",handler: () => {
              window.location.href = "/formations/git/premiers-pas/";
            },},{id: "formations-cycle-des-commits",
          title: 'Cycle des commits',
          description: "Enregistrer, inspecter et documenter les changements avec Git",
          section: "Formations",handler: () => {
              window.location.href = "/formations/git/updates/";
            },},{id: "formations-création-de-branches",
          title: 'Création de branches',
          description: "Travailler en parallèle et tester plusieurs scénarios avec les branches Git",
          section: "Formations",handler: () => {
              window.location.href = "/formations/git/branches/";
            },},{id: "formations-pull-requests",
          title: 'Pull Requests',
          description: "Proposer et fusionner des changements avec une Pull Request",
          section: "Formations",handler: () => {
              window.location.href = "/formations/git/pull-requests/";
            },},{id: "formations-gérer-un-dépôt-distant",
          title: 'Gérer un dépôt distant',
          description: "Synchroniser un dépôt local avec GitHub ou GitLab",
          section: "Formations",handler: () => {
              window.location.href = "/formations/git/repo-management/";
            },},{id: "formations-collaboration-sur-un-repo",
          title: 'Collaboration sur un repo',
          description: "Utiliser GitHub ou GitLab pour collaborer sur un projet",
          section: "Formations",handler: () => {
              window.location.href = "/formations/git/software-forge/";
            },},{id: "formations-flux-de-travail",
          title: 'Flux de travail',
          description: "(optionnel) Organiser son travail avec les branches et les merge requests",
          section: "Formations",handler: () => {
              window.location.href = "/formations/git/workflows/";
            },},{id: "formations-github-ci",
          title: 'GitHub CI',
          description: "(optionnel) Automatiser les tests d&#39;un projet avec GitHub Actions",
          section: "Formations",handler: () => {
              window.location.href = "/formations/git/github-ci/";
            },},{id: "formations-installation-de-git-bash",
          title: 'Installation de Git Bash',
          description: "Pré-requis pour Windows",
          section: "Formations",handler: () => {
              window.location.href = "/formations/prerequis/git-bash/";
            },},{id: "formations-installation-de-pycharm",
          title: 'Installation de PyCharm',
          description: "Installation de l&#39;IDE PyCharm pour le développement Python",
          section: "Formations",handler: () => {
              window.location.href = "/formations/prerequis/pycharm/";
            },},{id: "formations-terminal",
          title: 'Terminal',
          description: "Commandes de base du terminal",
          section: "Formations",handler: () => {
              window.location.href = "/formations/prerequis/terminal/";
            },},{id: "formations-docker",
          title: 'Docker',
          description: "Conteneurisation avec Docker",
          section: "Formations",handler: () => {
              window.location.href = "/formations/prerequis/docker/";
            },},{id: "formations-notebooks-en-python",
          title: 'Notebooks en Python',
          description: "Introduction à Jupyter et marimo",
          section: "Formations",handler: () => {
              window.location.href = "/formations/prerequis/notebooks/";
            },},{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
