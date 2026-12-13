import { DishItem, LexiconEntry, SocietyTopic } from '../types/guide';

export const EGYPT_INTRO = {
  headline: "L'Égypte en quelques mots",
  lead: "L'Égypte est un pays fascinant, qui déborde d'histoire, d'énergie, de contradictions et de vie.",
  paragraphs: [
    "On y vient pour les pyramides et les temples mythiques — et on découvre bien plus que ça : une lumière incroyable sur le Nil, des déserts qui semblent hors du temps, des villes qui ne dorment jamais, une culture omniprésente, de la musique partout, et des rencontres inattendues.",
    "C'est un endroit où tout est intense : les couleurs, les sons, les discussions, les émotions. On peut passer d'un chaos total dans une rue du Caire à un silence presque irréel au milieu du désert en quelques heures. Peu de pays offrent des contrastes aussi forts.",
    "Oui, l'Égypte demande un peu d'adaptation et de lâcher-prise. Mais elle le rend au centuple. Si vous venez avec curiosité et ouverture d'esprit, vous allez vivre une expérience marquante, parfois surprenante, souvent magnifique. Un voyage dont on ne revient pas tout à fait pareil.",
  ],
};

export interface TimelineEra {
  period: string;
  shortDate: string;
  emoji: string;
  title: string;
  image: string;
  kidFriendlyStory: string;
  funFact: string;
  keySites: string;
}

