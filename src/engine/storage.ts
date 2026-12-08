import { CASES } from '../data/cases';
import { createEmptyAchievementProgress, syncProgressFromStore } from './achievementEngine';
import type { AiConfig, AppStore, CaseRecord, CaseSaveState, PsychDifficulty, RankGrade } from './types';

export const V2_STORAGE_KEY = 'ho_so_suong_mu_v2_store';
export const V14_STORAGE_KEY = 'khoi_mist_files_official_v1';
export const V2_AI_CONFIG_KEY = 'ho_so_suong_mu_v2_ai_config';
export const V14_AI_CONFIG_KEY = 'khoi_mist_files_ai_config_v1';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export function getSafeLocalStorage(): StorageLike | undefined {
  try {
    return globalThis.localStorage;
  } catch (err) {
    console.warn('[storage] Trinh duyet chan quyen truy cap localStorage:', err instanceof Error ? err.message : String(err));
    return undefined;
  }
}

export function createEmptyStore(): AppStore {
  return {
    schemaVersion: 2,
    theme: 'dark',
    soundEnabled: true,
    saves: {},
    records: {},
    achievements: {},
    achProgress: createEmptyAchievementProgress(),
  };
}

export function createDefaultAiConfig(): AiConfig {
  return {
    provider: 'gemini',
    apiKey: '',
    geminiModel: 'gemini-2.5-flash',
    geminiCustomModel: '',
    openaiPreset: 'openai',
    openaiUrl: 'https://api.openai.com/v1/chat/completions',
    openaiModel: 'gpt-4o-mini',
    turnCost: 0,
    psychDifficulty: 'normal',
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function asStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((x): x is string => typeof x === 'string');
}

function asNumber(value: unknown, fallback: number): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback;
}

function normalizeGrade(raw: unknown, solved: boolean, isS: boolean): RankGrade {
  if (raw === 'S' || raw === 'A' || raw === 'B' || raw === 'C' || raw === 'F') {
    return raw;
  }
  if (isS) return 'S';
  if (solved) return 'A';
  if (typeof raw === 'string' && raw.includes('B')) return 'B';
  if (typeof raw === 'string' && raw.includes('C')) return 'C';
  return 'F';
}

