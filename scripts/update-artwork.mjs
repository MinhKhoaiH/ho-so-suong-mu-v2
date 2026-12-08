import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const artworkTsPath = path.resolve(projectRoot, 'src', 'data', 'artwork.ts');

const updatesDir = process.argv[2];
if (!updatesDir || !fs.existsSync(updatesDir)) {
  console.error('Usage: node scripts/update-artwork.mjs <dir-with-webp-files>');
  process.exit(1);
}

const tsText = fs.readFileSync(artworkTsPath, 'utf8');

function extractJsonConst(name, fallback) {
  const re = new RegExp(`export const ${name}[^=]*= (\\{[\\s\\S]*?\\});`);
  const m = tsText.match(re);
  return m ? JSON.parse(m[1]) : fallback;
}

const artwork = extractJsonConst('ARTWORK', {});
const suspectPortraits = extractJsonConst('SUSPECT_PORTRAITS', {});
const locationArtwork = extractJsonConst('LOCATION_ARTWORK', {});

const updated = [];
const files = fs.readdirSync(updatesDir).filter((f) => f.endsWith('.webp'));
const coreKeys = new Set(['hub', 'case01', 'case02', 'case03', 'case04', 'case05']);

for (const file of files) {
  const base = file.slice(0, -5);
  const buf = fs.readFileSync(path.join(updatesDir, file));
  const uri = `data:image/webp;base64,${buf.toString('base64')}`;
  const kb = `${Math.round(buf.length / 1024)}KB`;

  if (coreKeys.has(base)) {
    artwork[base] = uri;
    updated.push(`ARTWORK.${base} (${kb})`);
  } else if (base.startsWith('portrait_')) {
    const suspectId = base.slice('portrait_'.length);
    suspectPortraits[suspectId] = uri;
    updated.push(`PORTRAIT.${suspectId} (${kb})`);
  } else if (base.startsWith('loc_')) {
    // Format: loc_<caseId>_<locationId>.webp (e.g. loc_case01_workshop.webp)
    const rest = base.slice('loc_'.length);
    const sep = rest.indexOf('_');
    if (sep > 0) {
      const caseId = rest.slice(0, sep);
      const locId = rest.slice(sep + 1);
      locationArtwork[`${caseId}:${locId}`] = uri;
      updated.push(`LOCATION.${caseId}:${locId} (${kb})`);
    }
  }
}

const out = `// Artwork assets (WebP base64) — updated via scripts/update-artwork.mjs
export type ArtworkKey = 'hub' | 'case01' | 'case02' | 'case03' | 'case04' | 'case05';

export const ARTWORK: Record<ArtworkKey, string> = ${JSON.stringify(artwork, null, 2)};

export const SUSPECT_PORTRAITS: Record<string, string> = ${JSON.stringify(suspectPortraits, null, 2)};

export const LOCATION_ARTWORK: Record<string, string> = ${JSON.stringify(locationArtwork, null, 2)};

export function getSuspectPortrait(suspectId: string): string | undefined {
  return SUSPECT_PORTRAITS[suspectId];
}

export function getLocationArtwork(caseId: string, locationId: string): string {
  return LOCATION_ARTWORK[\`\${caseId}:\${locationId}\`] ?? ARTWORK[caseId as ArtworkKey] ?? ARTWORK.hub;
}
`;

fs.writeFileSync(artworkTsPath, out, 'utf8');
console.log('[update-artwork] Updated:', updated.join(', ') || '(none)');