export const HISTORICAL_TIMELINE: TimelineEra[] = [
  {
    period: 'Il y a 5 000 ans (c. 3100 – 2180 av. J.-C.)',
    shortDate: '-3100',
    emoji: '🔺',
    title: 'Les Bâtisseurs des Pyramides',
    image: 'images/hero-giza.jpg',
    kidFriendlyStory:
      "Deux grands royaumes s'unissent le long du Nil pour former un seul pays : l'Égypte des pharaons ! Pour protéger leurs rois dans l'au-delà, les architectes inventent d'abord les pyramides à marches à Saqqara, puis construisent les trois géantes de Gizeh — si immenses qu'elles étaient les plus hauts monuments du monde pendant près de 4 000 ans !",
    funFact:
      "La toute première pyramide en pierre de l'histoire n'est pas à Gizeh, mais à Saqqara (dessinée par l'architecte Imhotep).",
    keySites: 'Saqqara, Dahchour, Gizeh',
  },
  {
    period: 'L’Âge d’Or des Temples (c. 1550 – 1070 av. J.-C.)',
    shortDate: '-1550',
    emoji: '👑',
    title: 'Pharaons Légendaires & Vallée des Rois',
    image: 'images/luxor-hatshepsut-kings.jpg',
    kidFriendlyStory:
      "Fini les pyramides trop faciles à repérer pour les voleurs : les pharaons cachent désormais leurs tombeaux dans les falaises secrètes de la Vallée des Rois à Louxor ! C'est le temps des reines audacieuses comme Hatchepsout, du jeune Toutânkhamon et du roi bâtisseur Ramsès II.",
    funFact:
      'À Karnak, la grande salle compte 134 colonnes géantes gravées comme une bande dessinée géante en pierre.',
    keySites: 'Louxor, Karnak, Vallée des Rois, Abou Simbel',
  },
  {
    period: 'Rencontre avec la Grèce (332 av. J.-C. – IVe s.)',
    shortDate: '-332',
    emoji: '🏛️',
    title: 'Alexandre le Grand & Cléopâtre',
    image: 'images/siwa-oasis.jpg',
    kidFriendlyStory:
      "Un jeune roi grec, Alexandre le Grand, traverse tout le désert à dos de chameau jusqu'à la lointaine oasis de Siwa pour consulter l'Oracle du dieu Ammon ! Plus tard, la célèbre reine Cléopâtre règne sur une Égypte où se mélangent dieux égyptiens et culture grecque.",
    funFact:
      "À Assouan, le magnifique temple de l'île de Philae a été dédié à la déesse Isis à cette époque.",
    keySites: 'Oasis de Siwa (Oracle d’Ammon), Philae',
  },
  {
    period: 'Les Premiers Chrétiens d’Égypte (Ier – VIIe s.)',
    shortDate: 'Ier s.',
    emoji: '⛪',
    title: 'L’Égypte Copte & l’Église Suspendue',
    image: 'images/cairo-coptic-zamalek.jpg',
    kidFriendlyStory:
      "Bien avant l'arrivée de l'Islam, l'Égypte devient l'un des tout premiers foyers du christianisme dans le monde ! Des moines construisent les premiers monastères cachés dans le désert, et au Vieux Caire naît la célèbre Église Suspendue bâtie au-dessus d'anciennes tours romaines.",
    funFact:
      "Aujourd'hui encore, environ 10 % des Égyptiens sont chrétiens coptes et perpétuent cette histoire millénaire.",
    keySites: 'Quartier Copte du Caire, Monastères St-Antoine & St-Paul',
  },
  {
    period: 'Sultans, Citadelles & Grands Souks (641 – XIXe s.)',
    shortDate: '641',
    emoji: '🕌',
    title: 'Les Mille Minarets du Caire Islamique',
    image: 'images/cairo-islamic.jpg',
    kidFriendlyStory:
      "Le Caire est fondé au Xe siècle et devient l'une des capitales les plus brillantes du monde arabe. Le sultan Saladin construit sa grande citadelle sur la colline, et les ruelles s'animent de mosquées sculptées, de lanternes en cuivre et du grand bazar de Khan el-Khalili où négocient marchands d'épices et voyageurs.",
    funFact:
      "Le vendredi matin est le moment le plus calme pour se promener dans les souks du Caire (avec une pause prière entre 12h et 14h).",
    keySites: 'Rue Al-Muizz, Khan el-Khalili, Citadelle El-Saladin',
  },
  {
    period: 'Le Grand Défi Moderne (XXe – XXIe siècle)',
    shortDate: 'Aujourd’hui',
    emoji: '🚀',
    title: 'Temples Sauvés des Eaux & Mégapole Vivante',
    image: 'images/abu-simbel.jpg',
    kidFriendlyStory:
      "Dans les années 1960, la construction du grand barrage d'Assouan menace de noyer Abou Simbel et Philae ! Des ingénieurs du monde entier découpent alors les temples géants en milliers de blocs comme un puzzle colossal pour les remonter à l'abri. Aujourd'hui, Le Caire vibre à 25 millions d'habitants face au tout nouveau Grand Egyptian Museum.",
    funFact:
      'Pour sauver Abou Simbel, les colosses de Ramsès II ont été remontés 65 mètres plus haut au-dessus du lac Nasser.',
    keySites: 'Haut Barrage d’Assouan, Abou Simbel, GEM',
  },
];