function sanitizeCaseSave(caseId: string, raw: unknown): CaseSaveState | null {
  if (!isRecord(raw)) return null;
  const caseObj = CASES.find((c) => c.id === caseId);
  if (!caseObj) return null;

  const validLocationIds = Object.keys(caseObj.locations);
  const validSuspectIds = Object.keys(caseObj.suspects);
  const activeType = raw.activeType === 'suspect' ? 'suspect' : 'location';
  let activeId = typeof raw.activeId === 'string' ? raw.activeId : caseObj.defaultLocation;
  if (activeType === 'location' && !validLocationIds.includes(activeId)) {
    activeId = caseObj.defaultLocation;
  }
  if (activeType === 'suspect' && !validSuspectIds.includes(activeId)) {
    activeId = validSuspectIds[0] ?? caseObj.defaultLocation;
  }

  const psychStress: Record<string, number> = {};
  const psychBroken: Record<string, boolean> = {};
  const psychDiscovered: Record<string, string[]> = {};
  const psychLastEvent: Record<string, CaseSaveState['psychLastEvent'][string]> = {};
  const aiChats: Record<string, CaseSaveState['aiChats'][string]> = {};
  const aiMood: Record<string, string> = {};

  const rawStress = isRecord(raw.psychStress) ? raw.psychStress : {};
  const rawBroken = isRecord(raw.psychBroken) ? raw.psychBroken : {};
  const rawDisc = isRecord(raw.psychDiscovered) ? raw.psychDiscovered : {};
  const rawEvents = isRecord(raw.psychLastEvent) ? raw.psychLastEvent : {};
  const rawChats = isRecord(raw.aiChats) ? raw.aiChats : {};
  const rawMood = isRecord(raw.aiMood) ? raw.aiMood : {};

  for (const sId of validSuspectIds) {
    psychStress[sId] = Math.max(0, asNumber(rawStress[sId], 0));
    psychBroken[sId] = Boolean(rawBroken[sId]);
    psychDiscovered[sId] = asStringArray(rawDisc[sId]);
    const ev = rawEvents[sId];
    psychLastEvent[sId] =
      isRecord(ev) && typeof ev.delta === 'number' && typeof ev.reason === 'string'
        ? { delta: ev.delta, reason: ev.reason, brokenNow: Boolean(ev.brokenNow) }
        : null;
    aiMood[sId] =
      typeof rawMood[sId] === 'string' && rawMood[sId].length > 0
        ? (rawMood[sId] as string)
        : psychBroken[sId]
          ? 'Sụp đổ'
          : 'Điềm tĩnh';

    const chatList = rawChats[sId];
    aiChats[sId] = Array.isArray(chatList)
      ? chatList
          .filter((m): m is Record<string, unknown> => isRecord(m) && typeof m.text === 'string')
          .map((m) => ({
            role: m.role === 'user' ? 'user' : 'model',
            text: String(m.text),
            attachedLabel: typeof m.attachedLabel === 'string' ? m.attachedLabel : null,
            emotion: typeof m.emotion === 'string' ? m.emotion : undefined,
            stressDelta: typeof m.stressDelta === 'number' ? m.stressDelta : undefined,
            psychReason: typeof m.psychReason === 'string' ? m.psychReason : undefined,
          }))
      : [];
  }

  const rawLogs = Array.isArray(raw.logs) ? raw.logs : [];
  const logs: CaseSaveState['logs'] = rawLogs
    .filter((l): l is Record<string, unknown> => isRecord(l) && typeof l.text === 'string')
    .slice(0, 200)
    .map((l) => ({
      tag: typeof l.tag === 'string' ? l.tag : 'GHI CHÉP',
      text: String(l.text),
      tone:
        l.tone === 'clue' ||
        l.tone === 'warning' ||
        l.tone === 'danger' ||
        l.tone === 'success' ||
        l.tone === 'deduction'
          ? l.tone
          : 'normal',
      turn: asNumber(l.turn, caseObj.maxTime),
      timestamp: typeof l.timestamp === 'number' ? l.timestamp : undefined,
    }));

  const validClues = asStringArray(raw.clues).filter((id) => Boolean(caseObj.clues[id]));
  const validItems = asStringArray(raw.items).filter((id) => Boolean(caseObj.items[id]));

  const notebookTab =
    raw.notebookTab === 'items' ||
    raw.notebookTab === 'timeline' ||
    raw.notebookTab === 'deduction' ||
    raw.notebookTab === 'notes'
      ? raw.notebookTab
      : 'clues';

  const interrogationTab =
    raw.interrogationTab === 'present' || raw.interrogationTab === 'ai'
      ? raw.interrogationTab
      : 'questions';

  const rawLastAcc = isRecord(raw.lastAccusation) ? raw.lastAccusation : null;
  let lastAccusation: CaseSaveState['lastAccusation'];
  if (
    rawLastAcc &&
    typeof rawLastAcc.culprit === 'string' &&
    typeof rawLastAcc.mechanism === 'string' &&
    typeof rawLastAcc.motive === 'string'
  ) {
    const correctCount = Math.max(0, Math.min(3, Math.round(asNumber(rawLastAcc.correctCount, 0))));
    const grade = normalizeGrade(rawLastAcc.grade, correctCount === 3, rawLastAcc.grade === 'S');
    lastAccusation = {
      culprit: rawLastAcc.culprit,
      mechanism: rawLastAcc.mechanism,
      motive: rawLastAcc.motive,
      grade,
      correctCount,
    };
  }

  return {
    caseId,
    time: Math.max(0, Math.min(caseObj.maxTime, asNumber(raw.time, caseObj.maxTime))),
    sanity: Math.max(0, Math.min(caseObj.maxSanity, asNumber(raw.sanity, caseObj.maxSanity))),
    activeType,
    activeId,
    notebookTab,
    interrogationTab,
    mobileTab: raw.mobileTab === 'map' || raw.mobileTab === 'notebook' ? raw.mobileTab : 'main',
    inspectedSpots: asStringArray(raw.inspectedSpots),
    askedQuestions: asStringArray(raw.askedQuestions),
    presentedPairs: asStringArray(raw.presentedPairs),
    clues: validClues,
    items: validItems,
    deductions: asStringArray(raw.deductions),
    notes: typeof raw.notes === 'string' ? raw.notes : '',
    usedHint: Boolean(raw.usedHint),
    lockedHardMode: Boolean(raw.lockedHardMode),
    finished: Boolean(raw.finished),
    lastAccusation,
    logs,
    aiChats,
    aiMood,
    psychStress,
    psychBroken,
    psychDiscovered,
    psychLastEvent,
  };
}

