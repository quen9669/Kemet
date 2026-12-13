import * as THREE from 'three';

/**
 * Projection géographique de l'Égypte (lat 22.0°N–31.6°N, lon 25.0°E–36.0°E)
 * vers le repère 3D de la carte (x: Ouest→Est, z: Nord→Sud).
 */
export function latLonToXZ(lat: number, lon: number): [number, number] {
  const x = ((lon - 30.5) / 5.5) * 9.2;
  const z = ((26.8 - lat) / 4.8) * 8.2;
  return [x, z];
}

export type LatLon = [number, number];

/** Contour haute précision de l'Égypte continentale (Ouest du Canal de Suez) */
export const EGYPT_MAINLAND_LATLON: LatLon[] = [
  // Côte Méditerranéenne (d'ouest en est)
  [31.56, 25.15], // Sallum
  [31.52, 25.95], // Sidi Barrani
  [31.36, 27.24], // Marsa Matruh
  [31.08, 27.95], // Ras El Hekma
  [30.92, 28.95], // El Alamein
  [31.20, 29.92], // Alexandrie
  [31.33, 30.36], // Rosette (Rachid)
  [31.56, 31.10], // Baltim (sommet du Delta)
  [31.48, 31.81], // Damiette
  [31.26, 32.30], // Port-Saïd
  // Canal de Suez & Golfe de Suez (côte ouest)
  [30.59, 32.27], // Ismaïlia
  [29.97, 32.55], // Suez
  [29.60, 32.38], // Ain Sokhna
  [29.05, 32.68], // Zaafarana
  [28.35, 33.08], // Ras Gharib
  [27.60, 33.55], // El Gouna
  [27.23, 33.84], // Hurghada
  [26.74, 33.94], // Safaga
  [26.10, 34.28], // Quseir
  [25.55, 34.62], // Port Ghalib
  [25.07, 34.90], // Marsa Alam
  [24.40, 35.25], // Wadi El Gemal
  [23.92, 35.78], // Ras Banas / Bérénice
  [23.15, 35.62], // Shalateen
  [22.05, 36.85], // Frontière sud-est (Halayeb)
  // Frontière Sud (22°N)
  [22.00, 34.50],
  [22.00, 32.50],
  [22.00, 31.40], // Lac Nasser sud
  [22.00, 29.00],
  [22.00, 25.00], // Tripoint Libye / Soudan (Gebel Uweinat)
  // Frontière Ouest (25°E)
  [24.50, 25.00],
  [26.80, 25.00],
  [29.15, 24.85], // Ouest de Siwa
  [30.30, 24.95],
];

/** Péninsule du Sinaï (à l'est du Canal de Suez) */
export const SINAI_LATLON: LatLon[] = [
  [31.25, 32.35], // Port-Fouad
  [31.13, 33.80], // El-Arich
  [31.30, 34.23], // Rafah
  [30.40, 34.55], // Frontière est du Sinaï
  [29.49, 34.90], // Taba (nord Golfe d'Aqaba)
  [29.02, 34.67], // Nuweiba
  [28.50, 34.52], // Dahab
  [27.91, 34.33], // Charm el-Cheikh
  [27.73, 34.25], // Ras Mohammed
  [28.23, 33.62], // El-Tor
  [29.05, 33.10], // Abou Zenima
  [29.92, 32.58], // Sud Canal de Suez
  [30.60, 32.33], // Est Ismaïlia
];

export const MAINLAND_POLY = EGYPT_MAINLAND_LATLON.map(([la, lo]) => latLonToXZ(la, lo));
export const SINAI_POLY = SINAI_LATLON.map(([la, lo]) => latLonToXZ(la, lo));

/** Waypoints réels du Nil du Lac Nasser jusqu'au sommet du Delta */
export const NILE_WAYPOINTS_LATLON: LatLon[] = [
  [22.15, 31.48], // Lac Nasser sud
  [22.34, 31.63], // Abou Simbel
  [22.85, 32.15], // Lac Nasser milieu
  [23.50, 32.72], // Lac Nasser nord
  [24.09, 32.89], // Assouan
  [24.45, 32.95], // Kom Ombo
  [24.98, 32.87], // Edfou
  [25.30, 32.55], // Esna
  [25.70, 32.64], // Louxor
  [26.16, 32.72], // Boucle de Qena
  [26.05, 32.25], // Nag Hammadi
  [26.56, 31.70], // Sohag
  [27.18, 31.18], // Assiout
  [27.72, 30.85], // Mallawi
  [28.11, 30.75], // Minya
  [29.07, 31.10], // Beni Suef
  [29.85, 31.26], // Helwan / Saqqara
  [30.15, 31.22], // Nord du Caire (séparation Delta)
];

export const ROSETTE_LATLON: LatLon[] = [
  [30.15, 31.22],
  [30.60, 30.82],
  [31.08, 30.48],
  [31.42, 30.39], // Embouchure Rosette
];

export const DAMIETTA_LATLON: LatLon[] = [
  [30.15, 31.22],
  [30.65, 31.28],
  [31.12, 31.56],
  [31.50, 31.83], // Embouchure Damiette
];

