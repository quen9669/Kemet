import {
  AirportStep,
  ChecklistItem,
  NileTravelMode,
  ScamCategory,
  SimOperator,
  UsefulLinkGroup,
} from '../types/guide';

export const EGYPT_SIM_OPERATORS: SimOperator[] = [
  {
    id: 'vodafone',
    name: 'Vodafone Egypt',
    type: 'SIM locale',
    badge: 'Moins cher • Recommandé',
    accentColor: '#E60000',
    whereToBuy: 'Kiosque Vodafone dans le hall d’arrivée ou boutiques partout au Caire.',
    coverageNote: 'Excellente couverture dans les villes, le long du Nil et vers les oasis.',
    priceTip: 'L’un des meilleurs rapports Go / prix en Égypte (forfaits touristes 10 à 40+ Go).',
    url: 'https://web.vodafone.com.eg/',
  },
  {
    id: 'etisalat',
    name: 'Etisalat (e& Egypt)',
    type: 'SIM locale',
    badge: 'Très économique',
    accentColor: '#69B34C',
    whereToBuy: 'Comptoir officiel dès la sortie bagages à l’aéroport du Caire.',
    coverageNote: 'Très bon débit 4G au Caire, Louxor, Assouan et en Mer Rouge.',
    priceTip: 'Tout aussi abordable que Vodafone : idéal s’il y a moins de queue au comptoir.',
    url: 'https://www.etisalat.eg/',
  },
  {
    id: 'orange',
    name: 'Orange Egypt',
    type: 'SIM locale',
    badge: 'Forfaits voyageurs',
    accentColor: '#FF7900',
    whereToBuy: 'Comptoirs aéroport et agences Orange en centre-ville.',
    coverageNote: 'Bonne couverture nationale (villes, Sinaï et Mer Rouge).',
    priceTip: 'Légèrement plus cher que Vodafone/Etisalat selon les promos, mais très simple.',
    url: 'https://www.orange.eg/',
  },
  {
    id: 'we',
    name: 'WE (Telecom Egypt)',
    type: 'SIM locale',
    badge: 'Opérateur national',
    accentColor: '#7C3AED',
    whereToBuy: 'Boutiques WE à l’aéroport ou en ville.',
    coverageNote: 'Opérateur historique égyptien, réseau solide dans les agglomérations.',
    priceTip: 'Tarifs locaux compétitifs si vous passez par une agence en ville.',
    url: 'https://te.eg/',
  },
  {
    id: 'esim',
    name: 'eSIM avant départ (Airalo)',
    type: 'eSIM avant départ',
    badge: 'Zéro attente à l’arrivée',
    accentColor: '#19C6BC',
    whereToBuy: 'Installation 100 % en ligne sur votre smartphone avant d’embarquer.',
    coverageNote: 'Connexion active dès que l’avion touche le sol pour commander Uber immédiatement.',
    priceTip: 'Plus chère par Go qu’une SIM égyptienne, parfaite pour les séjours courts ou le 1er jour.',
    url: 'https://www.airalo.com/egypt-esim',
  },
];

