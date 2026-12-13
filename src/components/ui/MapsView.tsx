import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  CheckCircle2,
  Compass,
  Download,
  ExternalLink,
  FileSpreadsheet,
  HelpCircle,
  Layers,
  MapPin,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  getGoogleMapsLink,
  MAP_SPOTS,
  MapSpot,
  SPOT_CATEGORIES,
  SpotCategory,
} from '../../data/mapSpots';
import { RegionId } from '../../types/guide';
import { downloadTextFile, generateCsv, generateKml } from '../../utils/mapExport';

interface MapsViewProps {
  onOpenIn3D: (destinationId: string) => void;
}

const ALL_CATEGORIES: SpotCategory[] = [
  'monument',
  'food',
  'experience',
  'sea',
  'transport',
  'nogo',
];

const REGION_FILTERS: { id: RegionId | 'all'; label: string }[] = [
  { id: 'all', label: 'Tout' },
  { id: 'cairo', label: 'Le Caire' },
  { id: 'nile', label: 'Nil' },
  { id: 'desert', label: 'Déserts' },
  { id: 'redsea', label: 'Mer Rouge' },
];

const EGYPT_CENTER: [number, number] = [26.82, 30.8];
const EGYPT_ZOOM = 6;

function createPinIcon(spot: MapSpot, isSelected: boolean): L.DivIcon {
  const meta = SPOT_CATEGORIES[spot.category];
  const size = isSelected ? 40 : 32;
  const fontSize = isSelected ? 19 : 15;
  const border = isSelected ? '3px solid #FFFFFF' : '2px solid #070B14';
  const shadow = isSelected
    ? `0 0 0 4px ${meta.color}66, 0 8px 18px rgba(0,0,0,0.65)`
    : '0 4px 10px rgba(0,0,0,0.55)';

  return L.divIcon({
    className: 'kemet-map-divicon',
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size - 2],
    html: `<div style="
      width:${size}px;
      height:${size}px;
      background:${meta.color};
      border:${border};
      border-radius:50% 50% 50% 0;
      transform:rotate(-45deg);
      box-shadow:${shadow};
      display:flex;
      align-items:center;
      justify-content:center;
      cursor:pointer;
    "><span style="
      transform:rotate(45deg);
      font-size:${fontSize}px;
      line-height:1;
      display:block;
    ">${meta.emoji}</span></div>`,
  });
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export default function MapsView({ onOpenIn3D }: MapsViewProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const markersByIdRef = useRef<Record<string, L.Marker>>({});

  const [activeCategories, setActiveCategories] = useState<SpotCategory[]>(ALL_CATEGORIES);
  const [regionFilter, setRegionFilter] = useState<RegionId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpotId, setSelectedSpotId] = useState<string | null>(null);
  const [baseLayer, setBaseLayer] = useState<'street' | 'satellite'>('street');
  const [showImportHelp, setShowImportHelp] = useState(false);
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const [mobileView, setMobileView] = useState<'map' | 'list'>('map');

  useEffect(() => {
    const timer = setTimeout(() => {
      mapInstanceRef.current?.invalidateSize();
    }, 160);
    return () => clearTimeout(timer);
  }, [mobileView]);

  const filteredSpots = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MAP_SPOTS.filter((spot) => {
      if (!activeCategories.includes(spot.category)) return false;
      if (regionFilter !== 'all' && spot.region !== regionFilter) return false;
      if (
        q &&
        !spot.name.toLowerCase().includes(q) &&
        !spot.description.toLowerCase().includes(q) &&
        !spot.tip.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [activeCategories, regionFilter, searchQuery]);

  // Initialisation de la carte Leaflet
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: EGYPT_CENTER,
      zoom: EGYPT_ZOOM,
      zoomControl: false,
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    const layerGroup = L.layerGroup().addTo(map);
    mapInstanceRef.current = map;
    markersLayerRef.current = layerGroup;

    // Délégation des clics sur le bouton "Voir fiche 3D" dans les popups Leaflet
    const onPopupOpen = (e: L.PopupEvent) => {
      const el = e.popup.getElement();
      if (!el) return;
      const btn = el.querySelector<HTMLButtonElement>('[data-open-3d]');
      if (btn) {
        btn.onclick = () => {
          const destId = btn.getAttribute('data-open-3d');
          if (destId) onOpenIn3D(destId);
        };
      }
    };
    map.on('popupopen', onPopupOpen);

    return () => {
      map.off('popupopen', onPopupOpen);
      map.remove();
      mapInstanceRef.current = null;
      tileLayerRef.current = null;
      markersLayerRef.current = null;
    };
  }, [onOpenIn3D]);

  // Changement de fond de carte (Plan / Satellite)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }

    const url =
      baseLayer === 'satellite'
        ? 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
        : 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';

    const attribution =
      baseLayer === 'satellite'
        ? 'Tiles &copy; Esri'
        : '&copy; OpenStreetMap contributors';

    const tile = L.tileLayer(url, {
      attribution,
      maxZoom: 19,
    }).addTo(map);
    tileLayerRef.current = tile;
  }, [baseLayer]);

  // Synchronisation des marqueurs pictogrammes
  useEffect(() => {
    const layerGroup = markersLayerRef.current;
    if (!layerGroup) return;

    layerGroup.clearLayers();
    markersByIdRef.current = {};

    filteredSpots.forEach((spot) => {
      const meta = SPOT_CATEGORIES[spot.category];
      const isSelected = spot.id === selectedSpotId;
      const marker = L.marker([spot.lat, spot.lng], {
        icon: createPinIcon(spot, isSelected),
        zIndexOffset: isSelected ? 500 : 0,
      });

      const mapsHref = getGoogleMapsLink(spot);
      const placeSubtitle = spot.googleMapsPlaceName
        ? `<div style="font-size:10.5px;color:#78FAF0;font-family:'JetBrains Mono',monospace;">✓ Fiche : ${escapeHtml(spot.googleMapsPlaceName)}</div>`
        : '';
      const mapsActionHtml = mapsHref
        ? `<a href="${escapeHtml(mapsHref)}" target="_blank" rel="noreferrer" style="flex:1;text-align:center;padding:6px 8px;border-radius:9px;background:#E6B85C;color:#070B14;font-size:11px;font-weight:700;text-decoration:none;">
             Fiche Google Maps ↗
           </a>`
        : `<span style="flex:1;text-align:center;padding:6px 8px;border-radius:9px;background:rgba(224,90,71,0.15);color:#F0715E;border:1px solid rgba(224,90,71,0.35);font-size:10.5px;font-weight:600;">
             Pas de fiche Maps dédiée
           </span>`;

      const popupWidth = typeof window !== 'undefined' && window.innerWidth < 768 ? 245 : 276;
      const popupHtml = `
        <div style="width:${popupWidth}px;font-family:'Plus Jakarta Sans',sans-serif;">
          <div style="position:relative;height:110px;overflow:hidden;">
            <img src="${escapeHtml(spot.image)}" alt="${escapeHtml(spot.name)}" style="width:100%;height:100%;object-fit:cover;" />
            <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(7,11,20,0.95),transparent);"></div>
            <span style="position:absolute;top:8px;left:8px;padding:2px 8px;border-radius:9999px;background:${meta.color};color:#070B14;font-size:10px;font-weight:700;">
              ${meta.emoji} ${escapeHtml(meta.shortLabel)}
            </span>
          </div>
          <div style="padding:12px;display:flex;flex-direction:column;gap:7px;">
            <div>
              <div style="font-weight:700;font-size:13px;color:#F6DC9D;line-height:1.3;">
                ${escapeHtml(spot.name)}
              </div>
              ${placeSubtitle}
            </div>
            <div style="font-size:11.5px;color:#E2D6C1;line-height:1.45;">
              ${escapeHtml(spot.description)}
            </div>
            <div style="padding:7px 9px;border-radius:10px;background:rgba(25,198,188,0.12);border:1px solid rgba(25,198,188,0.3);font-size:11px;color:#F4ECE0;line-height:1.4;">
              <strong style="color:#42F2E6;">Astuce :</strong> ${escapeHtml(spot.tip)}
            </div>
            <div style="display:flex;gap:6px;padding-top:2px;">
              ${mapsActionHtml}
              <button type="button" data-open-3d="${escapeHtml(spot.destinationId)}" style="padding:6px 10px;border-radius:9px;background:#142038;color:#78FAF0;border:1px solid rgba(66,242,230,0.4);font-size:11px;font-weight:600;cursor:pointer;">
                Fiche 3D
              </button>
            </div>
          </div>
        </div>
      `;

      marker.bindPopup(popupHtml, {
        className: 'kemet-leaflet-popup',
        maxWidth: 290,
        autoPanPaddingTopLeft: L.point(12, 20),
        autoPanPaddingBottomRight: L.point(12, 60),
      });

      marker.on('click', () => {
        setSelectedSpotId(spot.id);
      });

      marker.addTo(layerGroup);
      markersByIdRef.current[spot.id] = marker;
    });
  }, [filteredSpots, selectedSpotId]);

  const handleFocusSpot = (spot: MapSpot) => {
    setSelectedSpotId(spot.id);
    setMobileView('map');
    setTimeout(() => {
      const map = mapInstanceRef.current;
      if (map) {
        map.invalidateSize();
        map.flyTo([spot.lat, spot.lng], Math.max(map.getZoom(), 12), {
          duration: 0.75,
        });
        setTimeout(() => {
          markersByIdRef.current[spot.id]?.openPopup();
        }, 320);
      }
    }, 120);
  };

  const toggleCategory = (cat: SpotCategory) => {
    setActiveCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
    );
  };

  const handleExportKml = (allSpots: boolean) => {
    const spotsToExport = allSpots ? MAP_SPOTS : filteredSpots;
    if (spotsToExport.length === 0) return;
    const kml = generateKml(spotsToExport);
    downloadTextFile(
      kml,
      allSpots ? 'egypte-kemet3d-complet.kml' : 'egypte-kemet3d-filtre.kml',
      'application/vnd.google-earth.kml+xml;charset=utf-8',
    );
    setExportNotice(
      `Fichier KML téléchargé (${spotsToExport.length} points classés par calques) !`,
    );
    setTimeout(() => setExportNotice(null), 5000);
  };

  const handleExportCsv = () => {
    if (filteredSpots.length === 0) return;
    const csv = generateCsv(filteredSpots);
    downloadTextFile(csv, 'egypte-kemet3d-points.csv', 'text/csv;charset=utf-8');
    setExportNotice(`Fichier CSV téléchargé (${filteredSpots.length} points) !`);
    setTimeout(() => setExportNotice(null), 4500);
  };

  const verifiedCount = useMemo(
    () => MAP_SPOTS.filter((s) => Boolean(s.googleMapsUrl)).length,
    [],
  );

  return (
    <div className="fixed inset-0 z-30 pt-[4.15rem] md:pt-[4.5rem] pb-[4.65rem] lg:pb-3 px-2.5 sm:px-4 bg-obsidian-950/[0.97] kemet-pattern-bg flex flex-col lg:flex-row gap-2.5 sm:gap-3">
      {/* Sélecteur Mobile Carte / Liste & Export */}
      <div className="lg:hidden grid grid-cols-2 gap-1.5 kemet-pill p-1 rounded-2xl shrink-0">
        <button
          type="button"
          onClick={() => setMobileView('map')}
          className={`py-1.5 px-3 rounded-xl text-xs font-semibold transition ${
            mobileView === 'map'
              ? 'bg-gold-400 text-obsidian-950 shadow-gold'
              : 'text-papyrus-200'
          }`}
        >
          🗺️ Carte ({filteredSpots.length})
        </button>
        <button
          type="button"
          onClick={() => setMobileView('list')}
          className={`py-1.5 px-3 rounded-xl text-xs font-semibold transition ${
            mobileView === 'list'
              ? 'bg-gold-400 text-obsidian-950 shadow-gold'
              : 'text-papyrus-200'
          }`}
        >
          📋 Liste & Export KML
        </button>
      </div>

      {/* Panneau gauche : Export Google Maps + Filtres pictogrammes + Liste des lieux */}
      <aside
        className={`w-full lg:w-[390px] shrink-0 kemet-panel rounded-3xl flex-col overflow-hidden flex-1 lg:flex-initial ${
          mobileView === 'list' ? 'flex' : 'hidden lg:flex'
        }`}
      >
        {/* Bloc Export Google Maps (.KML / .CSV) */}
        <div className="p-4 border-b border-gold-400/20 space-y-3 shrink-0 bg-obsidian-900/60">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-gold-400 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5" />
                Carte & Export Google Maps
              </div>
              <h1 className="font-display text-lg font-bold text-papyrus-100">
                {verifiedCount} / {MAP_SPOTS.length} fiches Google Maps vérifiées
              </h1>
            </div>
            <button
              type="button"
              onClick={() => setShowImportHelp((v) => !v)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-obsidian-950/80 border border-nile-400/35 text-[11px] font-semibold text-nile-300 hover:bg-nile-500/15 shrink-0"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Importer</span>
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => handleExportKml(false)}
              disabled={filteredSpots.length === 0}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-gold-400 text-obsidian-950 font-bold text-xs hover:bg-gold-300 disabled:opacity-40 transition shadow-gold"
            >
              <Download className="w-4 h-4 shrink-0" />
              <span>Exporter Google Maps (.KML • {filteredSpots.length})</span>
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={filteredSpots.length === 0}
              title="Exporter aussi en tableau CSV"
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-obsidian-950 border border-gold-400/35 text-gold-300 font-semibold text-xs hover:border-gold-400 disabled:opacity-40 transition"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>.CSV</span>
            </button>
          </div>

          {filteredSpots.length < MAP_SPOTS.length && (
            <button
              type="button"
              onClick={() => handleExportKml(true)}
              className="w-full text-center text-[11px] font-mono text-nile-300 hover:text-nile-400 underline underline-offset-4"
            >
              Ou exporter tout le guide complet ({MAP_SPOTS.length} points en 6 calques .KML)
            </button>
          )}

          {exportNotice && (
            <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-xs text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{exportNotice}</span>
            </div>
          )}

          {showImportHelp && (
            <div className="p-3 rounded-2xl bg-obsidian-950/90 border border-nile-400/35 text-xs space-y-2 text-papyrus-200">
              <div className="font-semibold text-nile-300">
                Intégrer ce calque dans votre Google Maps (3 étapes) :
              </div>
              <ol className="space-y-1 list-decimal list-inside text-[11px] leading-relaxed">
                <li>
                  Téléchargez le fichier <strong>.KML</strong> ci-dessus, puis ouvrez{' '}
                  <a
                    href="https://www.google.com/maps/d/"
                    target="_blank"
                    rel="noreferrer"
                    className="text-gold-300 underline inline-flex items-center gap-0.5"
                  >
                    Google My Maps <ExternalLink className="w-2.5 h-2.5" />
                  </a>{' '}
                  → <em>Créer une carte</em>.
                </li>
                <li>
                  Cliquez sur <strong>Importer</strong> dans le calque et sélectionnez le fichier{' '}
                  <code>.kml</code> : vos 6 calques et pictogrammes apparaissent automatiquement !
                </li>
                <li>
                  Sur votre téléphone, ouvrez l’app <strong>Google Maps</strong> →{' '}
                  <em>Enregistrés</em> → <em>Cartes</em> pour naviguer hors-ligne/sur place avec
                  tous les filtres.
                </li>
              </ol>
            </div>
          )}
        </div>

        {/* Filtres pictogrammes (calques) + Région + Recherche */}
        <div className="p-3.5 border-b border-gold-400/15 space-y-2.5 shrink-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-mono uppercase text-papyrus-300">
              Calques / Pictogrammes
            </span>
            <button
              type="button"
              onClick={() =>
                setActiveCategories(
                  activeCategories.length === ALL_CATEGORIES.length ? [] : ALL_CATEGORIES,
                )
              }
              className="text-[11px] font-mono text-gold-300 hover:underline"
            >
              {activeCategories.length === ALL_CATEGORIES.length ? 'Tout masquer' : 'Tout afficher'}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {ALL_CATEGORIES.map((catId) => {
              const meta = SPOT_CATEGORIES[catId];
              const active = activeCategories.includes(catId);
              const count = MAP_SPOTS.filter((s) => s.category === catId).length;
              return (
                <button
                  key={catId}
                  type="button"
                  onClick={() => toggleCategory(catId)}
                  className={`flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-medium border transition ${
                    active
                      ? 'bg-obsidian-800 text-papyrus-100 border-gold-400/45'
                      : 'bg-obsidian-950/60 text-papyrus-400 border-gold-400/10 opacity-60'
                  }`}
                >
                  <span className="flex items-center gap-1.5 truncate">
                    <span>{meta.emoji}</span>
                    <span className="truncate">{meta.shortLabel}</span>
                  </span>
                  <span
                    className="font-mono text-[10px] px-1.5 rounded-full text-obsidian-950 font-bold shrink-0"
                    style={{ backgroundColor: active ? meta.color : '#475569' }}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap gap-1 pt-0.5">
            {REGION_FILTERS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setRegionFilter(r.id)}
                className={`px-2 py-1 rounded-lg text-[11px] font-medium transition ${
                  regionFilter === r.id
                    ? 'bg-nile-400 text-obsidian-950 font-semibold'
                    : 'bg-obsidian-900/70 text-papyrus-300 hover:text-nile-300'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 bg-obsidian-950/80 border border-gold-400/20 focus-within:border-gold-400 rounded-xl px-2.5 py-1.5">
            <Search className="w-3.5 h-3.5 text-gold-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filtrer un lieu, resto, souk..."
              className="bg-transparent text-xs text-papyrus-100 placeholder:text-papyrus-400 focus:outline-none w-full"
            />
          </div>
        </div>

        {/* Liste des points filtrés */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {filteredSpots.length === 0 ? (
            <div className="text-center text-xs text-papyrus-400 py-6">
              Aucun point ne correspond à ces filtres.
            </div>
          ) : (
            filteredSpots.map((spot) => {
              const meta = SPOT_CATEGORIES[spot.category];
              const isSelected = spot.id === selectedSpotId;
              return (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => handleFocusSpot(spot)}
                  className={`w-full text-left p-2.5 rounded-2xl border transition flex items-start gap-2.5 ${
                    isSelected
                      ? 'bg-gold-400/15 border-gold-400'
                      : 'bg-obsidian-900/70 border-gold-400/15 hover:border-gold-400/45'
                  }`}
                >
                  <span
                    className="w-8 h-8 rounded-xl flex items-center justify-center text-base shrink-0 mt-0.5"
                    style={{ backgroundColor: `${meta.color}25`, border: `1px solid ${meta.color}66` }}
                  >
                    {meta.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1.5">
                      <div className="text-xs font-semibold text-papyrus-100 leading-snug truncate">
                        {spot.name}
                      </div>
                      <span
                        className={`text-[9px] font-mono px-1.5 py-0.5 rounded shrink-0 ${
                          spot.googleMapsUrl
                            ? 'bg-emerald-500/15 text-emerald-300'
                            : 'bg-coral-500/15 text-coral-400'
                        }`}
                      >
                        {spot.googleMapsUrl ? 'Maps ✓' : 'Sans fiche'}
                      </span>
                    </div>
                    <div className="text-[11px] text-papyrus-300 line-clamp-1 mt-0.5">
                      {spot.description}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </aside>

      {/* Carte interactive Leaflet plein cadre à droite */}
      <div
        className={`flex-1 relative rounded-3xl overflow-hidden border border-gold-400/30 shadow-panel min-h-[280px] ${
          mobileView === 'map' ? 'block' : 'hidden lg:block'
        }`}
      >
        <div ref={mapContainerRef} className="w-full h-full z-10" />

        {/* Contrôles flottants : en bas à gauche sur mobile/tablette pour ne jamais masquer une popup, en haut à droite sur desktop */}
        <div className="absolute bottom-9 left-2.5 md:top-3 md:right-3 md:bottom-auto md:left-auto z-20 flex items-center gap-1.5 md:gap-2">
          <button
            type="button"
            onClick={() =>
              setBaseLayer((b) => (b === 'street' ? 'satellite' : 'street'))
            }
            className="kemet-pill px-3 py-1.5 rounded-xl text-xs font-semibold text-papyrus-100 hover:border-gold-400 flex items-center gap-1.5 transition shadow-lg"
          >
            <Layers className="w-3.5 h-3.5 text-gold-400" />
            <span>{baseLayer === 'street' ? 'Vue Satellite' : 'Vue Plan'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedSpotId(null);
              mapInstanceRef.current?.flyTo(EGYPT_CENTER, EGYPT_ZOOM, { duration: 0.7 });
            }}
            className="kemet-pill px-3 py-1.5 rounded-xl text-xs font-semibold text-nile-300 hover:border-nile-400 flex items-center gap-1.5 transition shadow-lg"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Toute l’Égypte</span>
          </button>
        </div>

        {/* Légende discrète en bas à gauche (Desktop) */}
        <div className="hidden md:flex absolute bottom-3 left-3 z-20 kemet-pill px-3 py-1.5 rounded-xl items-center gap-3 text-[11px] text-papyrus-200 pointer-events-none">
          <span className="flex items-center gap-1 text-gold-300 font-semibold">
            <Compass className="w-3.5 h-3.5" />
            {filteredSpots.length} points affichés
          </span>
          <span className="text-papyrus-400">•</span>
          <span>Cliquez sur un pictogramme pour ouvrir Google Maps</span>
        </div>
      </div>
    </div>
  );
}
