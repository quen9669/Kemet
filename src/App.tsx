import { useEffect, useState } from 'react';
import { DESTINATIONS, DESTINATIONS_BY_ID } from './data/destinations';
import { ITINERARIES } from './data/itineraries';
import { Itinerary, RegionId } from './types/guide';
import EgyptScene, { CameraPreset } from './components/map3d/EgyptScene';
import TopNav, { ActiveTab } from './components/ui/TopNav';
import MapHUD from './components/ui/MapHUD';
import DestinationDrawer from './components/ui/DestinationDrawer';
import ItineraryPanel from './components/ui/ItineraryPanel';
import LogisticsView from './components/ui/LogisticsView';
import MapsView from './components/ui/MapsView';
import SurvivalView from './components/ui/SurvivalView';
import CultureView from './components/ui/CultureView';
import Lightbox from './components/ui/Lightbox';
import WelcomeModal from './components/ui/WelcomeModal';

const GUIDED_TOUR_ORDER = [
  'cairo-giza',
  'cairo-historic',
  'siwa',
  'white-black-desert',
  'luxor',
  'nile-cruise',
  'aswan',
  'abu-simbel',
  'dahab',
  'marsa-alam',
];

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);
  const [activeTab, setActiveTab] = useState<ActiveTab>('map');
  const [selectedDestinationId, setSelectedDestinationId] = useState<string | null>(null);
  const [activeItineraryId, setActiveItineraryId] = useState<Itinerary['id']>('7j');
  const [focusedStepId, setFocusedStepId] = useState<string | null>('cairo-giza');
  const [regionFilter, setRegionFilter] = useState<RegionId | 'all'>('all');
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('overview');
  const [cameraRequestTick, setCameraRequestTick] = useState(0);
  const [isGuidedTour, setIsGuidedTour] = useState(false);
  const [tourIndex, setTourIndex] = useState(0);
  const [lightboxState, setLightboxState] = useState<{
    images: { src: string; caption: string }[];
    index: number;
  } | null>(null);

  const activeItinerary =
    ITINERARIES.find((i) => i.id === activeItineraryId) ?? ITINERARIES[0];

  const selectedDestination = selectedDestinationId
    ? DESTINATIONS_BY_ID[selectedDestinationId] ?? null
    : null;

  // Boucle Survol Guidé 3D (uniquement en mode Carte 3D)
  useEffect(() => {
    if (!isGuidedTour) return;
    const id = GUIDED_TOUR_ORDER[tourIndex % GUIDED_TOUR_ORDER.length];
    setSelectedDestinationId(id);

    const timer = window.setInterval(() => {
      setTourIndex((prev) => {
        const next = (prev + 1) % GUIDED_TOUR_ORDER.length;
        setSelectedDestinationId(GUIDED_TOUR_ORDER[next]);
        return next;
      });
    }, 5500);

    return () => window.clearInterval(timer);
  }, [isGuidedTour, tourIndex]);

  const handleChangeTab = (tab: ActiveTab) => {
    setIsGuidedTour(false);
    setActiveTab(tab);
    if (tab === 'itineraries') {
      // Assure la vue globale sans zoom en passant sur Itinéraires
      setFocusedStepId(activeItinerary.stopIds[0] ?? null);
      setCameraRequestTick((t) => t + 1);
    } else if (tab === 'map') {
      setCameraRequestTick((t) => t + 1);
    }
  };

  const handleSelectDestination = (id: string) => {
    setIsGuidedTour(false);
    if (activeTab === 'itineraries') {
      // Sur Itinéraires : on repère seulement l'étape sans zoomer ni quitter l'onglet
      setFocusedStepId(id);
      return;
    }
    setSelectedDestinationId(id);
    if (activeTab !== 'map') {
      setActiveTab('map');
    }
    setCameraRequestTick((t) => t + 1);
  };

  const handleSelectItinerary = (id: Itinerary['id']) => {
    setIsGuidedTour(false);
    const found = ITINERARIES.find((i) => i.id === id) ?? ITINERARIES[0];
    setActiveItineraryId(found.id);
    setActiveTab('itineraries');
    setFocusedStepId(found.stopIds[0] ?? null);
    setCameraRequestTick((t) => t + 1);
  };

  const handleSetCameraPreset = (preset: CameraPreset) => {
    setIsGuidedTour(false);
    setSelectedDestinationId(null);
    setCameraPreset(preset);
    setCameraRequestTick((t) => t + 1);
  };

  const viewMode: 'explore' | 'itinerary' =
    activeTab === 'itineraries' ? 'itinerary' : 'explore';
  const isMapVisible = activeTab === 'map' || activeTab === 'itineraries';

  return (
    <div className="w-screen h-screen relative overflow-hidden bg-obsidian-950 select-none">
      {/* Barre de navigation supérieure (+ barre basse mobile) */}
      <TopNav
        activeTab={activeTab}
        isGuidedTour={isGuidedTour}
        onChangeTab={handleChangeTab}
        onToggleGuidedTour={() => {
          setActiveTab('map');
          setIsGuidedTour((prev) => !prev);
        }}
        onSelectDestinationFromSearch={(id) => {
          setActiveTab('map');
          setSelectedDestinationId(id);
          setCameraRequestTick((t) => t + 1);
        }}
      />

      {/* Scène 3D WebGL permanente en arrière-plan */}
      <div className="w-full h-full">
        <EgyptScene
          viewMode={viewMode}
          selectedDestinationId={selectedDestinationId}
          focusedStepId={focusedStepId}
          activeItinerary={activeItinerary}
          regionFilter={regionFilter}
          cameraPreset={cameraPreset}
          cameraRequestTick={cameraRequestTick}
          hideHtmlLabels={!isMapVisible}
          onSelectDestination={handleSelectDestination}
        />
      </div>

      {/* Contrôles HUD dédiés à la Carte 3D (aucun élément d'itinéraire ici) */}
      {activeTab === 'map' && (
        <MapHUD
          selectedDestinationId={selectedDestinationId}
          regionFilter={regionFilter}
          cameraPreset={cameraPreset}
          hasRightDrawer={Boolean(selectedDestination)}
          onChangeRegion={(r) => {
            setRegionFilter(r);
            if (r !== 'all') {
              const first = DESTINATIONS.find((d) => d.region === r);
              if (first) {
                setSelectedDestinationId(first.id);
                setCameraRequestTick((t) => t + 1);
              }
            }
          }}
          onSetCameraPreset={handleSetCameraPreset}
          onSelectDestination={handleSelectDestination}
        />
      )}

      {/* Onglet Itinéraires à Totem 3D (vue globale sans zoom) */}
      {activeTab === 'itineraries' && (
        <ItineraryPanel
          activeItinerary={activeItinerary}
          focusedStepId={focusedStepId}
          onSelectItinerary={handleSelectItinerary}
          onFocusStep={(id) => setFocusedStepId(id)}
        />
      )}

      {/* Tiroir droit : Fiche monument/lieu (Carte 3D uniquement) */}
      {activeTab === 'map' && selectedDestination && (
        <DestinationDrawer
          destination={selectedDestination}
          activeItinerary={null}
          onClose={() => {
            setIsGuidedTour(false);
            setSelectedDestinationId(null);
            setCameraRequestTick((t) => t + 1);
          }}
          onSelectDestination={handleSelectDestination}
          onOpenLightbox={(images, index) => setLightboxState({ images, index })}
        />
      )}

      {/* Vues éditoriales superposées */}
      {activeTab === 'maps' && (
        <MapsView
          onOpenIn3D={(destId) => {
            setActiveTab('map');
            setSelectedDestinationId(destId);
            setCameraRequestTick((t) => t + 1);
          }}
        />
      )}
      {activeTab === 'logistics' && <LogisticsView />}
      {activeTab === 'survival' && <SurvivalView />}
      {activeTab === 'culture' && (
        <CultureView
          onOpenLightbox={(images, index) => setLightboxState({ images, index })}
        />
      )}

      {/* Lightbox Photo plein écran */}
      {lightboxState && (
        <Lightbox
          images={lightboxState.images}
          activeIndex={lightboxState.index}
          onClose={() => setLightboxState(null)}
          onChangeIndex={(index) =>
            setLightboxState((prev) => (prev ? { ...prev, index } : null))
          }
        />
      )}

      {/* Fenêtre d'accueil au premier lancement */}
      {showWelcome && (
        <WelcomeModal
          onStartExplore={() => setShowWelcome(false)}
          onOpenItineraries={() => {
            setShowWelcome(false);
            handleSelectItinerary('7j');
          }}
          onOpenSurvival={() => {
            setShowWelcome(false);
            setActiveTab('survival');
          }}
        />
      )}
    </div>
  );
}