export const AIRPORT_ARRIVAL_STEPS: AirportStep[] = [
  {
    stepNumber: 1,
    title: 'Achat du visa à l’arrivée (30 $)',
    shortLabel: 'Visa 30 $',
    emoji: '🛂',
    image: 'images/logistics/egypt-visa.jpg',
    summary:
      "Dès la sortie de l'avion, filez directement acheter votre timbre visa (30 $ pour 1 mois) avant que la file ne devienne interminable.",
    proTips: [
      "Payez avec un peu plus en euros ou dollars : on vous rendra la monnaie en livres égyptiennes (EGP), pratique tout de suite.",
      "Vols classiques au Caire : achetez au guichet « Travel Choice » ou aux guichets bancaires « Bank Misr » en face.",
      "Carte bancaire acceptée à certains comptoirs, ou distributeurs juste à côté.",
    ],
    warning:
      "Travel Choice ne prend que des livres égyptiennes (distributeur juste à côté). Guichet vide ? Demandez au personnel d'appeler un agent !",
  },
  {
    stepNumber: 2,
    title: 'Contrôle passeports & Fiche d’entrée',
    shortLabel: 'Passeport',
    emoji: '✈️',
    image: 'images/logistics/passport-control.jpg',
    summary:
      "Remettez votre passeport, le timbre visa et la petite fiche d'immigration distribuée dans l'avion (remplissez-la avant d'atterrir !).",
    proTips: [
      "Adresse oubliée sur la fiche ? Écrivez le nom d'un grand hôtel (Hilton, Intercontinental…), ils ne vérifient pas.",
      "Gardez le passeport en main : un deuxième contrôle rapide a lieu juste avant la salle des bagages.",
    ],
  },
  {
    stepNumber: 3,
    title: 'Récupération bagages & Douane',
    shortLabel: 'Douane',
    emoji: '🧳',
    image: 'images/logistics/airport-customs.jpg',
    summary:
      'Récupérez vos valises puis traversez la zone de douane avant la sortie du terminal.',
    proTips: [
      "En tant que visiteur étranger, on échappe la plupart du temps au passage scanner.",
    ],
    warning:
      'Drones strictement interdits en Égypte : ils sont systématiquement saisis à la douane.',
  },
  {
    stepNumber: 4,
    title: 'Carte SIM / eSIM & Commande VTC',
    shortLabel: 'SIM / eSIM',
    emoji: '📱',
    image: 'images/logistics/airport-customs.jpg',
    useOperatorMenu: true,
    summary:
      "Prenez une carte SIM locale dès le hall d'arrivée (ou activez votre eSIM) pour commander immédiatement un Uber ou inDrive — beaucoup plus fiables que les taxis blancs.",
    proTips: [
      'Vodafone et Etisalat sont les opérateurs les moins chers (sinon boutiques partout au Caire).',
      'Avec inDrive depuis l’aéroport, comptez max 30 EGP de péage aller simple en plus.',
    ],
  },
];

export const NILE_TRAVEL_MODES: NileTravelMode[] = [
  {
    id: 'cruise',
    name: 'Croisière Classique sur le Nil',
    tagline: 'La voie royale entre Assouan et Louxor',
    image: 'images/aswan-philae-cataract.jpg',
    budgetLevel: '€€€ (Rentable tout compris)',
    authenticity: 3,
    comfort: 5,
    description:
      "Le plus beau et le plus impressionnant en Égypte : rives magnifiques, service soigné et toutes les visites incluses avec un vrai guide égyptologue.",
    pros: [
      'Guide professionnel inclus qui maîtrise son sujet',
      'Zéro stress d’arnaque ou de transport',
      'Vue panoramique permanente sur le Nil',
    ],
    consOrWarnings: [
      'Budget initial plus élevé (mais rentable tout compris)',
      'Escales en groupe sur les grands temples',
    ],
    verdict: 'Meilleur choix sérénité et culture pour un premier voyage.',
  },
  {
    id: 'dahabiya',
    name: 'Dahabieh (Voilier Privé)',
    tagline: 'Le voilier intime avec chambres privées',
    image: 'images/nile-cruise-dahabiya.jpg',
    budgetLevel: '€€€€ (Luxe)',
    authenticity: 5,
    comfort: 5,
    description:
      "Voilier traditionnel plus petit qu'un paquebot mais doté de vraies cabines privées. Il faut généralement louer le bateau entier (existe aussi sur le lac Nasser).",
    pros: [
      'Navigation silencieuse à la voile loin de la foule',
      'Cabines privées confortables et mouillages sauvages',
    ],
    consOrWarnings: [
      'Formule la plus chère, idéale à partager à plusieurs',
    ],
    verdict: 'Le summum du charme et du confort sur le Nil.',
  },
  {
    id: 'felucca',
    name: 'Croisière en Felouque',
    tagline: 'Bateau à voile ouvert au ras de l’eau',
    image: 'images/cairo-nile-felucca.jpg',
    budgetLevel: '€€ (Authentique)',
    authenticity: 5,
    comfort: 2,
    description:
      "Bateau traditionnel sans cabine fermée. Si la météo est douce, c'est une immersion magnifique avec très peu de passagers (ou privatisée).",
    pros: [
      'Authenticité maximale au fil de l’eau et des étoiles',
      'Petit comité et tarif accessible',
    ],
    consOrWarnings: [
      'À éviter absolument en été (chaleur intense sans clim)',
      'Proximité avec les autres voyageurs si non privatisée',
    ],
    verdict: 'Cherchez des contacts fiables sur les forums Facebook.',
  },
  {
    id: 'roadtrip',
    name: 'Road Trip en Bus (jamais en train)',
    tagline: 'L’option petit budget pour les patients',
    image: 'images/luxor-karnak-balloons.jpg',
    budgetLevel: '€ (Économique)',
    authenticity: 3,
    comfort: 2,
    description:
      "Rejoindre Louxor et Assouan en bus permet de maîtriser un petit budget si vous avez du temps et préparez bien vos guides.",
    pros: [
      'Budget le plus bas et liberté sur vos hébergements',
    ],
    consOrWarnings: [
      'ÉVITEZ LE TRAIN : lignes vétustes et accidents fréquents',
      'Louxor & Assouan sont le royaume des faux guides et arnaques',
    ],
    verdict: 'Réservé aux petits budgets bien renseignés en amont.',
  },
];

