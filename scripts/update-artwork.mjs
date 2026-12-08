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
const match = tsText.match(/export const ARTWORK[^=]*= (\{[\s\S]*\});/);
if (!match) {
  throw new Error('Could not parse existing ARTWORK object in src/data/artwork.ts');
}

const artwork = JSON.parse(match[1]);
const keys = ['hub', 'case01', 'case02', 'case03', 'case04', 'case05'];
const updatedKeys = [];

for (const key of keys) {
  const webpPath = path.join(updatesDir, `${key}.webp`);
  if (fs.existsSync(webpPath)) {
    const buf = fs.readFileSync(webpPath);
    artwork[key] = `data:image/webp;base64,${buf.toString('base64')}`;
    updatedKeys.push(`${key} (${Math.round(buf.length / 1024)}KB)`);
  }
}

const out = `// Artwork assets (WebP base64) — updated via scripts/update-artwork.mjs
export type ArtworkKey = 'hub' | 'case01' | 'case02' | 'case03' | 'case04' | 'case05';

export const ARTWORK: Record<ArtworkKey, string> = ${JSON.stringify(artwork, null, 2)};
`;

fs.writeFileSync(artworkTsPath, out, 'utf8');
console.log('[update-artwork] Updated:', updatedKeys.join(', ') || '(none)');
