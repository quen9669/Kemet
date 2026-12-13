import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { DESTINATIONS_BY_ID } from '../../data/destinations';
import { Itinerary, TotemId } from '../../types/guide';
import { getTerrainHeight } from './egyptGeo';

interface RouteArcs3DProps {
  itinerary: Itinerary | null;
  focusedDestinationId?: string | null;
}

function SphinxTotem({ color }: { color: string }) {
  return (
    <group scale={1.15}>
      {/* Halo lumineux au sol */}
      <mesh position={[0, -0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.22, 0.3, 28]} />
        <meshBasicMaterial color={color} transparent opacity={0.55} side={THREE.DoubleSide} />
      </mesh>
      {/* Corps de lion doré */}
      <mesh position={[0, 0.06, -0.04]} castShadow>
        <boxGeometry args={[0.18, 0.14, 0.34]} />
        <meshStandardMaterial color="#E6B85C" emissive="#8B5A12" emissiveIntensity={0.35} roughness={0.35} metalness={0.45} />
      </mesh>
      {/* Pattes avant allongées (+Z) */}
      {[-0.06, 0.06].map((px, i) => (
        <mesh key={i} position={[px, 0.015, 0.18]} castShadow>
          <boxGeometry args={[0.055, 0.05, 0.2]} />
          <meshStandardMaterial color="#F2CC7B" emissive="#8B5A12" emissiveIntensity={0.3} roughness={0.35} metalness={0.4} />
        </mesh>
      ))}
      {/* Tête & coiffe Némès */}
      <mesh position={[0, 0.19, 0.1]} castShadow>
        <boxGeometry args={[0.14, 0.13, 0.13]} />
        <meshStandardMaterial color="#FCE29C" emissive="#C8922E" emissiveIntensity={0.4} roughness={0.3} metalness={0.5} />
      </mesh>
      <mesh position={[0, 0.21, 0.08]} castShadow>
        <boxGeometry args={[0.21, 0.13, 0.09]} />
        <meshStandardMaterial color="#19C6BC" emissive="#19C6BC" emissiveIntensity={0.45} roughness={0.3} metalness={0.35} />
      </mesh>
      {/* Uraeus solaire */}
      <mesh position={[0, 0.29, 0.14]}>
        <sphereGeometry args={[0.025, 10, 10]} />
        <meshStandardMaterial color="#FFFFFF" emissive="#FCE6A6" emissiveIntensity={1.6} />
      </mesh>
    </group>
  );
}