export const SCAM_CATEGORIES: ScamCategory[] = [
  {
    id: 'transport',
    title: 'Transports : Uber, inDrive & Taxis',
    subtitle: 'Les bons réflexes pour circuler sans prise de tête',
    image: 'images/logistics/cairo-traffic-taxi.jpg',
    goldenRule:
      'Utilisez Uber / inDrive / Careem, gardez de la petite monnaie et ne cédez jamais aux suppléments inventés.',
    dos: [
      {
        title: 'Exiger le paiement carte déjà validé',
        detail:
          'Si vous avez payé par carte sur Uber, le chauffeur ne peut jamais vous forcer à payer en cash.',
      },
      {
        title: 'Rester dans la voiture pour la monnaie',
        detail:
          'S’il dit ne pas avoir de monnaie, restez assis et demandez-lui d’aller faire du change autour de lui. Ayez toujours des petites coupures (< 100 EGP).',
      },
      {
        title: 'Hausser le ton en cas d’abus',
        detail:
          'Questions intrusives, prix changé ou cris : criez plus fort que lui et menacez d’appeler la police, il se calmera aussitôt.',
      },
    ],
    donts: [
      {
        title: 'Payer essence ou péage caché sur Uber',
        detail:
          'Jamais de supplément essence/péage sur Uber (seule exception : inDrive aéroport, max 30 EGP aller simple uniquement).',
      },
      {
        title: 'Monter dans un taxi blanc sans compteur',
        detail:
          'Les taxis blancs sont beaucoup moins sûrs : s’il prétend que le compteur est cassé, descendez immédiatement.',
      },
      {
        title: 'Sortir avec uniquement des billets de 100 ou 200 EGP',
        detail:
          'Changez régulièrement dans les cafés/restos pour payer trajets et pourboires.',
      },
    ],
  },
  {
    id: 'monuments',
    title: 'Monuments, Guides & Souks',
    subtitle: 'Éviter les faux officiels et payer le juste prix',
    image: 'images/hero-giza.jpg',
    goldenRule:
      'Un simple « La, shokran » avec le sourire suffit à écarter 95 % des rabatteurs dans les monuments.',
    dos: [
      {
        title: 'Fixer le prix exact AVANT tout service',
        detail:
          'Felouque, tuk-tuk, photo ou visite : refusez le « on verra après » et comparez les tarifs à 2–3 endroits.',
      },
      {
        title: 'Diviser les prix par 3 à 5 au souk',
        detail:
          'À Khan el-Khalili ou dans les souks touristiques, négociez calmement en gardant le sourire.',
      },
      {
        title: 'Choisir un guide recommandé',
        detail:
          'Demandez des noms sur les forums Facebook des Français au Caire ou via une croisière/plateforme fiable.',
      },
    ],
    donts: [
      {
        title: 'Suivre un inconnu dans les monuments',
        detail:
          'Refusez faux guides, faux employés et même certains agents de sécurité (passage « secret », photo souvenir, vidéo montgolfière) : ils réclameront ensuite de l’argent.',
      },
      {
        title: 'Subir le détour chez « l’ami commerçant »',
        detail:
          'Aucun guide ne doit vous forcer à entrer dans des boutiques partenaires (papyrus, albâtre, parfums).',
      },
      {
        title: 'Céder au chantage émotionnel final',
        detail:
          'S’il s’énerve alors que vous payez exactement le prix convenu, ignorez-le : c’est une tactique classique.',
      },
    ],
  },
  {
    id: 'hotels',
    title: 'Hôtels & Auberges',
    subtitle: 'Protéger votre réservation et la qualité de la chambre',
    image: 'images/logistics/egypt-hotel.jpg',
    goldenRule:
      'La note en ligne (« rating ») est votre meilleure arme si un hôtel ne respecte pas sa promesse.',
    dos: [
      {
        title: 'Vérifier le paiement par carte avant de réserver',
        detail:
          'Assurez-vous à l’avance que la carte bancaire ou le paiement en EGP est bien accepté sur place.',
      },
      {
        title: 'Utiliser la menace du « Bad Rating »',
        detail:
          'Chambre sale ou non conforme ? Réclamez fermement et menacez de laisser une mauvaise note sur internet : effet immédiat.',
      },
    ],
    donts: [
      {
        title: 'Accepter d’être forcé en euros ou dollars',
        detail:
          'En aucun cas un établissement ne peut vous imposer arbitrairement de payer en devises étrangères si vous souhaitez payer en EGP/carte prévue.',
      },
    ],
  },
  {
    id: 'bakchiche',
    title: 'L’Art du Bakchiche (Pourboire)',
    subtitle: 'Qui, quand et combien sans culpabiliser',
    image: 'images/cairo-ahwa-culture.jpg',
    goldenRule:
      'Les salaires locaux sont très bas (100–200 €/mois) : gardez toujours des billets de 10, 20 et 50 EGP.',
    dos: [
      {
        title: 'Adapter au service et à sa durée',
        detail:
          'Serveurs, livreurs, capitaines de felouque, dames pipi, équipage de croisière, coiffeurs, chauffeurs et guides : même quand le service est inclus au resto, un petit billet fait la différence.',
      },
      {
        title: 'Donner librement selon votre ressenti',
        detail:
          'Ce n’est pas une obligation légale : donnez avec bienveillance ce qui vous paraît juste pour la durée du service.',
      },
    ],
    donts: [
      {
        title: 'Être pris au dépourvu sans petite monnaie',
        detail:
          'On vous le demandera sans hésiter ; sans petits billets, vous risquez de surpayer ou d’être bloqué.',
      },
    ],
  },
];

