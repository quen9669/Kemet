import { useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Clock,
  Coins,
  MapPin,
} from 'lucide-react';
import { DESTINATIONS_BY_ID } from '../../data/destinations';
import { ITINERARIES } from '../../data/itineraries';
import { Itinerary } from '../../types/guide';

interface ItineraryPanelProps {
  activeItinerary: Itinerary;
  focusedStepId: string | null;
  onSelectItinerary: (id: Itinerary['id']) => void;
  onFocusStep: (id: string) => void;
}

export default function ItineraryPanel({
  activeItinerary,
  focusedStepId,
  onSelectItinerary,
  onFocusStep,
}: ItineraryPanelProps) {
  const [mobileExpanded, setMobileExpanded] = useState(false);

  const segments = activeItinerary.segments;
  const currentSegIdx = Math.max(
    0,
    segments.findIndex((s) => s.destinationId === focusedStepId),
  );
  const currentSeg = segments[currentSegIdx] ?? segments[0];
  const currentDest = currentSeg ? DESTINATIONS_BY_ID[currentSeg.destinationId] : null;

  const goToSegment = (delta: number) => {
    if (segments.length === 0) return;
    const nextIdx = (currentSegIdx + delta + segments.length) % segments.length;
    onFocusStep(segments[nextIdx].destinationId);
  };

  return (
    <aside
      className={`fixed z-30 kemet-panel rounded-3xl flex flex-col overflow-hidden shadow-panel transition-all duration-300 left-2 right-2 bottom-[4.35rem] lg:top-[4.5rem] lg:bottom-3 lg:left-4 lg:right-auto lg:w-[400px] ${
        mobileExpanded ? 'h-[70vh] lg:h-auto' : 'h-[35vh] lg:h-auto'
      }`}
    >
      {/* En-tête épuré : les 4 parcours Totems */}
      <div className="p-2.5 sm:p-4 border-b border-gold-400/20 space-y-2 sm:space-y-2.5 shrink-0">
        {/* Barre poignée mobile pour basculer Carte 3D ↔ Toutes les étapes */}
        <div className="flex items-center justify-between gap-2 lg:hidden">
          <div className="flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-gold-300 truncate">
            <span>{activeItinerary.totemEmoji}</span>
            <span className="truncate">
              {activeItinerary.totemName} • {segments.length} étapes
            </span>
          </div>
          <div className="w-8 h-1 rounded-full bg-gold-400/35 shrink-0 hidden xs:block" />
          <button
            type="button"
            onClick={() => setMobileExpanded((prev) => !prev)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-obsidian-900 border border-gold-400/30 text-[11px] font-semibold text-gold-300 shrink-0"
          >
            {mobileExpanded ? (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                <span>Voir la carte</span>
              </>
            ) : (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                <span>Toutes les étapes</span>
              </>
            )}
          </button>
        </div>

        {/* Sélecteur des 4 Totems (7j Sphinx, 11j Pharaon, 15j Râ, 21j Anubis) */}
        <div className="grid grid-cols-4 gap-1.5">
          {ITINERARIES.map((itin) => {
            const active = itin.id === activeItinerary.id;
            return (
              <button
                key={itin.id}
                type="button"
                onClick={() => onSelectItinerary(itin.id)}
                className={`py-1.5 sm:py-2 px-1 rounded-xl transition border flex flex-col items-center justify-center gap-0.5 ${
                  active
                    ? 'bg-gold-400 text-obsidian-950 border-gold-300 shadow-gold font-bold'
                    : 'bg-obsidian-900/75 text-papyrus-200 border-gold-400/20 hover:border-gold-400/50'
                }`}
              >
                <span className="text-sm sm:text-base leading-none">{itin.totemEmoji}</span>
                <span className="text-[10px] sm:text-[11px] font-bold leading-tight">
                  {itin.daysLabel}
                </span>
                <span
                  className={`text-[9px] leading-tight truncate max-w-full px-0.5 ${
                    active ? 'text-obsidian-900 font-semibold' : 'text-papyrus-400'
                  }`}
                >
                  {itin.totemName}
                </span>
              </button>
            );
          })}
        </div>

        {/* Bandeau Totem actif (visible sur Desktop ou Mobile déplié) */}
        <div className={`${mobileExpanded ? 'block' : 'hidden lg:block'} space-y-2`}>
          <div className="p-2.5 rounded-2xl bg-obsidian-900/75 border border-gold-400/25">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-xl shrink-0">{activeItinerary.totemEmoji}</span>
              <div className="min-w-0">
                <h2 className="font-display text-sm sm:text-base font-bold text-papyrus-100 truncate">
                  {activeItinerary.title}
                </h2>
                <p className="text-[11px] text-gold-300 truncate">
                  Guide : {activeItinerary.totemName}
                </p>
              </div>
            </div>
            <p className="text-[11px] text-papyrus-300 mt-1 leading-relaxed">
              {activeItinerary.totemTagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="px-2.5 py-1.5 rounded-xl bg-obsidian-900/70 border border-gold-400/15 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-nile-400 shrink-0" />
              <span className="text-papyrus-200 truncate">{activeItinerary.pace}</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-xl bg-obsidian-900/70 border border-gold-400/15 flex items-center gap-1.5">
              <Coins className="w-3.5 h-3.5 text-gold-400 shrink-0" />
              <span className="text-papyrus-200 truncate">{activeItinerary.budgetEstimate}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mode Mobile Compact : Carte étape active à une main avec flèches Précédent / Suivant */}
      {!mobileExpanded && currentSeg && (
        <div className="lg:hidden flex-1 overflow-y-auto p-2.5 flex flex-col justify-between gap-2">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => goToSegment(-1)}
              aria-label="Étape précédente"
              className="w-9 h-9 rounded-xl bg-obsidian-900 border border-gold-400/30 text-gold-300 flex items-center justify-center shrink-0 active:scale-95 transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="min-w-0 flex-1 flex items-center gap-2.5 bg-obsidian-900/80 border border-gold-400/30 rounded-2xl p-2">
              {currentDest && (
                <img
                  src={currentDest.heroImage}
                  alt={currentDest.name}
                  className="w-12 h-12 rounded-xl object-cover shrink-0 border border-gold-400/25"
                />
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-1">
                  <span className="px-1.5 py-0.5 rounded bg-nile-500/20 text-nile-300 font-mono text-[10px] font-semibold">
                    {currentSeg.dayRange}
                  </span>
                  <span className="text-[10px] font-mono text-gold-300">
                    {currentSegIdx + 1} / {segments.length}
                  </span>
                </div>
                <h3 className="font-semibold text-xs text-papyrus-100 truncate mt-0.5">
                  {currentSeg.title}
                </h3>
                <p className="text-[10.5px] text-papyrus-300 truncate">
                  {currentSeg.transport}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => goToSegment(1)}
              aria-label="Étape suivante"
              className="w-9 h-9 rounded-xl bg-gold-400 text-obsidian-950 flex items-center justify-center shrink-0 shadow-gold active:scale-95 transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="px-2.5 py-1.5 rounded-xl bg-gold-400/10 border border-gold-400/25 text-[11px] text-gold-200 line-clamp-2">
            <span className="font-bold text-gold-300">Astuce :</span> {currentSeg.keyTip}
          </div>
        </div>
      )}

      {/* Liste complète des étapes (Desktop toujours, Mobile quand déplié) */}
      <div
        className={`flex-1 overflow-y-auto p-3 sm:p-4 space-y-2.5 ${
          mobileExpanded ? 'block' : 'hidden lg:block'
        }`}
      >
        {segments.map((seg, idx) => {
          const dest = DESTINATIONS_BY_ID[seg.destinationId];
          const isCurrent = focusedStepId === seg.destinationId;
          return (
            <button
              key={`${activeItinerary.id}-${idx}`}
              type="button"
              onClick={() => onFocusStep(seg.destinationId)}
              className={`w-full text-left p-3 rounded-2xl border transition flex flex-col gap-2 ${
                isCurrent
                  ? 'bg-gold-400/15 border-gold-400 shadow-gold'
                  : 'kemet-card hover:border-nile-400/60'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="px-2 py-0.5 rounded-md bg-nile-500/20 text-nile-300 font-mono text-[11px] font-semibold">
                  {seg.dayRange}
                </span>
                {isCurrent && (
                  <span className="text-[10px] font-mono uppercase tracking-wider text-gold-300">
                    {activeItinerary.totemEmoji} Repéré sur la carte
                  </span>
                )}
              </div>

              <div className="flex items-start gap-2.5">
                {dest && (
                  <img
                    src={dest.heroImage}
                    alt={dest.name}
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl object-cover border border-gold-400/25 shrink-0"
                  />
                )}
                <div className="min-w-0">
                  <h3 className="font-semibold text-xs sm:text-sm text-papyrus-100 leading-snug">
                    {seg.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-papyrus-300 mt-1 leading-relaxed">
                    {seg.summary}
                  </p>
                </div>
              </div>

              <div className="pt-1 border-t border-gold-400/15 text-[11px] space-y-1">
                <div className="text-nile-300 flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span>{seg.transport}</span>
                </div>
                <div className="text-gold-300">
                  <span className="font-semibold">Astuce :</span> {seg.keyTip}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
