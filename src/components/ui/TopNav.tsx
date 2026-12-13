import { useMemo, useState } from 'react';
import {
  Compass,
  Map,
  MapPin,
  PlaneLanding,
  Play,
  Search,
  ShieldCheck,
  Square,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { DESTINATIONS } from '../../data/destinations';

export type ActiveTab =
  | 'map'
  | 'itineraries'
  | 'maps'
  | 'logistics'
  | 'survival'
  | 'culture';

interface TopNavProps {
  activeTab: ActiveTab;
  isGuidedTour: boolean;
  onChangeTab: (tab: ActiveTab) => void;
  onToggleGuidedTour: () => void;
  onSelectDestinationFromSearch: (id: string) => void;
}

const NAV_ITEMS: {
  id: ActiveTab;
  label: string;
  mobileLabel: string;
  icon: typeof Compass;
}[] = [
  { id: 'map', label: 'Carte 3D', mobileLabel: 'Carte 3D', icon: Compass },
  { id: 'itineraries', label: 'Itinéraires', mobileLabel: 'Trajets', icon: Map },
  { id: 'maps', label: 'Maps', mobileLabel: 'Maps', icon: MapPin },
  { id: 'logistics', label: 'Logistique', mobileLabel: 'Arrivée', icon: PlaneLanding },
  { id: 'survival', label: 'Survie & Valise', mobileLabel: 'Survie', icon: ShieldCheck },
  { id: 'culture', label: 'Culture & Table', mobileLabel: 'Culture', icon: UtensilsCrossed },
];

export default function TopNav({
  activeTab,
  isGuidedTour,
  onChangeTab,
  onToggleGuidedTour,
  onSelectDestinationFromSearch,
}: TopNavProps) {
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return DESTINATIONS.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.shortTagline.toLowerCase().includes(q) ||
        d.mustSee.some((m) => m.name.toLowerCase().includes(q)) ||
        d.tipsAndAddresses.some((t) => t.title.toLowerCase().includes(q)),
    ).slice(0, 6);
  }, [query]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 px-2.5 sm:px-4 pt-2 sm:pt-2.5 pointer-events-none">
        <div className="kemet-panel rounded-2xl px-3 sm:px-4 py-1.5 sm:py-2 flex items-center justify-between gap-2 pointer-events-auto">
          {/* Identité Néo-Pharaonique */}
          <button
            type="button"
            onClick={() => onChangeTab('map')}
            className="flex items-center gap-2 text-left group shrink-0"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-gold-300 via-gold-400 to-gold-600 flex items-center justify-center text-obsidian-950 font-display font-extrabold text-sm shadow-gold">
              𓂀
            </div>
            <div>
              <div className="font-display font-bold text-sm tracking-wider text-gold-300 group-hover:text-gold-400 transition whitespace-nowrap">
                KEMET 3D
              </div>
              <div className="text-[9px] font-mono uppercase tracking-widest text-nile-400 hidden xl:block whitespace-nowrap">
                Guide du Routard • Égypte
              </div>
            </div>
          </button>

          {/* Onglets principaux (Desktop & tablette) */}
          <nav className="hidden md:flex items-center gap-1 overflow-x-auto max-w-full py-0.5">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onChangeTab(id)}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition ${
                    active
                      ? 'bg-gold-400 text-obsidian-950 font-semibold shadow-gold'
                      : 'text-papyrus-200 hover:text-gold-300 hover:bg-obsidian-800/70'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>

          {/* Recherche rapide + Visite guidée 3D */}
          <div className="flex items-center gap-2 shrink-0 ml-auto md:ml-0">
            <div className="relative">
              <div className="flex items-center gap-1.5 bg-obsidian-950/80 border border-gold-400/25 focus-within:border-gold-400 rounded-xl px-2.5 py-1.5">
                <Search className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                <input
                  type="text"
                  value={query}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Lieu, astuce..."
                  className="bg-transparent text-xs text-papyrus-100 placeholder:text-papyrus-400 focus:outline-none w-32 sm:w-28 xl:w-36"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="text-papyrus-400 hover:text-papyrus-100"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>

              {searchFocused && results.length > 0 && (
                <div className="absolute right-0 mt-2 w-72 kemet-panel rounded-xl p-1.5 z-50 space-y-1">
                  {results.map((dest) => (
                    <button
                      key={dest.id}
                      type="button"
                      onMouseDown={() => {
                        onSelectDestinationFromSearch(dest.id);
                        setQuery('');
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-obsidian-800/90 flex items-center gap-2.5 transition"
                    >
                      <img
                        src={dest.heroImage}
                        alt={dest.name}
                        className="w-9 h-9 rounded-lg object-cover border border-gold-400/30 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-papyrus-100 truncate">
                          {dest.name}
                        </div>
                        <div className="text-[11px] text-gold-400 font-mono">
                          {dest.recommendedDuration}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={onToggleGuidedTour}
              className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                isGuidedTour
                  ? 'bg-coral-500/20 border-coral-400 text-coral-400'
                  : 'bg-nile-500/15 border-nile-400/40 text-nile-300 hover:bg-nile-500/25'
              }`}
            >
              {isGuidedTour ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>Stop Tour 3D</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Survol 3D</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Barre de navigation inférieure dédiée au Mobile (< md) */}
      <nav
        aria-label="Navigation mobile"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 px-2 pb-2 pt-1 pointer-events-none"
      >
        <div className="kemet-panel rounded-2xl px-1 py-1 grid grid-cols-6 gap-0.5 pointer-events-auto shadow-panel border border-gold-400/30">
          {NAV_ITEMS.map(({ id, mobileLabel, icon: Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onChangeTab(id)}
                className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-0.5 rounded-xl text-[10px] font-medium transition ${
                  active
                    ? 'bg-gold-400 text-obsidian-950 font-bold shadow-gold'
                    : 'text-papyrus-300 hover:text-gold-300'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate max-w-full leading-none">{mobileLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
