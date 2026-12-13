import React, { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls, Sparkles } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { DESTINATIONS, DESTINATIONS_BY_ID } from '../../data/destinations';
import { Itinerary, RegionId } from '../../types/guide';
import EgyptTerrain from './EgyptTerrain';
import NileRiver from './NileRiver';
import Landmarks3D from './Landmarks3D';
import RouteArcs3D from './RouteArcs3D';
import DestinationPin3D from './DestinationPin3D';

export type CameraPreset = 'overview' | 'satellite';

interface EgyptSceneProps {
  viewMode: 'explore' | 'itinerary';
  selectedDestinationId: string | null;
  focusedStepId: string | null;
  activeItinerary: Itinerary | null;
  regionFilter: RegionId | 'all';
  cameraPreset: CameraPreset;
  cameraRequestTick: number;
  hideHtmlLabels: boolean;
  onSelectDestination: (id: string) => void;
}

function CameraRig({
  viewMode,
  selectedDestinationId,
  cameraPreset,
  cameraRequestTick,
}: {
  viewMode: 'explore' | 'itinerary';
  selectedDestinationId: string | null;
  cameraPreset: CameraPreset;
  cameraRequestTick: number;
}) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();
  const isAnimating = useRef(false);
  const targetPos = useRef(new THREE.Vector3(-0.3, 14.6, 15.6));
  const targetLook = useRef(new THREE.Vector3(-0.2, 0.2, 1.05));
  const [viewport, setViewport] = useState<{ w: number; h: number }>(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 800,
  }));

  useEffect(() => {
    const onResize = () => {
      setViewport({ w: window.innerWidth, h: window.innerHeight });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const isDesktop = viewport.w >= 1024;
    const isPortrait = viewport.w < 768 && viewport.h > viewport.w;

    if ((camera as THREE.PerspectiveCamera).isPerspectiveCamera) {
      const pCam = camera as THREE.PerspectiveCamera;
      const desiredFov = isPortrait ? 62 : 44;
      if (pCam.fov !== desiredFov) {
        pCam.fov = desiredFov;
        pCam.updateProjectionMatrix();
      }
    }

    if (viewMode === 'itinerary') {
      // Ne JAMAIS zoomer sur une étape en mode Itinéraires : vue d'ensemble sur toute l'Égypte
      if (isDesktop) {
        targetLook.current.set(-3.2, 0.2, 0.95);
        targetPos.current.set(-3.3, 17.0, 17.8);
      } else {
        targetLook.current.set(-0.35, 0.0, 5.2);
        targetPos.current.set(-0.35, 29.5, 26.0);
      }
      isAnimating.current = true;
      return;
    }

    if (selectedDestinationId && DESTINATIONS_BY_ID[selectedDestinationId]) {
      const dest = DESTINATIONS_BY_ID[selectedDestinationId];
      const [px, py, pz] = dest.position;
      const [ox, oy, oz] = dest.cameraOffset;
      if (!isDesktop) {
        // Sur mobile portrait, place le monument zoomé dans la moitié supérieure au-dessus du bottom-sheet
        targetLook.current.set(px, py + 0.2, pz + 1.25);
        targetPos.current.set(px + ox * 1.1, py + oy * 1.15 + 1.25, pz + oz * 1.1);
      } else {
        targetLook.current.set(px, py + 0.28, pz);
        targetPos.current.set(px + ox * 0.85, py + oy * 0.85 + 0.95, pz + oz * 0.85 + 0.35);
      }
      isAnimating.current = true;
    } else if (cameraPreset === 'satellite') {
      targetLook.current.set(-0.3, 0.2, 0.6);
      targetPos.current.set(-0.3, isPortrait ? 36 : 21.5, isPortrait ? 3.5 : 2.4);
      isAnimating.current = true;
    } else if (isPortrait) {
      targetLook.current.set(-0.35, 0.0, 1.8);
      targetPos.current.set(-0.35, 28.0, 23.5);
      isAnimating.current = true;
    } else {
      targetLook.current.set(-0.2, 0.2, 1.05);
      targetPos.current.set(-0.3, 14.6, 15.6);
      isAnimating.current = true;
    }
  }, [viewMode, selectedDestinationId, cameraPreset, cameraRequestTick, viewport, camera]);

  useFrame((_, delta) => {
    if (!isAnimating.current || !controlsRef.current) return;
    const step = Math.min(1, delta * 4.8);
    camera.position.lerp(targetPos.current, step);
    controlsRef.current.target.lerp(targetLook.current, step);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(targetPos.current) < 0.08 &&
      controlsRef.current.target.distanceTo(targetLook.current) < 0.05
    ) {
      isAnimating.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.07}
      minDistance={2.4}
      maxDistance={46}
      minPolarAngle={0.2}
      maxPolarAngle={Math.PI / 2.25}
      onStart={() => {
        isAnimating.current = false;
      }}
    />
  );
}

