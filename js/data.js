/* ------------------------------------------------------------------
   Projets du portfolio. TOUT EST DU CONTENU D'EXEMPLE : remplace les
   textes, tags et liens par les tiens. Pour ajouter un projet, copie
   un bloc { ... } dans la bonne catégorie.

   Roblox : ajoute  icon: "img/roblox/nom-du-jeu.png"  à un projet pour
   afficher l'icône du jeu (dépose l'image dans le dossier img/roblox/).
   Sans icon, une carte colorée avec le titre est affichée.
   gameLink: "https://www.roblox.com/games/..." = lien du bouton « Voir le jeu »
   dans la fenêtre de détail. Vide ("") = pas de bouton.
   company: "Boilr" = jeu réalisé pour cette entreprise (son logo, pris dans
   profile.experiences, s'affiche en haut à droite de l'icône). Vide = projet perso.

   Web : chaque projet est un onglet de navigateur. Ajoute  image: "img/web/nom.png"
   (capture d'écran) pour l'afficher à droite du texte.

   Expériences (page d'accueil) : ajoute  logo: "img/logos/nom.png"  pour
   afficher le logo de l'entreprise ; sinon une icône générique est utilisée.

   Minecraft : chaque projet s'affiche dans une case de la grille. Ajoute
   icon: "img/minecraft/nom.png" (image) ; sinon l'emoji  emoji: "💰"  est utilisé.
   ------------------------------------------------------------------ */
