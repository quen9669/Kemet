import { Destination } from '../types/guide';
import { getTerrainHeight, latLonToXZ } from '../components/map3d/egyptGeo';

function posAt(lat: number, lon: number, yExtra = 0.02): [number, number, number] {
  const [x, z] = latLonToXZ(lat, lon);
  return [x, getTerrainHeight(x, z) + yExtra, z];
}

export const DESTINATIONS: Destination[] = [
  {
    id: 'cairo-giza',
    name: 'Gizeh, Saqqara & GEM',
    arabicSubtitle: 'الجيزة وسقارة والمتحف المصري الكبير',
    region: 'cairo',
    badge: 'Incontournable',
    recommendedDuration: '1 à 2 jours',
    shortTagline:
      'Les pyramides mythiques, l’immense Grand Egyptian Museum et les origines à Saqqara',
    position: posAt(29.97, 31.02),
    cameraOffset: [2.2, 2.3, 3.0],
    heroImage: 'images/hero-giza.jpg',
    gallery: [
      {
        src: 'images/hero-giza.jpg',
        caption: 'Le plateau de Gizeh et le Sphinx dans la brume dorée du matin',
      },
      {
        src: 'images/cairo-gem-saqqara.jpg',
        caption: 'La pyramide à degrés de Djéser à Saqqara, plus vieille pyramide d’Égypte',
      },
    ],
    history: {
      era: 'Ancien Empire (c. 2650 – 2500 av. J.-C.) & Ère contemporaine',
      summary:
        "Le Grand Caire est un temple vivant de l'histoire égyptienne : bien avant Gizeh, c'est à Saqqara que l'architecte Imhotep a inventé la pierre monumentale avec la pyramide à degrés de Djéser, suivie par les essais de Dahchour (pyramides rhomboïdale et rouge). Puis vint l'apogée de la IVe dynastie sur le plateau de Gizeh : Khéops, Khéphren et Mykérinos, gardées par le Sphinx. Aujourd'hui, juste à côté des pyramides, le Grand Egyptian Museum (GEM) offre un écrin futuriste spectaculaire aux trésors pharaoniques.",
      anecdotes: [
        'Les pyramides de Saqqara et Dahchour sont les toutes premières pyramides de l’histoire, antérieures à Gizeh.',
        'Avec 25 millions d’habitants estimés (20 M officiels), Le Caire qui borde Gizeh est la plus grande ville d’Afrique.',
      ],
    },
    mustSee: [
      {
        name: 'Plateau des Pyramides de Gizeh & Sphinx',
        description:
          "Khéops, Khéphren, Mykérinos et le Sphinx. Prenez uniquement le billet d'entrée général : une navette en bus incluse permet de passer d'une pyramide à l'autre (faisable aussi à pied s'il ne fait pas trop chaud).",
        timing: 'Arriver à 8h30 / 9h00 max',
      },
      {
        name: 'Grand Egyptian Museum (GEM)',
        description:
          "Situé juste à côté du plateau de Gizeh, c'est le nouveau musée phare d'Égypte. Comptez environ 30 € par personne avec guide.",
        timing: 'Fin de matinée / début d’après-midi',
      },
      {
        name: 'Saqqara & Dahchour',
        description:
          'Si vous avez encore de l’énergie (ou sur une 2e journée dédiée), filez voir la toute première pyramide à degrés à Saqqara et les pyramides de Dahchour.',
        timing: 'Avant 15h (fermeture stricte)',
      },
    ],
    programs: [
      {
        dayLabel: 'Jour 1 (Option 1 ou 2 jours)',
        title: 'Journée Égyptologie — Gizeh, GEM & Saqqara',
        summary:
          "Commencez très tôt sur le plateau de Gizeh, enchaînez avec un petit-déjeuner ou déjeuner vue pyramides, puis traversez vers le GEM avant de finir à Saqqara ou dans les musées du centre.",
        highlights: [
          '8h30 : Entrée à Gizeh (évitez vendredi et samedi, week-end égyptien).',
          'Petit-déjeuner ou déjeuner chez Khufu’s ou au 9 Pyramids Lounge (réservez la veille).',
          'Début d’après-midi : visite du Grand Egyptian Museum (~30 € avec guide).',
          'Fin de journée (ou Jour 2) : Saqqara (attention, fermeture à 15h/16h) ou Musée de la place Tahrir / NMEC.',
        ],
      },
    ],
    tipsAndAddresses: [
      {
        title: 'Khufu’s & 9 Pyramids Lounge',
        detail:
          'Deux superbes restaurants avec une vue imprenable directement sur les pyramides pour un petit-déjeuner ou déjeuner mémorable. Réservation quasi obligatoire la veille.',
        type: 'address',
      },
      {
        title: 'Billets intérieurs des pyramides : inutile',
        detail:
          "Les tickets additionnels pour entrer dans les pyramides coûtent cher et honnêtement il n'y a rien à voir à l'intérieur (couloirs nus et étouffants). Sauf si vous voulez absolument tester une fois, passez votre tour.",
        type: 'tip',
      },
      {
        title: 'Budget repas au GEM',
        detail:
          "La galerie du GEM compte plusieurs restaurants mais les prix sont élevés : mangez avant ou glissez des petits sandwichs dans votre sac pour maîtriser votre budget.",
        type: 'tip',
      },
      {
        title: 'Attention aux faux guides & horaires',
        detail:
          "Beaucoup de monuments ferment dès 15h/16h. À Gizeh, les guides racolés sur place sont souvent médiocres : refusez tout ce qu'on vous propose (photos, passages « secrets », agents de sécurité insistants) avec un simple « Shokran ».",
        type: 'warning',
      },
    ],
    logistics: {
      howToGetThere:
        'Depuis le centre du Caire ou Zamalek, commandez un Uber ou inDrive (25 à 45 min selon les bouchons).',
      localTransport:
        'Bus interne inclus dans le billet de Gizeh pour circuler entre les points de vue et pyramides, ou à pied hors grosses chaleurs.',
      bestTime: 'Tôt le matin (8h30) ; évitez absolument le vendredi et le samedi.',
      budgetNote: 'GEM ~30 € avec guide ; entrée Gizeh + bus inclus.',
    },
  },
  {
    id: 'cairo-historic',
    name: 'Le Caire — Islamique, Copte & Zamalek',
    arabicSubtitle: 'القاهرة التاريخية والزمالك',
    region: 'cairo',
    badge: 'Coup de cœur',
    recommendedDuration: '2 à 3 jours',
    shortTagline:
      'La ville qui ne dort jamais : souks millénaires, mosquées, église suspendue et felouque sur le Nil',
    position: posAt(30.12, 31.38),
    cameraOffset: [2.1, 2.2, 2.9],
    heroImage: 'images/cairo-islamic.jpg',
    gallery: [
      {
        src: 'images/cairo-islamic.jpg',
        caption: 'Lumières du Caire Islamique et lanternes autour de la rue Al-Muizz',
      },
      {
        src: 'images/cairo-nile-felucca.jpg',
        caption: 'Pause magique en felouque sur le Nil au coucher du soleil (Maadi / Dok Dok)',
      },
      {
        src: 'images/cairo-coptic-zamalek.jpg',
        caption: 'Le Quartier Copte (Église Suspendue) et les rues arborées de Zamalek',
      },
      {
        src: 'images/cairo-ahwa-culture.jpg',
        caption: 'Un ahwa traditionnel le soir pour le thé à la menthe et la culture du café',
      },
    ],
    history: {
      era: 'De l’Égypte Copte (Ier s.) aux Fatimides, Saladin & Mamelouks',
      summary:
        "Surnommée « la ville qui ne dort jamais », Le Caire (~25 millions d'habitants) est un choc culturel saisissant, sans aucun rapport avec le Maghreb. On en prend plein la vue, le nez et les oreilles : tout peut arriver à toute heure, et malgré un apparent chaos, tout finit toujours par se faire. C'est ici que cohabitent la plus ancienne communauté chrétienne au monde (Quartier Copte), les fastes fatimides et mamelouks de la rue Al-Muizz, la citadelle d'El-Saladin et une vie culturelle/nocturne souterraine bouillonnante.",
      anecdotes: [
        'Les Cairotes sont extrêmement chaleureux, ravis de voir des touristes, et le Caire reste relativement sûr malgré son gigantisme.',
        'La musique est partout et il existe même un monde de la nuit très actif mais caché (soirées DJ, et même soirées queer avec un bon réseau).',
      ],
    },
    mustSee: [
      {
        name: 'Le Caire Islamique : Bab Zuweila, Al-Muizz & Al-Azhar',
        description:
          'Flânez du marché artisanal des tentes (Khayamiya) vers Bab Zuweila, la mosquée Al-Azhar, Hussein, puis la splendide rue Al-Muizz (illuminée le soir) ou le complexe Qalawun.',
        timing: 'Matin dès l’ouverture ou fin d’après-midi',
      },
      {
        name: 'Souk de Khan el-Khalili & Souk de Khatameya',
        description:
          'Le grand bazar historique : beaucoup de bibelots chinois, mais de superbes épices, objets en albâtre, lampes en cuivre et bijoux en argent si l’on négocie bien.',
        timing: 'Calme le vendredi (fermé 12h–14h pour la prière)',
      },
      {
        name: 'Citadelle El-Saladin',
        description:
          'Forteresse panoramique surplombant la ville ; depuis ses remparts, on peut descendre à pied ou en taxi vers le quartier islamique.',
      },
      {
        name: 'Felouque sur le Nil (Dok Dok ou Maadi)',
        description:
          'Expérience favorite pour fuir le bruit et la chaleur : silence total sur l’eau, avec vos bières et votre pique-nique à bord (« ce qui se passe sur le Nil reste sur le Nil ! »).',
        timing: '1h au coucher du soleil',
      },
      {
        name: 'Quartier Copte & Zamalek + Cairo Tower',
        description:
          'L’Église Suspendue au cœur du vieux quartier chrétien, suivie des galeries et boutiques de l’île de Zamalek et d’un apéro au sommet de la Cairo Tower.',
      },
      {
        name: 'Musées & Pépites hors des sentiers',
        description:
          'Musée national égyptien place Tahrir, NMEC (Musée des Civilisations), Cité des Morts (artisanat & Maqad Qaitbey), Palais Al-Manyal, Quartier des chiffonniers & Église Saint-Simon, et Monastères Saint-Antoine & Saint-Paul (à 2h30 du Caire).',
      },
    ],
    programs: [
      {
        dayLabel: 'Jour 2 (Option 1 — Ambiance & Souks)',
        title: 'Marchés locaux, Al-Azhar & Al-Muizz by night',
        summary:
          'Commencez par Bab Zuweila et le marché peu touristique de Khayamiya (la porte de Bab Zuweila se visite jusqu’à ~15h), puis plongez dans le souk jusqu’à la mosquée Al-Azhar et Hussein.',
        highlights: [
          'Astuce traversée Al-Azhar / Hussein : demandez le tunnel souterrain aux passants — sinon on passe par les grillages ou sous un pont, l’aventure !',
          'Remontez Al-Muizz Street jusqu’à la tombée de la nuit pour admirer les monuments illuminés.',
          'Pause thé ou café dans un ahwa authentique (ex. Halawa Café) pour sentir le pouls du Caire.',
        ],
      },
      {
        dayLabel: 'Jour 2 (Option 2 — Patrimoine Mamelouk)',
        title: 'Bab al-Futuh, Complexe Qalawun & Citadelle',
        summary:
          'Démarrez tôt le matin par Bab al-Futuh puis filez au complexe Qalawun acheter le pass donnant accès à tous les monuments de la rue Al-Muizz dans le calme.',
        highlights: [
          'Perdez-vous ensuite dans Khan el-Khalili (divisez les prix annoncés par 3 à 5).',
          'Montez à la Citadelle El-Saladin en fin de visite.',
          'Décompressez sur une felouque sur le Nil pour 1h en fin de journée.',
        ],
      },
      {
        dayLabel: 'Jour 3',
        title: 'Quartier Copte, Île de Zamalek & Cairo Tower',
        summary:
          'Matinée dans l’histoire chrétienne antique du Caire Copte (Église Suspendue), puis après-midi chic et artistique dans les ruelles perpendiculaires de Zamalek.',
        highlights: [
          'Zamalek : l’artère du pont est bruyante mais les rues latérales regorgent de galeries, boutiques et bons restos.',
          'Cairo Tower au coucher du soleil : prenez le billet + supplément coupe-file qui inclut des bons pour boire (alcool servi) et manger au restaurant.',
        ],
      },
    ],
    tipsAndAddresses: [
      {
        title: 'Felouque à Dok Dok vs Maadi (Blue Nile)',
        detail:
          'À Dok Dok (face à l’hôtel Four Seasons), attention : traverser le boulevard devant l’hôtel est très dangereux ! Côté Maadi (à côté du Blue Nile), la vue sur le coucher du soleil est encore plus belle. Achetez bières et nourriture avant, négociez le prix pour 1h avant d’embarquer et laissez un petit pourboire au capitaine.',
        type: 'address',
      },
      {
        title: 'Négociation à Khan el-Khalili & Vendredi',
        detail:
          'Divisez facilement les prix initiaux par 3 à 5. Le vendredi est plus calme pour s’y promener (jour de prière), mais beaucoup d’échoppes ferment entre 12h et 14h.',
        type: 'tip',
      },
      {
        title: 'Ahwa traditionnel : Halawa Café',
        detail:
          'Installez-vous dans un ahwa pour comprendre la culture du café et du thé égyptien au milieu de l’animation de la rue.',
        type: 'address',
      },
      {
        title: 'Sortir & Visites alternatives (Qahrawya, Darb 1718, Cairo Jazz)',
        detail:
          'Pour sortir : Cairo Jazz (attention 2 lieux différents), Yalla Nightlife, Lazuli MENA. Pour des visites insolites : Qahrawya, GuruWalk, Maqad Qaitbey (Cité des Morts), Darb 1718 et Darb 15 Beit Arafa.',
        type: 'address',
        link: { label: 'GuruWalk Le Caire', url: 'https://www.guruwalk.com/cairo' },
      },
      {
        title: 'Horaires de fermeture & patience',
        detail:
          "Beaucoup de monuments et musées ferment à 15h/16h. Pratiquez le lâcher-prise et gardez des boules Quies pour la nuit.",
        type: 'warning',
      },
    ],
    logistics: {
      howToGetThere:
        'Aéroport du Caire → Centre/Zamalek en Uber ou inDrive (évitez les taxis blancs).',
      localTransport:
        'Uber / Careem / inDrive pour tous les déplacements ; marche à pied dans le Caire Islamique et Zamalek.',
      bestTime: 'Matin dès 8h30 pour les monuments ; vendredi calme au souk (hors 12h–14h).',
      budgetNote: 'Pass Qalawun pour les monuments d’Al-Muizz ; petite monnaie EGP indispensable.',
      links: [
        { label: 'Qahrawya (Facebook)', url: 'https://www.facebook.com/Qahrawya?mibextid=ZbWKwL' },
        { label: 'Darb 1718', url: 'https://www.facebook.com/Darb1718?mibextid=ZbWKwL' },
      ],
    },
  },
  {
    id: 'luxor',
    name: 'Louxor — L’Ancienne Thèbes',
    arabicSubtitle: 'الأقصر — طيبة القديمة',
    region: 'nile',
    badge: 'Incontournable',
    recommendedDuration: '2 jours',
    shortTagline:
      'Le plus grand musée à ciel ouvert du monde : Vallée des Rois, Karnak, Hatchepsout et montgolfières à l’aube',
    position: posAt(25.7, 32.64),
    cameraOffset: [2.1, 2.1, 2.8],
    heroImage: 'images/luxor-karnak-balloons.jpg',
    gallery: [
      {
        src: 'images/luxor-karnak-balloons.jpg',
        caption: 'Montgolfières au lever du soleil au-dessus de Karnak et du Nil',
      },
      {
        src: 'images/luxor-hatshepsut-kings.jpg',
        caption: 'Le spectaculaire temple en terrasses de la reine Hatchepsout à Deir el-Bahari',
      },
    ],
    history: {
      era: 'Moyen & Nouvel Empire (c. 2000 – 1070 av. J.-C.)',
      summary:
        "Connue dans l'Antiquité sous le nom de Thèbes (Waset), Louxor fut la capitale religieuse et royale de l'Égypte à son apogée. Sur la rive est (celle des vivants) s'élèvent les complexes pharaoniques monumentaux de Karnak et de Louxor, reliés par l'allée des sphinx. Sur la rive ouest (celle des morts), au cœur des falaises thébaines, reposent les pharaons dans la Vallée des Rois face au temple audacieux d'Hatchepsout.",
      anecdotes: [
        'Louxor et Assouan étant extrêmement touristiques, on y croise peu de vie locale spontanée et beaucoup plus de sollicitations commerciales.',
      ],
    },
    mustSee: [
      {
        name: 'La Vallée des Rois (Rive Ouest)',
        description:
          'Tombeaux souterrains aux fresques miraculeusement colorées creusés dans la montagne désertique.',
        timing: 'Dès l’ouverture (6h/7h) pour éviter chaleur et foules',
      },
      {
        name: 'Le Temple d’Hatchepsout',
        description:
          'Chef-d’œuvre architectural en trois terrasses adossé aux falaises calcaires dorées.',
      },
      {
        name: 'Le Temple de Karnak & le Temple de Louxor',
        description:
          'Forêt de colonnes géantes de la salle hypostyle de Karnak et colonnades du temple de Louxor, magiques en fin d’après-midi.',
      },
      {
        name: 'Vol en montgolfière au lever du soleil',
        description:
          'Si vous avez le temps et le budget, survoler le Nil, les champs verts et la Vallée des Rois à l’aube est inoubliable.',
      },
      {
        name: 'Sortie en felouque sur le Nil',
        description: 'Toujours très agréable en fin de journée pour souffler au fil de l’eau.',
      },
    ],
    programs: [
      {
        dayLabel: 'Jour 1 — Rive Ouest',
        title: 'Montgolfière, Vallée des Rois & Hatchepsout',
        summary:
          'Décollage à l’aube en montgolfière (option), puis exploration des nécropoles royales de la rive ouest avant les grosses chaleurs.',
        highlights: [
          'Vallée des Rois dès le matin.',
          'Temple funéraire d’Hatchepsout.',
          'Fin d’après-midi en felouque sur le Nil.',
        ],
      },
      {
        dayLabel: 'Jour 2 — Rive Est',
        title: 'Karnak & Temple de Louxor',
        summary:
          'Matinée dans l’immense enceinte de Karnak, pause au frais, puis visite du Temple de Louxor illuminé en fin de journée.',
        highlights: [
          'Salle hypostyle de Karnak le matin.',
          'Temple de Louxor au coucher du soleil.',
        ],
      },
    ],
    tipsAndAddresses: [
      {
        title: 'Montgolfière : vérifiez la compagnie !',
        detail:
          'Toutes les compagnies de montgolfière à Louxor ne sont pas fiables sur le plan de la sécurité. Choisissez un opérateur réputé et vérifiez que votre assurance voyage couvre les activités aériennes.',
        type: 'warning',
      },
      {
        title: 'Royaume des arnaques & faux guides',
        detail:
          'En mode road-trip indépendant, Louxor est très exposée aux faux guides, aux vidéos montgolfière surfacturées et aux rabatteurs vers des boutiques d’albâtre. Vérifiez vos guides en amont ou privilégiez l’arrivée en croisière avec guide inclus.',
        type: 'warning',
      },
      {
        title: 'Tenue à Louxor',
        detail:
          'Habillez-vous de manière couvrante dès que vous sortez dans la ville ; la tenue légère n’est envisageable que si tous vos trajets privés sont assurés.',
        type: 'tip',
      },
    ],
    logistics: {
      howToGetThere:
        'En croisière depuis Assouan (idéal), en bus/voiture privée ou en vol intérieur depuis Le Caire (~1h10). Évitez le train (lignes vétustes, accidents fréquents).',
      localTransport: 'Bacs publics sur le Nil, chauffeurs privés négociés à la journée ou calèches/taxis.',
      bestTime: 'Tôt le matin (6h30–11h) et fin d’après-midi.',
      budgetNote: 'Plusieurs billets cumulés rive est / rive ouest ; prévoyez du cash.',
    },
  },
  {
    id: 'nile-cruise',
    name: 'La Croisière sur le Nil (Assouan ↔ Louxor)',
    arabicSubtitle: 'رحلة النيل — أسوان والأقصر',
    region: 'nile',
    badge: 'Incontournable',
    recommendedDuration: '3 à 5 jours',
    shortTagline:
      'La plus belle manière de traverser l’Égypte : bateau de croisière, Dahabieh privée ou Felouque à la voile',
    position: posAt(24.85, 32.92),
    cameraOffset: [2.4, 2.3, 3.1],
    heroImage: 'images/nile-cruise-dahabiya.jpg',
    gallery: [
      {
        src: 'images/nile-cruise-dahabiya.jpg',
        caption: 'Voilier Dahabieh glissant entre palmeraies et dunes dorées sur le Nil',
      },
      {
        src: 'images/aswan-philae-cataract.jpg',
        caption: 'Eaux limpides du Nil et granit rose en approchant d’Assouan',
      },
    ],
    history: {
      era: 'L’artère vitale de l’Égypte depuis 5 000 ans',
      summary:
        "Le Nil n'est pas un simple décor : c'est la colonne vertébrale qui a rendu possible toute la civilisation égyptienne. Naviguer entre Assouan et Louxor offre le visage le plus apaisant, lumineux et grandiose du pays : rives verdoyantes bordées de palmiers, paysans aux champs, silhouettes de temples ptolémaïques (Kom Ombo, Edfou) et couchers de soleil irréels depuis le pont.",
      anecdotes: [
        'Le plus beau et le plus impressionnant en Égypte reste incontestablement la croisière complète entre Assouan et Louxor.',
        'Il existe aussi des croisières en Dahabieh sur le lac Nasser au sud d’Assouan.',
      ],
    },
    mustSee: [
      {
        name: '1. Croisière classique sur le Nil',
        description:
          'Service de qualité à bord, paysages magnifiques et toutes les visites incluses avec un guide professionnel qui sait de quoi il parle. Un budget au départ, mais vraiment rentable.',
      },
      {
        name: '2. La Dahabieh (voilier privé luxueux)',
        description:
          'Voilier plus petit qu’un navire de croisière, doté de vraies chambres privées. Formule la plus luxueuse car il faut louer tout le bateau — mais magique en groupe.',
      },
      {
        name: '3. La Felouque (authentique & ouverte)',
        description:
          'Bateau à voile complètement ouvert, peu de passagers (ou privatisable), expérience très authentique si la météo est bonne.',
        timing: 'À NE PAS PRENDRE EN ÉTÉ',
      },
      {
        name: '4. Option Road Trip (Bus)',
        description:
          'Si vous avez un budget limité et du temps, reliez les villes en bus en préparant bien vos visites en amont.',
      },
    ],
    tipsAndAddresses: [
      {
        title: 'Comparer & réserver sa croisière',
        detail:
          'Consultez les itinéraires et disponibilités entre Louxor et Assouan avant de réserver.',
        type: 'address',
        link: {
          label: 'Luxor and Aswan Cruise',
          url: 'https://fr.luxorandaswan.com/Egypt/croisi%C3%A8res-sur-le-nil/croisi%C3%A8res-sur-le-nil-louxor-assouan',
        },
      },
      {
        title: 'Contacts Felouque',
        detail:
          'Demandez des recommandations et contacts fiables sur les forums Facebook de voyageurs avant de réserver une croisière en felouque.',
        type: 'tip',
      },
      {
        title: 'NO-GO TRANSPORT : Évitez le train !',
        detail:
          'En mode road trip, évitez absolument les trains entre Le Caire, Louxor et Assouan : les lignes sont en mauvais état et il y a souvent des accidents.',
        type: 'nogo',
      },
    ],
    logistics: {
      howToGetThere:
        'Embarquement le plus souvent à Assouan (sens descendant vers Louxor en 3 nuits) ou à Louxor (4 nuits).',
      localTransport: 'Bateau + excursions organisées en minibus avec guide égyptologue.',
      bestTime: 'Octobre à avril (indispensable en felouque ouverte, à éviter l’été).',
      budgetNote: 'Bakchich habituel pour l’équipage du bateau à la fin de la croisière.',
    },
  },
  {
    id: 'aswan',
    name: 'Assouan & Temple de Philae',
    arabicSubtitle: 'أسوان ومعبد فيلة',
    region: 'nile',
    badge: 'Coup de cœur',
    recommendedDuration: '1 jour (+ 1 jour Abou Simbel)',
    shortTagline:
      'Rochers de granit rose, île sacrée de Philae et apéro royal au Sofitel Old Cataract',
    position: posAt(24.09, 32.9),
    cameraOffset: [2.1, 2.0, 2.8],
    heroImage: 'images/aswan-philae-cataract.jpg',
    gallery: [
      {
        src: 'images/aswan-philae-cataract.jpg',
        caption: 'Le temple d’Isis à Philae sur son île au cœur des eaux d’Assouan',
      },
    ],
    history: {
      era: 'Frontière historique de la Nubie & Sauvetage UNESCO (1960–1980)',
      summary:
        "À la première cataracte du Nil, Assouan marquait jadis la porte méridionale de l'Égypte pharaonique et le trait d'union avec la Nubie. Le temple de Philae, dédié à la déesse Isis, fut l'un des derniers bastions de la religion égyptienne antique avant d'être entièrement démonté bloc par bloc et déplacé sur l'île voisine d'Agilkia pour le sauver des eaux lors de la construction du Haut Barrage.",
      anecdotes: [
        "L'hôtel légendaire Sofitel Old Cataract surplombe la cataracte et le Nil : c'est ici qu'Agatha Christie écrivit une partie de « Mort sur le Nil ».",
      ],
    },
    mustSee: [
      {
        name: 'Le Temple de Philae (de jour ou spectacle de nuit)',
        description:
          "L'un des plus beaux temples d'Égypte, posé sur son île au milieu du fleuve. Le spectacle son et lumière de nuit est particulièrement sympa.",
      },
      {
        name: 'Apéro ou dîner au Sofitel Legend Old Cataract',
        description:
          "Faites-vous plaisir avec une vue magnifique sur le Nil et une cuisine excellente. Prix européens mais ça vaut largement le coup.",
      },
      {
        name: 'Si vous avez plus de temps',
        description:
          'Le Haut Barrage d’Assouan, le très beau Musée Nubien et le Monument à la gloire de l’amitié égypto-soviétique (URSS).',
      },
      {
        name: 'Sortie en felouque autour des îles',
        description: 'Superbe à la fin d’après-midi autour des rochers de granit.',
      },
    ],
    tipsAndAddresses: [
      {
        title: 'Comprendre le « Minimum Charge » au Sofitel Cataract',
        detail:
          "Au Sofitel Old Cataract (et dans plusieurs lieux chics égyptiens), on paie un « minimum charge » à l'entrée : c'est un montant minimum obligatoire pour accéder au lieu, dont toutes vos consommations (verres/plats) sont ensuite déduites.",
        type: 'address',
      },
      {
        title: 'NO-GO : Le village nubien touristique',
        detail:
          'Zappez le « village nubien » vendu dans tous les circuits : très artificiel et attrape-touristes, il ne vaut vraiment pas le coup.',
        type: 'nogo',
      },
      {
        title: 'ALERTE SANTÉ : Ne vous baignez PAS dans le Nil !',
        detail:
          "Ne faites pas l'erreur d'écouter ceux qui disent que l'eau est « propre » à Assouan : il y a beaucoup d'hépatite C due à l'eau contaminée. Admirez le Nil en felouque, jamais en maillot.",
        type: 'nogo',
      },
    ],
    logistics: {
      howToGetThere:
        'Vol intérieur depuis Le Caire (~1h25), point de départ/arrivée de croisière sur le Nil, ou bus depuis Louxor (évitez le train).',
      localTransport: 'Bateaux-navettes négociés pour l’île de Philae ; taxis/chauffeurs locaux.',
      bestTime: 'Toute la journée pour Philae + spectacle de nuit ou apéro coucher du soleil au Old Cataract.',
      budgetNote: 'Tarifs européens au Sofitel Old Cataract via minimum charge.',
    },
  },
  {
    id: 'abu-simbel',
    name: 'Abou Simbel',
    arabicSubtitle: 'أبو سمبل',
    region: 'nile',
    badge: 'Incontournable',
    recommendedDuration: '1 jour (excursion depuis Assouan)',
    shortTagline:
      'Les colosses vertigineux de Ramsès II face au lac Nasser — le choc monumental absolu',
    position: posAt(22.34, 31.63),
    cameraOffset: [2.1, 2.0, 2.8],
    heroImage: 'images/abu-simbel.jpg',
    gallery: [
      {
        src: 'images/abu-simbel.jpg',
        caption: 'La façade colossale de Ramsès II creusée dans la falaise d’Abou Simbel',
      },
    ],
    history: {
      era: 'Nouvel Empire — Règne de Ramsès II (XIIIe s. av. J.-C.)',
      summary:
        "Érigés à l'extrême sud pour impressionner la Nubie et proclamer la puissance divine de Ramsès II et de sa grande épouse Néfertari, les deux temples rupestres d'Abou Simbel sont un prodige doublement fou : taillés dans la montagne il y a 3 200 ans, puis découpés en plus de 1 000 blocs géants par l'UNESCO dans les années 1960 pour être remontés 65 mètres plus haut au-dessus du lac Nasser.",
      anecdotes: [
        '« Je ne me suis jamais sentie aussi petite sur Terre qu’à Abou Simbel » — un ressenti unanime dès qu’on arrive face aux 4 statues de 20 mètres.',
      ],
    },
    mustSee: [
      {
        name: 'Le Grand Temple de Ramsès II & le Petit Temple de Néfertari',
        description:
          '2 heures sur site pour contempler la façade titanesque et les salles hypostyles ornées de bas-reliefs militaires.',
        timing: 'Arrivée vers 9h00 (~2h sur place)',
      },
    ],
    tipsAndAddresses: [
      {
        title: 'Le rythme de l’excursion depuis Assouan',
        detail:
          'Départ très tôt d’Assouan en bus (vers 4h/5h), arrivée sur site vers 9h, 2 heures de visite sur place puis retour vers Assouan. Oui, c’est beaucoup de route pour peu de temps sur place, mais ça vaut largement chaque kilomètre !',
        type: 'tip',
      },
      {
        title: 'Option Dahabieh sur le Lac Nasser',
        detail:
          'Pour les amateurs de navigation hors normes, des croisières en Dahabieh existent directement sur le lac Nasser jusqu’à Abou Simbel.',
        type: 'tip',
      },
    ],
    logistics: {
      howToGetThere:
        'Excursion bus/minivan tôt le matin depuis Assouan (~3h30 à 4h aller), ou vol court Assouan → Abou Simbel.',
      localTransport: 'À pied sur le site au bord du lac Nasser.',
      bestTime: 'Matin dès 9h à l’arrivée des bus d’Assouan.',
      budgetNote: 'Prévoir petit-déjeuner à emporter, eau et pull pour la clim du bus à l’aube.',
    },
  },
  {
    id: 'white-black-desert',
    name: 'Désert Blanc & Désert Noir (Bahariya)',
    arabicSubtitle: 'الصحراء البيضاء والسوداء',
    region: 'desert',
    badge: 'Coup de cœur',
    recommendedDuration: '2 nuits',
    shortTagline:
      'Paysages lunaires de craie sculptée et sommets volcaniques noirs en bivouac bédouin sous les étoiles',
    position: posAt(27.55, 28.15),
    cameraOffset: [2.4, 2.2, 3.0],
    heroImage: 'images/white-black-desert.jpg',
    gallery: [
      {
        src: 'images/white-black-desert.jpg',
        caption: 'Formations calcaires blanches sculptées par le vent dans le Désert Blanc',
      },
    ],
    history: {
      era: 'Ancien fond marin crétacé & Culture bédouine du Désert Occidental',
      summary:
        "Il y a des dizaines de millions d'années, une mer recouvrait le Désert Occidental. En se retirant, elle a laissé d'immenses dépôts de craie blanche que le vent et le sable ont sculptés en champignons géants et silhouettes surréalistes, juste à côté des collines volcaniques basaltiques du Désert Noir. Voyager ici, c'est passer en quelques heures du vacarme du Caire au silence presque irréel du désert auprès des Bédouins.",
      anecdotes: [
        'Le contraste est saisissant entre les roches volcaniques sombres du Désert Noir et la blancheur éclatante de l’ancien lit marin du Désert Blanc.',
      ],
    },
    mustSee: [
      {
        name: 'Le Désert Noir & la Montagne de Cristal',
        description:
          'Dunes sombres coiffées de poudre volcanique noire et formations cristallines en chemin depuis Bahariya.',
      },
      {
        name: 'Le Désert Blanc & Bivouac sous les étoiles',
        description:
          'Dîner autour du feu préparé par votre guide bédouin au milieu des rochers champignons blancs et nuit magique en plein air.',
        timing: '2 nuits conseillées',
      },
    ],
    tipsAndAddresses: [
      {
        title: 'Comment répartir vos 2 nuits ?',
        detail:
          "Vu les 4h de route depuis Le Caire et l'étendue des paysages, restez 2 nuits : soit deux nuits en bivouac dans le désert, soit 1 nuit à Bahariya (la ville de l'oasis) et 1 nuit dans le désert.",
        type: 'tip',
      },
      {
        title: 'Nuits fraîches & hygiène de bivouac',
        detail:
          'Même quand il fait chaud le jour, les nuits chutent brutalement dans le désert : emportez polaire/coupe-vent, lingettes, mouchoirs et gel hydroalcoolique.',
        type: 'warning',
      },
    ],
    logistics: {
      howToGetThere:
        'Environ 4h de route depuis Le Caire jusqu’à l’oasis de Bahariya, puis transfert en Jeep 4x4 vers les deux déserts.',
      localTransport: 'Uniquement en Jeep 4x4 avec guide/chauffeur bédouin.',
      bestTime: 'Toute l’année (été comme hiver, idéal d’octobre à avril).',
      budgetNote: 'Excursions tout inclus au départ du Caire ou directement via Bahariya.',
    },
  },
  {
    id: 'siwa',
    name: 'Oasis de Siwa',
    arabicSubtitle: 'واحة سيوة',
    region: 'desert',
    badge: 'Hors des sentiers',
    recommendedDuration: '3 nuits minimum',
    shortTagline:
      'Oasis amazighe hors du temps : lacs salés turquoise, forteresse de Shali, Alexandre le Grand & dunes infinies',
    position: posAt(29.2, 25.52),
    cameraOffset: [2.4, 2.2, 3.0],
    heroImage: 'images/siwa-oasis.jpg',
    gallery: [
      {
        src: 'images/siwa-oasis.jpg',
        caption: 'La citadelle en terre de Shali, palmeraies et lacs salés de Siwa',
      },
    ],
    history: {
      era: 'Oracle d’Ammon (Alexandre le Grand) & Culture Amazighe millénaire',
      summary:
        "Perdue aux confins du désert près de la frontière libyenne, Siwa n'est pas arabe mais amazighe (berbère) et possède une histoire unique. Alexandre le Grand traversa le désert pour y être consacré fils d'Amon au Temple de l'Oracle, et la légende veut que Cléopâtre s'y soit baignée. Longtemps indépendante et sans cesse attaquée, la cité envoyait jadis ses jeunes hommes monter la garde hors des murs jusqu'à leurs 45 ans — donnant naissance à des unions reconnues entre hommes (conservées même après un mariage avec une femme au retour) jusqu'à ce que les Britanniques au XIXe siècle forcent leur interdiction.",
      anecdotes: [
        "Aujourd'hui, le salafisme venu de Libye a rendu les mœurs locales très conservatrices (et les magasins d'alcool ont fermé il y a ~15 ans), même si des relations discrètes subsistent et que l'on produit encore en catimini de l'alcool de dattes maison pour les chanceux !",
        'Pour les voyageurs, l’atmosphère reste incroyablement calme, détendue et hospitalière — un vrai bonheur après la frénésie du Caire.',
      ],
    },
    mustSee: [
      {
        name: 'Les Lacs d’eau salée',
        description:
          'Des bassins turquoise si concentrés en sel (plus encore que la mer Morte/Noire selon les locaux) que vous y flottez sans aucun effort.',
      },
      {
        name: 'Forteresse de Shali (gratuit)',
        description:
          'Dédale spectaculaire de maisons de terre et de sel (kershef) dominant toute l’oasis et sa mer de palmiers.',
      },
      {
        name: 'Temple de l’Oracle d’Ammon & Montagne des Morts',
        description:
          'Le temple antique consulté par Alexandre le Grand et les tombes rupestres de Gebel el-Mawta.',
      },
      {
        name: 'Fatnas Island, Gebel Dakrur & Bain de Cléopâtre',
        description:
          'Coucher de soleil culte à Fatnas Island (entrée gratuite mais boissons plus chères), baignade dans la source naturelle de Cléopâtre et colline de Gebel Dakrur.',
      },
      {
        name: 'Sources chaudes (Hot Spring Camps), Beit Siwa & Safari 4x4',
        description:
          'Bains chauds naturels dans des resto/hôtels-camps, maison traditionnelle de Siwa (modeste mais instructive) et gros safari 4x4 dans les dunes avec dîner et nuit dans le désert.',
      },
    ],
    programs: [
      {
        dayLabel: 'Séjour type (3 nuits min)',
        title: 'Oasis, Lacs salés, Histoire & Grand Erg',
        summary:
          'Vu les 11h de trajet depuis Le Caire, posez-vous au moins 3 nuits pour savourer le rythme paisible de Siwa.',
        highlights: [
          'Jour 1 : Forteresse de Shali (gratuit), Beit Siwa et coucher de soleil à Fatnas Island.',
          'Jour 2 : Demi-journée en voiture ou tuk-tuk aux lacs d’eau salée + Bain de Cléopâtre + sources chaudes en camp.',
          'Jour 3 : Temple de l’Oracle d’Ammon, Montagne des Morts, colline Gebel Dakrur puis safari 4x4 dans les dunes au coucher du soleil.',
        ],
      },
    ],
    tipsAndAddresses: [
      {
        title: 'Tenue & Baignade à Siwa',
        detail:
          'Aux lacs salés et aux sources chaudes, le bikini ne pose aucun problème. Au Bain de Cléopâtre en revanche, on est parfois entourée d’hommes : pour les femmes, gardez un tee-shirt ou adaptez selon votre ressenti sur place.',
        type: 'tip',
      },
      {
        title: 'Astuce Tuk-Tuk sur les sites éloignés',
        detail:
          "Les tuk-tuks et taxis sont géniaux pour explorer l'oasis si la météo est bonne, mais pour les sites isolés (Temple de l'Oracle, Montagne des Morts, Gebel Dakrur), demandez toujours au chauffeur de vous attendre, sinon vous galérerez au retour !",
        type: 'warning',
      },
      {
        title: 'Trajet Go Bus de nuit (22h30) : survie glaciale !',
        detail:
          "Les Égyptiens mettent la soufflerie/clim à fond même la nuit : prévoyez des habits TRÈS chauds, un masque de nuit, des mouchoirs et du gel hydroalcoolique (pas de papier ni savon sur les aires toutes les 3h). Comptez ~11h (dont 4h depuis Marsa Matruh avec pause + 3 checkpoints).",
        type: 'warning',
        link: {
          label: 'Gare Go Bus (Google Maps)',
          url: 'https://maps.app.goo.gl/FUv7D6tVs3jprXCN6',
        },
      },
    ],
    logistics: {
      howToGetThere:
        'Go Bus depuis Le Caire (départ 22h30, arrivée ~10h le lendemain, billet en ligne ou en gare) — ou voiture privée (~7h au lieu de 11h, plus cher).',
      localTransport: 'Tuk-tuk ou chauffeur privé à la demi-journée (négocié avec attente).',
      bestTime: 'Automne à printemps ; minimum 3 nuits sur place.',
      budgetNote: 'Entrée Shali gratuite ; boissons un peu plus chères à Fatnas Island.',
      links: [
        { label: 'Billets / Gare Go Bus', url: 'https://maps.app.goo.gl/FUv7D6tVs3jprXCN6' },
      ],
    },
  },
  {
    id: 'fayoum',
    name: 'Oasis de Fayoum & Village de Tunis',
    arabicSubtitle: 'الفيوم وقرية تونس',
    region: 'desert',
    badge: 'Hors des sentiers',
    recommendedDuration: '2 jours',
    shortTagline:
      'L’oasis la plus mignonne à 2h30 du Caire : poteries suisses, lac Qaroun et safari désertique',
    position: posAt(29.38, 30.4),
    cameraOffset: [2.1, 2.0, 2.8],
    heroImage: 'images/fayoum-oasis.jpg',
    gallery: [
      {
        src: 'images/fayoum-oasis.jpg',
        caption: 'Ruelles en terre et poteries artisanales du village de Tunis au Fayoum',
      },
    ],
    history: {
      era: 'De l’Antiquité gréco-romaine à l’école de poterie du XIXe siècle',
      summary:
        "À seulement 2h30 du Caire, l'oasis du Fayoum surgit comme un miracle de verdure et de sérénité. Au XIXe siècle, une artiste potière suisse s'installa dans le charmant village de Tunis et y fonda une école de céramique qui a transformé tout le village en foyer d'artisans potiers réputés dans toute l'Égypte.",
      anecdotes: [
        'C’est l’escapade nature la plus simple et la plus douce si vous voulez fuir Le Caire le temps d’un week-end sans faire 10h de route.',
      ],
    },
    mustSee: [
      {
        name: 'Le Village de Tunis (Céramiques & Lodges)',
        description:
          'Ateliers de poterie artisanale, ruelles fleuries face au lac et jolis éco-lodges pour déconnecter.',
      },
      {
        name: 'Montagne Qatrani & Forêt Pétrifiée',
        description:
          'Paysages géologiques saisissants ponctués de troncs fossilisés vieux de millions d’années.',
      },
      {
        name: 'Vallée des Pastèques, Qasr Qaroun & Médinet Madi',
        description:
          'Boules géologiques naturelles de la « Vallée des Pastèques » et vestiges antiques perdus dans les sables.',
      },
      {
        name: 'Baignade dans le lac & nuit dans le désert',
        description:
          'Fin d’excursion en 4x4 avec baignade dans les lacs du désert et nuit sous tente face aux étoiles.',
      },
    ],
    programs: [
      {
        dayLabel: 'Jour 1',
        title: 'Village de Tunis, Poterie & Douceur',
        summary:
          'Arrivée depuis Le Caire (2h30), découverte des ateliers de céramique du village de Tunis et nuit reposante en lodge face à la végétation inattendue.',
        highlights: ['Ateliers de poterie hérités de l’artiste suisse', 'Coucher de soleil au calme'],
      },
      {
        dayLabel: 'Jour 2',
        title: 'Safari Désert & Sites Archéologiques',
        summary:
          'Journée complète en 4x4 : Montagne Qatrani, forêt pétrifiée, Vallée des Pastèques, Qasr Qaroun, Médinet Madi, baignade dans le lac et nuit sous les étoiles.',
        highlights: [
          'Choisissez entre un camp convivial avec d’autres voyageurs (repas collectif en tentes)…',
          '…ou demandez au guide un campement plus isolé et sauvage juste avec votre groupe pour profiter du silence absolu !',
        ],
      },
    ],
    tipsAndAddresses: [
      {
        title: 'Camp collectif vs Camp isolé',
        detail:
          'Si vous rêvez de calme total pour observer la Voie lactée, précisez bien à votre guide que vous souhaitez un campement isolé uniquement pour votre groupe.',
        type: 'tip',
      },
      {
        title: 'Mœurs & Tenue',
        detail:
          "Les habitants sont habitués aux voyageurs mais l'oasis reste globalement conservatrice : adaptez votre tenue en respectant le ressenti sur place.",
        type: 'tip',
      },
    ],
    logistics: {
      howToGetThere: '2h30 de voiture ou transfert privé depuis Le Caire.',
      localTransport: 'À pied dans le village de Tunis ; 4x4 indispensable pour le Jour 2 dans le désert.',
      bestTime: 'Toute l’année ; idéal d’octobre à mai.',
      budgetNote: 'Très accessible pour un week-end nature depuis la capitale.',
    },
  },
  {
    id: 'dahab',
    name: 'Dahab & Mont Sinaï',
    arabicSubtitle: 'دهب وجبل سيناء',
    region: 'redsea',
    badge: 'Coup de cœur',
    recommendedDuration: '3 à 5 jours',
    shortTagline:
      'Paradis bohème du Sinaï : Blue Hole, bars pieds dans l’eau, Mont Sinaï & Colored Canyon',
    position: posAt(28.5, 34.51),
    cameraOffset: [2.2, 2.1, 2.9],
    heroImage: 'images/dahab-blue-hole.jpg',
    gallery: [
      {
        src: 'images/dahab-blue-hole.jpg',
        caption: 'Les eaux bleu profond du Blue Hole et récifs coralliens à Dahab',
      },
      {
        src: 'images/mount-sinai-canyon.jpg',
        caption: 'Lever du soleil sur le Mont Sinaï et parois ocres du Colored Canyon',
      },
    ],
    history: {
      era: 'Montagne sacrée du Sinaï & Repaire hippies/plongeurs depuis les années 70',
      summary:
        "Ancien village bédouin devenu un petit paradis bohème entre montagnes rouges et Mer Rouge (on aperçoit même l'Arabie Saoudite au loin !), Dahab est à part en Égypte. Ici, la lune brille de jour comme de nuit et les mœurs sont beaucoup plus occidentales : on s'habille comme on veut, on boit un verre dans la rue et on profite de bars en terrasse face aux récifs.",
      anecdotes: [
        'Au Sinaï, la culture bédouine reste très présente jusque dans les canyons rouges et autour du monastère Sainte-Catherine.',
      ],
    },
    mustSee: [
      {
        name: 'Snorkeling : Blue Hole + Abu Galum + Blue Lagoon',
        description:
          'Le trio mythique ! Récif vertigineux du Blue Hole, trajet en bateau/4x4 vers l’oasis marine d’Abu Galum et lagon translucide de Blue Lagoon.',
        timing: 'Pack ~40 $ (selon taux EGP)',
      },
      {
        name: 'Rando Mont Sinaï & Monastère Sainte-Catherine',
        description:
          'Ascension nocturne ou matinale dans les montagnes bibliques et granitiques du Sinaï.',
      },
      {
        name: 'Excursion White & Colored Canyon',
        description:
          'Gorges sculptées aux strates ocres, roses et blanches à couper le souffle au cœur du désert du Sinaï.',
      },
    ],
    tipsAndAddresses: [
      {
        title: 'Pack Blue Hole (~40 $) : l’astuce du déjeuner !',
        detail:
          "Prenez un pack tout compris via votre auberge ou les kiosques du centre (~40 $ pour parc, bateau, voiture et repas). MAIS attention : le repas inclus n'est servi qu'au retour vers 16h30/17h, et sur place les kiosques ne vendent que des chips ! Prenez un ÉNORME petit-déjeuner et emportez des sandwichs.",
        type: 'tip',
      },
      {
        title: 'OBLIGATOIRE : Passeport + Copie papier',
        detail:
          'Indispensable pour les 4 checkpoints sur la route depuis Le Caire ET exigé à l’entrée du Blue Hole (ils gardent la copie papier).',
        type: 'warning',
      },
      {
        title: 'Chaussures d’eau obligatoires',
        detail:
          'Les plages et entrées d’eau sont rocheuses avec des coraux venimeux : portez des chaussures d’eau (achetées avant ou pour quelques euros sur place ; palmes/masques se louent partout).',
        type: 'warning',
      },
      {
        title: 'Carte Google Maps des meilleurs restos, bars & cafés',
        detail:
          "La liste complète des spots recommandés par l'auberge sur place pour boire un verre ou bien manger à Dahab.",
        type: 'address',
        link: {
          label: 'Ouvrir la liste Dahab (Google Maps)',
          url: 'https://www.google.com/maps/placelists/list/xLoZIWRwRVmX2SWk-cjuIA',
        },
      },
      {
        title: 'Alerte minibus',
        detail:
          'Évitez si possible les minibus bon marché depuis Le Caire : les conducteurs ont tendance à s’endormir au volant ! Préférez Go Bus/We Bus (10h), voiture privée ou vol vers Charm el-Cheikh + 1h de route.',
        type: 'warning',
      },
    ],
    logistics: {
      howToGetThere:
        'Bus depuis Le Caire (~10h avec 4 checkpoints, passeport obligatoire), voiture privée ou vol vers Charm el-Cheikh puis 1h de voiture.',
      localTransport: 'Tout se fait à pied dans Dahab ou en pick-up/taxi bédouin pour les spots.',
      bestTime: 'Toute l’année ; idéal printemps et automne (parfait aussi en hiver).',
      budgetNote: '~40 $ le combo Blue Hole / Abu Galum / Blue Lagoon ; prix variables selon la livre.',
      links: [
        {
          label: 'Liste Restos & Bars Dahab',
          url: 'https://www.google.com/maps/placelists/list/xLoZIWRwRVmX2SWk-cjuIA',
        },
      ],
    },
  },
  {
    id: 'marsa-alam',
    name: 'Marsa Alam & Côte Sauvage (Quseir)',
    arabicSubtitle: 'مرسى علم والقصير',
    region: 'redsea',
    badge: 'Mer & Détente',
    recommendedDuration: '2 à 4 jours',
    shortTagline:
      'Mer Rouge sauvage : éco-lodge Marsa Shagra, tortues, mangroves & récifs préservés loin des foules',
    position: posAt(25.07, 34.9),
    cameraOffset: [2.2, 2.1, 2.9],
    heroImage: 'images/marsa-alam-red-sea.jpg',
    gallery: [
      {
        src: 'images/marsa-alam-red-sea.jpg',
        caption: 'Lagon turquoise, tortues et récifs préservés sur la côte de Marsa Alam',
      },
    ],
    history: {
      era: 'Ancien port antique de Quseir & Sanctuaire marin du Grand Sud',
      summary:
        "Beaucoup plus au sud que Hurghada, la côte entre Quseir et Marsa Alam reste le refuge des amoureux de nature brute : mangroves, réserves de chameaux et tombants coralliens d'une richesse extraordinaire. Bien qu'on y trouve aussi de grands resorts, on peut encore y dénicher des « camps » naturels au plus près de la faune marine.",
      anecdotes: [
        'À l’est, Quseir combine petite cité côtière authentique et très beaux spots de snorkeling et de plongée.',
      ],
    },
    mustSee: [
      {
        name: 'Éco-lodge Marsa Shagra',
        description:
          'Pas donné mais engagé pour l’écologie, nourriture excellente à la réputation solide et accès direct à un récif réputé.',
      },
      {
        name: 'Faune marine, réserve de chameaux & mangroves',
        description:
          'Tortues, dugongs, dauphins et paysages côtiers sauvages entre désert et lagon.',
      },
      {
        name: 'Quseir (plus au nord)',
        description: 'Super spot sur la côte Est pour la plongée et le snorkeling tranquille.',
      },
    ],
    tipsAndAddresses: [
      {
        title: 'Fuyez les resorts : cherchez des « camps »',
        detail:
          'Pour éviter l’ambiance club tout-inclus sans âme, cherchez spécifiquement des « camps » naturels éco-responsables le long de la côte.',
        type: 'tip',
      },
      {
        title: 'Avion fortement conseillé',
        detail:
          'Marsa Alam est très au sud : privilégiez l’avion (sinon comptez ~12h de bus fatigantes).',
        type: 'tip',
      },
    ],
    logistics: {
      howToGetThere: 'Vol intérieur vers l’aéroport de Marsa Alam (recommandé) ou ~12h en bus.',
      localTransport: 'Transferts organisés par votre camp ou éco-lodge.',
      bestTime: 'Toute l’année ; eau superbe au printemps et à l’automne.',
      budgetNote: 'Marsa Shagra est haut de gamme ; des camps plus simples existent à coût modéré.',
    },
  },
  {
    id: 'red-sea-resorts',
    name: 'Ras Mohammed, Hurghada, Sharm & Ras Sudr',
    arabicSubtitle: 'رأس محمد وشرم الشيخ والغردقة',
    region: 'redsea',
    badge: 'Mer & Détente',
    recommendedDuration: '2 à 3 jours (selon activité)',
    shortTagline:
      'Le verdict franc du Routard : top plongée/kitesurf vs piège des grands resorts sans âme',
    position: posAt(27.55, 33.9),
    cameraOffset: [2.2, 2.1, 2.9],
    heroImage: 'images/dahab-blue-hole.jpg',
    gallery: [
      {
        src: 'images/dahab-blue-hole.jpg',
        caption: 'Récifs de la Mer Rouge et eaux limpides du Sinaï',
      },
    ],
    history: {
      era: 'De la réserve marine de Ras Mohammed aux stations balnéaires modernes',
      summary:
        "La Mer Rouge égyptienne offre certains des plus beaux fonds marins accessibles de la planète. Mais toutes les côtes ne se valent pas côté ambiance : là où Dahab et Marsa Shagra cultivent l'authenticité, les grands hubs balnéaires comme Hurghada ou Sharm el-Sheikh vivent en vase clos derrière les grilles de leurs complexes hôteliers.",
      anecdotes: [
        'Pour les amateurs de glisse, Ras Sudr dans le Sinaï est un spot reconnu de kitesurf proche du Caire.',
      ],
    },
    mustSee: [
      {
        name: 'Parc National de Ras Mohammed (Sinaï)',
        description:
          'Site exceptionnel pour le snorkeling et la plongée bouteille au bout de la péninsule du Sinaï.',
      },
      {
        name: 'Ras Sudr (Kitesurf)',
        description:
          'Sur la côte ouest du Sinaï, le spot phare des amateurs de kitesurf.',
      },
      {
        name: 'El Gouna (près d’Hurghada)',
        description:
          'Station lagunaire soignée et agréable pour profiter de la mer, même si l’authenticité n’y est pas.',
      },
    ],
    tipsAndAddresses: [
      {
        title: 'Verdict franc : Hurghada & Sharm el-Sheikh',
        detail:
          "Excellents points de chute si vous venez UNIQUEMENT pour la plongée sous-marine. En dehors de ça, il n'y a quasiment pas de vie locale en dehors des grands hôtels type resort et les activités sont très limitées. Si vous cherchez l'âme égyptienne, filez plutôt à Dahab !",
        type: 'warning',
      },
      {
        title: 'Tenue & assurance plongée/kite',
        detail:
          'Tenue européenne sans problème dans ces zones touristiques. Vérifiez que votre assurance voyage couvre la plongée et le kitesurf.',
        type: 'tip',
      },
    ],
    logistics: {
      howToGetThere: 'Vols directs fréquents vers Sharm el-Sheikh et Hurghada ; route 3h depuis Le Caire pour Ras Sudr.',
      localTransport: 'Taxis locaux ou navettes des centres de plongée.',
      bestTime: 'Toute l’année ; vent régulier pour le kitesurf à Ras Sudr.',
      budgetNote: 'Très variable selon formule resort ou sortie plongée à la journée.',
    },
  },
];

export const DESTINATIONS_BY_ID: Record<string, Destination> = Object.fromEntries(
  DESTINATIONS.map((d) => [d.id, d]),
);
