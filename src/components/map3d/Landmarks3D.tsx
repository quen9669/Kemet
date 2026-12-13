import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getTerrainHeight, latLonToXZ } from './egyptGeo';

function posXYZ(lat: number, lon: number, yOffset = 0): [number, number, number] {
  const [x, z] = latLonToXZ(lat, lon);
  return [x, getTerrainHeight(x, z) + yOffset, z];
}

function Pyramid({
  position,
  scale = 1,
  color = '#DCB162',
  cappedGold = false,
}: {
  position: [number, number, number];
  scale?: number;
  color?: string;
  cappedGold?: boolean;
}) {
  const h = 0.42 * scale;
  const r = 0.36 * scale;
  return (
    <group position={position}>
      <mesh position={[0, h * 0.5, 0]} rotation={[0, Math.PI / 4, 0]} castShadow receiveShadow>
        <coneGeometry args={[r, h, 4]} />
        <meshStandardMaterial
          color={color}
          emissive="#6E4A10"
          emissiveIntensity={0.14}
          roughness={0.62}
          metalness={0.18}
        />
      </mesh>
      {cappedGold && (
        <mesh position={[0, h * 0.88, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[r * 0.25, h * 0.25, 4]} />
          <meshStandardMaterial
            color="#FCE6A6"
            emissive="#E6B85C"
            emissiveIntensity={0.55}
            roughness={0.22}
            metalness={0.8}
          />
        </mesh>
      )}
    </group>
  );
}

function PalmTree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.06, 0]} rotation={[0.06, 0, 0.05]} castShadow>
        <cylinderGeometry args={[0.01, 0.018, 0.12, 6]} />
        <meshStandardMaterial color="#7C5430" roughness={0.9} />
      </mesh>
      {[0, 1.2, 2.4, 3.6, 4.8].map((a) => (
        <mesh
          key={a}
          position={[Math.cos(a) * 0.035, 0.115, Math.sin(a) * 0.035]}
          rotation={[Math.sin(a) * 0.45, a, -Math.cos(a) * 0.45]}
          castShadow
        >
          <boxGeometry args={[0.075, 0.008, 0.024]} />
          <meshStandardMaterial color="#3C8D4A" roughness={0.75} />
        </mesh>
      ))}
    </group>
  );
}

function HotAirBalloon({
  pos,
  color,
  stripeColor,
  balloonRef,
}: {
  pos: [number, number, number];
  color: string;
  stripeColor: string;
  balloonRef: React.RefObject<THREE.Group>;
}) {
  return (
    <group ref={balloonRef} position={pos}>
      {/* Enveloppe principale */}
      <mesh position={[0, 0.03, 0]} castShadow>
        <sphereGeometry args={[0.095, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.28}
          roughness={0.42}
        />
      </mesh>
      {/* Anneau décoratif */}
      <mesh position={[0, 0.03, 0]}>
        <torusGeometry args={[0.094, 0.012, 8, 20]} />
        <meshStandardMaterial color={stripeColor} emissive={stripeColor} emissiveIntensity={0.25} />
      </mesh>
      {/* Cône inférieur vers le brûleur */}
      <mesh position={[0, -0.04, 0]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.068, 0.07, 14]} />
        <meshStandardMaterial color={color} roughness={0.45} />
      </mesh>
      {/* Lueur du brûleur */}
      <mesh position={[0, -0.088, 0]}>
        <sphereGeometry args={[0.014, 8, 8]} />
        <meshStandardMaterial color="#FFF3B0" emissive="#FF9E2C" emissiveIntensity={2.2} />
      </mesh>
      {/* Nacelle en osier */}
      <mesh position={[0, -0.125, 0]} castShadow>
        <boxGeometry args={[0.036, 0.028, 0.036]} />
        <meshStandardMaterial color="#6A4522" roughness={0.85} />
      </mesh>
    </group>
  );
}