function PharaohTotem({ color }: { color: string }) {
  const scepterRef = useRef<THREE.Mesh>(null);
  useFrame(({ clock }) => {
    if (scepterRef.current) {
      scepterRef.current.position.y = 0.25 + Math.sin(clock.elapsedTime * 3.0) * 0.02;
    }
  });
  return (
    <group scale={1.18}>
      {/* Halo lumineux au sol */}
      <mesh position={[0, -0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.22, 0.3, 28]} />
        <meshBasicMaterial color={color} transparent opacity={0.58} side={THREE.DoubleSide} />
      </mesh>
      {/* Tunique royale blanche et or */}
      <mesh position={[0, 0.09, 0]} castShadow>
        <cylinderGeometry args={[0.085, 0.115, 0.28, 12]} />
        <meshStandardMaterial color="#F7EEDB" emissive="#C8922E" emissiveIntensity={0.2} roughness={0.45} />
      </mesh>
      {/* Ceinture dorée */}
      <mesh position={[0, 0.06, 0]}>
        <cylinderGeometry args={[0.095, 0.098, 0.04, 12]} />
        <meshStandardMaterial color="#E6B85C" emissive={color} emissiveIntensity={0.5} metalness={0.7} roughness={0.25} />
      </mesh>
      {/* Large collier pectoral Ousekh turquoise & or */}
      <mesh position={[0, 0.21, 0.01]} rotation={[0.25, 0, 0]}>
        <torusGeometry args={[0.092, 0.022, 10, 20]} />
        <meshStandardMaterial color="#19C6BC" emissive="#42F2E6" emissiveIntensity={0.65} metalness={0.5} roughness={0.25} />
      </mesh>
      {/* Tête / Masque funéraire d'or de Toutânkhamon */}
      <mesh position={[0, 0.32, 0.02]} castShadow>
        <boxGeometry args={[0.11, 0.115, 0.11]} />
        <meshStandardMaterial color="#FCE29C" emissive="#E6B85C" emissiveIntensity={0.55} metalness={0.78} roughness={0.22} />
      </mesh>
      {/* Coiffe Némès rayée bleu lapis & or */}
      <mesh position={[0, 0.33, -0.005]} castShadow>
        <boxGeometry args={[0.21, 0.125, 0.075]} />
        <meshStandardMaterial color="#154D85" emissive="#19C6BC" emissiveIntensity={0.35} metalness={0.45} roughness={0.3} />
      </mesh>
      {/* Paillettes dorées du Némès */}
      {[-0.082, 0.082].map((nx, i) => (
        <mesh key={i} position={[nx, 0.27, 0.02]} rotation={[0, 0, i === 0 ? 0.14 : -0.14]}>
          <boxGeometry args={[0.042, 0.13, 0.05]} />
          <meshStandardMaterial color="#E6B85C" emissive="#C8922E" emissiveIntensity={0.45} metalness={0.75} roughness={0.25} />
        </mesh>
      ))}
      {/* Barbe postiche royale */}
      <mesh position={[0, 0.23, 0.078]}>
        <cylinderGeometry args={[0.012, 0.009, 0.065, 6]} />
        <meshStandardMaterial color="#E6B85C" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Cobra Uraeus au front */}
      <mesh position={[0, 0.4, 0.075]}>
        <sphereGeometry args={[0.02, 10, 10]} />
        <meshStandardMaterial color="#FFFFFF" emissive="#FCE6A6" emissiveIntensity={1.6} />
      </mesh>
      {/* Sceptre Heka doré tenu devant */}
      <mesh ref={scepterRef} position={[0.1, 0.25, 0.1]} rotation={[0.25, 0, -0.15]}>
        <cylinderGeometry args={[0.01, 0.012, 0.3, 8]} />
        <meshStandardMaterial color="#FCE29C" emissive="#E6B85C" emissiveIntensity={0.9} metalness={0.85} roughness={0.18} />
      </mesh>
    </group>
  );
}

function RaFalconTotem({ color }: { color: string }) {
  const leftWing = useRef<THREE.Mesh>(null);
  const rightWing = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const flap = Math.sin(clock.elapsedTime * 5.2) * 0.28;
    if (leftWing.current) leftWing.current.rotation.z = flap;
    if (rightWing.current) rightWing.current.rotation.z = -flap;
  });

  return (
    <group scale={1.18} position={[0, 0.18, 0]}>
      {/* Disque solaire rayonnant de Râ au-dessus de la tête */}
      <mesh position={[0, 0.24, 0.08]}>
        <sphereGeometry args={[0.085, 16, 16]} />
        <meshStandardMaterial color="#FFF3B0" emissive="#FF9E2C" emissiveIntensity={1.6} />
      </mesh>
      {/* Corps du faucon */}
      <mesh position={[0, 0.06, 0]} rotation={[0.25, 0, 0]} castShadow>
        <coneGeometry args={[0.085, 0.28, 10]} />
        <meshStandardMaterial color="#E6B85C" emissive={color} emissiveIntensity={0.45} roughness={0.35} metalness={0.55} />
      </mesh>
      {/* Tête & bec */}
      <mesh position={[0, 0.14, 0.1]}>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial color="#FCE29C" emissive="#D6A44B" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[0, 0.13, 0.17]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.022, 0.065, 6]} />
        <meshStandardMaterial color="#2A1D12" />
      </mesh>
      {/* Ailes déployées */}
      <mesh ref={leftWing} position={[-0.19, 0.08, 0]} rotation={[0, -0.25, 0]}>
        <boxGeometry args={[0.32, 0.018, 0.13]} />
        <meshStandardMaterial color="#F6DC9D" emissive="#E6B85C" emissiveIntensity={0.55} roughness={0.3} metalness={0.5} />
      </mesh>
      <mesh ref={rightWing} position={[0.19, 0.08, 0]} rotation={[0, 0.25, 0]}>
        <boxGeometry args={[0.32, 0.018, 0.13]} />
        <meshStandardMaterial color="#F6DC9D" emissive="#E6B85C" emissiveIntensity={0.55} roughness={0.3} metalness={0.5} />
      </mesh>
    </group>
  );
}