export const HEALTH_AND_SAFETY = {
  health: [
    {
      emoji: '💉',
      title: 'Vaccins à jour + Hépatites A & B',
      detail:
        'Vérifiez DTP, coqueluche et rougeole, puis faites impérativement les vaccins contre l’Hépatite A et l’Hépatite B.',
      doRule: true,
    },
    {
      emoji: '🚱',
      title: 'Ne JAMAIS se baigner dans le Nil (même à Assouan)',
      detail:
        "Forte présence d'Hépatite C dans l'eau du fleuve. Même si on vous dit qu'elle est « propre » à Assouan, refusez catégoriquement.",
      doRule: false,
    },
    {
      emoji: '🧴',
      title: 'Eau en bouteille même pour laver les fruits',
      detail:
        "L'eau du robinet n'est pas potable. En cas de tourista, achetez les médicaments directement en pharmacie égyptienne (bien plus efficaces que les nôtres).",
      doRule: true,
    },
    {
      emoji: '🐈',
      title: 'Ne caressez pas les chats & chiens errants',
      detail:
        "Nombreux animaux errants : risque de griffures ou morsures (surtout en leur donnant à manger). Le vaccin contre la rage est toutefois facile à trouver sur place en cas de besoin.",
      doRule: false,
    },
    {
      emoji: '🩺',
      title: 'Assurance voyage obligatoire',
      detail:
        'Les frais médicaux sont très chers en Égypte : couvrez-vous avant le départ (indispensable pour montgolfière, plongée, kitesurf).',
      doRule: true,
    },
  ],
  safety: [
    {
      emoji: '👮',
      title: 'Pays globalement sûr & police protectrice',
      detail:
        "Très peu de vols : l'Égypte est un État policier où les touristes ont un statut protégé et reçoivent vite l'aide des habitants comme de la police.",
      doRule: true,
    },
    {
      emoji: '📸',
      title: 'Méfiez-vous de l’effet boule de neige des selfies',
      detail:
        'On vous demandera souvent de poser en photo : si vous dites oui à une personne, tout un groupe risque de suivre sans s’arrêter !',
      doRule: false,
    },
    {
      emoji: '🚶‍♀️',
      title: 'Voyager seule en femme : tout à fait possible',
      detail:
        "Ce n'est pas l'Inde, on peut se balader seule ! Gardez juste une distance polie : les tenues occidentales moins couvrantes attirent parfois le harcèlement (même près des mosquées).",
      doRule: true,
    },
  ],
};

