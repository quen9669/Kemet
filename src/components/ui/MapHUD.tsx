import { useState } from 'react';
import { Clock, Layers, List, Map as MapIcon, RotateCcw } from 'lucide-react';
import { DESTINATIONS } from '../../data/destinations';
import { RegionId } from '../../types/guide';
import { CameraPreset } from '../map3d/EgyptScene';

interface MapHUDProps {
  selectedDestinationId: string | null;
  regionFilter: RegionId | 'all';
  cameraPreset: CameraPreset;
  hasRightDrawer: boolean;
  onChangeRegion: (r: RegionId | 'all') => void;
  onSetCameraPreset: (preset: CameraPreset) => void;
  onSelectDestination: (id: string) => void;
}

const REGIONS: { id: RegionId | 'all'; label: string; mobileLabel: string }[] = [
  { id: 'all', label: 'Tout', mobileLabel: 'Tout' },
  { id: 'cairo', label: 'Le Caire & Gizeh', mobileLabel: 'Le Caire' },
  { id: 'nile', label: 'Nil & Haute-Égypte', mobileLabel: 'Nil' },
  { id: 'desert', label: 'Déserts & Oasis', mobileLabel: 'Déserts' },
  { id: 'redsea', label: 'Mer Rouge & Sinaï', mobileLabel: 'Mer Rouge' },
];