window.PORTFOLIO = {
  /* Page d'accueil — contenu d'exemple à remplacer par le tien. */
  profile: {
    /* Formations : short = libellé court sur la page d'accueil,
       status = pastille (« Diplôme obtenu », « En cours »), obtained: true = pastille verte.
       Expériences : la PREMIÈRE est mise en avant (grand bloc « Dernière expérience »). */
    formations: [
      {
        title: "ENSIIE",
        short: "Cycle ingénieur informatique",
        status: "En cours",
        degree: "Cycle ingénieur en alternance — Informatique",
        period: "2026 – 2029",
        details: ["École nationale supérieure d'informatique pour l'industrie et l'entreprise.", "Génie logiciel, algorithmique, bases de données, systèmes et réseaux."]
      },
      {
        title: "IUT d'Orsay",
        short: "BUT Informatique",
        status: "Diplôme obtenu", obtained: true,
        degree: "Bachelor universitaire de technologie — IUT d'Orsay",
        period: "2023 – 2026",
        details: ["Dernière année effectuée en alternance.", "Développement d'applications, bases de données, gestion de projet et travail en équipe."]
      }
    ],
    experiences: [
      {
        company: "Boilr", contract: "Alternance", logo: "img/logos/boilr.png", role: "Développeur logiciel", period: "2025 – aujourd'hui", tags: ["Roblox", "TypeScript"],
        details: ["Développement fullstack de jeux multijoueurs en TypeScript : conception de systèmes de gameplay, interfaces réactives, synchronisation réseau, sécurité et maintenance de produits en production (Live Ops).", "Intégration d'outils IA pour accélérer le développement."],
        highlights: [],
        /* Lettre de recommandation : l'extrait s'affiche sur la page d'accueil,
           le texte complet (text) ou le PDF (file) dans la fenêtre de détail. */
        recommendation: {
          excerpt: "Aujourd'hui, Tanguy est capable de développer par lui-même toute la partie technique d'un jeu. J'ai une confiance totale en lui.",
          author: "Paul Jonquet",
          authorRole: "CTO de Boilr",
          text: [
            "Madame, Monsieur,",
            "En tant que CTO de Boilr, société qui développe des jeux pour la plateforme Roblox, je recommande Tanguy COMENT sans réserve à toute entreprise qui cherche un développeur en alternance. Il est en alternance à mes côtés depuis août 2025.",
            "Tanguy assure avec moi toute la partie technique de l'entreprise. Développeur fullstack, il intervient sur toutes les couches des produits, côté client comme côté serveur.",
            "Il connaissait déjà Roblox en arrivant. Depuis, il a gagné en maîtrise du code, il travaille de mieux en mieux en équipe, et je lui ai confié des sujets de plus en plus gros. Aujourd'hui, Tanguy est capable de développer par lui-même toute la partie technique d'un jeu. J'ai une confiance totale en lui.",
            "Il a beaucoup contribué au socle de code réutilisable de Boilr, sur lequel démarre chaque nouveau projet, et au choix des frameworks qui le composent. Grâce à ce travail, un jeu complet se livrait en trois semaines, et encore moins depuis que l'équipe développe avec l'IA.",
            "On lui doit notamment un système d'interfaces en React, fait de components et de hooks, qui sert à construire les interfaces de tous les jeux. Il a aussi développé des systèmes de jeu complets, comme la gestion des compagnons qui suivent le joueur. Au quotidien, il développe en TypeScript avec Roblox-ts et Rojo, versionne son code avec Git et sait travailler avec Claude Code.",
            "Tanguy travaille aussi très bien avec des profils non techniques. Il échange tous les jours avec le game designer et la personne responsable de la partie artistique. Il est sérieux, toujours présent, toujours à l'heure, et partant pour chaque nouveau défi.",
            "Tanguy cherche une nouvelle alternance parce que Boilr est en cours de dissolution. Cela n'a aucun lien avec son travail. Je l'aurais gardé dans l'équipe si l'activité avait continué."
          ],
          file: ""
        }
      },
      {
        company: "Intergate", contract: "Stage", logo: "img/logos/intergate.png", role: "Développeur", period: "04/2025 - 07/2025", tags: ["Laravel", "SQL"],
        details: ["Développement full-stack d’un progiciel métier sous Laravel et MySQL : gestion des rôles et permissions, systèmes de notifications et tableaux de bord dynamiques."],
        highlights: []
      },
      {
        company: "ETS EB", contract: "Stage", role: "Stagiaire développeur", period: "2022", tags: ["PHP"],
        details: ["Développement d'un site web complet pour une entreprise locale, incluant un formulaire de contact et plusieurs pages statiques."],
        highlights: []
      },
      {
        company: "Oukko", contract: "Stage", logo: "img/logos/oukko.png", role: "Stagiaire développeur", period: "2021", tags: ["HTML", "CSS"],
        details: ["Développement de modules génériques responsives pour le CMS Oukko"],
        highlights: []
      }
    ]
  },

  projects: {
    roblox: [
      {
        title: "Coin Flip Simulator",
        company: "Boilr",
        icon: "img/roblox/coin-flip-simulator.png",
        year: "03/2026 – 05/2026",
        short: "Achetez des pièces magiques qui vous rapportent à chaque « pile », et obtenez des animaux mythiques pour lancer toujours plus de pièces !",
        tags: ["roblox-ts"],
        details: ["J'ai principalement développé :"],
        highlights: ["Un système d'animaux asynchrone", "L'ouverture d'œufs", "Un framework d'animations UI réutilisable", "La séquence de rebirth"],
        gameLink: ""
      },
      {
        title: "Farm an Island",
        company: "Boilr",
        icon: "img/roblox/farm-an-island.png",
        year: "06/2026 – 08/2026",
        short: "Bâtissez la meilleure ferme possible : actionnez le levier, achetez des graines toujours plus rares et laissez vos poulets automatiser la production.",
        tags: ["roblox-ts"],
        details: ["J'ai principalement développé :"],
        highlights: ["Les poulets qui automatisent la récolte (IA simple)", "La cinématique de fusion de graines", "Le système de pêche (contenu end game)", "Le système de quêtes"],
        gameLink: ""
      },
      {
        title: "My Brainrot Card Collection",
        company: "Boilr",
        icon: "img/roblox/my-brainrot-card-collection.png",
        year: "12/2025 – 01/2026",
        short: "Ouvrez des boosters de cartes brainrots et complétez votre collection avec les cartes les plus rares !",
        tags: ["roblox-ts"],
        details: ["J'ai principalement développé :"],
        highlights: ["Le tapis roulant de boosters", "L'ouverture d'un booster"],
        gameLink: ""
      },
      {
        title: "Open Fast Food Order",
        company: "Boilr",
        icon: "img/roblox/open-fast-food-order.png",
        year: "05/2026 – 06/2026",
        short: "Ouvrez votre propre fast-food et proposez à la carte tous les plats emblématiques des grandes chaînes !",
        tags: ["roblox-ts"],
        details: ["J'ai principalement développé :"],
        highlights: ["L'ouverture des sacs de fast-food", "La carte interactive du restaurant", "Le Food Contest (combat automatique joueur contre IA)"],
        gameLink: ""
      },
      {
        title: "Surf to Save Brainrots",
        company: "Boilr",
        icon: "img/roblox/surf-to-save-brainrots.png",
        year: "02/2026 – 03/2026",
        short: "Surfez sur les vagues les plus hautes possible et partez sauver des brainrots au large.",
        tags: ["roblox-ts"],
        details: ["J'ai principalement développé :"],
        highlights: ["Le positionnement du joueur sur la vague", "La gestion des brainrots dans une fausse eau"],
        gameLink: ""
      },
      {
        title: "Win or Lose Brainrots",
        company: "Boilr",
        icon: "img/roblox/win-or-lose-brainrots.png",
        year: "11/2025 – 02/2026",
        short: "Jouez au memory pour remporter des brainrots… mais tombez sur une bombe et vous perdez tout !",
        tags: ["roblox-ts"],
        details: ["J'ai principalement développé :"],
        highlights: ["Le jeu de cartes (memory)", "L'achat et l'ouverture de boosters", "Les événements « admin abuse »"],
        gameLink: ""
      },
      {
        title: "Arena Tactics",
        company: "Boilr",
        icon: "img/roblox/arena-tactics.png",
        year: "09/2025 – 10/2025",
        short: "Invoquez des monstres pour défendre votre nexus et partez à l'assaut de celui des autres joueurs !",
        tags: ["roblox-ts"],
        details: ["Projet rejoint en phase de finalisation : ajout de fonctionnalités, polish général et correction de bugs avant la sortie."],
        highlights: ["Ciblage d'un ennemi précis par les unités", "Polish général du gameplay", "Correction de bugs"],
        gameLink: ""
      },
      {
        title: "Army Factory",
        company: "Boilr",
        icon: "img/roblox/army-factory.png",
        year: "10/2025 – 12/2025",
        short: "Construisez votre usine à soldats et éliminez les vagues de monstres le plus vite possible !",
        tags: ["roblox-ts"],
        details: ["J'ai principalement travaillé sur les systèmes cœur du jeu :"],
        highlights: ["Système de placement des machines", "Gestion des PNJ (soldats)", "Gestion des ennemis"],
        gameLink: ""
      },
      {
        title: "My Food Delivery Tycoon",
        company: "Boilr",
        icon: "img/roblox/my-food-delivery-tycoon.png",
        year: "",
        short: "Lancez votre propre entreprise de livraison de fast-food ! Achetez des kiosques, fusionnez-les pour augmenter leur valeur et découvrir de nouveaux plats, puis faites-les livrer par des livreurs toujours plus loufoques !",
        tags: ["roblox-ts"],
        details: ["J'ai principalement développé :"],
        highlights: ["La boucle de livraison", "La gestion des plats avec une réplication headless"],
        gameLink: ""
      },
      {
        title: "+1 Destruction Rock",
        company: "Boilr",
        icon: "img/roblox/destruction-rock.png",
        year: "09/2026 – 10/2026",
        short: "Lancez votre rocher, dévalez la pente et détruisez tout sur votre passage ! Entraînez-vous pour venir à bout de bâtiments toujours plus imposants.",
        tags: ["roblox-ts"],
        details: ["J'ai principalement développé :"],
        highlights: ["Le système d'entraînement", "Les animaux de compagnie (IA qui suit le joueur)", "Le déplacement du rocher le long de la pente", "La destruction des objets"],
        gameLink: ""
      },
      {
        title: "Steal Treasure From Sinking Ship",
        company: "Boilr",
        icon: "img/roblox/steal-treasure-from-sinking-ship.png",
        year: "08/2026 – 09/2026",
        short: "Un navire rempli de trésors s'est échoué au large : récupérez les coffres sur la plage et ouvrez-les, mais gare au kraken qui attaque dès que vous en portez un !",
        tags: ["roblox-ts"],
        details: ["J'ai principalement développé :"],
        highlights: ["L'ouverture des coffres", "Le système d'entraînement", "Le nettoyage des objets"],
        gameLink: ""
      },
      {
        title: "My Fish Farm",
        company: "", // projet perso
        icon: "img/roblox/my-fish-farm.png",
        year: "12/2025 – 04/2026",
        short: "Collectez des œufs de poisson, faites-les éclore et vendez la production de votre ferme pour acheter des œufs toujours plus rares, renfermant des poissons de plus en plus mythiques.",
        tags: ["roblox-ts"],
        details: ["J'ai géré seul l'ensemble de la partie technique. Ce projet m'a permis de construire ma propre base de code, que j'utilise encore aujourd'hui.", "Toutes les fonctionnalités ont été terminées et des tests privés ont été menés avec un public restreint, mais le jeu n'est finalement jamais sorti au grand public."],
        highlights: [],
        gameLink: ""
      },
      {
        title: "Build a Giant Tower",
        company: "", // projet perso
        icon: "img/roblox/build-a-giant-tower.png",
        year: "07/2026 – 10/2026",
        short: "Construisez la tour la plus haute possible : chaque étage rapporte de l'argent chaque seconde, de quoi acheter des éléments de tour toujours meilleurs.",
        tags: ["roblox-ts"],
        details: ["Premier projet que j'ai piloté entièrement seul, de bout en bout."],
        highlights: ["Toute la partie technique", "Le game design", "L'organisation : recrutement, validation des livrables, suivi et relances"],
        gameLink: ""
      },
      {
        title: "Wizard Rush",
        company: "", // projet perso
        icon: "img/roblox/wizard-rush.png",
        year: "07/2025 – 11/2025",
        short: "Inspiré d'Overcooked : incarnez un sorcier qui doit préparer les recettes de ses clients au plus vite. Trois clients mécontents et c'est perdu ! Améliorez vos machines au fil des parties pour tenir le plus longtemps possible.",
        tags: ["roblox-ts"],
        details: ["Projet mené en duo avec le développeur rencontré sur Office Game. C'est le premier qui m'a demandé de vraies compétences organisationnelles."],
        highlights: ["Recrutement de talents", "Validation des livrables", "Gestion globale du projet"],
        gameLink: ""
      },
      {
        title: "RbxTS Template",
        gameLabel: "Voir le projet", // texte du bouton (par défaut « Voir le jeu »)
        company: "", // projet perso
        icon: "img/roblox/rbxts-template.png",
        year: "Depuis 12/2025",
        short: "Un template de code basé sur roblox-ts, Flamework et React, conçu pour accélérer le lancement de nouveaux projets.",
        tags: ["roblox-ts", "Flamework", "React"],
        details: ["Né pendant le développement de My Fish Farm, ce template s'enrichit depuis à chaque projet : nouveaux utilitaires et leçons tirées de chaque jeu."],
        highlights: [],
        gameLink: ""
      },
      {
        title: "Office Game",
        company: "", // projet perso
        icon: "img/roblox/office-game.png",
        year: "12/2024 – 07/2025",
        short: "Inspiré de « Dale & Dawson » : dans une entreprise de bureautique, des traîtres cherchent à saboter le travail sans se faire démasquer, tandis que les autres employés tentent de les identifier et de les faire renvoyer.",
        tags: ["roblox-ts"],
        details: ["Embarqué dans le projet par un ami, ce fut ma première expérience avec une organisation « professionnelle » : réunions hebdomadaires pour présenter l'avancement, deadlines et objectifs concrets.", "Le jeu n'a jamais été rendu public."],
        highlights: [],
        gameLink: ""
      }
    ],
    minecraft: [
      {
        title: "Vyrhaa OneBlock",
        emoji: "🏝️",
        year: "04/2023 – 04/2024",
        short: "Plugin complet pour le mode de jeu OneBlock : création d'île, améliorations et sauvegarde en base MySQL.",
        tags: ["Java", "Plugin", "MySQL"],
        details: [
          "Un plugin qui reprend toutes les fonctionnalités de base du mode de jeu OneBlock : création d'île, améliorations d'île, le tout sauvegardé dans une base de données MySQL.",
          "Développé pour un projet indépendant de serveur Minecraft, qui n'a finalement jamais vu le jour."
        ],
        highlights: ["Création et gestion d'îles", "Améliorations d'île", "Sauvegarde en base MySQL"],
        links: []
      },
      {
        title: "DeathKeeper",
        emoji: "⛏️",
        year: "01/2023 – 03/2023",
        short: "Une collection d'objets aux effets spéciaux, entièrement configurable.",
        tags: ["Java", "Plugin"],
        details: [
          "Une collection d'objets aux effets spéciaux. Un fichier de configuration permet de nommer chaque objet et de régler ses effets.",
          "Projet réalisé pour le plaisir."
        ],
        highlights: ["Pioche qui détruit une zone de 3×3 blocs", "Objets conservés après la mort du joueur", "Épée qui compte ses victimes", "Configuration des noms et des effets"],
        links: []
      },
      {
        title: "Warzone Arena",
        emoji: "⚔️",
        year: "10/2022 – 12/2022",
        short: "Des zones d'arène où deux joueurs s'affrontent en duel à mort.",
        tags: ["Java", "Plugin"],
        details: [
          "Ce plugin permet de définir des zones comme arènes. Dès que deux joueurs y entrent, un duel à mort démarre. Le vainqueur peut ensuite regagner une zone sûre avec l'équipement du perdant, puis l'arène se rouvre pour accueillir de nouveaux combattants.",
          "Réalisé à la demande d'un petit serveur indépendant, qui n'a finalement jamais vu le jour."
        ],
        highlights: ["Définition de zones d'arène", "Duel automatique entre deux joueurs", "Récupération de l'équipement du perdant", "Réouverture automatique de l'arène"],
        links: []
      },
      {
        title: "Mes premiers plugins",
        emoji: "💾",
        year: "10/2021 – 10/2022",
        short: "Une foule de petits projets, perdus lors d'un formatage de disque dur.",
        tags: ["Java", "Plugin"],
        details: [
          "Mes premiers pas dans le développement : ce sont ces projets qui m'ont fait aimer ce domaine.",
          "Plein de petits plugins plus ou moins utiles, dont il ne reste que quelques .jar après un formatage de disque dur. Si seulement j'avais appris Git plus tôt !"
        ],
        highlights: ["Messages automatiques dans le chat", "Houe évolutive", "Système de duel", "Système de kits"],
        links: []
      }
    ],

    web: [
      {
        title: "Ce portfolio",
        year: "2025",
        short: "Quatre univers, un carrousel par page et des transitions en nuages.",
        tags: ["HTML", "CSS", "JavaScript"],
        details: [
          "Un portfolio sans framework ni dépendance, pensé pour rester léger et accessible.",
          "Navigation au scroll, au clavier et au toucher, avec une version réduite des animations pour ceux qui le préfèrent."
        ],
        highlights: ["Aucune dépendance", "Accessible au clavier", "Responsive"],
        links: [{ label: "Code source", href: "#" }]
      },
      {
        title: "Gestionnaire de tâches",
        year: "2024",
        short: "Application de suivi de tâches avec comptes et tableau de bord.",
        tags: ["React", "Node.js", "PostgreSQL"],
        details: [
          "Une application complète : authentification, projets, tâches et statistiques d'avancement.",
          "Front en React, API REST en Node.js et base PostgreSQL."
        ],
        highlights: ["Authentification", "API REST", "Tableau de bord"],
        links: [{ label: "Voir la démo", href: "#" }, { label: "Code source", href: "#" }]
      },
      {
        title: "Site d'association",
        year: "2024",
        short: "Site vitrine avec agenda, actualités et formulaire de contact.",
        tags: ["HTML", "CSS", "PHP"],
        details: [
          "Un site réalisé pour une association étudiante, avec une partie administration pour publier les actualités.",
          "Priorité à la simplicité de mise à jour pour des personnes non techniques."
        ],
        highlights: ["Agenda d'évènements", "Administration simple", "Optimisé mobile"],
        links: [{ label: "Voir le site", href: "#" }]
      },
      {
        title: "Dashboard météo",
        year: "2023",
        short: "Tableau de bord alimenté par une API publique, avec graphiques.",
        tags: ["JavaScript", "API", "Graphiques"],
        details: [
          "Un tableau de bord qui interroge une API météo et affiche prévisions et historiques sous forme de graphiques.",
          "Mise en cache des requêtes pour limiter les appels réseau."
        ],
        highlights: ["Appels d'API", "Graphiques interactifs", "Cache local"],
        links: [{ label: "Voir la démo", href: "#" }]
      },
      {
        title: "Mini e-commerce",
        year: "2023",
        short: "Boutique en ligne avec panier, paiement de test et commandes.",
        tags: ["Vue.js", "Express", "MongoDB"],
        details: [
          "Un projet de cours : catalogue de produits, panier persistant, tunnel de commande et paiement en mode test.",
          "Travail en équipe de quatre avec gestion de projet sur Git."
        ],
        highlights: ["Panier persistant", "Paiement en mode test", "Travail en équipe"],
        links: [{ label: "Code source", href: "#" }]
      }
    ]
  }
};