export const PACKING_CHECKLIST: ChecklistItem[] = [
  {
    id: 'cash',
    label: 'Cash (€ / $ neufs + petite monnaie EGP)',
    reason:
      'Quasi tout se paie en espèces (cartes peu fiables hors hôtels/musées). Emportez des euros à changer sur place (meilleur taux) ou une carte type Revolut.',
    category: 'documents',
    essential: true,
  },
  {
    id: 'passport-copy',
    label: 'Passeport + copies papier & photo téléphone',
    reason:
      'Indispensable aux checkpoints (Dahab, Siwa) et exigé en copie à l’entrée du Blue Hole.',
    category: 'documents',
    essential: true,
  },
  {
    id: 'sunscreen',
    label: 'Crème solaire indice 50',
    reason:
      'Soleil traître même en hiver et même sous un parasol : en remettre toutes les heures !',
    category: 'sante',
    essential: true,
  },
  {
    id: 'sunglasses-hat',
    label: 'Lunettes de soleil + chapeau / casquette',
    reason: 'Luminosité intense toute l’année ; chaleur forte de mars à octobre.',
    category: 'vetements',
    essential: true,
  },
  {
    id: 'covering-clothes',
    label: 'Vêtements longs, légers et couvrants',
    reason:
      'Pas de voile exigé, mais évitez shorts/jupes courtes et épaules nues hors stations balnéaires (pour hommes et femmes) — protège aussi du soleil.',
    category: 'vetements',
    essential: true,
  },
  {
    id: 'fleece',
    label: 'Coupe-vent / Polaire chaude',
    reason:
      'Températures qui chutent vite le soir dans le désert ET climatisation glaciale dans les bus longue distance !',
    category: 'vetements',
    essential: true,
  },
  {
    id: 'earplugs',
    label: 'Boules Quies',
    reason:
      'Chiens qui aboient la nuit, appel à la prière particulièrement sonore, klaxons et musique du Caire.',
    category: 'pratique',
    essential: true,
  },
  {
    id: 'sleep-mask',
    label: 'Masque de nuit',
    reason: 'Précieux dans les bus de nuit où les lumières sont rallumées sans prévenir.',
    category: 'pratique',
    essential: false,
  },
  {
    id: 'shoes',
    label: 'Chaussures confortables fermées (qui ne craignent rien)',
    reason:
      'Peu de trottoirs, poussière, terre battue parfois humide en ville comme dans le désert.',
    category: 'vetements',
    essential: true,
  },
  {
    id: 'water-shoes',
    label: 'Chaussures d’eau (Mer Rouge)',
    reason:
      'Obligatoires à Dahab/Mer Rouge : fonds rocheux et coraux venimeux (aussi achetables sur place à bas prix).',
    category: 'vetements',
    essential: false,
  },
  {
    id: 'hygiene-kit',
    label: 'Trousse gel hydro + mouchoirs + lingettes + savon',
    reason:
      'Peu de papier toilette et de savon sur les aires d’autoroute, restos locaux ou camps dans le désert.',
    category: 'sante',
    essential: true,
  },
  {
    id: 'mosquito',
    label: 'Anti-moustiques',
    reason: 'Indispensable dans les oasis (Siwa, Fayoum) et près de la mer (versions plus fortes dispo sur place).',
    category: 'sante',
    essential: false,
  },
];