export default function MapHUD({
  selectedDestinationId,
  regionFilter,
  cameraPreset,
  hasRightDrawer,
  onChangeRegion,
  onSetCameraPreset,
  onSelectDestination,
}: MapHUDProps) {
  const [mobileListOpen, setMobileListOpen] = useState(false);

  const filteredDestinations = DESTINATIONS.filter(
    (d) => regionFilter === 'all' || d.region === regionFilter,
  );

  return (
    <>
      {/* Barre supérieure : Filtres de régions + boutons caméra desktop */}
      <div
        className={`fixed top-[4.15rem] md:top-[4.5rem] left-3 z-20 flex items-center gap-2 transition-all duration-300 pointer-events-none ${
          hasRightDrawer ? 'right-3 sm:right-[28.5rem] lg:right-[30.5rem]' : 'right-3 sm:right-4'
        }`}
      >
        <div className="kemet-pill rounded-2xl p-1 flex items-center gap-1 overflow-x-auto max-w-full pointer-events-auto no-scrollbar">
          {REGIONS.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => onChangeRegion(r.id)}
              className={`px-2.5 py-1 rounded-xl text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 transition ${
                regionFilter === r.id
                  ? 'bg-gold-400 text-obsidian-950 font-semibold'
                  : 'text-papyrus-200 hover:text-gold-300'
              }`}
            >
              <span className="sm:hidden">{r.mobileLabel}</span>
              <span className="hidden sm:inline">{r.label}</span>
            </button>
          ))}
        </div>

        {/* Boutons caméra sur Desktop / Tablette */}
        <div className="hidden md:flex kemet-pill rounded-2xl p-1 items-center gap-1 shrink-0 pointer-events-auto">
          <button
            type="button"
            onClick={() => onSetCameraPreset('overview')}
            title="Vue d'ensemble 3D"
            className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-medium transition ${
              cameraPreset === 'overview' && !selectedDestinationId
                ? 'bg-nile-500/25 text-nile-300'
                : 'text-papyrus-200 hover:text-nile-300'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Vue globale</span>
          </button>
          <button
            type="button"
            onClick={() => onSetCameraPreset('satellite')}
            title="Vue verticale du dessus"
            className={`flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-medium transition ${
              cameraPreset === 'satellite' && !selectedDestinationId
                ? 'bg-nile-500/25 text-nile-300'
                : 'text-papyrus-200 hover:text-nile-300'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Zénith</span>
          </button>
        </div>
      </div>

      {/* Boutons flottants latéraux façon Google Maps sur Mobile (Vue globale & Zénith) */}
      {!hasRightDrawer && !mobileListOpen && (
        <div className="md:hidden fixed right-2.5 top-[7.15rem] z-20 flex flex-col gap-2 pointer-events-auto">
          <button
            type="button"
            onClick={() => onSetCameraPreset('overview')}
            aria-label="Vue globale 3D"
            title="Vue globale 3D"
            className={`w-10 h-10 rounded-full kemet-pill flex items-center justify-center shadow-lg transition ${
              cameraPreset === 'overview' && !selectedDestinationId
                ? 'border-nile-400 text-nile-300 bg-nile-500/20'
                : 'text-papyrus-200'
            }`}
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onSetCameraPreset('satellite')}
            aria-label="Vue Zénith"
            title="Vue Zénith"
            className={`w-10 h-10 rounded-full kemet-pill flex items-center justify-center shadow-lg transition ${
              cameraPreset === 'satellite' && !selectedDestinationId
                ? 'border-nile-400 text-nile-300 bg-nile-500/20'
                : 'text-papyrus-200'
            }`}
          >
            <Layers className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Vue Liste Mobile plein écran façon Airbnb (quand mobileListOpen est actif) */}
      {mobileListOpen && !hasRightDrawer && (
        <div className="md:hidden fixed inset-x-0 top-[6.85rem] bottom-[4.35rem] z-20 overflow-y-auto px-3 pb-6 pt-1 bg-obsidian-950/95 backdrop-blur-md space-y-2.5">
          <div className="flex items-center justify-between px-1 pb-1 sticky top-0 z-10 bg-obsidian-950/90 backdrop-blur-md py-1.5 rounded-xl">
            <span className="text-[11px] font-mono uppercase tracking-wider text-gold-300">
              {filteredDestinations.length} destinations à explorer
            </span>
            <button
              type="button"
              onClick={() => setMobileListOpen(false)}
              className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold-400 text-obsidian-950 text-xs font-bold shadow-gold"
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>Carte 3D</span>
            </button>
          </div>
          {filteredDestinations.map((dest) => (
            <button
              key={dest.id}
              type="button"
              onClick={() => {
                setMobileListOpen(false);
                onSelectDestination(dest.id);
              }}
              className="w-full kemet-panel rounded-2xl overflow-hidden text-left flex items-stretch gap-3 p-2.5 border border-gold-400/20 active:scale-[0.99] transition"
            >
              <img
                src={dest.heroImage}
                alt={dest.name}
                loading="eager"
                decoding="async"
                className="w-24 h-24 rounded-xl object-cover shrink-0 border border-gold-400/25 bg-obsidian-900"
              />
              <div className="min-w-0 flex-1 flex flex-col justify-between py-0.5">
                <div>
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="px-2 py-0.5 rounded-full bg-gold-400/20 text-gold-300 text-[10px] font-semibold">
                      {dest.badge}
                    </span>
                    <span className="text-[10px] font-mono text-nile-300 flex items-center gap-1 shrink-0">
                      <Clock className="w-3 h-3" />
                      {dest.recommendedDuration.split('(')[0].trim()}
                    </span>
                  </div>
                  <h3 className="font-display text-sm font-bold text-papyrus-100 mt-1 leading-snug truncate">
                    {dest.name}
                  </h3>
                </div>
                <p className="text-[11px] text-papyrus-300 line-clamp-2 leading-relaxed">
                  {dest.shortTagline}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Pilule flottante mobile Liste ↔ Carte 3D façon Airbnb (en mode Carte uniquement) */}
      {!hasRightDrawer && !mobileListOpen && (
        <div className="md:hidden fixed left-1/2 -translate-x-1/2 z-20 pointer-events-auto bottom-[9.55rem]">
          <button
            type="button"
            onClick={() => setMobileListOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-obsidian-900/95 border border-gold-400/60 text-gold-300 text-xs font-bold shadow-gold backdrop-blur-md"
          >
            <List className="w-3.5 h-3.5" />
            <span>Liste ({filteredDestinations.length})</span>
          </button>
        </div>
      )}

      {/* Carrousel horizontal en bas (Carte 3D libre uniquement) */}
      {!hasRightDrawer && !mobileListOpen && (
        <div className="fixed bottom-[4.55rem] md:bottom-3 left-2.5 right-2.5 sm:left-4 sm:right-4 z-20 pointer-events-none">
          <div className="md:kemet-panel md:rounded-2xl md:p-2 flex items-center gap-2.5 overflow-x-auto snap-x snap-mandatory no-scrollbar pointer-events-auto pb-0.5 md:pb-2">
            {filteredDestinations.map((dest) => {
              const active = selectedDestinationId === dest.id;
              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => onSelectDestination(dest.id)}
                  className={`shrink-0 snap-center flex items-center gap-2.5 p-2 md:px-2.5 md:py-1.5 rounded-2xl md:rounded-xl border text-left transition w-[245px] md:w-auto backdrop-blur-md ${
                    active
                      ? 'bg-gold-400/25 border-gold-400 text-gold-300 shadow-gold'
                      : 'bg-obsidian-950/92 md:bg-obsidian-900/70 border-gold-400/25 md:border-gold-400/15 text-papyrus-200 hover:border-gold-400/45 shadow-lg md:shadow-none'
                  }`}
                >
                  <img
                    src={dest.heroImage}
                    alt={dest.name}
                    className="w-12 h-12 md:w-8 md:h-8 rounded-xl md:rounded-lg object-cover shrink-0 border border-gold-400/25 md:border-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs md:text-[11px] font-bold md:font-semibold truncate text-papyrus-100">
                      {dest.name.split('—')[0].split('(')[0].trim()}
                    </div>
                    <div className="text-[10px] font-mono text-gold-300 md:opacity-75 whitespace-nowrap">
                      {dest.recommendedDuration.split('(')[0].trim()}
                    </div>
                    <div className="text-[10px] text-papyrus-300 truncate md:hidden mt-0.5">
                      {dest.badge} • Voir en 3D →
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