export default function Landmarks3D() {
  const b1 = useRef<THREE.Group>(null);
  const b2 = useRef<THREE.Group>(null);
  const b3 = useRef<THREE.Group>(null);
  const b4 = useRef<THREE.Group>(null);

  const coords = useMemo(
    () => ({
      giza: posXYZ(29.97, 31.02),
      saqqara: posXYZ(29.87, 31.21),
      cairo: posXYZ(30.08, 31.32),
      luxor: posXYZ(25.7, 32.64),
      hatshepsut: posXYZ(25.74, 32.5),
      aswan: posXYZ(24.09, 32.9),
      abuSimbel: posXYZ(22.34, 31.63),
      whiteDesert: posXYZ(27.32, 28.05),
      blackDesert: posXYZ(27.98, 28.45),
      siwa: posXYZ(29.2, 25.52),
      fayoum: posXYZ(29.36, 30.42),
      dahab: posXYZ(28.5, 34.51),
      marsaAlam: posXYZ(25.07, 34.9),
    }),
    [],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (b1.current) b1.current.position.y = 0.72 + Math.sin(t * 1.05) * 0.07;
    if (b2.current) b2.current.position.y = 0.92 + Math.cos(t * 0.9 + 1.1) * 0.08;
    if (b3.current) b3.current.position.y = 0.68 + Math.sin(t * 1.25 + 2.1) * 0.06;
    if (b4.current) b4.current.position.y = 0.84 + Math.cos(t * 1.1 + 3.0) * 0.07;
  });

  return (
    <group>
      {/* 1. Gizeh : 3 grandes pyramides, 3 pyramides des reines & Grand Sphinx sculpté */}
      <group position={coords.giza}>
        <mesh position={[-0.1, 0.015, 0.08]} receiveShadow>
          <cylinderGeometry args={[0.92, 0.98, 0.03, 28]} />
          <meshStandardMaterial color="#C8A26A" roughness={0.9} />
        </mesh>
        <Pyramid position={[0.22, 0.02, -0.16]} scale={1.45} color="#E6B85C" cappedGold />
        <Pyramid position={[-0.18, 0.02, 0.14]} scale={1.25} color="#D6A44B" cappedGold />
        <Pyramid position={[-0.55, 0.02, 0.42]} scale={0.8} color="#C6933A" />
        {/* 3 pyramides des reines */}
        <Pyramid position={[-0.74, 0.02, 0.6]} scale={0.28} color="#C6933A" />
        <Pyramid position={[-0.56, 0.02, 0.62]} scale={0.28} color="#C6933A" />
        <Pyramid position={[-0.38, 0.02, 0.62]} scale={0.28} color="#C6933A" />

        {/* Grand Sphinx sculpté (corps allongé, pattes avant, coiffe némès, uraeus) */}
        <group position={[0.56, 0.03, 0.24]} rotation={[0, -0.45, 0]} scale={1.55}>
          {/* Socle creusé */}
          <mesh position={[0, 0.01, 0.02]} receiveShadow>
            <boxGeometry args={[0.16, 0.02, 0.3]} />
            <meshStandardMaterial color="#B98A49" roughness={0.9} />
          </mesh>
          {/* Corps de lion */}
          <mesh position={[0, 0.055, -0.02]} castShadow>
            <boxGeometry args={[0.09, 0.075, 0.19]} />
            <meshStandardMaterial color="#D4A054" roughness={0.78} />
          </mesh>
          {/* Croupe */}
          <mesh position={[0, 0.05, -0.1]} castShadow>
            <sphereGeometry args={[0.045, 10, 10]} />
            <meshStandardMaterial color="#C99448" roughness={0.8} />
          </mesh>
          {/* Pattes avant allongées */}
          <mesh position={[-0.032, 0.03, 0.1]} castShadow>
            <boxGeometry args={[0.028, 0.026, 0.11]} />
            <meshStandardMaterial color="#DFB06A" roughness={0.78} />
          </mesh>
          <mesh position={[0.032, 0.03, 0.1]} castShadow>
            <boxGeometry args={[0.028, 0.026, 0.11]} />
            <meshStandardMaterial color="#DFB06A" roughness={0.78} />
          </mesh>
          {/* Poitrail & tête */}
          <mesh position={[0, 0.105, 0.055]} castShadow>
            <boxGeometry args={[0.075, 0.06, 0.07]} />
            <meshStandardMaterial color="#E6B85C" roughness={0.7} />
          </mesh>
          {/* Coiffe Némès large */}
          <mesh position={[0, 0.115, 0.045]} castShadow>
            <boxGeometry args={[0.105, 0.065, 0.048]} />
            <meshStandardMaterial color="#D6A44B" roughness={0.68} />
          </mesh>
          {/* Uraeus doré au front */}
          <mesh position={[0, 0.15, 0.082]}>
            <sphereGeometry args={[0.012, 8, 8]} />
            <meshStandardMaterial color="#FCE6A6" emissive="#E6B85C" emissiveIntensity={0.45} />
          </mesh>
        </group>
      </group>

      {/* 2. Saqqara : Enceinte + Grande Pyramide à 6 degrés de Djéser */}
      <group position={coords.saqqara} scale={1.45}>
        <mesh position={[0, 0.012, 0]} receiveShadow>
          <boxGeometry args={[0.38, 0.022, 0.44]} />
          <meshStandardMaterial color="#C8A26A" roughness={0.9} />
        </mesh>
        {[0, 1, 2, 3, 4, 5].map((step) => {
          const size = 0.28 - step * 0.04;
          return (
            <mesh key={step} position={[0, 0.028 + step * 0.036, 0]} castShadow>
              <boxGeometry args={[size, 0.036, size * 0.88]} />
              <meshStandardMaterial color={step % 2 === 0 ? '#DFB66E' : '#CCA058'} roughness={0.82} />
            </mesh>
          );
        })}
      </group>

      {/* 3. Le Caire : Cairo Tower + Citadelle & Mosquée Mohammed Ali */}
      <group position={coords.cairo} scale={1.35}>
        {/* Cairo Tower */}
        <mesh position={[-0.12, 0.24, -0.06]} castShadow>
          <cylinderGeometry args={[0.028, 0.052, 0.48, 14]} />
          <meshStandardMaterial color="#E6D8C2" roughness={0.48} />
        </mesh>
        <mesh position={[-0.12, 0.49, -0.06]}>
          <cylinderGeometry args={[0.052, 0.03, 0.055, 14]} />
          <meshStandardMaterial color="#19C6BC" emissive="#42F2E6" emissiveIntensity={0.75} />
        </mesh>
        <mesh position={[-0.12, 0.56, -0.06]}>
          <cylinderGeometry args={[0.004, 0.008, 0.1, 8]} />
          <meshStandardMaterial color="#F6DC9D" emissive="#E6B85C" emissiveIntensity={0.5} />
        </mesh>
        {/* Mosquée d'albâtre (grand dôme central, 4 demi-dômes, 2 hauts minarets) */}
        <group position={[0.2, 0.02, 0.12]}>
          <mesh position={[0, 0.055, 0]} castShadow>
            <boxGeometry args={[0.22, 0.1, 0.19]} />
            <meshStandardMaterial color="#D6BA8A" roughness={0.7} />
          </mesh>
          <mesh position={[0, 0.125, 0]} castShadow>
            <sphereGeometry args={[0.075, 16, 14]} />
            <meshStandardMaterial color="#C8B189" roughness={0.5} metalness={0.15} />
          </mesh>
          {[
            [-0.075, 0],
            [0.075, 0],
            [0, -0.07],
            [0, 0.07],
          ].map(([dx, dz], idx) => (
            <mesh key={idx} position={[dx, 0.105, dz]}>
              <sphereGeometry args={[0.034, 10, 10]} />
              <meshStandardMaterial color="#BDA57C" roughness={0.55} />
            </mesh>
          ))}
          {[-0.095, 0.095].map((mx, idx) => (
            <group key={idx} position={[mx, 0.18, -0.075]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.01, 0.016, 0.25, 8]} />
                <meshStandardMaterial color="#F0E4CE" roughness={0.45} />
              </mesh>
              <mesh position={[0, 0.14, 0]}>
                <coneGeometry args={[0.013, 0.045, 8]} />
                <meshStandardMaterial color="#E6B85C" emissive="#C8922E" emissiveIntensity={0.4} />
              </mesh>
            </group>
          ))}
        </group>
      </group>

      {/* 4A. Louxor Est : Temple monumental de Karnak + Allée des Sphinx + 4 Montgolfières */}
      <group position={coords.luxor}>
        {/* Terrasses de Karnak */}
        <mesh position={[0, 0.015, 0]} receiveShadow>
          <boxGeometry args={[0.68, 0.03, 0.85]} />
          <meshStandardMaterial color="#C69C62" roughness={0.88} />
        </mesh>

        {/* Allée des Sphinx (criosphinx miniatures devant le pylône) */}
        {[-0.08, 0.08].map((sx, colIdx) =>
          [0.24, 0.34, 0.44].map((sz, rowIdx) => (
            <group key={`${colIdx}-${rowIdx}`} position={[sx, 0.035, sz]}>
              <mesh castShadow>
                <boxGeometry args={[0.03, 0.03, 0.055]} />
                <meshStandardMaterial color="#D9B06C" roughness={0.8} />
              </mesh>
              <mesh position={[0, 0.025, 0.018]}>
                <sphereGeometry args={[0.014, 8, 8]} />
                <meshStandardMaterial color="#E6B85C" roughness={0.75} />
              </mesh>
            </group>
          )),
        )}

        {/* Double Grand Pylône d'entrée avec mâts à oriflammes */}
        {[-0.145, 0.145].map((px, idx) => (
          <group key={idx} position={[px, 0.11, 0.1]}>
            <mesh castShadow>
              <boxGeometry args={[0.2, 0.18, 0.075]} />
              <meshStandardMaterial color="#D9AE6B" roughness={0.75} />
            </mesh>
            {/* Corniche supérieure du pylône */}
            <mesh position={[0, 0.095, 0]}>
              <boxGeometry args={[0.215, 0.02, 0.085]} />
              <meshStandardMaterial color="#E8C688" roughness={0.7} />
            </mesh>
          </group>
        ))}
        {/* Portail central entre les deux tours du pylône */}
        <mesh position={[0, 0.08, 0.1]}>
          <boxGeometry args={[0.095, 0.12, 0.06]} />
          <meshStandardMaterial color="#B5894B" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.065, 0.105]}>
          <boxGeometry args={[0.048, 0.095, 0.065]} />
          <meshStandardMaterial color="#1F160E" />
        </mesh>
        {/* 4 Mâts dorés devant le pylône */}
        {[-0.18, -0.1, 0.1, 0.18].map((fx, idx) => (
          <mesh key={idx} position={[fx, 0.14, 0.145]}>
            <cylinderGeometry args={[0.004, 0.005, 0.24, 6]} />
            <meshStandardMaterial color="#F6DC9D" emissive="#E6B85C" emissiveIntensity={0.35} />
          </mesh>
        ))}

        {/* Grande Salle Hypostyle (12 colonnes à chapiteaux papyrus) */}
        {[-0.15, -0.05, 0.05, 0.15].map((cx, i) =>
          [-0.08, -0.18, -0.28].map((cz, j) => (
            <group key={`${i}-${j}`} position={[cx, 0.03, cz]}>
              <mesh position={[0, 0.065, 0]} castShadow>
                <cylinderGeometry args={[0.018, 0.022, 0.13, 8]} />
                <meshStandardMaterial color="#DEC08A" roughness={0.78} />
              </mesh>
              <mesh position={[0, 0.135, 0]}>
                <cylinderGeometry args={[0.03, 0.018, 0.02, 8]} />
                <meshStandardMaterial color="#E6B85C" roughness={0.72} />
              </mesh>
            </group>
          )),
        )}

        {/* Obélisque géant d'Hatchepsout à pointe dorée */}
        <group position={[0.25, 0.03, -0.16]}>
          <mesh position={[0, 0.03, 0]} castShadow>
            <boxGeometry args={[0.085, 0.06, 0.085]} />
            <meshStandardMaterial color="#C8935B" roughness={0.85} />
          </mesh>
          <mesh position={[0, 0.27, 0]} castShadow>
            <cylinderGeometry args={[0.016, 0.036, 0.44, 4]} />
            <meshStandardMaterial color="#C97E58" roughness={0.58} />
          </mesh>
          <mesh position={[0, 0.51, 0]}>
            <coneGeometry args={[0.022, 0.055, 4]} />
            <meshStandardMaterial
              color="#FCE6A6"
              emissive="#E6B85C"
              emissiveIntensity={0.75}
              metalness={0.8}
              roughness={0.2}
            />
          </mesh>
        </group>

        {/* 4 Montgolfières détaillées au-dessus de Thèbes */}
        <HotAirBalloon balloonRef={b1} pos={[-0.28, 0.72, -0.18]} color="#E05A47" stripeColor="#F6DC9D" />
        <HotAirBalloon balloonRef={b2} pos={[0.06, 0.92, -0.3]} color="#F6DC9D" stripeColor="#19C6BC" />
        <HotAirBalloon balloonRef={b3} pos={[0.32, 0.68, 0.14]} color="#19C6BC" stripeColor="#FFFFFF" />
        <HotAirBalloon balloonRef={b4} pos={[-0.12, 0.84, 0.28]} color="#F2994A" stripeColor="#FFF3D1" />
      </group>

      {/* 4B. Louxor Ouest : Temple en 3 terrasses d'Hatchepsout à Deir el-Bahari */}
      <group position={coords.hatshepsut} rotation={[0, 0.42, 0]} scale={1.35}>
        {/* Falaise abrupte calcaire de Deir el-Bahari */}
        <mesh position={[0, 0.16, -0.18]} castShadow receiveShadow>
          <boxGeometry args={[0.58, 0.32, 0.18]} />
          <meshStandardMaterial color="#BA824D" roughness={0.92} />
        </mesh>
        <mesh position={[0, 0.26, -0.22]} castShadow>
          <boxGeometry args={[0.48, 0.16, 0.14]} />
          <meshStandardMaterial color="#A7703D" roughness={0.95} />
        </mesh>
        {/* Terrasses superposées (3 niveaux) */}
        <mesh position={[0, 0.025, 0.06]} castShadow receiveShadow>
          <boxGeometry args={[0.48, 0.045, 0.18]} />
          <meshStandardMaterial color="#E7CA96" roughness={0.75} />
        </mesh>
        <mesh position={[0, 0.07, -0.02]} castShadow receiveShadow>
          <boxGeometry args={[0.4, 0.055, 0.14]} />
          <meshStandardMaterial color="#EFD7AA" roughness={0.72} />
        </mesh>
        <mesh position={[0, 0.12, -0.08]} castShadow receiveShadow>
          <boxGeometry args={[0.32, 0.055, 0.1]} />
          <meshStandardMaterial color="#F4E2BE" roughness={0.7} />
        </mesh>
        {/* Colonnes visibles en façade sur les terrasses */}
        {[-0.18, -0.12, -0.06, 0.06, 0.12, 0.18].map((cx, i) => (
          <mesh key={`t1-${i}`} position={[cx, 0.065, 0.13]} castShadow>
            <cylinderGeometry args={[0.008, 0.009, 0.042, 6]} />
            <meshStandardMaterial color="#FAF0D8" roughness={0.6} />
          </mesh>
        ))}
        {[-0.14, -0.08, 0.08, 0.14].map((cx, i) => (
          <mesh key={`t2-${i}`} position={[cx, 0.115, 0.035]} castShadow>
            <cylinderGeometry args={[0.008, 0.009, 0.045, 6]} />
            <meshStandardMaterial color="#FAF0D8" roughness={0.6} />
          </mesh>
        ))}
        {/* Rampe centrale monumentale */}
        <mesh position={[0, 0.07, 0.05]} rotation={[-0.38, 0, 0]} castShadow>
          <boxGeometry args={[0.052, 0.022, 0.25]} />
          <meshStandardMaterial color="#F8E7C4" roughness={0.68} />
        </mesh>
      </group>

      {/* 5. Assouan : Île de Philae (temple + kiosque de Trajan) & granit rose */}
      <group position={coords.aswan} scale={1.55}>
        {/* Île d'Agilkia */}
        <mesh position={[0, 0.015, 0]} receiveShadow>
          <cylinderGeometry args={[0.26, 0.3, 0.03, 18]} />
          <meshStandardMaterial color="#7BA66A" roughness={0.88} />
        </mesh>
        {/* Pylône de Philae */}
        <mesh position={[-0.08, 0.07, 0.02]} castShadow>
          <boxGeometry args={[0.09, 0.11, 0.18]} />
          <meshStandardMaterial color="#E6C282" roughness={0.75} />
        </mesh>
        {/* Sanctuaire & Kiosque de Trajan */}
        <mesh position={[0.04, 0.055, 0.02]} castShadow>
          <boxGeometry args={[0.16, 0.08, 0.11]} />
          <meshStandardMaterial color="#DCBA7B" roughness={0.78} />
        </mesh>
        <mesh position={[0.12, 0.07, -0.08]} castShadow>
          <boxGeometry args={[0.09, 0.09, 0.07]} />
          <meshStandardMaterial color="#E6B85C" roughness={0.72} />
        </mesh>
        {/* Rochers de granit rose */}
        <mesh position={[0.25, 0.04, 0.16]} castShadow>
          <dodecahedronGeometry args={[0.085, 0]} />
          <meshStandardMaterial color="#A8695B" roughness={0.9} />
        </mesh>
        <mesh position={[-0.24, 0.035, 0.18]} castShadow>
          <dodecahedronGeometry args={[0.068, 0]} />
          <meshStandardMaterial color="#9E6053" roughness={0.9} />
        </mesh>
        {/* Mini felouque voile blanche */}
        <group position={[-0.28, 0.03, -0.14]} rotation={[0, 0.5, 0]}>
          <mesh>
            <boxGeometry args={[0.03, 0.018, 0.09]} />
            <meshStandardMaterial color="#6A4522" />
          </mesh>
          <mesh position={[0, 0.075, 0]} rotation={[0, 0, 0.18]}>
            <coneGeometry args={[0.045, 0.13, 3]} />
            <meshStandardMaterial color="#FFFDF7" roughness={0.4} />
          </mesh>
        </group>
      </group>

      {/* 6. Abou Simbel : Grande Falaise Nubienne & 4 Colosses sculptés de Ramsès II */}
      <group position={coords.abuSimbel} rotation={[0, 0.35, 0]} scale={1.75}>
        {/* Massif rocheux sculpté en strates de grès nubien */}
        <mesh position={[0, 0.12, -0.1]} castShadow receiveShadow>
          <boxGeometry args={[0.54, 0.24, 0.22]} />
          <meshStandardMaterial color="#B9733C" roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.24, -0.14]} castShadow>
          <boxGeometry args={[0.46, 0.12, 0.18]} />
          <meshStandardMaterial color="#A86431" roughness={0.92} />
        </mesh>
        <mesh position={[-0.24, 0.09, -0.04]} castShadow>
          <dodecahedronGeometry args={[0.11, 0]} />
          <meshStandardMaterial color="#AE6A35" roughness={0.9} />
        </mesh>
        <mesh position={[0.24, 0.09, -0.04]} castShadow>
          <dodecahedronGeometry args={[0.11, 0]} />
          <meshStandardMaterial color="#AE6A35" roughness={0.9} />
        </mesh>

        {/* Esplanade devant le Grand Temple */}
        <mesh position={[0, 0.012, 0.08]} receiveShadow>
          <boxGeometry args={[0.56, 0.024, 0.22]} />
          <meshStandardMaterial color="#D49A5A" roughness={0.88} />
        </mesh>

        {/* Corniche supérieure & frise des babouins solaires */}
        <mesh position={[0, 0.215, 0.015]} castShadow>
          <boxGeometry args={[0.46, 0.028, 0.055]} />
          <meshStandardMaterial color="#DFAC6C" roughness={0.75} />
        </mesh>

        {/* Portail monumental sombre au centre + niche solaire */}
        <mesh position={[0, 0.08, 0.015]}>
          <boxGeometry args={[0.068, 0.135, 0.05]} />
          <meshStandardMaterial color="#18100A" />
        </mesh>
        <mesh position={[0, 0.17, 0.025]}>
          <boxGeometry args={[0.036, 0.038, 0.024]} />
          <meshStandardMaterial color="#FCE6A6" emissive="#E6B85C" emissiveIntensity={0.65} />
        </mesh>

        {/* 4 Colosses assis de Ramsès II (2 à gauche, 2 à droite du portail) */}
        {[-0.175, -0.085, 0.085, 0.175].map((ox, i) => (
          <group key={i} position={[ox, 0.022, 0.048]}>
            {/* Trône haut */}
            <mesh position={[0, 0.065, -0.018]} castShadow>
              <boxGeometry args={[0.058, 0.13, 0.035]} />
              <meshStandardMaterial color="#C88B4E" roughness={0.82} />
            </mesh>
            {/* Jambes et genoux avancés */}
            <mesh position={[0, 0.034, 0.018]} castShadow>
              <boxGeometry args={[0.052, 0.065, 0.048]} />
              <meshStandardMaterial color="#E0AF67" roughness={0.72} />
            </mesh>
            {/* Torse & épaules */}
            <mesh position={[0, 0.092, 0.004]} castShadow>
              <boxGeometry args={[0.058, 0.062, 0.036]} />
              <meshStandardMaterial color="#E6B85C" roughness={0.68} />
            </mesh>
            {/* Tête + Coiffe Némès */}
            <mesh position={[0, 0.138, 0.008]} castShadow>
              <boxGeometry args={[0.044, 0.038, 0.034]} />
              <meshStandardMaterial color="#F0C875" roughness={0.65} />
            </mesh>
            {/* Double couronne Pschent */}
            <mesh position={[0, 0.168, 0.006]} castShadow>
              <cylinderGeometry args={[0.01, 0.016, 0.028, 8]} />
              <meshStandardMaterial color="#F6DC9D" emissive="#D6A44B" emissiveIntensity={0.25} />
            </mesh>
            {/* Petite reine Néfertari aux pieds */}
            <mesh position={[0.02, 0.02, 0.045]}>
              <boxGeometry args={[0.014, 0.034, 0.014]} />
              <meshStandardMaterial color="#D9A05B" roughness={0.78} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 7. Désert Blanc (champignons calcaires) & Désert Noir (cônes basaltiques) */}
      <group position={coords.whiteDesert} scale={1.45}>
        {[
          [0, 0, 1.25],
          [-0.25, 0.17, 0.95],
          [0.24, -0.15, 1.0],
          [0.14, 0.25, 0.85],
          [-0.14, -0.22, 0.8],
        ].map(([x, z, s], idx) => (
          <group key={idx} position={[x, 0, z]} scale={s}>
            <mesh position={[0, 0.065, 0]} castShadow>
              <cylinderGeometry args={[0.028, 0.05, 0.13, 8]} />
              <meshStandardMaterial color="#ECE5D8" roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.145, 0]} castShadow>
              <sphereGeometry args={[0.078, 12, 12]} />
              <meshStandardMaterial color="#FAF6EE" emissive="#E2D6C1" emissiveIntensity={0.18} />
            </mesh>
          </group>
        ))}
      </group>

      <group position={coords.blackDesert} scale={1.4}>
        {[
          [0, 0, 1.15],
          [-0.22, 0.16, 0.92],
          [0.24, 0.1, 0.85],
          [-0.12, -0.18, 0.78],
        ].map(([x, z, s], idx) => (
          <mesh key={idx} position={[x, 0.085 * s, z]} scale={s} castShadow>
            <coneGeometry args={[0.12, 0.18, 7]} />
            <meshStandardMaterial color="#38312E" roughness={0.92} />
          </mesh>
        ))}
      </group>

      {/* 8. Oasis de Siwa : Citadelle de Shali, palmiers & lacs salés turquoise */}
      <group position={coords.siwa} scale={1.35}>
        <mesh position={[0, 0.08, 0]} castShadow>
          <cylinderGeometry args={[0.14, 0.23, 0.16, 7]} />
          <meshStandardMaterial color="#AD7642" roughness={0.9} />
        </mesh>
        <mesh position={[0.02, 0.17, -0.02]} castShadow>
          <boxGeometry args={[0.13, 0.09, 0.11]} />
          <meshStandardMaterial color="#BE854D" roughness={0.9} />
        </mesh>
        <PalmTree position={[-0.22, 0.01, -0.12]} scale={1.2} />
        <PalmTree position={[0.18, 0.01, -0.16]} scale={1.1} />
        <mesh position={[0.3, 0.02, 0.15]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.16, 24]} />
          <meshStandardMaterial color="#2CE6D8" emissive="#19C6BC" emissiveIntensity={0.55} />
        </mesh>
        <mesh position={[-0.27, 0.02, 0.2]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.11, 20]} />
          <meshStandardMaterial color="#42F2E6" emissive="#19C6BC" emissiveIntensity={0.5} />
        </mesh>
      </group>

      {/* 9. Fayoum : Village de Tunis (dômes potiers + palmeraie) */}
      <group position={coords.fayoum} scale={1.4}>
        {[
          [-0.09, 0.05],
          [0.08, -0.04],
          [0.02, 0.1],
        ].map(([x, z], idx) => (
          <group key={idx} position={[x, 0, z]}>
            <mesh position={[0, 0.028, 0]} castShadow>
              <boxGeometry args={[0.085, 0.055, 0.085]} />
              <meshStandardMaterial color="#C89B6E" roughness={0.85} />
            </mesh>
            <mesh position={[0, 0.058, 0]} castShadow>
              <sphereGeometry args={[0.042, 12, 12]} />
              <meshStandardMaterial color="#DFB88C" roughness={0.78} />
            </mesh>
          </group>
        ))}
        <PalmTree position={[-0.14, 0, -0.09]} scale={1.1} />
      </group>

      {/* 10. Dahab : Anneau du Blue Hole + palmier */}
      <group position={coords.dahab} scale={1.35}>
        <mesh position={[0.06, 0.03, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.08, 0.19, 32]} />
          <meshStandardMaterial
            color="#0B4F7A"
            emissive="#42F2E6"
            emissiveIntensity={0.85}
            side={THREE.DoubleSide}
          />
        </mesh>
        <PalmTree position={[-0.14, 0.02, 0.06]} scale={1.1} />
      </group>

      {/* 11. Marsa Alam : Éco-lodges & ponton sur le lagon */}
      <group position={coords.marsaAlam} scale={1.4}>
        {[-0.07, 0.06].map((zOff, idx) => (
          <group key={idx} position={[-0.08, 0, zOff]}>
            <mesh position={[0, 0.015, 0]}>
              <cylinderGeometry args={[0.045, 0.05, 0.03, 8]} />
              <meshStandardMaterial color="#D9C3A0" roughness={0.8} />
            </mesh>
            <mesh position={[0, 0.048, 0]} castShadow>
              <coneGeometry args={[0.058, 0.05, 6]} />
              <meshStandardMaterial color="#E6D5B8" roughness={0.82} />
            </mesh>
          </group>
        ))}
        <mesh position={[0.1, 0.02, 0]}>
          <boxGeometry args={[0.24, 0.012, 0.04]} />
          <meshStandardMaterial color="#8B5E34" />
        </mesh>
      </group>
    </group>
  );
}