export const SOCIETY_TOPICS: SocietyTopic[] = [
  {
    id: 'hospitalite',
    emoji: '🤝',
    title: 'Hospitalité, Politesse & Humour',
    subtitle: 'Décoder les gestes du quotidien en un clic',
    image: 'images/cairo-ahwa-culture.jpg',
    scenarios: [
      {
        emoji: '🍵',
        situation: 'On m’invite spontanément à boire un thé ou on m’offre un petit cadeau…',
        answer:
          "Acceptez avec le sourire ! L'entraide et l'accueil des étrangers sont sacrés. Refuser une invitation ou un cadeau est mal vu, comme si vous rejetiez la générosité de la personne.",
      },
      {
        emoji: '🙅',
        situation: 'J’offre quelque chose (gâteau, cigarette) ou je paie un service, et on me dit « Non » !',
        answer:
          "C'est une règle de politesse égyptienne ! Ils disent non la première fois par pudeur. Insistez gentiment 2 ou 3 fois jusqu'à ce qu'ils acceptent — et pour un service rendu, ils attendent bien sûr d'être payés.",
      },
      {
        emoji: '😄',
        situation: 'Des amis égyptiens se taquinent beaucoup ou me font plein de compliments !',
        answer:
          "C'est leur façon de montrer leur affection et de vous mettre à l'aise ! Ils adorent complimenter votre tenue, votre danse ou vos quelques mots d'arabe, et sont très fiers de leur pays : dites-leur ce que vous aimez en Égypte, ils seront aux anges.",
      },
      {
        emoji: '🎶',
        situation: 'Pourquoi entend-on de la musique absolument partout ?',
        answer:
          'La musique, le chant et la danse (notamment la danse orientale) rythment chaque rue, taxi, café et fête : elle fait partie intégrante de l’âme égyptienne.',
      },
    ],
  },
  {
    id: 'politique',
    emoji: '🏛️',
    title: 'Politique, Économie & Prudence',
    subtitle: 'Les règles simples pour éviter les maladresses',
    image: 'images/cairo-nile-felucca.jpg',
    scenarios: [
      {
        emoji: '📷',
        situation: 'Je veux prendre une photo dans la rue devant un bâtiment entouré d’un haut mur.',
        answer:
          "Rangez vite l'appareil ! S'il y a un grand mur protecteur et des guérites, c'est très probablement une enceinte militaire ou une ambassade. Les photos y sont strictement interdites sous un régime militaire strict.",
        important: true,
      },
      {
        emoji: '🗣️',
        situation: 'Puis-je parler politique ou faire des remarques en français dans la rue ?',
        answer:
          "Évitez la politique avec des inconnus (beaucoup soutiennent le régime ou restent prudents). Et attention : beaucoup d'Égyptiens ont appris le français à l'école et pourraient vous comprendre et vous répondre !",
        important: true,
      },
      {
        emoji: '💶',
        situation: 'Pourquoi les prix changent-ils vite et pourquoi les pourboires comptent tant ?',
        answer:
          "Le salaire moyen est autour de 100 à 200 € par mois. Après un maintien artificiel de la livre égyptienne, le FMI a forcé sa dévaluation : la monnaie a chuté et l'inflation frappe fort. Gardez cette réalité en tête avec bienveillance.",
      },
    ],
  },
  {
    id: 'religion',
    emoji: '🌙',
    title: 'Religion, Mœurs & « Vivons cachés »',
    subtitle: 'Comprendre le contraste entre traditions et vie nocturne',
    image: 'images/cairo-coptic-zamalek.jpg',
    scenarios: [
      {
        emoji: '⛪',
        situation: 'Qui vit en Égypte côté religions et comment s’affichent les couples ?',
        answer:
          "Environ 90 % de musulmans et ~10 % de chrétiens (surtout Coptes). La religion rythme le quotidien, les bisous sur la bouche en public sont interdits et les voisins veillent au respect des mœurs.",
      },
      {
        emoji: '💛',
        situation: 'Pourquoi deux hommes se tiennent-ils la main ou s’appellent « Habibi » ?',
        answer:
          "Entre amis hétérosexuels, se tenir par le bras ou la main et s'appeler « Habibi » (chéri) est un signe d'amitié fraternelle tout à fait normal ! En revanche, l'homosexualité est réprimée et les applis de rencontre sont piégées par la police : prudence absolue.",
        important: true,
      },
      {
        emoji: '🍻',
        situation: 'Peut-on boire un verre en Égypte si l’alcool est en principe interdit ?',
        answer:
          "Le droit mêle droit civil français et charia. En pratique, Coptes et de nombreux musulmans boivent à l'abri des regards (« vivons bien, vivons cachés ») : bars sans terrasse sur rue, rooftops d'hôtels, felouques sur le Nil (hors Ramadan). Le cannabis, bien qu'illégal, est parfois proposé par des Bédouins dans le Sud et le Sinaï.",
      },
    ],
  },
];