function sanitizeCaseRecord(caseId: string, raw: unknown): CaseRecord | null {
  if (!isRecord(raw)) return null;
  const caseObj = CASES.find((c) => c.id === caseId);
  if (!caseObj) return null;

  const solved = Boolean(raw.solved);
  const isS = Boolean(raw.isS);
  const grade = normalizeGrade(raw.grade ?? raw.rankLabel, solved, isS);
  const rankLabel =
    typeof raw.rankLabel === 'string' && raw.rankLabel.length > 0
      ? raw.rankLabel
      : `Hạng ${grade}`;

  return {
    solved,
    grade,
    rankLabel,
    isS,
    bestTimeLeft: Math.max(0, asNumber(raw.bestTimeLeft, 0)),
    bestSanity: Math.max(0, Math.min(100, asNumber(raw.bestSanity, 0))),
    cluesFound: Math.max(0, asNumber(raw.cluesFound, 0)),
    totalClues: Object.keys(caseObj.clues).length,
    brokenCount: Math.max(0, asNumber(raw.brokenCount, 0)),
    totalSuspects: Object.keys(caseObj.suspects).length,
    deductionsFound: Math.max(0, asNumber(raw.deductionsFound, 0)),
  };
}

/**
 * Chịu lỗi JSON bẩn và tự động nâng cấp dữ liệu từ v1.4 lên schema v2.
 */
export function migrateAndParseStore(rawJson: string | null | undefined): AppStore {
  const empty = createEmptyStore();
  if (!rawJson || typeof rawJson !== 'string') return empty;

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch (err) {
    console.warn('[storage] Bo qua du lieu JSON hong:', err instanceof Error ? err.message : String(err));
    return empty;
  }

  if (!isRecord(parsed)) return empty;

  const store = createEmptyStore();
  if (parsed.theme === 'light' || parsed.theme === 'dark') {
    store.theme = parsed.theme;
  }
  if (typeof parsed.soundEnabled === 'boolean') {
    store.soundEnabled = parsed.soundEnabled;
  }

  if (isRecord(parsed.saves)) {
    for (const [caseId, val] of Object.entries(parsed.saves)) {
      const clean = sanitizeCaseSave(caseId, val);
      if (clean) store.saves[caseId] = clean;
    }
  }

  if (isRecord(parsed.records)) {
    for (const [caseId, val] of Object.entries(parsed.records)) {
      const clean = sanitizeCaseRecord(caseId, val);
      if (clean) store.records[caseId] = clean;
    }
  }

  if (isRecord(parsed.achievements)) {
    for (const [achId, val] of Object.entries(parsed.achievements)) {
      if (isRecord(val) && typeof val.unlockedAt === 'number') {
        store.achievements[achId] = { unlockedAt: val.unlockedAt };
      }
    }
  }

  if (isRecord(parsed.achProgress)) {
    const ap = parsed.achProgress;
    store.achProgress = {
      unlockedSecrets: asStringArray(ap.unlockedSecrets),
      brokenCulprits: asStringArray(ap.brokenCulprits),
      allCluesCases: asStringArray(ap.allCluesCases),
      allSecretsCases: asStringArray(ap.allSecretsCases),
      totalCluesEver: Math.max(0, asNumber(ap.totalCluesEver, 0)),
      aiQuestions: Math.max(0, asNumber(ap.aiQuestions, 0)),
      solvedNoHint: Math.max(0, asNumber(ap.solvedNoHint, 0)),
      solvedHighSanity: Math.max(0, asNumber(ap.solvedHighSanity, 0)),
      solvedFast: Math.max(0, asNumber(ap.solvedFast, 0)),
      solvedHardAiWithSecret: Math.max(0, asNumber(ap.solvedHardAiWithSecret, 0)),
      deductionsCompleted: Math.max(0, asNumber(ap.deductionsCompleted, 0)),
    };
  }

  syncProgressFromStore(store);
  return store;
}