export const DRESS_CODE_ZONES = [
  {
    zone: 'Le Caire (bars & soirées)',
    rule: 'Tenue européenne/légère possible pour sortir le soir, à condition de prendre un taxi/Uber porte-à-porte et de ne pas marcher ainsi dans la rue.',
  },
  {
    zone: 'Mer Rouge & Sinaï balnéaire',
    rule: 'Dahab, Sharm el-Sheikh, Hurghada, Marsa Alam ou plages privées de la North Coast : tenue de plage occidentale sans souci.',
  },
  {
    zone: 'Louxor & Assouan',
    rule: 'En théorie possible uniquement si tous vos transferts privés sont assurés sans déambuler dans les quartiers locaux.',
  },
  {
    zone: 'Oasis (Siwa, Fayoum, Bahariya)',
    rule: 'Habitués aux voyageurs mais mœurs conservatrices : emportez un châle ou tee-shirt pour vous adapter au ressenti du moment (ex. Bain de Cléopâtre).',
  },
];

export const FORBIDDEN_OR_AVOID = [
  {
    item: 'Drones (STRICTEMENT INTERDITS)',
    detail:
      "N'emportez jamais de drone en Égypte : saisie systématique à la douane et risques judiciaires sérieux.",
  },
  {
    item: 'Gourde réutilisable',
    detail:
      "L'eau du robinet étant impropre à la consommation, vous achèterez de toute façon des bouteilles scellées — et trouver des poubelles reste rare, donc une gourde encombre souvent plus qu'elle ne sert.",
  },
];