export const EGYPTIAN_DISHES: DishItem[] = [
  {
    name: 'Le Petit-Déj Égyptien (Mezze)',
    arabicName: 'Foul, Taameya & Baba Ghanouj',
    emoji: '🥙',
    image: 'images/food/foul.jpg',
    gallery: [
      { src: 'images/food/foul.jpg', label: 'Foul (fèves mijotées aux épices et citron)' },
      { src: 'images/food/taameya.jpg', label: 'Taameya (falafel vert égyptien aux pois cassés)' },
      { src: 'images/food/baba-ghanouj.jpg', label: 'Baba Ghanouj (caviar d’aubergines au sésame)' },
    ],
    category: 'Petit-déj & Street-food',
    description:
      'Très copieux (on le prend souvent au déjeuner !), il réunit foul (fèves cousines du pois chiche), taameya (falafel vert aux pois cassés), baba ghanouj (caviar d’aubergines) et tomates au fromage.',
    routardNote:
      'Parfait à table en mezze à partager ou à emporter dans de petits sandwichs chauds.',
  },
  {
    name: 'Kochari',
    arabicName: 'كشري',
    emoji: '🍲',
    image: 'images/egypt-food-mezze.jpg',
    category: 'Petit-déj & Street-food',
    description:
      'Le plat populaire culte du pays : pâtes, riz, lentilles, pois chiches, oignons frits croustillants, sauce tomate et sauce à l’ail vinaigrée.',
    routardNote:
      'Dit comme ça c’est bizarre, mais dans l’assiette c’est réconfortant, économique et plutôt très bon !',
  },
  {
    name: 'Fétir Mésheltet',
    arabicName: 'فطير مشلتت',
    emoji: '🥐',
    image: 'images/food/feteer.jpg',
    category: 'Douceur',
    description:
      'Pâte feuilletée dorée servie au dessert ou au petit-déj avec du miel noir de canne à sucre, du fromage vieux fort (gebna adima) ou du tahini (sauce sésame).',
    routardNote: 'Ultra feuilleté et généreux : parfait à partager.',
  },
  {
    name: 'Molokhya',
    arabicName: 'ملوخية',
    emoji: '🥣',
    image: 'images/food/molokhia.jpg',
    category: 'Plat mijoté & Viande',
    description:
      'Soupe épaisse et parfumée de feuilles de corètes potagères mijotées à l’ail et à la coriandre.',
    routardNote: 'Un grand classique familial à goûter au moins une fois avec du riz.',
  },
  {
    name: 'Hamam Mahshi',
    arabicName: 'حمام محشي',
    emoji: '🍗',
    image: 'images/food/hamam.jpg',
    category: 'Plat mijoté & Viande',
    description:
      'Pigeon entier farci au riz ou au blé vert épicé puis doré au four ou à la poêle.',
    routardNote: 'Spécialité traditionnelle très appréciée des Égyptiens le soir.',
  },
  {
    name: 'Mahshi',
    arabicName: 'محشي',
    emoji: '🫑',
    image: 'images/food/mahshi.jpg',
    category: 'Plat mijoté & Viande',
    description:
      'Assortiment de légumes (courgettes, aubergines, poivrons, chou ou feuilles de vigne) fourrés au riz aux herbes.',
    routardNote: 'Savoureux et léger pour changer des grillades.',
  },
  {
    name: 'Hawawshi',
    arabicName: 'حواوشي',
    emoji: '🫓',
    image: 'images/food/hawawshi.jpg',
    category: 'Petit-déj & Street-food',
    description:
      'Sorte de calzone croustillante égyptienne : pain farci à la viande hachée épicée (ou aux légumes) et passé au four.',
    routardNote: 'Délicieux sur le pouce le soir.',
  },
  {
    name: 'Kofta',
    arabicName: 'كفتة',
    emoji: '🍢',
    image: 'images/food/kofta.jpg',
    category: 'Plat mijoté & Viande',
    description:
      'Boulettes allongées de bœuf épicé grillées sur brochettes au feu de bois.',
    routardNote: 'Valeur sûre servie partout avec pain chaud et tahini.',
  },
  {
    name: 'Shish Taouk',
    arabicName: 'شيش طاووق',
    emoji: '🔥',
    image: 'images/food/shish-taouk.jpg',
    category: 'Plat mijoté & Viande',
    description:
      'Brochettes de viande de poulet marinée tendre et légèrement épicée, grillées au charbon.',
    routardNote: 'Simple, tendre et idéal pour tous les palais.',
  },
  {
    name: 'Kebda',
    arabicName: 'كبدة',
    emoji: '🥪',
    image: 'images/food/kebda.jpg',
    category: 'Petit-déj & Street-food',
    description:
      'Foie émincé sauté minute à l’ail, cumin et piment vert, servi en sandwich ou à l’assiette.',
    routardNote: 'Pour les aficionados uniquement !',
  },
];

