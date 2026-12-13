import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import {
  buildNileCurves,
  getTerrainHeight,
  latLonToXZ,
  noise2D,
} from './egyptGeo';

/** Construit une géométrie de ruban plat épousant une courbe avec largeur variable */
function buildRiverRibbon(
  curve: THREE.CatmullRomCurve3,
  segments: number,
  widthFn: (u: number) => number,
): THREE.BufferGeometry {
  const positions: number[] = [];
  const indices: number[] = [];
  const up = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i <= segments; i++) {
    const u = i / segments;
    const p = curve.getPointAt(u);
    const tangent = curve.getTangentAt(u).setY(0).normalize();
    const normal = new THREE.Vector3().crossVectors(tangent, up).normalize();
    const halfW = widthFn(u) * 0.5;
    const left = p.clone().addScaledVector(normal, -halfW);
    const right = p.clone().addScaledVector(normal, halfW);
    const yCenter = getTerrainHeight(p.x, p.z);
    const yLeft = getTerrainHeight(left.x, left.z);
    const yRight = getTerrainHeight(right.x, right.z);
    const y = Math.max(yCenter, yLeft, yRight) + 0.036;

    positions.push(left.x, y, left.z, right.x, y, right.z);

    if (i < segments) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, c, b, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export default function NileRiver() {
  const trunkRef = useRef<THREE.InstancedMesh>(null);
  const crownRef = useRef<THREE.InstancedMesh>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const felucca1Ref = useRef<THREE.Group>(null);
  const felucca2Ref = useRef<THREE.Group>(null);
  const dahabiyaRef = useRef<THREE.Group>(null);

  const { mainCurve, mainRibbon, rosetteRibbon, damiettaRibbon, palmTransforms } =
    useMemo(() => {
      const { mainCurve: mCurve, rosetteCurve: rCurve, damiettaCurve: dCurve } =
        buildNileCurves();

      // Ruban plat du Nil : large au Lac Nasser (u < 0.25), sinueux dans la vallée
      const mRibbon = buildRiverRibbon(mCurve, 130, (u) => {
        if (u < 0.22) return THREE.MathUtils.lerp(0.36, 0.14, u / 0.22);
        return 0.14 + Math.sin(u * 25) * 0.015;
      });
      const rRibbon = buildRiverRibbon(rCurve, 32, () => 0.075);
      const dRibbon = buildRiverRibbon(dCurve, 32, () => 0.075);

      // Génération de ~220 palmiers dattiers répartis dans la vallée du Nil, le Delta & les oasis
      const palms: { x: number; y: number; z: number; scale: number; rot: number }[] = [];

      // 1. Le long du Nil (Assouan → Le Caire)
      for (let i = 0; i < 115; i++) {
        const u = 0.22 + (i / 115) * 0.78;
        const pt = mCurve.getPointAt(u);
        const side = i % 2 === 0 ? 1 : -1;
        const offset = 0.14 + noise2D(i * 1.7, u * 10) * 0.28;
        const px = pt.x + side * offset + (noise2D(u * 13, i) - 0.5) * 0.1;
        const pz = pt.z + (noise2D(i, u * 19) - 0.5) * 0.15;
        palms.push({
          x: px,
          y: getTerrainHeight(px, pz),
          z: pz,
          scale: 0.75 + noise2D(px, pz) * 0.55,
          rot: (i * 1.37) % (Math.PI * 2),
        });
      }

      // 2. Delta du Nil
      for (let i = 0; i < 65; i++) {
        const r1 = noise2D(i * 3.1, 7.2);
        const r2 = noise2D(11.4, i * 2.7);
        const lat = 30.2 + r1 * 1.05;
        const lon = 30.55 + r2 * 1.2;
        const [px, pz] = latLonToXZ(lat, lon);
        palms.push({
          x: px,
          y: getTerrainHeight(px, pz),
          z: pz,
          scale: 0.7 + r1 * 0.5,
          rot: (i * 2.1) % (Math.PI * 2),
        });
      }

      // 3. Oasis : Siwa, Fayoum & Bahariya
      const oasisCenters: [number, number, number][] = [
        [29.2, 25.52, 18], // Siwa
        [29.36, 30.42, 16], // Fayoum
        [28.35, 28.86, 10], // Bahariya
      ];
      oasisCenters.forEach(([latC, lonC, count], oi) => {
        for (let i = 0; i < count; i++) {
          const angle = (i / count) * Math.PI * 2 + oi;
          const dist = 0.12 + noise2D(i * 2.3, oi * 5) * 0.32;
          const [cx, cz] = latLonToXZ(latC, lonC);
          const px = cx + Math.cos(angle) * dist;
          const pz = cz + Math.sin(angle) * dist;
          palms.push({
            x: px,
            y: getTerrainHeight(px, pz),
            z: pz,
            scale: 0.72 + noise2D(px * 2, pz * 2) * 0.48,
            rot: angle,
          });
        }
      });

      return {
        mainCurve: mCurve,
        mainRibbon: mRibbon,
        rosetteRibbon: rRibbon,
        damiettaRibbon: dRibbon,
        palmTransforms: palms,
      };
    }, []);

  // Application des matrices d'instances aux palmiers
  useEffect(() => {
    if (!trunkRef.current || !crownRef.current) return;
    const dummy = new THREE.Object3D();

    palmTransforms.forEach((p, idx) => {
      // Tronc fin légèrement incliné
      dummy.position.set(p.x, p.y + 0.055 * p.scale, p.z);
      dummy.rotation.set(0.08 * Math.sin(p.rot), p.rot, 0.08 * Math.cos(p.rot));
      dummy.scale.set(p.scale, p.scale, p.scale);
      dummy.updateMatrix();
      trunkRef.current!.setMatrixAt(idx, dummy.matrix);

      // Couronne de palmes vert émeraude
      dummy.position.set(p.x, p.y + 0.115 * p.scale, p.z);
      dummy.rotation.set(0, p.rot, 0);
      dummy.scale.set(p.scale, p.scale * 0.8, p.scale);
      dummy.updateMatrix();
      crownRef.current!.setMatrixAt(idx, dummy.matrix);
    });

    trunkRef.current.instanceMatrix.needsUpdate = true;
    crownRef.current.instanceMatrix.needsUpdate = true;
  }, [palmTransforms]);

  // Particules lumineuses très fines glissant vers la Méditerranée
  const { particleGeo, offsets } = useMemo(() => {
    const count = 65;
    const positions = new Float32Array(count * 3);
    const offs = new Float32Array(count);
    for (let i = 0; i < count; i++) offs[i] = i / count;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return { particleGeo: geo, offsets: offs };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;

    if (particlesRef.current) {
      const attr = particlesRef.current.geometry.attributes
        .position as THREE.BufferAttribute;
      for (let i = 0; i < offsets.length; i++) {
        const u = (offsets[i] + t * 0.032) % 1;
        const p = mainCurve.getPointAt(u);
        attr.setXYZ(
          i,
          p.x + Math.sin(t * 2.2 + i) * 0.025,
          getTerrainHeight(p.x, p.z) + 0.045,
          p.z,
        );
      }
      attr.needsUpdate = true;
    }

    // Bateaux animés
    const placeBoat = (ref: React.RefObject<THREE.Group>, u: number) => {
      if (!ref.current) return;
      const p = mainCurve.getPointAt(u);
      const tan = mainCurve.getTangentAt(u);
      ref.current.position.set(p.x, getTerrainHeight(p.x, p.z) + 0.04, p.z);
      ref.current.rotation.y = Math.atan2(tan.x, tan.z);
    };

    placeBoat(dahabiyaRef, 0.25 + ((t * 0.008) % 0.22));
    placeBoat(felucca1Ref, 0.36 + ((t * 0.011) % 0.16));
    placeBoat(felucca2Ref, 0.85 + ((t * 0.009) % 0.12));
  });

  return (
    <group>
      {/* Eau du Nil naturel avec reflets solaires */}
      <mesh geometry={mainRibbon} receiveShadow>
        <meshStandardMaterial
          color="#137C8C"
          emissive="#149EA8"
          emissiveIntensity={0.28}
          roughness={0.14}
          metalness={0.62}
        />
      </mesh>
      <mesh geometry={rosetteRibbon} receiveShadow>
        <meshStandardMaterial
          color="#137C8C"
          emissive="#149EA8"
          emissiveIntensity={0.24}
          roughness={0.16}
          metalness={0.58}
        />
      </mesh>
      <mesh geometry={damiettaRibbon} receiveShadow>
        <meshStandardMaterial
          color="#137C8C"
          emissive="#149EA8"
          emissiveIntensity={0.24}
          roughness={0.16}
          metalness={0.58}
        />
      </mesh>

      {/* Courant doré subtil */}
      <points ref={particlesRef} geometry={particleGeo}>
        <pointsMaterial
          color="#F6DC9D"
          size={0.055}
          transparent
          opacity={0.7}
          sizeAttenuation
        />
      </points>

      {/* ~220 Palmiers dattiers instanciés */}
      <instancedMesh
        ref={trunkRef}
        args={[undefined, undefined, palmTransforms.length]}
        castShadow
      >
        <cylinderGeometry args={[0.008, 0.014, 0.11, 5]} />
        <meshStandardMaterial color="#7C5633" roughness={0.9} />
      </instancedMesh>
      <instancedMesh
        ref={crownRef}
        args={[undefined, undefined, palmTransforms.length]}
        castShadow
      >
        <dodecahedronGeometry args={[0.042, 0]} />
        <meshStandardMaterial color="#2E7D4A" roughness={0.75} />
      </instancedMesh>

      {/* Dahabieh miniature entre Assouan & Louxor */}
      <group ref={dahabiyaRef}>
        <mesh position={[0, 0.012, 0]} castShadow>
          <boxGeometry args={[0.055, 0.022, 0.19]} />
          <meshStandardMaterial color="#6D4322" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.028, -0.02]}>
          <boxGeometry args={[0.042, 0.016, 0.09]} />
          <meshStandardMaterial color="#F4ECE0" />
        </mesh>
        <mesh position={[0, 0.09, 0.04]} rotation={[0.22, 0, 0]}>
          <coneGeometry args={[0.045, 0.16, 3]} />
          <meshStandardMaterial color="#FFF8EC" emissive="#F6DC9D" emissiveIntensity={0.2} />
        </mesh>
        <mesh position={[0, 0.075, -0.05]} rotation={[0.18, 0, 0]}>
          <coneGeometry args={[0.032, 0.12, 3]} />
          <meshStandardMaterial color="#FFF8EC" emissive="#F6DC9D" emissiveIntensity={0.2} />
        </mesh>
      </group>

      {/* Felouque 1 (Louxor) */}
      <group ref={felucca1Ref}>
        <mesh position={[0, 0.008, 0]}>
          <boxGeometry args={[0.036, 0.015, 0.11]} />
          <meshStandardMaterial color="#8A5A2B" />
        </mesh>
        <mesh position={[0, 0.065, 0]} rotation={[0.2, 0.15, 0]}>
          <coneGeometry args={[0.034, 0.12, 3]} />
          <meshStandardMaterial color="#FFF8EC" emissive="#F6DC9D" emissiveIntensity={0.22} />
        </mesh>
      </group>

      {/* Felouque 2 (Le Caire) */}
      <group ref={felucca2Ref}>
        <mesh position={[0, 0.008, 0]}>
          <boxGeometry args={[0.034, 0.015, 0.1]} />
          <meshStandardMaterial color="#8A5A2B" />
        </mesh>
        <mesh position={[0, 0.06, 0]} rotation={[0.2, -0.15, 0]}>
          <coneGeometry args={[0.032, 0.11, 3]} />
          <meshStandardMaterial color="#FFF8EC" emissive="#F6DC9D" emissiveIntensity={0.22} />
        </mesh>
      </group>
    </group>
  );
}