export const USEFUL_LINK_GROUPS: UsefulLinkGroup[] = [
  {
    category: 'VTC, Bus & Mobilité en Égypte',
    items: [
      {
        name: 'Uber Égypte',
        description:
          'Référence n°1 au Caire et à Alexandrie (paiement carte sécurisé + option trajets entre villes).',
        url: 'https://www.uber.com/eg/en/',
        tag: 'VTC',
      },
      {
        name: 'Careem',
        description:
          'Alternative populaire à Uber en Égypte (voitures et option « Ville en ville »).',
        url: 'https://www.careem.com/',
        tag: 'VTC',
      },
      {
        name: 'inDrive',
        description:
          'Négociation directe du tarif du trajet — pratique aussi pour de longs trajets interurbains.',
        url: 'https://indrive.com/',
        tag: 'VTC / Interville',
      },
      {
        name: 'Go Bus (Réservation en ligne)',
        description:
          'Compagnie fiable de bus longue distance (Siwa, Dahab, Hurghada, Louxor…).',
        url: 'https://go-bus.com/',
        tag: 'Bus',
      },
      {
        name: 'We Bus',
        description:
          'Réservation de bus et minibus confortables vers la Mer Rouge et les grandes villes.',
        url: 'https://webus-eg.com/',
        tag: 'Bus / Minibus',
      },
    ],
  },
  {
    category: 'Livraison, Courses & Apéro',
    items: [
      {
        name: 'Instashop',
        description:
          'Livraison rapide à domicile de courses de supermarché, packs d’eau et produits du quotidien.',
        url: 'https://instashop.com/',
        tag: 'Courses',
      },
      {
        name: 'Talabat Égypte',
        description:
          'Repas, bouteilles d’eau, médicaments en pharmacie et presque tout ce qui est imaginable !',
        url: 'https://www.talabat.com/egypt',
        tag: 'Repas & Pharma',
      },
      {
        name: 'Drinkies',
        description:
          'Livraison d’alcool à votre logement au Caire / grandes villes (ou cherchez « alcohol » sur Maps).',
        url: 'https://drinkies.net/',
        tag: 'Boissons',
      },
      {
        name: 'Cheers Egypt',
        description: 'Service de livraison de boissons alcoolisées sur place.',
        url: 'https://www.instagram.com/cheersegypt/',
        tag: 'Boissons',
      },
      {
        name: 'SceneNow',
        description: 'Agenda culturel des concerts, expos et événements en Égypte.',
        url: 'https://scenenow.com/',
        tag: 'Événements',
      },
    ],
  },
  {
    category: 'Sortir au Caire (Nuit, DJ & Scène locale)',
    items: [
      {
        name: 'Cairo Jazz Club (2 adresses)',
        description:
          'Institution musicale cairote pour concerts live et DJ sets — attention, il existe deux lieux distincts.',
        url: 'https://cairojazzclub.com/',
        tag: 'Club / Live',
      },
      {
        name: 'Yalla Nightlife',
        description: 'Actualité des soirées et événements nocturnes au Caire.',
        url: 'https://www.facebook.com/YallaNightlife?mibextid=ZbWKwL',
        tag: 'Facebook',
      },
      {
        name: 'Lazuli MENA',
        description: 'Collectif & soirées culturelles/électro au Caire.',
        url: 'https://instagram.com/lazuli.mena?igshid=MzRlODBiNWFlZA==',
        tag: 'Instagram',
      },
      {
        name: 'Grill Setup',
        description: 'Événements musicaux et spots en plein air.',
        url: 'https://instagram.com/grillsetup?igshid=MzRlODBiNWFlZA==',
        tag: 'Instagram',
      },
      {
        name: 'Repérage soirée Le Caire (Reel)',
        description: 'Aperçu d’ambiance nocturne partagé dans le guide.',
        url: 'https://www.instagram.com/reel/CxQjZs7tTfs/?igshid=MzRlODBiNWFlZA==',
        tag: 'Reel',
      },
    ],
  },
  {
    category: 'Visites, Cartes & Croisières Clés',
    items: [
      {
        name: 'Qahrawya (Balades alternatives au Caire)',
        description: 'Visites guidées passionnantes hors des sentiers battus dans Le Caire.',
        url: 'https://www.facebook.com/Qahrawya?mibextid=ZbWKwL',
        tag: 'Balade',
      },
      {
        name: 'Qahrawya — Formulaire d’inscription',
        description: 'Lien direct pour réserver une balade Qahrawya.',
        url: 'https://forms.gle/1xRgvPon25TnwAe6A',
        tag: 'Inscription',
      },
      {
        name: 'GuruWalk Le Caire',
        description: 'Free walking tours avec guides locaux dans la capitale.',
        url: 'https://www.guruwalk.com/cairo',
        tag: 'Visite',
      },
      {
        name: 'Maqad Qaitbey & Darb 1718 & Darb 15',
        description:
          'Centres culturels alternatifs incontournables (Cité des Morts & Vieux Caire).',
        url: 'https://www.facebook.com/Darb1718?mibextid=ZbWKwL',
        tag: 'Culture',
      },
      {
        name: 'GetYourGuide Égypte',
        description: 'Pratique pour réserver un guide ponctuel ou une excursion encadrée.',
        url: 'https://www.getyourguide.fr/egypte-l169/',
        tag: 'Excursions',
      },
      {
        name: 'Dahab — Liste Restos, Bars & Cafés (Maps)',
        description: "La sélection testée et recommandée par l'auberge à Dahab.",
        url: 'https://www.google.com/maps/placelists/list/xLoZIWRwRVmX2SWk-cjuIA',
        tag: 'Google Maps',
      },
      {
        name: 'Gare Go Bus vers Siwa (Maps)',
        description: 'Point d’achat et départ du bus de nuit (22h30) pour l’oasis de Siwa.',
        url: 'https://maps.app.goo.gl/FUv7D6tVs3jprXCN6',
        tag: 'Google Maps',
      },
      {
        name: 'Croisières Louxor ↔ Assouan',
        description: 'Comparatif et réservations de croisières sur le Nil.',
        url: 'https://fr.luxorandaswan.com/Egypt/croisi%C3%A8res-sur-le-nil/croisi%C3%A8res-sur-le-nil-louxor-assouan',
        tag: 'Croisière',
      },
    ],
  },
];
