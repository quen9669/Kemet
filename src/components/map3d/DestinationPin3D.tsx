import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { Destination } from '../../types/guide';

interface DestinationPin3DProps {
  destination: Destination;
  viewMode: 'explore' | 'itinerary';
  isSelected: boolean;
  isInActiveItinerary: boolean;
  stepOrder: number | null;
  accentColor?: string;
  dimmed: boolean;
  hideHtmlLabels: boolean;
  onSelect: (id: string) => void;
}

const MOBILE_SHORT_NAMES: Record<string, string> = {
  'cairo-giza': 'Gizeh',
  'cairo-historic': 'Le Caire',
  luxor: 'Louxor',
  'nile-cruise': 'Nil',
  aswan: 'Assouan',
  'abu-simbel': 'Abou Simbel',
  'white-black-desert': 'Désert Blanc',
  siwa: 'Siwa',
  fayoum: 'Fayoum',
  dahab: 'Dahab',
  'marsa-alam': 'Marsa Alam',
  'red-sea-resorts': 'Mer Rouge',
};

export default function DestinationPin3D({
  destination,
  viewMode,
  isSelected,
  isInActiveItinerary,
  stepOrder,
  accentColor,
  dimmed,
  hideHtmlLabels,
  onSelect,
}: DestinationPin3DProps) {
  const [hovered, setHovered] = useState(false);
  const crystalRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const [x, y, z] = destination.position;
  const active = isSelected || hovered || isInActiveItinerary;

  const pinColor = isSelected
    ? accentColor ?? '#F6DC9D'
    : viewMode === 'itinerary' && isInActiveItinerary
      ? accentColor ?? '#42F2E6'
      : destination.region === 'redsea'
        ? '#19C6BC'
        : '#E6B85C';

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (crystalRef.current) {
      crystalRef.current.rotation.y = t * (isSelected ? 1.8 : 0.9);
      const baseH = viewMode === 'itinerary' ? 0.62 : 0.82;
      crystalRef.current.position.y =
        baseH + Math.sin(t * 2.2 + x) * 0.045 + (isSelected ? 0.12 : 0);
    }
    if (ringRef.current) {
      const pulse = 1 + ((t * 0.85) % 1) * 0.55;
      ringRef.current.scale.set(pulse, pulse, 1);
      const mat = ringRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = (1 - ((t * 0.85) % 1)) * (isSelected ? 0.8 : 0.35);
    }
  });

  if (viewMode === 'itinerary' && !isInActiveItinerary) {
    return null;
  }

  const showLabel =
    !hideHtmlLabels &&
    (viewMode === 'itinerary'
      ? isInActiveItinerary
      : isSelected ||
        hovered ||
        (!dimmed &&
          [
            'cairo-giza',
            'luxor',
            'aswan',
            'abu-simbel',
            'siwa',
            'white-black-desert',
            'dahab',
            'marsa-alam',
          ].includes(destination.id)));

  const labelHeight =
    destination.id === 'cairo-historic'
      ? 1.62
      : destination.id === 'fayoum'
        ? 1.32
        : isSelected
          ? 1.24
          : 1.08;

  const crystalScale =
    viewMode === 'itinerary'
      ? isSelected
        ? 0.95
        : 0.68
      : isSelected
        ? 1.25
        : hovered
          ? 1.12
          : 0.9;

  return (
    <group position={[x, y, z]}>
      {/* Cercle onde holographique au sol */}
      <mesh ref={ringRef} position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.14, 0.19, 24]} />
        <meshBasicMaterial
          color={pinColor}
          transparent
          opacity={0.45}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Pilier vertical fin */}
      <mesh position={[0, viewMode === 'itinerary' ? 0.3 : 0.4, 0]}>
        <cylinderGeometry args={[0.011, 0.011, viewMode === 'itinerary' ? 0.56 : 0.76, 8]} />
        <meshStandardMaterial
          color={pinColor}
          emissive={pinColor}
          emissiveIntensity={active ? 1.15 : 0.4}
          transparent
          opacity={dimmed && !active ? 0.3 : 0.85}
        />
      </mesh>

      {/* Cristal losange interactif */}
      <mesh
        ref={crystalRef}
        position={[0, viewMode === 'itinerary' ? 0.62 : 0.82, 0]}
        scale={crystalScale}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(destination.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <octahedronGeometry args={[0.125, 0]} />
        <meshStandardMaterial
          color={pinColor}
          emissive={pinColor}
          emissiveIntensity={isSelected ? 1.5 : hovered ? 1.1 : 0.6}
          roughness={0.18}
          metalness={0.65}
          transparent
          opacity={dimmed && !active ? 0.35 : 1}
        />
      </mesh>

      {/* Badge étiquette HUD propre à taille fixe */}
      {showLabel && (
        <Html
          position={[0, labelHeight, 0]}
          center
          zIndexRange={[5, 0]}
          style={{ pointerEvents: 'auto' }}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(destination.id);
            }}
            className={`group flex items-center gap-1 sm:gap-1.5 px-2 py-0.5 text-[10px] sm:px-2.5 sm:py-1 sm:text-[11px] rounded-full font-semibold tracking-wide whitespace-nowrap transition-all duration-200 border shadow-lg cursor-pointer ${
              isSelected
                ? 'bg-gold-400 text-obsidian-950 border-gold-300 shadow-gold'
                : viewMode === 'itinerary'
                  ? 'bg-obsidian-950/92 text-papyrus-100 border-nile-400/60 hover:border-gold-400'
                  : 'bg-obsidian-950/90 text-papyrus-100 border-gold-400/45 hover:border-gold-400 hover:bg-obsidian-900'
            }`}
          >
            {stepOrder !== null && (
              <span
                className={`inline-flex items-center justify-center w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full font-mono text-[9px] sm:text-[10px] font-bold ${
                  isSelected
                    ? 'bg-obsidian-950 text-gold-300'
                    : 'bg-nile-400 text-obsidian-950'
                }`}
              >
                {stepOrder}
              </span>
            )}
            <span className="sm:hidden">
              {MOBILE_SHORT_NAMES[destination.id] ??
                destination.name.split('—')[0].split('(')[0].trim()}
            </span>
            <span className="hidden sm:inline">
              {destination.name.split('—')[0].split('(')[0].trim()}
            </span>
          </button>
        </Html>
      )}
    </group>
  );
}