export function buildNileCurves() {
  const mainPts = NILE_WAYPOINTS_LATLON.map(([la, lo]) => {
    const [x, z] = latLonToXZ(la, lo);
    return new THREE.Vector3(x, 0.14, z);
  });
  const rosPts = ROSETTE_LATLON.map(([la, lo]) => {
    const [x, z] = latLonToXZ(la, lo);
    return new THREE.Vector3(x, 0.14, z);
  });
  const damPts = DAMIETTA_LATLON.map(([la, lo]) => {
    const [x, z] = latLonToXZ(la, lo);
    return new THREE.Vector3(x, 0.14, z);
  });
  return {
    mainCurve: new THREE.CatmullRomCurve3(mainPts),
    rosetteCurve: new THREE.CatmullRomCurve3(rosPts),
    damiettaCurve: new THREE.CatmullRomCurve3(damPts),
  };
}

/** Distance d'un point (x,z) à un polygone fermé (+ intérieur/extérieur) */
function pointInPoly(x: number, z: number, poly: [number, number][]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i];
    const [xj, zj] = poly[j];
    const intersect =
      zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function distToPolyEdges(x: number, z: number, poly: [number, number][]): number {
  let minDistSq = Infinity;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [ax, az] = poly[j];
    const [bx, bz] = poly[i];
    const vx = bx - ax;
    const vz = bz - az;
    const wx = x - ax;
    const wz = z - az;
    const lenSq = vx * vx + vz * vz;
    const t = lenSq > 0 ? Math.max(0, Math.min(1, (wx * vx + wz * vz) / lenSq)) : 0;
    const px = ax + t * vx;
    const pz = az + t * vz;
    const dSq = (x - px) * (x - px) + (z - pz) * (z - pz);
    if (dSq < minDistSq) minDistSq = dSq;
  }
  return Math.sqrt(minDistSq);
}

/** Champ de distance signé lisse aux frontières d'Égypte (< 0 = intérieur, > 0 = extérieur) */
export function signedDistanceToEgypt(x: number, z: number): number {
  const inMain = pointInPoly(x, z, MAINLAND_POLY);
  const dMain = distToPolyEdges(x, z, MAINLAND_POLY) * (inMain ? -1 : 1);

  const inSinai = pointInPoly(x, z, SINAI_POLY);
  const dSinai = distToPolyEdges(x, z, SINAI_POLY) * (inSinai ? -1 : 1);

  return Math.min(dMain, dSinai);
}

/** Indique si un point hors frontières est en mer (Méditerranée, Mer Rouge, Suez, Aqaba) */
export function isSeaPoint(x: number, z: number): boolean {
  if (signedDistanceToEgypt(x, z) < 0) return false;
  // Nord du littoral méditerranéen (hors bande Gaza/Israël à l'extrême NE)
  const [rafahX, rafahZ] = latLonToXZ(31.3, 34.23);
  if (z < -6.9 && (x < rafahX || z < rafahZ - 0.1)) return true;

  // Canal/Golfe de Suez et Golfe d'Aqaba + Mer Rouge
  const [suezX, suezZ] = latLonToXZ(29.97, 32.55);
  const [tabaX, tabaZ] = latLonToXZ(29.49, 34.9);
  const [, halayebZ] = latLonToXZ(22.05, 36.85);

  // Bassin Mer Rouge entre côte égyptienne et côte saoudienne (~lon 35.5..39)
  if (z >= suezZ && z <= halayebZ + 1.5 && x > suezX - 0.3 && x < 12.2) {
    // Au nord du Golfe d'Aqaba (Taba), c'est la terre (Jordanie/Néguev)
    if (z < tabaZ && x > tabaX - 0.15) return false;
    // En Arabie Saoudite très à l'est
    const saudiCoastX = 7.4 + (z + 2.0) * 0.45;
    if (x > saudiCoastX) return false;
    return true;
  }
  return false;
}

/** Bruit procédural déterministe 2D (Value Noise + FBM) */
function hash2(ix: number, iz: number): number {
  const n = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export function noise2D(x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

export function fbm2D(x: number, z: number, octaves = 4): number {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    value += amp * noise2D(x * freq, z * freq);
    freq *= 2.05;
    amp *= 0.5;
  }
  return value;
}

export function ridgedFbm2D(x: number, z: number, octaves = 4): number {
  let value = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    const n = 1 - Math.abs(noise2D(x * freq, z * freq) * 2 - 1);
    value += amp * n * n;
    freq *= 2.1;
    amp *= 0.5;
  }
  return value;
}

/** Polyline échantillonnée du Nil pour calcul rapide de distance */
const SAMPLED_NILE: [number, number][] = (() => {
  const { mainCurve, rosetteCurve, damiettaCurve } = buildNileCurves();
  const pts: [number, number][] = [];
  mainCurve.getPoints(90).forEach((p) => pts.push([p.x, p.z]));
  rosetteCurve.getPoints(24).forEach((p) => pts.push([p.x, p.z]));
  damiettaCurve.getPoints(24).forEach((p) => pts.push([p.x, p.z]));
  return pts;
})();

