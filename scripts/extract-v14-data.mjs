import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const sourceHtmlPath = path.resolve(projectRoot, '..', 'ho_so_suong_mu_v1_4.html');
const outDataDir = path.resolve(projectRoot, 'src', 'data');

if (!fs.existsSync(sourceHtmlPath)) {
  console.error(`Khong tim thay ban goc: ${sourceHtmlPath}`);
  process.exit(1);
}

fs.mkdirSync(outDataDir, { recursive: true });

const html = fs.readFileSync(sourceHtmlPath, 'utf8');
const lines = html.split(/\r?\n/);

function extractBlock(startMarker, endMarker) {
  const startIdx = lines.findIndex((line) => line.includes(startMarker));
  if (startIdx === -1) {
    throw new Error(`Khong tim thay startMarker: ${startMarker}`);
  }
  const endIdx = lines.findIndex((line, i) => i > startIdx && line.includes(endMarker));
  if (endIdx === -1) {
    throw new Error(`Khong tim thay endMarker: ${endMarker}`);
  }
  return lines.slice(startIdx, endIdx).join('\n');
}

const dataSnippet = [
  extractBlock('const ARTWORK =', 'const CASES ='),
  extractBlock('const CASES =', 'const APP_STORAGE_KEY ='),
  extractBlock('const GEMINI_MODELS =', 'const ACH_TIER_STYLE ='),
].join('\n');

const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(
  `${dataSnippet}
this.__EXTRACTED__ = { ARTWORK, CASES, GEMINI_MODELS, OPENAI_PRESETS, SUSPECT_PROFILES };`,
  sandbox,
);

const { ARTWORK, CASES, GEMINI_MODELS, OPENAI_PRESETS, SUSPECT_PROFILES } = sandbox.__EXTRACTED__;

const banner = '// Auto-generated from ho_so_suong_mu_v1_4.html via scripts/extract-v14-data.mjs\n';

fs.writeFileSync(
  path.join(outDataDir, 'artwork.ts'),
  `${banner}export type ArtworkKey = 'hub' | 'case01' | 'case02' | 'case03' | 'case04' | 'case05';\n\nexport const ARTWORK: Record<ArtworkKey, string> = ${JSON.stringify(ARTWORK, null, 2)};\n`,
  'utf8',
);

fs.writeFileSync(
  path.join(outDataDir, 'cases.raw.ts'),
  `${banner}import type { CaseDefinition } from '../engine/types';\n\nexport const RAW_CASES: CaseDefinition[] = ${JSON.stringify(CASES, null, 2)};\n`,
  'utf8',
);

fs.writeFileSync(
  path.join(outDataDir, 'profiles.raw.ts'),
  `${banner}import type { SuspectPsychProfile } from '../engine/types';\n\nexport const RAW_SUSPECT_PROFILES: Record<string, SuspectPsychProfile> = ${JSON.stringify(SUSPECT_PROFILES, null, 2)};\n`,
  'utf8',
);

fs.writeFileSync(
  path.join(outDataDir, 'aiPresets.ts'),
  `${banner}export interface GeminiModelPreset {\n  id: string;\n  label: string;\n}\n\nexport interface OpenAiPreset {\n  id: string;\n  label: string;\n  url: string;\n  defaultModel: string;\n  placeholder?: string;\n}\n\nexport const GEMINI_MODELS: GeminiModelPreset[] = ${JSON.stringify(
    [
      { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash (Ổn định — Khuyên dùng)' },
      { id: 'gemini-2.5-flash-lite', label: 'Gemini 2.5 Flash-Lite (Siêu nhanh / tiết kiệm)' },
      { id: 'gemini-2.5-pro', label: 'Gemini 2.5 Pro (Nhập vai tâm lý sâu nhất)' },
      ...GEMINI_MODELS,
    ],
    null,
    2,
  )};\n\nexport const OPENAI_PRESETS: OpenAiPreset[] = ${JSON.stringify(OPENAI_PRESETS, null, 2)};\n`,
  'utf8',
);

const totalClues = CASES.reduce((sum, c) => sum + Object.keys(c.clues).length, 0);
const totalItems = CASES.reduce((sum, c) => sum + Object.keys(c.items).length, 0);
const totalSuspects = CASES.reduce((sum, c) => sum + c.suspects.length, 0);

console.log(
  `[extract-v14] OK: ${CASES.length} cases, ${totalClues} clues, ${totalItems} items, ${totalSuspects} suspects, ${Object.keys(ARTWORK).length} artworks, ${Object.keys(SUSPECT_PROFILES).length} psych profiles.`,
);