function AnubisTotem({ color }: { color: string }) {
  return (
    <group scale={1.15}>
      <mesh position={[0, -0.1, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.2, 0.28, 28]} />
        <meshBasicMaterial color={color} transparent opacity={0.55} side={THREE.DoubleSide} />
      </mesh>
      {/* Corps élancé d'obsidienne */}
      <mesh position={[0, 0.08, -0.02]} castShadow>
        <boxGeometry args={[0.13, 0.14, 0.28]} />
        <meshStandardMaterial color="#181C26" emissive="#0E131D" roughness={0.25} metalness={0.65} />
      </mesh>
      {/* Collier pectoral d'or */}
      <mesh position={[0, 0.14, 0.09]} rotation={[0.4, 0, 0]}>
        <torusGeometry args={[0.072, 0.018, 8, 18]} />
        <meshStandardMaterial color="#FCE29C" emissive="#E6B85C" emissiveIntensity={0.75} metalness={0.7} roughness={0.2} />
      </mesh>
      {/* Cou et tête de chacal */}
      <mesh position={[0, 0.22, 0.09]} castShadow>
        <boxGeometry args={[0.095, 0.13, 0.11]} />
        <meshStandardMaterial color="#181C26" roughness={0.25} metalness={0.65} />
      </mesh>
      {/* Museau allongé */}
      <mesh position={[0, 0.22, 0.18]} castShadow>
        <boxGeometry args={[0.06, 0.065, 0.12]} />
        <meshStandardMaterial color="#1C212D" roughness={0.28} metalness={0.65} />
      </mesh>
      {/* 2 Hautes oreilles pointues d'Anubis */}
      {[-0.036, 0.036].map((ex, i) => (
        <mesh key={i} position={[ex, 0.34, 0.08]}>
          <coneGeometry args={[0.022, 0.13, 4]} />
          <meshStandardMaterial color="#E6B85C" emissive="#B07A22" emissiveIntensity={0.45} metalness={0.65} roughness={0.25} />
        </mesh>
      ))}
      {/* Yeux ambre brillants */}
      {[-0.025, 0.025].map((ex, i) => (
        <mesh key={i} position={[ex, 0.245, 0.148]}>
          <sphereGeometry args={[0.012, 8, 8]} />
          <meshStandardMaterial color="#FFF3B0" emissive="#F6DC9D" emissiveIntensity={2.0} />
        </mesh>
      ))}
    </group>
  );
}

function TotemMesh({ totem, color }: { totem: TotemId; color: string }) {
  switch (totem) {
    case 'sphinx':
      return <SphinxTotem color={color} />;
    case 'pharaoh':
      return <PharaohTotem color={color} />;
    case 'ra':
      return <RaFalconTotem color={color} />;
    case 'anubis':
      return <AnubisTotem color={color} />;
  }
}