export function getDistanceToNile(x: number, z: number): number {
  let minSq = Infinity;
  for (let i = 0; i < SAMPLED_NILE.length; i++) {
    const dx = x - SAMPLED_NILE[i][0];
    const dz = z - SAMPLED_NILE[i][1];
    const dSq = dx * dx + dz * dz;
    if (dSq < minSq) minSq = dSq;
  }
  return Math.sqrt(minSq);
}

/** Retourne vrai si (x, z) est dans le triangle fertile du Delta du Nil */
export function isInDelta(x: number, z: number): boolean {
  const [apexX, apexZ] = latLonToXZ(30.15, 31.22);
  if (z > apexZ || z < -8.05) return false;
  const progress = (apexZ - z) / (apexZ - -7.9);
  const centerX = apexX - progress * 0.35;
  const halfWidth = 0.18 + progress * 2.15;
  return Math.abs(x - centerX) < halfWidth;
}

/** Altitude réaliste du relief égyptien en (x, z) */
export function getTerrainHeight(x: number, z: number): number {
  const sd = signedDistanceToEgypt(x, z);
  const sea = isSeaPoint(x, z);

  // Transition côtière ultra-lisse pour éviter tout crénelage d'ombre sur les côtes obliques
  if (sd > 0.22) {
    if (sea) {
      return -0.22 - Math.min(0.28, (sd - 0.22) * 0.2);
    }
    return 0.06 + fbm2D(x * 0.6, z * 0.6, 2) * 0.08;
  }

  const shoreRamp = sea
    ? THREE.MathUtils.smoothstep(-sd, -0.22, 0.38)
    : THREE.MathUtils.clamp(-sd / 0.3, 0.28, 1);

  let y = 0.18 + fbm2D(x * 0.45, z * 0.45, 4) * 0.15;

  // Ondulations de dunes du Grand Erg Occidental (à l'ouest du Nil)
  if (x < 0.5) {
    const duneWave = Math.sin(x * 2.1 + z * 0.7 + fbm2D(x * 0.5, z * 0.5, 2) * 2.5);
    y += (duneWave * 0.5 + 0.5) * 0.07;
  }

  // Chaîne montagneuse de la Mer Rouge (entre Nil et littoral est)
  const [hurghadaX] = latLonToXZ(27.23, 33.84);
  const [marsaX] = latLonToXZ(25.07, 34.9);
  if (z > -2.5 && z < 7.8 && x > 2.2) {
    const ridgeCenterX = THREE.MathUtils.lerp(hurghadaX - 1.1, marsaX - 1.3, (z + 1.0) / 8.0);
    const dRidge = Math.abs(x - ridgeCenterX);
    if (dRidge < 1.65) {
      const env = Math.pow(1 - dRidge / 1.65, 1.4);
      y += env * (0.35 + ridgedFbm2D(x * 0.9, z * 0.9, 4) * 0.85);
    }
  }

  // Massif granitique du Sud Sinaï (Mont Sinaï / Sainte-Catherine)
  const [sinaiPeakX, sinaiPeakZ] = latLonToXZ(28.54, 33.97);
  const dSinaiPeak = Math.hypot(x - sinaiPeakX, z - sinaiPeakZ);
  if (dSinaiPeak < 1.85) {
    const env = Math.pow(1 - dSinaiPeak / 1.85, 1.35);
    y += env * (0.45 + ridgedFbm2D(x * 1.1, z * 1.1, 4) * 0.95);
  }

  // Plateau du Gilf Kebir au grand sud-ouest
  const [gilfX, gilfZ] = latLonToXZ(23.4, 25.8);
  const dGilf = Math.hypot(x - gilfX, z - gilfZ);
  if (dGilf < 1.8) {
    y += Math.pow(1 - dGilf / 1.8, 1.5) * 0.38;
  }

  // Dépression de Siwa
  const [siwaX, siwaZ] = latLonToXZ(29.2, 25.52);
  const dSiwa = Math.hypot(x - siwaX, z - siwaZ);
  if (dSiwa < 0.95) {
    y -= (1 - dSiwa / 0.95) * 0.11;
  }

  // Dépression du Fayoum & Lac Qaroun
  const [fayoumX, fayoumZ] = latLonToXZ(29.38, 30.4);
  const dFayoum = Math.hypot(x - fayoumX, z - fayoumZ);
  if (dFayoum < 0.85) {
    y -= (1 - dFayoum / 0.85) * 0.1;
  }

  // Lit creusé de la vallée du Nil & plaine du Delta
  const dNile = getDistanceToNile(x, z);
  const inDelta = isInDelta(x, z);
  if (inDelta) {
    y = THREE.MathUtils.lerp(y, 0.15, 0.72);
  } else if (dNile < 0.65) {
    const f = 1 - dNile / 0.65;
    y = THREE.MathUtils.lerp(y, 0.14, f * 0.82);
  }

  if (sea && sd > -0.2) {
    return THREE.MathUtils.lerp(-0.22, y, shoreRamp);
  }

  return y * shoreRamp;
}