export const ARABIC_LEXICON: LexiconEntry[] = [
  {
    emoji: '👋',
    arabicPhonetic: 'Salam Aleikoum',
    french: 'Bonjour / La paix soit sur vous',
    context: 'Salutation universelle respectueuse en entrant quelque part.',
  },
  {
    emoji: '😊',
    arabicPhonetic: 'Ahlan / Izayak ?',
    french: 'Salut / Comment ça va ?',
    context: 'Réponse chaleureuse : « Tamam, Elhamdulillah » (Très bien, merci Dieu).',
  },
  {
    emoji: '🙏',
    arabicPhonetic: 'Shokran (gazilan)',
    french: 'Merci (beaucoup)',
    context: 'Votre sésame de politesse au quotidien.',
  },
  {
    emoji: '✋',
    arabicPhonetic: 'La, shokran',
    french: 'Non, merci',
    context: 'Idéal avec le sourire face aux rabatteurs à Gizeh ou Khan el-Khalili.',
  },
  {
    emoji: '🤝',
    arabicPhonetic: 'Min fadlak / Min fadlik',
    french: 'S’il vous plaît (homme / femme)',
    context: 'Très apprécié dès qu’on demande son chemin ou l’addition.',
  },
  {
    emoji: '💰',
    arabicPhonetic: 'Bikam da ?',
    french: 'C’est combien ?',
    context: 'À demander AVANT de monter dans un tuk-tuk, une felouque ou d’acheter.',
  },
  {
    emoji: '😲',
    arabicPhonetic: 'Ghali awi !',
    french: 'C’est beaucoup trop cher !',
    context: 'Indispensable au souk pour diviser le prix par 3 à 5 avec humour.',
  },
  {
    emoji: '🛑',
    arabicPhonetic: 'Khalas / Mafish moshkila',
    french: 'Stop / Pas de problème',
    context: '« Khalas » stoppe une insistance ; « Mafish moshkila » détend l’ambiance.',
  },
  {
    emoji: '🚀',
    arabicPhonetic: 'Yalla !',
    french: 'Allez ! On y va !',
    context: 'Le cri de ralliement préféré des Égyptiens.',
  },
  {
    emoji: '😌',
    arabicPhonetic: 'Ma’alesh',
    french: 'Ce n’est pas grave / Patience',
    context: 'La philosophie zen du Caire face aux retards et imprévus.',
  },
  {
    emoji: '💛',
    arabicPhonetic: 'Habibi / Habibti',
    french: 'Mon ami(e) / Mon cher / Ma chère',
    context: 'Terme affectueux courant dans la rue comme entre amis.',
  },
  {
    emoji: '💧',
    arabicPhonetic: 'Mayya / El-hesab',
    french: 'Eau / L’addition',
    context: '« Mayya » pour de l’eau en bouteille, « El-hesab min fadlak » au resto.',
  },
];
