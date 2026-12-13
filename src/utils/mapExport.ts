import {
  getGoogleMapsLink,
  MapSpot,
  SPOT_CATEGORIES,
  SpotCategory,
} from '../data/mapSpots';

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Génère un fichier KML 2.2 structuré par calques (<Folder>)
 * importable directement dans Google My Maps (mymaps.google.com)
 * pour retrouver les points, pictogrammes et filtres dans Google Maps mobile.
 */
export function generateKml(
  spots: MapSpot[],
  documentName = 'KEMET 3D — Guide Égypte (Routard)',
): string {
  const categoryOrder: SpotCategory[] = [
    'monument',
    'food',
    'experience',
    'sea',
    'transport',
    'nogo',
  ];

  const stylesXml = categoryOrder
    .map((catId) => {
      const meta = SPOT_CATEGORIES[catId];
      return `    <Style id="style-${catId}">
      <IconStyle>
        <color>${meta.kmlColor}</color>
        <scale>1.1</scale>
        <Icon>
          <href>${meta.kmlIconUrl}</href>
        </Icon>
      </IconStyle>
    </Style>`;
    })
    .join('\n');

  const foldersXml = categoryOrder
    .map((catId) => {
      const catSpots = spots.filter((s) => s.category === catId);
      if (catSpots.length === 0) return '';
      const meta = SPOT_CATEGORIES[catId];

      const placemarks = catSpots
        .map((spot) => {
          const mapsUrl = getGoogleMapsLink(spot);
          const placeLine = spot.googleMapsPlaceName
            ? `Fiche Google Maps (${spot.googleMapsPlaceName}) : ${mapsUrl}`
            : mapsUrl
              ? `Fiche Google Maps : ${mapsUrl}`
              : 'Repère indicatif (pas de fiche Google Maps unique)';
          const descText = `${spot.description}\n\nAstuce Routard : ${spot.tip}\n${placeLine}`;
          return `      <Placemark>
        <name>${escapeXml(`${meta.emoji} ${spot.name}`)}</name>
        <description>${escapeXml(descText)}</description>
        <styleUrl>#style-${catId}</styleUrl>
        <Point>
          <coordinates>${spot.lng},${spot.lat},0</coordinates>
        </Point>
      </Placemark>`;
        })
        .join('\n');

      return `    <Folder>
      <name>${escapeXml(`${meta.emoji} ${meta.label}`)}</name>
${placemarks}
    </Folder>`;
    })
    .filter(Boolean)
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>${escapeXml(documentName)}</name>
    <description>${escapeXml(
      'Carte complète du guide KEMET 3D : monuments, restos, felouques, déserts, Mer Rouge, logistique et alertes.',
    )}</description>
${stylesXml}
${foldersXml}
  </Document>
</kml>`;
}

function escapeCsvCell(val: string): string {
  const safe = val.replace(/"/g, '""');
  return `"${safe}"`;
}

/** Génère un CSV UTF-8 avec BOM pour import alternatif dans Google My Maps ou tableur */
export function generateCsv(spots: MapSpot[]): string {
  const header = [
    'Nom',
    'Fiche Google Maps',
    'Catégorie',
    'Pictogramme',
    'Région',
    'Latitude',
    'Longitude',
    'Description',
    'Astuce Routard',
    'Lien Fiche Google Maps',
  ].join(',');

  const rows = spots.map((spot) => {
    const meta = SPOT_CATEGORIES[spot.category];
    const mapsUrl = getGoogleMapsLink(spot) ?? '';
    return [
      escapeCsvCell(spot.name),
      escapeCsvCell(spot.googleMapsPlaceName ?? 'Aucune fiche unique'),
      escapeCsvCell(meta.label),
      escapeCsvCell(meta.emoji),
      escapeCsvCell(spot.region),
      spot.lat.toString(),
      spot.lng.toString(),
      escapeCsvCell(spot.description),
      escapeCsvCell(spot.tip),
      escapeCsvCell(mapsUrl),
    ].join(',');
  });

  return `\uFEFF${[header, ...rows].join('\r\n')}`;
}

export function downloadTextFile(
  content: string,
  filename: string,
  mimeType: string,
): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
