import { Itinerary } from '../types/guide';

export const ITINERARIES: Itinerary[] = [
  {
    id: '7j',
    days: 7,
    daysLabel: '7 jours',
    title: 'L’Essentiel Pharaonique',
    subtitle: 'Pyramides, Grand Musée, Louxor, Assouan & Abou Simbel en mode express',
    totem: 'sphinx',
    totemName: 'Le Sphinx',
    totemEmoji: '🦁',
    totemTagline: 'Gardien des Pyramides — le sprint royal des merveilles antiques',
    idealFor: 'Premier voyage court ou vacances d’une semaine',
    pace: 'Intense',
    budgetEstimate: '900 – 1 400 € (vols intérieurs inclus)',
    accentColor: '#E6B85C',
    stopIds: ['cairo-giza', 'cairo-historic', 'aswan', 'abu-simbel', 'luxor'],
    segments: [
      {
        dayRange: 'Jour 1',
        destinationId: 'cairo-giza',
        title: 'Gizeh & Grand Egyptian Museum',
        summary:
          'Arrivée tôt à Gizeh (8h30), petit-déjeuner ou déjeuner chez Khufu’s / 9 Pyramids Lounge (réservé la veille), puis GEM juste à côté.',
        transport: 'Uber / Careem depuis le centre',
        durationNote: '1 journée dense',
        keyTip:
          'Évitez vendredi/samedi à Gizeh, ne payez pas l’intérieur des pyramides et ignorez les faux guides.',
      },
      {
        dayRange: 'Jour 2',
        destinationId: 'cairo-historic',
        title: 'Le Caire Islamique, Khan el-Khalili & Felouque',
        summary:
          'Bab Zuweila & marché Khayamiya, rue Al-Muizz, Khan el-Khalili, puis fin d’après-midi en felouque au coucher du soleil à Dok Dok ou Maadi.',
        transport: 'Uber + marche',
        durationNote: '1 journée',
        keyTip:
          'Les monuments ferment à 15h/16h ; divisez les prix par 3 à 5 au souk et achetez de quoi boire avant la felouque.',
      },
      {
        dayRange: 'Jour 3',
        destinationId: 'aswan',
        title: 'Cap au Sud : Assouan & Temple de Philae',
        summary:
          'Vol matinal pour Assouan, visite du magnifique temple insulaire de Philae (spectacle son & lumière possible le soir) et apéro/dîner au Sofitel Legend Old Cataract.',
        transport: 'Vol intérieur Le Caire → Assouan (~1h25)',
        durationNote: '1 journée',
        keyTip:
          'Zappez le village nubien (attrape-touristes) et ne vous baignez jamais dans le Nil (hépatite C).',
      },
      {
        dayRange: 'Jour 4',
        destinationId: 'abu-simbel',
        title: 'L’Expédition Abou Simbel',
        summary:
          'Départ avant l’aube d’Assouan, arrivée vers 9h devant les colosses de Ramsès II (2h sur site) puis retour à Assouan. Sensation vertigineuse garantie.',
        transport: 'Bus / minivan depuis Assouan (~3h30 aller)',
        durationNote: '1 journée (lever très tôt)',
        keyTip:
          'Beaucoup de route pour 2h sur place, mais c’est l’un des monuments les plus stupéfiants de la planète.',
      },
      {
        dayRange: 'Jours 5 – 6',
        destinationId: 'luxor',
        title: 'Louxor — Thèbes sur les deux rives',
        summary:
          'Remontée vers Louxor : Vallée des Rois, temple d’Hatchepsout, temples de Karnak et de Louxor, et survol en montgolfière à l’aube si votre budget suit.',
        transport: 'Bus / chauffeur privé Assouan → Louxor (évitez le train)',
        durationNote: '2 jours complets',
        keyTip:
          'Vérifiez la réputation de la compagnie de montgolfière avant de réserver ; méfiez-vous des rabatteurs.',
      },
      {
        dayRange: 'Jour 7',
        destinationId: 'cairo-historic',
        title: 'Retour au Caire (Quartier Copte ou Zamalek) & Départ',
        summary:
          'Vol retour vers Le Caire, balade apaisante dans les ruelles arborées de Zamalek, Cairo Tower avec coupe-file ou Église Suspendue avant le vol international.',
        transport: 'Vol Louxor → Le Caire (~1h10)',
        durationNote: 'Demi-journée / Retour',
        keyTip: 'Gardez une marge confortable avant votre vol retour et vos derniers bakchichs en petite monnaie.',
      },
    ],
  },
  {
    id: '11j',
    days: 11,
    daysLabel: '11 jours',
    title: 'Le Classique : Nil & Mer Rouge',
    subtitle: 'Le meilleur équilibre : Le Caire, Croisière mythique sur le Nil & chill à Dahab',
    totem: 'pharaoh',
    totemName: 'Le Pharaon',
    totemEmoji: '👑',
    totemTagline: 'Souverain des Deux Terres — la voie royale entre Nil, temples et Mer Rouge',
    idealFor: 'Ceux qui veulent allier temples millénaires, croisière et snorkeling',
    pace: 'Équilibré',
    budgetEstimate: '1 200 – 1 900 €',
    accentColor: '#19C6BC',
    stopIds: ['cairo-giza', 'cairo-historic', 'aswan', 'abu-simbel', 'nile-cruise', 'luxor', 'dahab'],
    segments: [
      {
        dayRange: 'Jours 1 – 3',
        destinationId: 'cairo-historic',
        title: '3 jours au Caire : Égyptologie, Caire Islamique & Zamalek',
        summary:
          'J1 : Gizeh + GEM (+ Saqqara si énergie). J2 : Bab Zuweila / Al-Muizz / Khan el-Khalili / Citadelle / Felouque. J3 : Quartier Copte (Église Suspendue) + Zamalek & Cairo Tower au coucher du soleil.',
        transport: 'Uber / inDrive + marche',
        durationNote: '3 jours',
        keyTip:
          'Achetez le pass du complexe Qalawun tôt le matin sur Al-Muizz et goûtez le kochari et un ahwa (Halawa Café).',
      },
      {
        dayRange: 'Jour 4',
        destinationId: 'aswan',
        title: 'Assouan : Philae, Barrage & Old Cataract',
        summary:
          'Vol pour Assouan, temple de Philae, Musée Nubien / Haut Barrage, puis coucher de soleil royal au Sofitel Old Cataract (système de minimum charge).',
        transport: 'Vol intérieur Le Caire → Assouan',
        durationNote: '1 journée',
        keyTip: 'Prévoyez du cash en EGP et une tenue un peu soignée pour le Sofitel Old Cataract.',
      },
      {
        dayRange: 'Jour 5',
        destinationId: 'abu-simbel',
        title: 'Abou Simbel à l’aube',
        summary:
          'Excursion matinale vers la frontière nubienne face aux 4 colosses de Ramsès II, puis embarquement sur votre croisière à Assouan.',
        transport: 'Bus excursion depuis Assouan',
        durationNote: 'Matinée + embarquement',
        keyTip: 'Emportez pull/polaire pour la clim matinale du bus et de l’eau en bouteille.',
      },
      {
        dayRange: 'Jours 6 – 8',
        destinationId: 'nile-cruise',
        title: 'Croisière Assouan → Louxor & 2 jours à Louxor',
        summary:
          'Navigation paisible sur le Nil avec guide égyptologue inclus, puis 2 jours intenses à Louxor : Vallée des Rois, Hatchepsout, Karnak, temple de Louxor et montgolfière.',
        transport: 'Bateau de croisière (ou Dahabieh / Felouque hors été)',
        durationNote: '3 jours',
        keyTip:
          'La croisière évite le stress des faux guides tout en offrant les plus beaux paysages d’Égypte.',
      },
      {
        dayRange: 'Jours 9 – 11',
        destinationId: 'dahab',
        title: 'Dahab & Blue Hole (Sinaï)',
        summary:
          'Transition vers la Mer Rouge : snorkeling au Blue Hole + Abu Galum + Blue Lagoon (~40 $ tout compris), bars les pieds dans l’eau et option Mont Sinaï ou Colored Canyon.',
        transport: 'Vol via Le Caire ou Charm el-Cheikh + 1h voiture (ou bus de nuit)',
        durationNote: '3 jours',
        keyTip:
          'Passeport + copie obligatoires pour le Blue Hole ; prenez un énorme petit-déj et des sandwichs car le déjeuner du pack est servi vers 16h30 !',
      },
    ],
  },
  {
    id: '15j',
    days: 15,
    daysLabel: '15 jours',
    title: 'Grand Tour : Pharaons, Désert Blanc & Sinaï',
    subtitle: 'L’itinéraire complet avec nuit magique sous les étoiles du Désert Blanc',
    totem: 'ra',
    totemName: 'Râ (Faucon Solaire)',
    totemEmoji: '🦅',
    totemTagline: 'L’astre qui embrase l’Égypte — dunes lunaires, temples et Sinaï',
    idealFor: 'Voyageurs curieux voulant les 4 visages de l’Égypte (villes, Nil, désert, mer)',
    pace: 'Approfondi',
    budgetEstimate: '1 500 – 2 400 €',
    accentColor: '#F0715E',
    stopIds: [
      'cairo-giza',
      'cairo-historic',
      'white-black-desert',
      'aswan',
      'abu-simbel',
      'nile-cruise',
      'luxor',
      'dahab',
    ],
    segments: [
      {
        dayRange: 'Jours 1 – 3',
        destinationId: 'cairo-historic',
        title: 'Le Caire & Gizeh — Immersion totale',
        summary:
          '3 jours complets : plateau de Gizeh & GEM, Saqqara, Caire Islamique, Khan el-Khalili, Citadelle, Quartier Copte, Zamalek et felouque à Maadi.',
        transport: 'Uber + marche',
        durationNote: '3 jours',
        keyTip:
          'Si le rythme cairote vous secoue, utilisez les felouques à Maadi ou les ruelles de Zamalek comme sas de décompression.',
      },
      {
        dayRange: 'Jours 4 – 5',
        destinationId: 'white-black-desert',
        title: 'Désert Noir & Désert Blanc (Oasis de Bahariya)',
        summary:
          '4h de route depuis Le Caire vers Bahariya, puis Jeep 4x4 à travers roches volcaniques noires et sculptures lunaires blanches. Deux nuits conseillées pour savourer le silence absolu.',
        transport: 'Bus / voiture privée (4h) + Jeep 4x4',
        durationNote: '2 nuits',
        keyTip:
          'Emportez polaire/coupe-vent pour la nuit dans le désert et lingettes/mouchoirs pour le bivouac.',
      },
      {
        dayRange: 'Jour 6',
        destinationId: 'aswan',
        title: 'Assouan & Temple de Philae',
        summary:
          'Retour au Caire et vol vers Assouan. Visite du temple de Philae (magique en spectacle nocturne) et apéro face à la cataracte au Sofitel Old Cataract.',
        transport: 'Route + Vol Le Caire → Assouan',
        durationNote: '1 journée',
        keyTip: 'Profitez du contraste saisissant entre le désert blanc et le granit rose d’Assouan.',
      },
      {
        dayRange: 'Jour 7',
        destinationId: 'abu-simbel',
        title: 'Abou Simbel',
        summary:
          'Excursion matinale vers le chef-d’œuvre de Ramsès II et Néfertari sauvé des eaux du lac Nasser.',
        transport: 'Bus depuis Assouan',
        durationNote: '1 journée',
        keyTip: 'Partez avec de la petite monnaie et des encas pour les 6-7h de trajet aller-retour.',
      },
      {
        dayRange: 'Jours 8 – 11',
        destinationId: 'luxor',
        title: 'Croisière sur le Nil & 2 jours à Louxor',
        summary:
          'Navigation Assouan → Louxor, puis exploration approfondie de Louxor : Vallée des Rois, Hatchepsout, Karnak, Temple de Louxor, montgolfière et felouque.',
        transport: 'Croisière Nil (ou Dahabieh)',
        durationNote: '4 jours',
        keyTip: 'Prévoyez une assurance voyage couvrant la montgolfière et la plongée à venir.',
      },
      {
        dayRange: 'Jours 12 – 15',
        destinationId: 'dahab',
        title: 'Dahab, Blue Hole, Mont Sinaï & Colored Canyon',
        summary:
          '4 jours de liberté totale dans le Sinaï : snorkeling au Blue Hole & Blue Lagoon, trek au lever du soleil au Mont Sinaï / Sainte-Catherine et randonnée au White & Colored Canyon.',
        transport: 'Vol via Charm el-Cheikh + 1h voiture (ou bus)',
        durationNote: '4 jours',
        keyTip:
          'Chaussures d’eau obligatoires pour les coraux ; testez la liste Google Maps de restos/bars recommandés.',
      },
    ],
  },
  {
    id: '21j',
    days: 21,
    daysLabel: '21 jours',
    title: 'L’Égypte Intégrale (Routard Ultime)',
    subtitle: 'Du Caire à Siwa, Fayoum, Désert Blanc, Nil, Dahab & Marsa Alam',
    totem: 'anubis',
    totemName: 'Anubis',
    totemEmoji: '🐺',
    totemTagline: 'Éclaireur des oasis et des pistes secrètes — l’odyssée ultime',
    idealFor: 'Grands voyageurs en quête d’authenticité, d’oasis berbères et de lagons sauvages',
    pace: 'Exploration Totale',
    budgetEstimate: '2 000 – 3 200 €',
    accentColor: '#F6DC9D',
    stopIds: [
      'cairo-giza',
      'cairo-historic',
      'fayoum',
      'siwa',
      'white-black-desert',
      'aswan',
      'abu-simbel',
      'nile-cruise',
      'luxor',
      'dahab',
      'marsa-alam',
    ],
    segments: [
      {
        dayRange: 'Jours 1 – 3',
        destinationId: 'cairo-historic',
        title: 'Le Caire complet (Gizeh, Islamique, Copte, Zamalek)',
        summary:
          'Les grands classiques plus les pépites alternatives : Cité des Morts (Maqad Qaitbey), Darb 1718, Quartier des chiffonniers & Saint-Simon, NMEC.',
        transport: 'Uber + balades guidées (Qahrawya / GuruWalk)',
        durationNote: '3 jours',
        keyTip: 'N’hésitez pas à utiliser Instashop/Talabat si vous avez besoin de ravitaillement à l’appart.',
      },
      {
        dayRange: 'Jours 4 – 5',
        destinationId: 'fayoum',
        title: 'Oasis de Fayoum & Village de Tunis',
        summary:
          'J1 : ateliers de poterie du village de Tunis et lodge verdoyant. J2 : safari Montagne Qatrani, forêt pétrifiée, Vallée des Pastèques, Qasr Qaroun, Médinet Madi et nuit en camp isolé.',
        transport: 'Voiture / transfert 2h30 depuis Le Caire',
        durationNote: '2 jours',
        keyTip: 'Demandez un camp isolé uniquement avec votre groupe pour profiter d’un vrai silence étoilé.',
      },
      {
        dayRange: 'Jours 6 – 9',
        destinationId: 'siwa',
        title: 'Oasis de Siwa (Culture Amazighe & Lacs Salés)',
        summary:
          '3 nuits minimum : Forteresse de Shali, lacs salés où l’on flotte, Oracle d’Ammon, Montagne des Morts, Gebel Dakrur, Bain de Cléopâtre, Fatnas Island, hot springs & safari dunes.',
        transport: 'Go Bus de nuit 22h30 (11h) ou voiture privée (7h)',
        durationNote: '4 jours',
        keyTip:
          'Prenez des habits très chauds pour la clim glaciale du bus, mouchoirs/gel hydro, et demandez au tuk-tuk de vous attendre sur les sites éloignés.',
      },
      {
        dayRange: 'Jours 10 – 11',
        destinationId: 'white-black-desert',
        title: 'Désert Noir & Désert Blanc',
        summary:
          'Passage par Bahariya pour deux jours/nuits parmi les formations volcaniques et les champignons de craie blanche.',
        transport: 'Retour Le Caire puis 4h route vers Bahariya + 4x4',
        durationNote: '2 jours',
        keyTip: 'Vérifiez vos batteries/powerbanks avant les nuits en bivouac.',
      },
      {
        dayRange: 'Jours 12 – 16',
        destinationId: 'nile-cruise',
        title: 'Assouan, Abou Simbel, Dahabieh & Louxor',
        summary:
          'Philae, Old Cataract, Abou Simbel à l’aube, puis navigation en Dahabieh (ou croisière/felouque) jusqu’à Louxor pour 2 jours dans l’ancienne Thèbes.',
        transport: 'Vol vers Assouan + Bateau sur le Nil',
        durationNote: '5 jours',
        keyTip: 'Si vous voyagez à plusieurs, louer une Dahabieh est une expérience inoubliable.',
      },
      {
        dayRange: 'Jours 17 – 19',
        destinationId: 'dahab',
        title: 'Dahab, Blue Hole & Sinaï',
        summary:
          'Pause bohème entre montagne et mer Rouge : snorkeling au Blue Hole, Colored Canyon et coucher de soleil face à l’Arabie Saoudite.',
        transport: 'Vol vers Charm el-Cheikh + 1h voiture (ou bus)',
        durationNote: '3 jours',
        keyTip: '4 checkpoints sur la route : gardez votre passeport sur vous en permanence.',
      },
      {
        dayRange: 'Jours 20 – 21',
        destinationId: 'marsa-alam',
        title: 'Marsa Alam, Quseir & Éco-lodge Marsa Shagra',
        summary:
          'Final sauvage dans le Grand Sud : récifs vierges, faune marine, réserve de chameaux et mangroves loin des méga-resorts.',
        transport: 'Vol intérieur recommandé (sinon 12h de bus)',
        durationNote: '2 jours',
        keyTip: 'Cherchez des « camps » naturels ou Marsa Shagra pour fuir les complexes hôteliers aseptisés.',
      },
    ],
  },
];