export default function RouteArcs3D({ itinerary, focusedDestinationId }: RouteArcs3DProps) {
  const totemGroupRef = useRef<THREE.Group>(null);
  const pulseRingRef = useRef<THREE.Mesh>(null);
  const sparkleRefs = useRef<(THREE.Mesh | null)[]>([]);

  const { trailGeo, fullCurve, focusedPos } = useMemo(() => {
    if (!itinerary) {
      return { trailGeo: null, fullCurve: null, focusedPos: null };
    }

    const pts = itinerary.stopIds
      .map((id) => DESTINATIONS_BY_ID[id]?.position)
      .filter((p): p is [number, number, number] => Boolean(p));

    if (pts.length < 2) {
      return { trailGeo: null, fullCurve: null, focusedPos: null };
    }

    const sampledPath: THREE.Vector3[] = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const steps = 16;
      for (let s = 0; s < steps; s++) {
        if (i > 0 && s === 0) continue;
        const t = s / steps;
        const x = THREE.MathUtils.lerp(a[0], b[0], t);
        const z = THREE.MathUtils.lerp(a[2], b[2], t);
        const groundY = getTerrainHeight(x, z);
        const lift = Math.sin(t * Math.PI) * 0.18;
        sampledPath.push(new THREE.Vector3(x, groundY + 0.16 + lift, z));
      }
    }
    const last = pts[pts.length - 1];
    sampledPath.push(new THREE.Vector3(last[0], getTerrainHeight(last[0], last[2]) + 0.16, last[2]));

    const curve = new THREE.CatmullRomCurve3(sampledPath);
    const tube = new THREE.TubeGeometry(curve, 140, 0.022, 8, false);

    let fPos: [number, number, number] | null = null;
    if (focusedDestinationId && DESTINATIONS_BY_ID[focusedDestinationId]) {
      const p = DESTINATIONS_BY_ID[focusedDestinationId].position;
      fPos = [p[0], getTerrainHeight(p[0], p[2]) + 0.06, p[2]];
    }

    return { trailGeo: tube, fullCurve: curve, focusedPos: fPos };
  }, [itinerary, focusedDestinationId]);

  const lookTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (totemGroupRef.current && fullCurve) {
      const u = (t * 0.065) % 1;
      const pos = fullCurve.getPointAt(u);
      const ahead = fullCurve.getPointAt((u + 0.015) % 1);
      totemGroupRef.current.position.set(
        pos.x,
        pos.y + 0.14 + Math.sin(t * 3.2) * 0.035,
        pos.z,
      );
      lookTarget.set(ahead.x, totemGroupRef.current.position.y, ahead.z);
      totemGroupRef.current.lookAt(lookTarget);
    }

    if (pulseRingRef.current) {
      const s = 1 + Math.sin(t * 4) * 0.18;
      pulseRingRef.current.scale.set(s, s, 1);
    }

    if (fullCurve) {
      sparkleRefs.current.forEach((mesh, idx) => {
        if (!mesh) return;
        const su = (t * 0.065 + idx / 16) % 1;
        mesh.position.copy(fullCurve.getPointAt(su));
      });
    }
  });

  if (!itinerary || !trailGeo || !fullCurve) return null;

  return (
    <group>
      {/* Tracé lumineux fin et fluide au sol (sans flèches épaisses) */}
      <mesh geometry={trailGeo}>
        <meshStandardMaterial
          color={itinerary.accentColor}
          emissive={itinerary.accentColor}
          emissiveIntensity={0.85}
          transparent
          opacity={0.55}
          roughness={0.2}
        />
      </mesh>

      {/* Poussière d'étoiles dorée qui parcourt le tracé */}
      {Array.from({ length: 16 }).map((_, idx) => (
        <mesh
          key={`sp-${idx}`}
          ref={(el) => {
            sparkleRefs.current[idx] = el;
          }}
        >
          <sphereGeometry args={[0.032, 8, 8]} />
          <meshStandardMaterial
            color="#FFFFFF"
            emissive={itinerary.accentColor}
            emissiveIntensity={1.6}
          />
        </mesh>
      ))}

      {/* Anneau lumineux sur l'étape sélectionnée (sans zoomer la caméra) */}
      {focusedPos && (
        <group position={focusedPos}>
          <mesh ref={pulseRingRef} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.28, 0.42, 32]} />
            <meshBasicMaterial color={itinerary.accentColor} transparent opacity={0.9} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0, 0.55, 0]}>
            <cylinderGeometry args={[0.015, 0.04, 1.1, 12]} />
            <meshBasicMaterial color={itinerary.accentColor} transparent opacity={0.38} />
          </mesh>
        </group>
      )}

      {/* Animal Totem 3D animé le long du trajet */}
      <group ref={totemGroupRef}>
        <TotemMesh totem={itinerary.totem} color={itinerary.accentColor} />
      </group>
    </group>
  );
}