interface WebGLErrorState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<
  { children: React.ReactNode; onSelectDestination: (id: string) => void },
  WebGLErrorState
> {
  constructor(props: { children: React.ReactNode; onSelectDestination: (id: string) => void }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): WebGLErrorState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center bg-obsidian-950 kemet-pattern-bg p-8 text-center">
          <p className="font-display text-2xl text-gold-400 mb-3">
            Mode Carte Interactive 2D de secours
          </p>
          <p className="text-papyrus-300 max-w-md mb-6 text-sm">
            L’accélération WebGL n’est pas disponible dans ce navigateur. Sélectionnez une étape
            ci-dessous pour explorer le guide complet.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-2xl">
            {DESTINATIONS.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => this.props.onSelectDestination(d.id)}
                className="kemet-card px-4 py-3 rounded-xl text-left hover:border-gold-400"
              >
                <div className="text-xs font-mono text-gold-400">{d.recommendedDuration}</div>
                <div className="font-semibold text-sm text-papyrus-100">{d.name}</div>
              </button>
            ))}
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function EgyptScene({
  viewMode,
  selectedDestinationId,
  focusedStepId,
  activeItinerary,
  regionFilter,
  cameraPreset,
  cameraRequestTick,
  hideHtmlLabels,
  onSelectDestination,
}: EgyptSceneProps) {
  const effectiveItinerary = viewMode === 'itinerary' ? activeItinerary : null;

  return (
    <SceneErrorBoundary onSelectDestination={onSelectDestination}>
      <div className="w-full h-full relative bg-obsidian-950">
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [-0.3, 14.6, 15.6], fov: 44, near: 0.1, far: 120 }}
          gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.12 }}
        >
          <color attach="background" args={['#060A13']} />
          <fog attach="fog" args={['#060A13', 38, 72]} />

          {/* Éclairage studio heure dorée + reflets HDRI */}
          <ambientLight intensity={0.44} color="#9BB6E6" />
          <hemisphereLight args={['#FCE4B2', '#0D172B', 0.6]} />
          <directionalLight
            position={[12, 11, 5]}
            intensity={2.15}
            color="#FFE2A8"
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
            shadow-camera-near={1}
            shadow-camera-far={45}
            shadow-camera-left={-14}
            shadow-camera-right={14}
            shadow-camera-top={13}
            shadow-camera-bottom={-13}
            shadow-bias={-0.0004}
          />
          <directionalLight position={[-10, 6, -8]} intensity={0.58} color="#4AB7D9" />

          <Environment resolution={256}>
            <Lightformer
              form="circle"
              intensity={2.5}
              color="#FFE2A8"
              scale={[8, 8, 1]}
              position={[10, 8, 4]}
            />
            <Lightformer
              form="rect"
              intensity={0.9}
              color="#3BC9C0"
              scale={[14, 4, 1]}
              position={[-6, 5, -8]}
            />
          </Environment>

          {/* Poussière d'or stellaire au-dessus de l'Égypte */}
          <Sparkles
            count={110}
            scale={[22, 5, 20]}
            position={[0, 2.2, 0]}
            size={1.6}
            speed={0.25}
            opacity={0.45}
            color="#F6DC9D"
          />

          <Suspense fallback={null}>
            <EgyptTerrain />
            <NileRiver />
            <Landmarks3D />
            <RouteArcs3D
              itinerary={effectiveItinerary}
              focusedDestinationId={viewMode === 'itinerary' ? focusedStepId : null}
            />

            {DESTINATIONS.map((dest) => {
              const stepIdx = effectiveItinerary
                ? effectiveItinerary.stopIds.indexOf(dest.id)
                : -1;
              const isInActiveItinerary = stepIdx !== -1;
              const matchesRegion =
                viewMode === 'explore'
                  ? regionFilter === 'all' || dest.region === regionFilter
                  : isInActiveItinerary;

              const isDestSelected =
                viewMode === 'itinerary'
                  ? focusedStepId === dest.id
                  : selectedDestinationId === dest.id;

              const dimmed =
                viewMode === 'explore' &&
                !matchesRegion &&
                selectedDestinationId !== dest.id;

              return (
                <DestinationPin3D
                  key={dest.id}
                  destination={dest}
                  viewMode={viewMode}
                  isSelected={isDestSelected}
                  isInActiveItinerary={isInActiveItinerary}
                  stepOrder={isInActiveItinerary ? stepIdx + 1 : null}
                  accentColor={effectiveItinerary?.accentColor}
                  dimmed={dimmed}
                  hideHtmlLabels={hideHtmlLabels}
                  onSelect={onSelectDestination}
                />
              );
            })}
          </Suspense>

          <CameraRig
            viewMode={viewMode}
            selectedDestinationId={selectedDestinationId}
            cameraPreset={cameraPreset}
            cameraRequestTick={cameraRequestTick}
          />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