/**
 * Kiểm tra chặt file nhập sao lưu JSON (v2 hoặc v1.4) để không bao giờ xóa nhầm tiến độ hiện tại khi file hỏng/sai định dạng.
 */
export function parseImportedStore(
  rawJson: string | null | undefined,
): { ok: true; store: AppStore } | { ok: false; error: string } {
  if (!rawJson || typeof rawJson !== 'string' || rawJson.trim().length === 0) {
    return { ok: false, error: 'File sao lưu trống hoặc không đọc được.' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch (err) {
    console.warn('[storage] Import JSON khong hop le:', err instanceof Error ? err.message : String(err));
    return { ok: false, error: 'File không đúng định dạng JSON hợp lệ.' };
  }

  if (!isRecord(parsed)) {
    return { ok: false, error: 'Cấu trúc file lưu không hợp lệ (phải là đối tượng JSON).' };
  }

  const hasKnownKey =
    parsed.schemaVersion === 2 ||
    isRecord(parsed.saves) ||
    isRecord(parsed.records) ||
    isRecord(parsed.achievements) ||
    isRecord(parsed.achProgress);

  if (!hasKnownKey) {
    return {
      ok: false,
      error: 'File JSON này không phải hồ sơ sao lưu của Hồ Sơ Phố Sương Mù (v1.4 hoặc v2).',
    };
  }

  return { ok: true, store: migrateAndParseStore(rawJson) };
}

export function loadAppStore(storage?: StorageLike): AppStore {
  const target = storage ?? getSafeLocalStorage();
  if (!target) return createEmptyStore();
  try {
    const v2Raw = target.getItem(V2_STORAGE_KEY);
    if (v2Raw) return migrateAndParseStore(v2Raw);
    const v14Raw = target.getItem(V14_STORAGE_KEY);
    if (v14Raw) return migrateAndParseStore(v14Raw);
  } catch (err) {
    console.warn('[storage] Khong doc duoc localStorage:', err instanceof Error ? err.message : String(err));
  }
  return createEmptyStore();
}

export function saveAppStore(store: AppStore, storage?: StorageLike): boolean {
  const target = storage ?? getSafeLocalStorage();
  if (!target) return false;
  try {
    target.setItem(V2_STORAGE_KEY, JSON.stringify(store));
    return true;
  } catch (err) {
    console.warn('[storage] Khong ghi duoc localStorage:', err instanceof Error ? err.message : String(err));
    return false;
  }
}

/**
 * Xuất bản sao lưu an toàn (tuyệt đối không chứa API Key).
 */
export function exportStoreJson(store: AppStore): string {
  const safePayload = {
    schemaVersion: 2,
    exportedAt: new Date().toISOString(),
    theme: store.theme,
    soundEnabled: store.soundEnabled,
    saves: store.saves,
    records: store.records,
    achievements: store.achievements,
    achProgress: store.achProgress,
  };
  return JSON.stringify(safePayload, null, 2);
}

/**
 * Mã hóa / giải mã tiến độ thành chuỗi ngắn (hữu ích trên điện thoại & trình duyệt Messenger khi tải file bị chặn).
 */
export function encodeSaveCode(store: AppStore): string {
  const json = exportStoreJson(store);
  const bytes = new TextEncoder().encode(json);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return `HSSM2:${btoa(binary)}`;
}

export function decodeSaveCode(
  code: string | null | undefined,
): { ok: true; store: AppStore } | { ok: false; error: string } {
  if (!code || typeof code !== 'string' || code.trim().length === 0) {
    return { ok: false, error: 'Chưa nhập mã tiến độ.' };
  }
  const trimmed = code.trim();
  if (trimmed.startsWith('{')) {
    return parseImportedStore(trimmed);
  }
  const payload = trimmed.startsWith('HSSM2:') ? trimmed.slice(6).trim() : trimmed;
  try {
    const binary = atob(payload);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    const json = new TextDecoder().decode(bytes);
    return parseImportedStore(json);
  } catch (err) {
    console.warn('[storage] Ma luu khong hop le:', err instanceof Error ? err.message : String(err));
    return { ok: false, error: 'Mã tiến độ không hợp lệ hoặc bị cắt thiếu ký tự.' };
  }
}

export function parseAiConfig(rawJson: string | null | undefined): AiConfig {
  const def = createDefaultAiConfig();
  if (!rawJson || typeof rawJson !== 'string') return def;

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch (err) {
    console.warn('[storage] AI config JSON hong:', err instanceof Error ? err.message : String(err));
    return def;
  }

  if (!isRecord(parsed)) return def;

  const psychDifficulty: PsychDifficulty =
    parsed.psychDifficulty === 'simple' || parsed.psychDifficulty === 'hard'
      ? parsed.psychDifficulty
      : 'normal';

  return {
    provider: parsed.provider === 'openai' ? 'openai' : 'gemini',
    apiKey: typeof parsed.apiKey === 'string' ? parsed.apiKey : '',
    geminiModel: typeof parsed.geminiModel === 'string' && parsed.geminiModel ? parsed.geminiModel : def.geminiModel,
    geminiCustomModel: typeof parsed.geminiCustomModel === 'string' ? parsed.geminiCustomModel : '',
    openaiPreset: typeof parsed.openaiPreset === 'string' && parsed.openaiPreset ? parsed.openaiPreset : def.openaiPreset,
    openaiUrl: typeof parsed.openaiUrl === 'string' && parsed.openaiUrl ? parsed.openaiUrl : def.openaiUrl,
    openaiModel: typeof parsed.openaiModel === 'string' && parsed.openaiModel ? parsed.openaiModel : def.openaiModel,
    turnCost: parsed.turnCost === 1 ? 1 : 0,
    psychDifficulty,
  };
}

export function loadAiConfig(storage?: StorageLike): AiConfig {
  const target = storage ?? getSafeLocalStorage();
  if (!target) return createDefaultAiConfig();
  try {
    const v2Raw = target.getItem(V2_AI_CONFIG_KEY);
    if (v2Raw) return parseAiConfig(v2Raw);
    const v14Raw = target.getItem(V14_AI_CONFIG_KEY);
    if (v14Raw) return parseAiConfig(v14Raw);
  } catch (err) {
    console.warn('[storage] Khong doc duoc AI config:', err instanceof Error ? err.message : String(err));
  }
  return createDefaultAiConfig();
}

export function saveAiConfig(config: AiConfig, storage?: StorageLike): boolean {
  const target = storage ?? getSafeLocalStorage();
  if (!target) return false;
  try {
    target.setItem(V2_AI_CONFIG_KEY, JSON.stringify(config));
    return true;
  } catch (err) {
    console.warn('[storage] Khong luu duoc AI config:', err instanceof Error ? err.message : String(err));
    return false;
  }
}
