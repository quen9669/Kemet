import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Ban,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Compass,
  ExternalLink,
  Lightbulb,
  MapPin,
  Maximize2,
  Sparkles,
  Train,
  X,
} from 'lucide-react';
import { Destination, Itinerary } from '../../types/guide';

interface DestinationDrawerProps {
  destination: Destination;
  activeItinerary: Itinerary | null;
  onClose: () => void;
  onSelectDestination: (id: string) => void;
  onOpenLightbox: (images: { src: string; caption: string }[], index: number) => void;
}

type DrawerTab = 'history' | 'mustsee' | 'tips' | 'logistics';

export default function DestinationDrawer({
  destination,
  activeItinerary,
  onClose,
  onSelectDestination,
  onOpenLightbox,
}: DestinationDrawerProps) {
  const [tab, setTab] = useState<DrawerTab>('history');
  const [mobileExpanded, setMobileExpanded] = useState(false);

  useEffect(() => {
    setTab('history');
    setMobileExpanded(false);
  }, [destination.id]);

  const stepIndex = activeItinerary
    ? activeItinerary.stopIds.indexOf(destination.id)
    : -1;
  const prevId =
    activeItinerary && stepIndex > 0 ? activeItinerary.stopIds[stepIndex - 1] : null;
  const nextId =
    activeItinerary &&
    stepIndex !== -1 &&
    stepIndex < activeItinerary.stopIds.length - 1
      ? activeItinerary.stopIds[stepIndex + 1]
      : null;

  return (
    <aside
      className={`fixed inset-x-2 z-30 kemet-panel rounded-3xl flex flex-col overflow-hidden shadow-panel transition-all duration-300 sm:inset-x-auto sm:top-[4.5rem] sm:bottom-3 sm:right-4 sm:h-auto sm:w-[440px] lg:w-[460px] ${
        mobileExpanded
          ? 'top-[4.15rem] bottom-[4.35rem]'
          : 'bottom-[4.35rem] h-[47vh]'
      }`}
    >
      {/* Poignée mobile Apple Maps / Google Maps (Half-Sheet ↔ Plein écran) */}
      <div className="sm:hidden flex items-center justify-between px-3 py-1.5 bg-obsidian-950/85 border-b border-gold-400/20 shrink-0">
        <button
          type="button"
          onClick={() => setMobileExpanded((prev) => !prev)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-obsidian-900 border border-gold-400/25 text-[11px] font-semibold text-gold-300"
        >
          {mobileExpanded ? (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              <span>Voir la 3D</span>
            </>
          ) : (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              <span>Plein écran</span>
            </>
          )}
        </button>

        <div className="w-9 h-1 rounded-full bg-gold-400/35" aria-hidden="true" />

        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer la fiche"
          className="p-1.5 rounded-full bg-obsidian-900 border border-gold-400/25 text-papyrus-200 hover:text-coral-400 transition"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Hero Photo cliquable */}
      <div
        className={`relative shrink-0 group transition-all duration-300 ${
          mobileExpanded ? 'h-40 sm:h-56' : 'h-36 sm:h-56'
        }`}
      >
        <img
          src={destination.heroImage}
          alt={destination.name}
          onClick={() => onOpenLightbox(destination.gallery, 0)}
          className="w-full h-full object-cover cursor-pointer group-hover:scale-105 transition duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/35 to-obsidian-950/20 pointer-events-none" />

        <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 overflow-hidden">
            <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-gold-400 text-obsidian-950 text-[10px] sm:text-[11px] font-bold whitespace-nowrap shrink-0">
              {destination.badge}
            </span>
            <span className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-obsidian-950/80 border border-gold-400/30 text-papyrus-100 text-[10px] sm:text-[11px] font-mono flex items-center gap-1 truncate">
              <Clock className="w-3 h-3 text-gold-400 shrink-0" />
              <span className="truncate">{destination.recommendedDuration}</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenLightbox(destination.gallery, 0)}
              title="Agrandir les photos"
              className="p-1.5 sm:p-2 rounded-full bg-obsidian-950/80 border border-gold-400/30 text-papyrus-100 hover:text-gold-300 transition"
            >
              <Maximize2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer la fiche"
              className="hidden sm:flex p-2 rounded-full bg-obsidian-950/80 border border-gold-400/30 text-papyrus-100 hover:text-coral-400 transition"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="absolute bottom-2.5 left-3.5 right-3.5">
          <div className="text-[10.5px] sm:text-[11px] font-mono text-nile-300 tracking-wider truncate">
            {destination.arabicSubtitle}
          </div>
          <h2 className="font-display text-lg sm:text-2xl font-bold text-papyrus-100 leading-tight truncate">
            {destination.name}
          </h2>
          <p className="text-[11px] sm:text-xs text-papyrus-200 mt-0.5 line-clamp-1 sm:line-clamp-2">
            {destination.shortTagline}
          </p>
        </div>
      </div>

      {/* Galerie miniatures si plusieurs photos */}
      {destination.gallery.length > 1 && (
        <div className="px-4 py-2 bg-obsidian-950/60 border-b border-gold-400/15 flex items-center gap-2 overflow-x-auto shrink-0">
          {destination.gallery.map((img, i) => (
            <button
              key={img.src + i}
              type="button"
              onClick={() => onOpenLightbox(destination.gallery, i)}
              className="relative shrink-0 w-16 h-10 rounded-lg overflow-hidden border border-gold-400/30 hover:border-gold-400 transition"
            >
              <img src={img.src} alt={img.caption} className="w-full h-full object-cover" />
            </button>
          ))}
          <span className="text-[11px] text-papyrus-400 ml-1 shrink-0">
            Cliquer pour agrandir
          </span>
        </div>
      )}

      {/* Onglets internes */}
      <div className="grid grid-cols-4 border-b border-gold-400/20 bg-obsidian-900/50 shrink-0">
        {[
          { id: 'history', label: 'Histoire', icon: BookOpen },
          { id: 'mustsee', label: 'À voir', icon: Sparkles },
          { id: 'tips', label: 'Astuces', icon: Lightbulb },
          { id: 'logistics', label: 'Accès', icon: Train },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id as DrawerTab)}
            className={`py-2.5 px-1 flex flex-col sm:flex-row items-center justify-center gap-1 text-[11px] sm:text-xs font-medium border-b-2 transition ${
              tab === id
                ? 'border-gold-400 text-gold-300 bg-gold-400/10'
                : 'border-transparent text-papyrus-300 hover:text-papyrus-100'
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {/* Corps scrollable */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-sm">
        {tab === 'history' && (
          <>
            <div className="p-3.5 rounded-2xl bg-gold-400/10 border border-gold-400/25">
              <div className="text-[11px] font-mono uppercase tracking-wider text-gold-300 mb-1">
                Contexte historique
              </div>
              <div className="font-display font-semibold text-papyrus-100">
                {destination.history.era}
              </div>
            </div>

            <p className="text-papyrus-200 leading-relaxed">{destination.history.summary}</p>

            {destination.history.anecdotes.length > 0 && (
              <div className="space-y-2">
                <h3 className="text-xs font-mono uppercase tracking-wider text-nile-300">
                  Ce qui rend le lieu unique
                </h3>
                {destination.history.anecdotes.map((anec, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl kemet-card text-papyrus-200 text-xs leading-relaxed"
                  >
                    {anec}
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {tab === 'mustsee' && (
          <>
            <div className="space-y-2.5">
              {destination.mustSee.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl kemet-card space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-gold-300 text-sm flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      {item.name}
                    </h3>
                    {item.timing && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-nile-500/20 text-nile-300 border border-nile-400/30 shrink-0">
                        {item.timing}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-papyrus-200 leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>

            {destination.programs && destination.programs.length > 0 && (
              <div className="space-y-3 pt-2">
                <div className="gold-divider" />
                <h3 className="font-display text-sm font-bold text-gold-300">
                  Programmes suggérés
                </h3>
                {destination.programs.map((prog, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-obsidian-900/80 border border-nile-400/25 space-y-2"
                  >
                    <div className="text-[11px] font-mono text-nile-300">{prog.dayLabel}</div>
                    <div className="font-semibold text-papyrus-100 text-sm">{prog.title}</div>
                    <p className="text-xs text-papyrus-300 leading-relaxed">{prog.summary}</p>
                    <ul className="space-y-1 pt-1">
                      {prog.highlights.map((h, i) => (
                        <li key={i} className="text-xs text-papyrus-200 flex items-start gap-2">
                          <span className="text-gold-400 mt-0.5">◆</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {tab === 'tips' && (
          <div className="space-y-3">
            {destination.tipsAndAddresses.map((tip, idx) => {
              const styleMap = {
                address: {
                  bg: 'bg-nile-500/10 border-nile-400/35',
                  icon: Compass,
                  color: 'text-nile-300',
                  badge: 'Bonne adresse / Lien',
                },
                tip: {
                  bg: 'bg-gold-400/10 border-gold-400/35',
                  icon: Lightbulb,
                  color: 'text-gold-300',
                  badge: 'Astuce Routard',
                },
                warning: {
                  bg: 'bg-amber-500/10 border-amber-400/40',
                  icon: AlertTriangle,
                  color: 'text-amber-300',
                  badge: 'Vigilance',
                },
                nogo: {
                  bg: 'bg-coral-500/15 border-coral-400/50',
                  icon: Ban,
                  color: 'text-coral-400',
                  badge: 'No-Go / Alerte',
                },
              }[tip.type];
              const Icon = styleMap.icon;

              return (
                <div key={idx} className={`p-3.5 rounded-2xl border ${styleMap.bg} space-y-1.5`}>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-mono uppercase tracking-wider ${styleMap.color} flex items-center gap-1`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {styleMap.badge}
                    </span>
                  </div>
                  <h4 className="font-semibold text-papyrus-100 text-sm">{tip.title}</h4>
                  <p className="text-xs text-papyrus-200 leading-relaxed">{tip.detail}</p>
                  {tip.link && (
                    <a
                      href={tip.link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 mt-1 text-xs font-semibold text-nile-300 hover:text-nile-400 underline underline-offset-4"
                    >
                      <span>{tip.link.label}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {tab === 'logistics' && (
          <div className="space-y-3">
            {[
              { label: 'Comment y aller ?', value: destination.logistics.howToGetThere },
              { label: 'Se déplacer sur place', value: destination.logistics.localTransport },
              { label: 'Meilleur moment', value: destination.logistics.bestTime },
              { label: 'Repère budget', value: destination.logistics.budgetNote },
            ].map((row) => (
              <div key={row.label} className="p-3.5 rounded-2xl kemet-card space-y-1">
                <div className="text-[11px] font-mono uppercase text-gold-400">
                  {row.label}
                </div>
                <p className="text-xs text-papyrus-200 leading-relaxed">{row.value}</p>
              </div>
            ))}

            {destination.logistics.links && destination.logistics.links.length > 0 && (
              <div className="p-3.5 rounded-2xl bg-nile-500/10 border border-nile-400/30 space-y-2">
                <div className="text-[11px] font-mono uppercase text-nile-300">
                  Liens utiles de l’étape
                </div>
                <div className="flex flex-wrap gap-2">
                  {destination.logistics.links.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-obsidian-950/70 border border-nile-400/40 text-xs text-nile-300 hover:bg-nile-500/20 transition"
                    >
                      <span>{l.label}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Navigation Étape précédente / suivante si un itinéraire est actif */}
      {activeItinerary && stepIndex !== -1 && (
        <div className="px-4 py-2.5 border-t border-gold-400/20 bg-obsidian-950/90 flex items-center justify-between gap-2 shrink-0">
          <button
            type="button"
            disabled={!prevId}
            onClick={() => prevId && onSelectDestination(prevId)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium bg-obsidian-800/80 text-papyrus-100 disabled:opacity-35 hover:border-gold-400 border border-gold-400/20 transition"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            Précédente
          </button>
          <span className="text-[11px] font-mono text-nile-300">
            Étape {stepIndex + 1}/{activeItinerary.stopIds.length} • {activeItinerary.daysLabel}
          </span>
          <button
            type="button"
            disabled={!nextId}
            onClick={() => nextId && onSelectDestination(nextId)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-medium bg-gold-400 text-obsidian-950 font-semibold disabled:opacity-35 hover:bg-gold-300 transition"
          >
            Suivante
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </aside>
  );
}
