import { useState } from 'react';
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Eye,
  History,
  Image as ImageIcon,
  MessageCircle,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import {
  ARABIC_LEXICON,
  EGYPT_INTRO,
  EGYPTIAN_DISHES,
  HISTORICAL_TIMELINE,
  SOCIETY_TOPICS,
} from '../../data/culture';

interface CultureViewProps {
  onOpenLightbox: (images: { src: string; caption: string }[], index: number) => void;
}

export default function CultureView({ onOpenLightbox }: CultureViewProps) {
  const [activeEraIdx, setActiveEraIdx] = useState(0);
  const [activeTopicId, setActiveTopicId] = useState(SOCIETY_TOPICS[0].id);
  const [revealedCards, setRevealedCards] = useState<Record<string, boolean>>({});
  const [dishFilter, setDishFilter] = useState<string>('Tous');
  const [selectedDishName, setSelectedDishName] = useState<string>(EGYPTIAN_DISHES[0].name);

  const currentEra = HISTORICAL_TIMELINE[activeEraIdx];
  const currentTopic =
    SOCIETY_TOPICS.find((t) => t.id === activeTopicId) ?? SOCIETY_TOPICS[0];

  const categories = ['Tous', 'Petit-déj & Street-food', 'Plat mijoté & Viande', 'Douceur'];
  const filteredDishes =
    dishFilter === 'Tous'
      ? EGYPTIAN_DISHES
      : EGYPTIAN_DISHES.filter((d) => d.category === dishFilter);

  const selectedDish =
    EGYPTIAN_DISHES.find((d) => d.name === selectedDishName) ?? EGYPTIAN_DISHES[0];

  const toggleScenario = (key: string) => {
    setRevealedCards((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const revealAllCurrentTopic = () => {
    const next: Record<string, boolean> = { ...revealedCards };
    currentTopic.scenarios.forEach((_, idx) => {
      next[`${currentTopic.id}-${idx}`] = true;
    });
    setRevealedCards(next);
  };

  return (
    <div className="fixed inset-0 z-30 pt-[4.25rem] md:pt-[4.75rem] pb-24 md:pb-8 px-3 sm:px-6 overflow-y-auto bg-obsidian-950/[0.97] kemet-pattern-bg backdrop-blur-md">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* 1. Éditorial poétique : L'Égypte en quelques mots (CONSERVÉ TEL QUEL) */}
        <section className="kemet-panel rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 relative min-h-[220px]">
            <img
              src="images/cairo-ahwa-culture.jpg"
              alt="Culture et convivialité dans un café traditionnel égyptien"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-obsidian-950/90 via-obsidian-950/30 to-transparent" />
          </div>
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-400/15 border border-gold-400/35 text-gold-300 text-xs font-mono uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              Âme, Histoire & Art de Vivre
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-papyrus-100">
              {EGYPT_INTRO.headline}
            </h1>
            <p className="text-gold-300 font-medium text-sm sm:text-base">{EGYPT_INTRO.lead}</p>
            <div className="space-y-2.5 text-xs sm:text-sm text-papyrus-200 leading-relaxed">
              {EGYPT_INTRO.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Frise chronologique illustrée façon livre d'histoire accessible */}
        <section className="kemet-panel rounded-3xl p-5 sm:p-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-gold-300 flex items-center gap-2">
                <History className="w-5 h-5" />
                5 000 ans d’histoire en images
              </h2>
              <p className="text-xs text-papyrus-300 mt-0.5">
                Voyagez dans le temps : cliquez sur chaque époque pour découvrir ce qui s’est
                passé simplement.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={activeEraIdx === 0}
                onClick={() => setActiveEraIdx((i) => Math.max(0, i - 1))}
                className="p-2 rounded-xl bg-obsidian-900 border border-gold-400/25 text-papyrus-100 disabled:opacity-35 hover:border-gold-400 transition"
                aria-label="Époque précédente"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={activeEraIdx === HISTORICAL_TIMELINE.length - 1}
                onClick={() =>
                  setActiveEraIdx((i) => Math.min(HISTORICAL_TIMELINE.length - 1, i + 1))
                }
                className="p-2 rounded-xl bg-obsidian-900 border border-gold-400/25 text-papyrus-100 disabled:opacity-35 hover:border-gold-400 transition"
                aria-label="Époque suivante"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Ligne du temps interactive horizontale */}
          <div className="relative grid grid-cols-3 sm:grid-cols-6 gap-2 sm:gap-3">
            <div className="hidden sm:block absolute top-8 left-[8%] right-[8%] h-0.5 bg-gold-400/25" />
            {HISTORICAL_TIMELINE.map((era, idx) => {
              const active = idx === activeEraIdx;
              return (
                <button
                  key={era.shortDate}
                  type="button"
                  onClick={() => setActiveEraIdx(idx)}
                  className="relative z-10 flex flex-col items-center gap-1.5 text-center group"
                >
                  <div
                    className={`w-16 h-16 rounded-2xl overflow-hidden border-2 transition ${
                      active
                        ? 'border-gold-400 shadow-gold scale-105'
                        : 'border-gold-400/25 opacity-75 group-hover:opacity-100'
                    }`}
                  >
                    <img
                      src={era.image}
                      alt={era.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span
                    className={`text-[11px] font-mono font-bold ${
                      active ? 'text-gold-300' : 'text-papyrus-300'
                    }`}
                  >
                    {era.emoji} {era.shortDate}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Scène illustrée de l'époque choisie */}
          <div className="rounded-2xl bg-obsidian-900/75 border border-gold-400/25 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 relative min-h-[220px]">
              <img
                src={currentEra.image}
                alt={currentEra.title}
                onClick={() =>
                  onOpenLightbox([{ src: currentEra.image, caption: currentEra.title }], 0)
                }
                className="w-full h-full object-cover cursor-pointer hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/85 via-transparent to-transparent pointer-events-none" />
              <span className="absolute bottom-3 left-4 px-2.5 py-1 rounded-full bg-obsidian-950/85 border border-gold-400/35 text-xs font-mono text-gold-300">
                {currentEra.period}
              </span>
            </div>

            <div className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-papyrus-100">
                  {currentEra.emoji} {currentEra.title}
                </h3>
                <p className="text-sm text-papyrus-200 leading-relaxed">
                  {currentEra.kidFriendlyStory}
                </p>
                <div className="p-3.5 rounded-2xl bg-gold-400/10 border border-gold-400/30 text-xs sm:text-sm text-papyrus-100">
                  <span className="font-semibold text-gold-300">✨ Le saviez-vous ?</span>{' '}
                  {currentEra.funFact}
                </div>
              </div>
              <div className="text-xs font-mono text-nile-300 pt-2 border-t border-gold-400/15">
                📍 À voir aujourd’hui : {currentEra.keySites}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Comprendre la société égyptienne — Mode interactif ludique & visuel */}
        <section className="kemet-panel rounded-3xl p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-nile-300 flex items-center gap-2">
                <span>🧭</span>
                Comprendre la société égyptienne (en situations concrètes)
              </h2>
              <p className="text-xs text-papyrus-300 mt-0.5">
                Choisissez un thème puis cliquez sur chaque situation pour découvrir le bon réflexe.
              </p>
            </div>
            <button
              type="button"
              onClick={revealAllCurrentTopic}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-obsidian-900 border border-nile-400/40 text-nile-300 hover:bg-nile-500/15 transition"
            >
              <Eye className="w-3.5 h-3.5" />
              Tout révéler
            </button>
          </div>

          {/* 3 vignettes thèmes illustrées */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {SOCIETY_TOPICS.map((topic) => {
              const active = topic.id === currentTopic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setActiveTopicId(topic.id)}
                  className={`rounded-2xl overflow-hidden border text-left transition ${
                    active
                      ? 'border-nile-400 shadow-nile bg-obsidian-800/90'
                      : 'border-gold-400/20 bg-obsidian-900/70 hover:border-gold-400/45'
                  }`}
                >
                  <div className="relative h-24">
                    <img
                      src={topic.image}
                      alt={topic.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/50 to-transparent" />
                    <div className="absolute bottom-2 left-3 right-3">
                      <div
                        className={`text-xs sm:text-sm font-bold ${
                          active ? 'text-nile-300' : 'text-papyrus-100'
                        }`}
                      >
                        {topic.emoji} {topic.title}
                      </div>
                      <div className="text-[11px] text-papyrus-300 truncate">{topic.subtitle}</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Cartes interactives "Situation -> Clique pour voir le réflexe" */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {currentTopic.scenarios.map((sc, idx) => {
              const key = `${currentTopic.id}-${idx}`;
              const isOpen = Boolean(revealedCards[key]);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => toggleScenario(key)}
                  className={`text-left p-4 rounded-2xl border transition flex flex-col gap-2.5 ${
                    isOpen
                      ? sc.important
                        ? 'bg-obsidian-900 border-coral-400/45'
                        : 'bg-obsidian-900 border-nile-400/45'
                      : 'bg-obsidian-900/65 border-gold-400/20 hover:border-gold-400/50'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-3xl leading-none shrink-0">{sc.emoji}</span>
                    <div className="flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-gold-300">
                          Situation {idx + 1}
                        </span>
                        {sc.important && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-coral-400">
                            <AlertTriangle className="w-3 h-3" />
                            Règle clé
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-semibold text-papyrus-100 leading-snug">
                        {sc.situation}
                      </div>
                    </div>
                  </div>

                  {isOpen ? (
                    <div className="pt-2 border-t border-gold-400/15 text-xs sm:text-sm text-papyrus-200 leading-relaxed">
                      👉 {sc.answer}
                    </div>
                  ) : (
                    <div className="text-xs font-mono text-nile-300 flex items-center gap-1.5 pt-1">
                      <Eye className="w-3.5 h-3.5" />
                      Cliquer pour découvrir la réponse
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* 4. Gastronomie Égyptienne — Photos à côté de chaque plat + aperçu multi-photos au clic */}
        <section className="kemet-panel rounded-3xl p-5 sm:p-7 space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-xl font-bold text-gold-300 flex items-center gap-2">
                <UtensilsCrossed className="w-5 h-5" />
                À table ! Les 10 spécialités en photos
              </h2>
              <p className="text-xs sm:text-sm text-papyrus-300">
                Cliquez sur un plat (ex. le <strong>Petit-Déj Égyptien</strong>) pour voir toutes
                ses photos et astuces en grand.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setDishFilter(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition ${
                  dishFilter === cat
                    ? 'bg-gold-400 text-obsidian-950 border-gold-300 font-semibold'
                    : 'bg-obsidian-900/70 text-papyrus-200 border-gold-400/20 hover:border-gold-400/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Panneau vedette du plat sélectionné (avec mini-galerie multi-photos pour le Petit-Déj !) */}
          <div className="rounded-2xl bg-obsidian-900/85 border border-gold-400/35 p-4 sm:p-5 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-5">
                <img
                  src={selectedDish.image}
                  alt={selectedDish.name}
                  onClick={() =>
                    onOpenLightbox(
                      selectedDish.gallery
                        ? selectedDish.gallery.map((g) => ({
                            src: g.src,
                            caption: g.label,
                          }))
                        : [{ src: selectedDish.image, caption: selectedDish.name }],
                      0,
                    )
                  }
                  className="w-full h-48 rounded-2xl object-cover border border-gold-400/30 cursor-pointer hover:opacity-95 transition"
                />
              </div>
              <div className="md:col-span-7 space-y-2.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-gold-300">
                    {selectedDish.emoji} {selectedDish.name}
                  </h3>
                  {selectedDish.arabicName && (
                    <span className="text-xs font-mono text-nile-300">
                      {selectedDish.arabicName}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-papyrus-200 leading-relaxed">
                  {selectedDish.description}
                </p>
                <div className="p-3 rounded-xl bg-obsidian-950/70 border border-nile-400/25 text-xs text-papyrus-200">
                  <span className="text-nile-300 font-semibold">Note Routard :</span>{' '}
                  {selectedDish.routardNote}
                </div>
              </div>
            </div>

            {/* Si le plat a plusieurs petites photos (ex: Petit-Déj = Foul + Taameya + Baba Ghanouj) */}
            {selectedDish.gallery && selectedDish.gallery.length > 0 && (
              <div className="pt-2 border-t border-gold-400/15 space-y-2">
                <div className="text-xs font-mono text-gold-300 flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5" />
                  Les composantes en images (cliquez pour agrandir) :
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {selectedDish.gallery.map((g, gi) => (
                    <button
                      key={g.src}
                      type="button"
                      onClick={() =>
                        onOpenLightbox(
                          selectedDish.gallery!.map((item) => ({
                            src: item.src,
                            caption: item.label,
                          })),
                          gi,
                        )
                      }
                      className="group rounded-xl overflow-hidden bg-obsidian-950/80 border border-gold-400/25 hover:border-gold-400 transition text-left"
                    >
                      <img
                        src={g.src}
                        alt={g.label}
                        className="w-full h-28 object-cover group-hover:scale-105 transition duration-300"
                      />
                      <div className="p-2 text-[11px] text-papyrus-200 font-medium">
                        {g.label}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Liste des plats avec miniature photo à côté */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredDishes.map((dish) => {
              const isSelected = dish.name === selectedDish.name;
              return (
                <button
                  key={dish.name}
                  type="button"
                  onClick={() => setSelectedDishName(dish.name)}
                  className={`text-left p-3 rounded-2xl border transition flex items-center gap-3.5 ${
                    isSelected
                      ? 'bg-gold-400/12 border-gold-400 shadow-gold'
                      : 'bg-obsidian-900/70 border-gold-400/15 hover:border-gold-400/45'
                  }`}
                >
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-24 h-20 rounded-xl object-cover border border-gold-400/25 shrink-0"
                  />
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display font-bold text-sm text-gold-300 truncate">
                        {dish.emoji} {dish.name}
                      </h4>
                    </div>
                    <p className="text-xs text-papyrus-200 line-clamp-2 leading-relaxed">
                      {dish.description}
                    </p>
                    <div className="text-[11px] text-nile-300 font-mono">
                      {dish.gallery ? '📸 Cliquer pour voir les 3 photos' : '📸 Cliquer pour zoomer'}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 5. Mini-lexique arabe égyptien avec émoticônes */}
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-nile-300 flex items-center gap-2">
            <MessageCircle className="w-5 h-5" />
            Mini-lexique d’arabe égyptien (effet sourire garanti)
          </h2>
          <p className="text-xs sm:text-sm text-papyrus-300">
            Les Égyptiens sont très fiers de leur culture et ravis dès que vous glissez quelques mots
            d’arabe — cela change instantanément la relation !
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ARABIC_LEXICON.map((entry) => (
              <div
                key={entry.arabicPhonetic}
                className="kemet-panel rounded-2xl p-4 flex items-start gap-3"
              >
                <span className="w-11 h-11 rounded-xl bg-obsidian-900 border border-gold-400/25 flex items-center justify-center text-2xl shrink-0">
                  {entry.emoji}
                </span>
                <div className="space-y-0.5 min-w-0">
                  <div className="font-mono text-sm font-bold text-gold-300">
                    {entry.arabicPhonetic}
                  </div>
                  <div className="text-sm font-semibold text-papyrus-100">{entry.french}</div>
                  <p className="text-xs text-papyrus-300 leading-relaxed">{entry.context}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
