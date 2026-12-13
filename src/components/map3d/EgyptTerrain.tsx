import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line, Text } from '@react-three/drei';
import * as THREE from 'three';
import {
  fbm2D,
  getDistanceToNile,
  getTerrainHeight,
  isInDelta,
  isSeaPoint,
  latLonToXZ,
  MAINLAND_POLY,
  noise2D,
  ridgedFbm2D,
  signedDistanceToEgypt,
  SINAI_POLY,
} from './egyptGeo';

const MAP_W = 26;
const MAP_H = 22;

export default function EgyptTerrain() {
  const seaMatRef = useRef<THREE.ShaderMaterial>(null);

  // 1. Géométrie haute résolution sculptée avec la vraie silhouette de l'Égypte
  const terrainGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(MAP_W, MAP_H, 230, 200);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      pos.setY(i, getTerrainHeight(x, z));
    }
    geo.computeVertexNormals();
    return geo;
  }, []);

  // 2. Textures procédurales 1024x1024 (Albedo + Bump + Roughness) + Texture mer 256x256
  const { colorMap, bumpMap, roughnessMap, seaDataTex } = useMemo(() => {
    const W = 1024;
    const H = 896;

    const cCanvas = document.createElement('canvas');
    cCanvas.width = W;
    cCanvas.height = H;
    const cCtx = cCanvas.getContext('2d')!;
    const cImg = cCtx.createImageData(W, H);

    const bCanvas = document.createElement('canvas');
    bCanvas.width = W;
    bCanvas.height = H;
    const bCtx = bCanvas.getContext('2d')!;
    const bImg = bCtx.createImageData(W, H);

    const rCanvas = document.createElement('canvas');
    rCanvas.width = W;
    rCanvas.height = H;
    const rCtx = rCanvas.getContext('2d')!;
    const rImg = rCtx.createImageData(W, H);

    // Coordonnées clés des régions pour coloration fine
    const [whiteX, whiteZ] = latLonToXZ(27.32, 28.05);
    const [blackX, blackZ] = latLonToXZ(27.98, 28.45);
    const [siwaX, siwaZ] = latLonToXZ(29.2, 25.52);
    const [fayoumX, fayoumZ] = latLonToXZ(29.38, 30.4);
    const [qarunX, qarunZ] = latLonToXZ(29.47, 30.63);
    const [sinaiPeakX, sinaiPeakZ] = latLonToXZ(28.54, 33.97);

    const cData = cImg.data;
    const bData = bImg.data;
    const rData = rImg.data;

    for (let py = 0; py < H; py++) {
      const v = py / (H - 1);
      const z = (v - 0.5) * MAP_H;
      for (let px = 0; px < W; px++) {
        const u = px / (W - 1);
        const x = (u - 0.5) * MAP_W;
        const idx = (py * W + px) * 4;

        const sd = signedDistanceToEgypt(x, z);
        const sea = isSeaPoint(x, z);

        let r = 20;
        let g = 26;
        let b = 38;
        let bump = 128;
        let rough = 225;

        if (sd > 0) {
          if (sea) {
            // Fond marin sombre pour contraste sous le shader aquatique
            r = 8;
            g = 34;
            b = 48;
            bump = 110;
            rough = 90;
          } else {
            // Terres voisines (Libye, Soudan, Arabie) : sombre ardoise/bronze cartographique
            const n = fbm2D(x * 0.9, z * 0.9, 3);
            r = 22 + n * 16;
            g = 26 + n * 16;
            b = 36 + n * 18;
            bump = 115 + n * 35;
            rough = 235;
          }
        } else {
          // Intérieur de l'Égypte
          const nLow = fbm2D(x * 0.6, z * 0.6, 3);
          const nMed = fbm2D(x * 2.2, z * 2.2, 3);
          const nGrain = noise2D(x * 16, z * 16);
          const ridge = ridgedFbm2D(x * 1.1, z * 1.1, 3);

          // Sable saharien doré nuancé
          const duneStripe = Math.sin(x * 5.2 + z * 1.6 + nLow * 4.0) * 0.5 + 0.5;
          r = 186 + nLow * 34 + duneStripe * 16 + nGrain * 8;
          g = 138 + nLow * 28 + duneStripe * 14 + nGrain * 6;
          b = 76 + nLow * 22 + duneStripe * 10 + nGrain * 4;
          bump = 128 + duneStripe * 36 + nGrain * 24;
          rough = 228;

          // Grès rougeâtre plus au sud (Nubie / Abou Simbel)
          if (z > 3.5) {
            const southT = THREE.MathUtils.clamp((z - 3.5) / 4.5, 0, 1);
            r = THREE.MathUtils.lerp(r, 178 + nMed * 28, southT * 0.65);
            g = THREE.MathUtils.lerp(g, 114 + nMed * 20, southT * 0.65);
            b = THREE.MathUtils.lerp(b, 68 + nMed * 14, southT * 0.65);
          }

          // Montagnes de la Mer Rouge (est) & Sinaï
          const inEastMountains = x > 2.6 && z > -2.5 && z < 7.6;
          const dSinai = Math.hypot(x - sinaiPeakX, z - sinaiPeakZ);
          if (inEastMountains || dSinai < 1.8) {
            const mtFactor =
              dSinai < 1.8
                ? Math.pow(1 - dSinai / 1.8, 1.1)
                : THREE.MathUtils.clamp((x - 3.2) / 3.0, 0, 0.85) *
                  THREE.MathUtils.clamp((ridge - 0.15) * 1.6, 0, 1);
            const mR = 148 + ridge * 52;
            const mG = 86 + ridge * 34;
            const mB = 58 + ridge * 24;
            r = THREE.MathUtils.lerp(r, mR, mtFactor * 0.85);
            g = THREE.MathUtils.lerp(g, mG, mtFactor * 0.85);
            b = THREE.MathUtils.lerp(b, mB, mtFactor * 0.85);
            bump += mtFactor * ridge * 70;
            rough = 240;
          }

          // Désert Blanc (craie ivoire lumineuse)
          const dWhite = Math.hypot(x - whiteX, z - whiteZ);
          if (dWhite < 1.55) {
            const wF = Math.pow(1 - dWhite / 1.55, 1.35) * (0.85 + nMed * 0.25);
            r = THREE.MathUtils.lerp(r, 240, Math.min(1, wF));
            g = THREE.MathUtils.lerp(g, 232, Math.min(1, wF));
            b = THREE.MathUtils.lerp(b, 214, Math.min(1, wF));
          }

          // Désert Noir (roches basaltiques sombres au nord du Désert Blanc)
          const dBlack = Math.hypot(x - blackX, z - blackZ);
          if (dBlack < 1.15) {
            const bF = Math.pow(1 - dBlack / 1.15, 1.4) * (0.65 + nMed * 0.4);
            r = THREE.MathUtils.lerp(r, 56, Math.min(1, bF));
            g = THREE.MathUtils.lerp(g, 48, Math.min(1, bF));
            b = THREE.MathUtils.lerp(b, 44, Math.min(1, bF));
          }

          // Plage claire au ras des côtes méditerranéennes & mer Rouge
          if (sd > -0.22) {
            const beachF = THREE.MathUtils.clamp((sd + 0.22) / 0.22, 0, 1);
            r = THREE.MathUtils.lerp(r, 236, beachF * 0.6);
            g = THREE.MathUtils.lerp(g, 210, beachF * 0.6);
            b = THREE.MathUtils.lerp(b, 158, beachF * 0.6);
          }

          // Vallée du Nil & Delta (fertile vert émeraude texturé de parcelles)
          const dNile = getDistanceToNile(x, z);
          const inDelta = isInDelta(x, z);
          const cropNoise = noise2D(x * 18, z * 18);
          const valleyW = z > 4.2 ? 0.35 : 0.62;
          if (inDelta || dNile < valleyW) {
            const gF = inDelta
              ? THREE.MathUtils.clamp(-sd / 0.25, 0.35, 0.92)
              : Math.pow(1 - dNile / valleyW, 0.75) * 0.95;
            const gR = 36 + cropNoise * 32;
            const gG = 104 + cropNoise * 44;
            const gB = 62 + cropNoise * 24;
            r = THREE.MathUtils.lerp(r, gR, gF);
            g = THREE.MathUtils.lerp(g, gG, gF);
            b = THREE.MathUtils.lerp(b, gB, gF);
            rough = THREE.MathUtils.lerp(rough, 195, gF);
          }

          // Lit du fleuve Nil & Lac Nasser peints directement dans la texture HD
          const riverHalfW = z > 4.9 ? 0.19 : 0.068;
          if (dNile < riverHalfW) {
            const wF = THREE.MathUtils.smoothstep(riverHalfW - dNile, 0, riverHalfW * 0.55);
            r = THREE.MathUtils.lerp(r, 18, wF);
            g = THREE.MathUtils.lerp(g, 134, wF);
            b = THREE.MathUtils.lerp(b, 158, wF);
            rough = THREE.MathUtils.lerp(rough, 55, wF);
          }

          // Oasis de Siwa & Fayoum + Lac Qaroun
          const dSiwa = Math.hypot(x - siwaX, z - siwaZ);
          if (dSiwa < 0.78) {
            const oF = Math.pow(1 - dSiwa / 0.78, 1.1);
            r = THREE.MathUtils.lerp(r, 42 + cropNoise * 25, oF * 0.85);
            g = THREE.MathUtils.lerp(g, 118 + cropNoise * 35, oF * 0.85);
            b = THREE.MathUtils.lerp(b, 74 + cropNoise * 20, oF * 0.85);
          }
          const dFayoum = Math.hypot(x - fayoumX, z - fayoumZ);
          if (dFayoum < 0.75) {
            const fF = Math.pow(1 - dFayoum / 0.75, 1.1);
            r = THREE.MathUtils.lerp(r, 44 + cropNoise * 28, fF * 0.85);
            g = THREE.MathUtils.lerp(g, 116 + cropNoise * 35, fF * 0.85);
            b = THREE.MathUtils.lerp(b, 70 + cropNoise * 20, fF * 0.85);
          }
          // Lac Qaroun bleu profond au nord du Fayoum
          const dQarun = Math.hypot((x - qarunX) * 0.75, (z - qarunZ) * 1.8);
          if (dQarun < 0.32) {
            r = 20;
            g = 110;
            b = 140;
            rough = 60;
          }

          // Courbes topographiques dorées très subtiles + grille méridienne fine
          const topoLevel = Math.abs(((nLow * 8 + ridge * 3) % 1) - 0.5);
          if (topoLevel < 0.022) {
            r = THREE.MathUtils.lerp(r, 246, 0.14);
            g = THREE.MathUtils.lerp(g, 212, 0.14);
            b = THREE.MathUtils.lerp(b, 140, 0.14);
          }
        }

        // Quadrillage cartographique très discret (tous les ~2.2 unités)
        const gx = Math.abs(((x + 13) % 2.2) - 1.1);
        const gz = Math.abs(((z + 11) % 2.2) - 1.1);
        if (gx < 0.014 || gz < 0.014) {
          r = THREE.MathUtils.lerp(r, 230, 0.12);
          g = THREE.MathUtils.lerp(g, 184, 0.12);
          b = THREE.MathUtils.lerp(b, 92, 0.12);
        }

        cData[idx] = Math.max(0, Math.min(255, r));
        cData[idx + 1] = Math.max(0, Math.min(255, g));
        cData[idx + 2] = Math.max(0, Math.min(255, b));
        cData[idx + 3] = 255;

        const bv = Math.max(0, Math.min(255, bump));
        bData[idx] = bv;
        bData[idx + 1] = bv;
        bData[idx + 2] = bv;
        bData[idx + 3] = 255;

        const rv = Math.max(0, Math.min(255, rough));
        rData[idx] = rv;
        rData[idx + 1] = rv;
        rData[idx + 2] = rv;
        rData[idx + 3] = 255;
      }
    }

    cCtx.putImageData(cImg, 0, 0);
    bCtx.putImageData(bImg, 0, 0);
    rCtx.putImageData(rImg, 0, 0);

    const cTex = new THREE.CanvasTexture(cCanvas);
    cTex.colorSpace = THREE.SRGBColorSpace;
    cTex.anisotropy = 8;

    const bTex = new THREE.CanvasTexture(bCanvas);
    bTex.anisotropy = 4;

    const rTex = new THREE.CanvasTexture(rCanvas);
    rTex.anisotropy = 4;

    // Texture distance côtière pour le shader marin (256x224)
    const SW = 256;
    const SH = 224;
    const sArr = new Uint8Array(SW * SH * 4);
    for (let sy = 0; sy < SH; sy++) {
      const v = sy / (SH - 1);
      const z = (v - 0.5) * MAP_H;
      for (let sx = 0; sx < SW; sx++) {
        const u = sx / (SW - 1);
        const x = (u - 0.5) * MAP_W;
        const i = (sy * SW + sx) * 4;
        const sd = signedDistanceToEgypt(x, z);
        const sea = isSeaPoint(x, z);
        // R = sea mask (255 si mer), G = proximité côte (255 au rivage, 0 au large)
        sArr[i] = sea ? 255 : 0;
        const shallow = sea ? THREE.MathUtils.clamp(1 - sd / 1.35, 0, 1) : 0;
        sArr[i + 1] = Math.round(shallow * 255);
        // B = indique Mer Rouge / Golfe d'Aqaba (plus turquoise corallienne) vs Méditerranée
        const isRedSea = z > -6.5 && x > 1.5;
        sArr[i + 2] = isRedSea ? 255 : 60;
        sArr[i + 3] = 255;
      }
    }
    const sTex = new THREE.DataTexture(sArr, SW, SH, THREE.RGBAFormat);
    sTex.magFilter = THREE.LinearFilter;
    sTex.minFilter = THREE.LinearFilter;
    sTex.flipY = true;
    sTex.needsUpdate = true;

    return { colorMap: cTex, bumpMap: bTex, roughnessMap: rTex, seaDataTex: sTex };
  }, []);

  // 3. Shader GLSL animé pour Méditerranée & Mer Rouge (récifs turquoise + saphir)
  const seaUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSeaMap: { value: seaDataTex },
    }),
    [seaDataTex],
  );

  useFrame(({ clock }) => {
    if (seaMatRef.current) {
      seaMatRef.current.uniforms.uTime.value = clock.elapsedTime;
    }
  });

  // Frontières dorées lumineuses
  const mainlandBorderPts = useMemo(
    () => [...MAINLAND_POLY, MAINLAND_POLY[0]].map(([x, z]) => [x, getTerrainHeight(x, z) + 0.03, z] as [number, number, number]),
    [],
  );
  const sinaiBorderPts = useMemo(
    () => [...SINAI_POLY, SINAI_POLY[0]].map(([x, z]) => [x, getTerrainHeight(x, z) + 0.03, z] as [number, number, number]),
    [],
  );

  return (
    <group>
      {/* Terrain HD texturé */}
      <mesh geometry={terrainGeo} receiveShadow castShadow>
        <meshStandardMaterial
          map={colorMap}
          bumpMap={bumpMap}
          bumpScale={0.14}
          roughnessMap={roughnessMap}
          roughness={0.92}
          metalness={0.05}
        />
      </mesh>

      {/* Surface marine animée (Méditerranée, Suez, Aqaba & Mer Rouge) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.025, 0]}>
        <planeGeometry args={[MAP_W, MAP_H]} />
        <shaderMaterial
          ref={seaMatRef}
          transparent
          depthWrite={false}
          uniforms={seaUniforms}
          vertexShader={`
            varying vec2 vUv;
            varying vec3 vWorldPos;
            void main() {
              vUv = uv;
              vec4 wp = modelMatrix * vec4(position, 1.0);
              vWorldPos = wp.xyz;
              gl_Position = projectionMatrix * viewMatrix * wp;
            }
          `}
          fragmentShader={`
            uniform float uTime;
            uniform sampler2D uSeaMap;
            varying vec2 vUv;
            varying vec3 vWorldPos;

            void main() {
              vec4 info = texture2D(uSeaMap, vUv);
              float seaMask = info.r;
              if (seaMask < 0.08) discard;

              float shallow = info.g;
              float redSeaBoost = info.b;

              // Ondulation organique multi-fréquences sans motif géométrique répété
              float w1 = sin(vWorldPos.x * 2.1 + uTime * 0.8 + sin(vWorldPos.z * 1.4));
              float w2 = cos(vWorldPos.z * 2.9 - uTime * 0.65 + cos(vWorldPos.x * 1.9));
              float w3 = sin((vWorldPos.x - vWorldPos.z) * 4.2 + uTime * 1.1);
              float wave = w1 * 0.4 + w2 * 0.4 + w3 * 0.2;

              vec3 deepMed = vec3(0.03, 0.14, 0.27);
              vec3 deepRed = vec3(0.03, 0.18, 0.30);
              vec3 reefTurquoise = vec3(0.11, 0.72, 0.72);
              vec3 coralBright = vec3(0.24, 0.90, 0.86);

              vec3 deepCol = mix(deepMed, deepRed, redSeaBoost);
              vec3 shallowCol = mix(reefTurquoise, coralBright, redSeaBoost * 0.65);

              vec3 col = mix(deepCol, shallowCol, pow(shallow, 1.35));

              // Micro-variation naturelle de profondeur (pas de taches ovales)
              col += vec3(0.02, 0.05, 0.06) * wave;
              float glint = smoothstep(0.75, 0.99, wave) * (0.04 + shallow * 0.14);
              col += vec3(0.95, 0.85, 0.58) * glint;

              // Écume côtière fine
              float foam = smoothstep(0.84, 0.98, shallow + wave * 0.04);
              col = mix(col, vec3(0.82, 0.96, 0.95), foam * 0.45);

              float alpha = seaMask * mix(0.84, 0.94, 1.0 - shallow * 0.4);
              gl_FragColor = vec4(col, alpha);
            }
          `}
        />
      </mesh>

      {/* Contours dorés élégants du territoire égyptien */}
      <Line
        points={mainlandBorderPts}
        color="#F6DC9D"
        lineWidth={1.3}
        transparent
        opacity={0.55}
      />
      <Line
        points={sinaiBorderPts}
        color="#F6DC9D"
        lineWidth={1.3}
        transparent
        opacity={0.55}
      />

      {/* Étiquettes géographiques cartographiques gravées sur la carte */}
      <Text
        position={[-2.4, 0.08, -9.2]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.42}
        letterSpacing={0.28}
        color="#78FAF0"
        fillOpacity={0.55}
      >
        MER MÉDITERRANÉE
      </Text>
      <Text
        position={[7.2, 0.08, 1.2]}
        rotation={[-Math.PI / 2, 0, -1.15]}
        fontSize={0.42}
        letterSpacing={0.28}
        color="#78FAF0"
        fillOpacity={0.65}
      >
        MER ROUGE
      </Text>
      <Text
        position={[-4.8, 0.35, 1.9]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.34}
        letterSpacing={0.22}
        color="#F6DC9D"
        fillOpacity={0.42}
      >
        DÉSERT OCCIDENTAL
      </Text>
      <Text
        position={[5.55, 0.38, -4.7]}
        rotation={[-Math.PI / 2, 0, 0]}
        fontSize={0.32}
        letterSpacing={0.24}
        color="#F6DC9D"
        fillOpacity={0.68}
      >
        SINAÏ
      </Text>
      <Text
        position={[3.4, 0.2, 6.2]}
        rotation={[-Math.PI / 2, 0, -0.7]}
        fontSize={0.24}
        letterSpacing={0.2}
        color="#78FAF0"
        fillOpacity={0.65}
      >
        LAC NASSER
      </Text>
    </group>
  );
}
