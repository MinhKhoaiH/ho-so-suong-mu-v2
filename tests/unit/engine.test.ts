import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it, vi } from 'vitest';
import { ACHIEVEMENTS } from '../../src/data/achievements';
import { ARTWORK, getLocationArtwork, getSuspectPortrait } from '../../src/data/artwork';
import { CASES, SUSPECT_PROFILES } from '../../src/data/cases';
import { DEDUCTION_RECIPES } from '../../src/data/deductions';
import { getUnlockedTimelineForCase, TIMELINE_EVENTS } from '../../src/data/timeline';
import {
  askQuestion,
  attemptDeduction,
  clearSuspectAiChat,
  createFreshCaseState,
  gradeAccusation,
  inspectSpot,
  notifyPsychModeChanged,
  presentEvidence,
  submitAccusation,
  useHint,
} from '../../src/engine/gameEngine';
import {
  createDefaultAiConfig,
  createEmptyStore,
  decodeSaveCode,
  encodeSaveCode,
  exportStoreJson,
  loadAppStore,
  migrateAndParseStore,
  parseImportedStore,
} from '../../src/engine/storage';
import { AiInterrogationController, extractAiJsonResponse } from '../../src/services/aiService';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..', '..');

describe('Layer 1 - Core Fidelity & Data Integrity (All 5 Cases)', () => {
  it('preserves 100% of v1.4 content counts and 6 WebP artworks', () => {
    expect(CASES).toHaveLength(5);
    const totalClues = CASES.reduce((s, c) => s + Object.keys(c.clues).length, 0);
    const totalItems = CASES.reduce((s, c) => s + Object.keys(c.items).length, 0);
    const totalSuspects = CASES.reduce((s, c) => s + Object.keys(c.suspects).length, 0);
    const totalLocations = CASES.reduce((s, c) => s + Object.keys(c.locations).length, 0);

    expect(totalClues).toBe(77);
    expect(totalItems).toBe(27);
    expect(totalSuspects).toBe(18);
    expect(totalLocations).toBe(15);
    expect(ACHIEVEMENTS).toHaveLength(16);
    expect(Object.keys(ARTWORK)).toEqual(['hub', 'case01', 'case02', 'case03', 'case04', 'case05']);
    for (const dataUri of Object.values(ARTWORK)) {
      expect(dataUri.startsWith('data:image/webp;base64,')).toBe(true);
    }

    // Suspect portraits & per-location artwork with graceful fallback
    expect(getSuspectPortrait('julian')?.startsWith('data:image/webp;base64,')).toBe(true);
    expect(getSuspectPortrait('barnaby')?.startsWith('data:image/webp;base64,')).toBe(true);
    expect(getSuspectPortrait('unknown_suspect')).toBeUndefined();
    expect(getLocationArtwork('case01', 'workshop')).not.toBe(ARTWORK.case01);
    expect(getLocationArtwork('case01', 'basement')).not.toBe(ARTWORK.case01);
    expect(getLocationArtwork('case01', 'study')).toBe(ARTWORK.case01);
  });

  it('fixes v1.4 bug #1: zero orphan evidenceStress keys across all 18 suspects', () => {
    for (const c of CASES) {
      for (const suspect of Object.values(c.suspects)) {
        const prof = SUSPECT_PROFILES[suspect.id];
        expect(prof).toBeDefined();
        for (const evId of Object.keys(prof.evidenceStress)) {
          expect(
            suspect.evidenceResponses[evId],
            `Orphan evidenceStress ${c.id}/${suspect.id}/${evId}`,
          ).toBeDefined();
        }
      }
    }
  });

  it('fixes v1.4 bug #2: every suspect is breakable offline even after 1 wrong presentation', () => {
    for (const c of CASES) {
      for (const suspect of Object.values(c.suspects)) {
        const prof = SUSPECT_PROFILES[suspect.id];
        const qStress = suspect.questions.length * prof.questionStress;
        const evStress = Object.keys(suspect.evidenceResponses).reduce(
          (sum, id) => sum + (prof.evidenceStress[id] ?? 26),
          0,
        );
        const maxOffline = qStress + evStress;
        expect(
          maxOffline - prof.bluffRecovery,
          `${c.id}/${suspect.id}: maxOffline=${maxOffline}, bluff=${prof.bluffRecovery}, threshold=${prof.threshold}`,
        ).toBeGreaterThanOrEqual(prof.threshold);
      }
    }
  });

  it('verifies all 15 Deduction Board recipes and Timeline events reference real clue IDs', () => {
    expect(DEDUCTION_RECIPES).toHaveLength(15);
    for (const rec of DEDUCTION_RECIPES) {
      const c = CASES.find((x) => x.id === rec.caseId);
      expect(c).toBeDefined();
      expect(c!.clues[rec.pair[0]]).toBeDefined();
      expect(c!.clues[rec.pair[1]]).toBeDefined();
    }

    for (const ev of TIMELINE_EVENTS) {
      const c = CASES.find((x) => x.id === ev.caseId);
      expect(c).toBeDefined();
      expect(c!.clues[ev.clueId]).toBeDefined();
    }
  });

  it('supports full Case 01 investigation -> deduction -> timeline -> breakdown -> Rank S', () => {
    const store = createEmptyStore();
    const aiConfig = createDefaultAiConfig();
    const case01 = CASES[0];
    const state = createFreshCaseState(case01, 'normal');
    store.saves.case01 = state;

    // 1. Inspect desk (unlocks c1_tea_poison, c1_watch_2245, c1_watch)
    const r1 = inspectSpot('case01', 'c1_study_desk', state, store);
    expect(r1.ok).toBe(true);
    expect(state.clues).toContain('c1_tea_poison');
    expect(state.clues).toContain('c1_watch_2245');
    expect(state.items).toContain('c1_watch');

    // 2. Deduction Board synthesis (0 turns!)
    const timeBeforeDed = state.time;
    const ded = attemptDeduction('case01', 'c1_tea_poison', 'c1_watch_2245', state, store);
    expect(ded.ok).toBe(true);
    expect(ded.deductionUnlocked?.id).toBe('ded_c1_time_gap');
    expect(state.time).toBe(timeBeforeDed);

    // 3. Timeline shows unlocked events in chronological order
    const tl = getUnlockedTimelineForCase('case01', state.clues);
    expect(tl.length).toBeGreaterThanOrEqual(2);
    expect(tl[0].sortOrder).toBeLessThanOrEqual(tl[1].sortOrder);

    // 4. Ask & present evidence to Barnaby
    askQuestion('case01', 'barnaby', 'c1_barnaby_q1', state, store);
    const p1 = presentEvidence('case01', 'barnaby', 'c1_watch', state, store);
    expect(p1.ok).toBe(true);
    expect(state.clues).toContain('c1_tampered_watch');

    // 5. Submit 3/3 accusation -> Rank S
    const verdict = submitAccusation('case01', case01.accusation.answer, state, store, aiConfig);
    expect(verdict?.grade).toBe('S');
    expect(verdict?.solved).toBe(true);
    expect(verdict?.isS).toBe(true);
    expect(store.records.case01.grade).toBe('S');
  });

  it('fixes v1.4 bugs #3, #4, #5, #6, #7 (chat clear, hard mode anti-cheese, aiBusy isolation, JSON fallback, 5 ranks)', async () => {
    const store = createEmptyStore();
    const aiConfig = createDefaultAiConfig();
    aiConfig.apiKey = 'test-key';
    aiConfig.psychDifficulty = 'normal';

    // Bug #7: All 5 grades S / A / B / C / F
    expect(gradeAccusation(3, 80, 6).grade).toBe('S');
    expect(gradeAccusation(3, 60, 2).grade).toBe('A');
    expect(gradeAccusation(2, 90, 10).grade).toBe('B');
    expect(gradeAccusation(1, 90, 10).grade).toBe('C');
    expect(gradeAccusation(0, 90, 10).grade).toBe('F');

    // Bug #4: Starting in normal mode and switching to hard before submit does NOT award solvedHardAiWithSecret
    const case01 = CASES[0];
    const state = createFreshCaseState(case01, 'normal');
    state.psychBroken.clara = true;
    aiConfig.psychDifficulty = 'hard';
    submitAccusation('case01', case01.accusation.answer, state, store, aiConfig);
    expect(store.achProgress.solvedHardAiWithSecret).toBe(0);

    // Starting in hard mode with AI configured, lowering mid-game invalidates lockedHardMode across all unfinished saves
    const stateHard = createFreshCaseState(case01, 'hard', true);
    store.saves.case01 = stateHard;
    expect(stateHard.lockedHardMode).toBe(true);
    notifyPsychModeChanged(store, 'simple', true);
    expect(stateHard.lockedHardMode).toBe(false);

    // Red-Team #5: Keyless Ollama Local in Hard Mode unlocks hard_mode_master cleanly
    const ollamaConfig = createDefaultAiConfig();
    ollamaConfig.provider = 'openai';
    ollamaConfig.openaiPreset = 'ollama';
    ollamaConfig.openaiUrl = 'http://localhost:11434/v1/chat/completions';
    ollamaConfig.openaiModel = 'llama3';
    ollamaConfig.apiKey = '';
    ollamaConfig.psychDifficulty = 'hard';
    const ollamaStore = createEmptyStore();
    const ollamaState = createFreshCaseState(case01, 'hard', true);
    ollamaState.psychBroken.clara = true;
    ollamaStore.saves.case01 = ollamaState;
    submitAccusation('case01', case01.accusation.answer, ollamaState, ollamaStore, ollamaConfig);
    expect(ollamaStore.achProgress.solvedHardAiWithSecret).toBe(1);

    // Bug #3: clearSuspectAiChat preserves psychStress, psychBroken & aiMood
    stateHard.psychStress.clara = 70;
    stateHard.psychBroken.clara = true;
    stateHard.aiMood.clara = 'Sụp đổ';
    stateHard.aiChats.clara.push({ role: 'user', text: 'Test' });
    clearSuspectAiChat(stateHard, 'clara');
    expect(stateHard.aiChats.clara).toHaveLength(0);
    expect(stateHard.psychBroken.clara).toBe(true);
    expect(stateHard.aiMood.clara).toBe('Sụp đổ');

    // Bug #6: extractAiJsonResponse returns stress_delta cleanly
    const parsedFenced = extractAiJsonResponse(
      '```json\n{"reply":"Tôi không biết!","emotion":"Hoảng loạn","stress_delta":22,"psych_reason":"Bị dồn ép","discovered_context":"Nợ nần","unlock_clue_ids":[]}\n```',
    );
    expect(parsedFenced.stress_delta).toBe(22);
    expect(parsedFenced.emotion).toBe('Hoảng loạn');

    const fallback = extractAiJsonResponse('plain text fallback');
    expect(fallback.stress_delta).toBe(6);
    expect('pressure' in fallback).toBe(false);

    // Bug #5: AiInterrogationController isolates busy state per suspect
    const ctrl = new AiInterrogationController();
    let resolveFetch!: (val: Response) => void;
    const fakeFetch = (() =>
      new Promise<Response>((res) => {
        resolveFetch = res;
      })) as typeof fetch;

    const fresh = createFreshCaseState(case01, 'normal');
    store.saves.case01 = fresh;
    const pending = ctrl.sendQuestion({
      caseId: 'case01',
      suspectId: 'clara',
      question: 'Cô đã ở đâu?',
      attachedEvidenceId: null,
      state: fresh,
      store,
      aiConfig,
      fetchImpl: fakeFetch,
    });
    expect(ctrl.isBusy('case01', 'clara')).toBe(true);
    expect(ctrl.isBusy('case01', 'barnaby')).toBe(false);

    resolveFetch(
      new Response(
        JSON.stringify({
          candidates: [
            {
              content: {
                parts: [
                  {
                    text: JSON.stringify({
                      reply: 'Tôi ở phòng khách.',
                      emotion: 'Phòng thủ',
                      stress_delta: 8,
                      psych_reason: 'Chất vấn mốc giờ',
                      discovered_context: '',
                      unlock_clue_ids: [],
                    }),
                  },
                ],
              },
            },
          ],
        }),
        { status: 200 },
      ),
    );
    const aiRes = await pending;
    expect(aiRes.ok).toBe(true);
    expect(ctrl.isBusy('case01', 'clara')).toBe(false);
  });

  it('handles hint cost and prevents hint when < 2 turns', () => {
    const store = createEmptyStore();
    const state = createFreshCaseState(CASES[0], 'normal');
    state.time = 1;
    const res = useHint('case01', state, store);
    expect(res.ok).toBe(false);
    state.time = 4;
    const res2 = useHint('case01', state, store);
    expect(res2.ok).toBe(true);
    expect(state.time).toBe(2);
    expect(state.usedHint).toBe(true);
  });
});

describe('Layer 2 - Dirty JSON Resilience, v1.4 Migration, Security & Copy Hygiene', () => {
  it('handles broken JSON, null, arrays, and invalid fields without crashing', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const errSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    try {
      expect(migrateAndParseStore('{ broken json').schemaVersion).toBe(2);
      expect(migrateAndParseStore('null').saves).toEqual({});
      expect(migrateAndParseStore('[]').records).toEqual({});
      expect(migrateAndParseStore('{"saves":{"case01":{"time":999,"sanity":-50,"activeId":"bad"}}}').saves.case01.time).toBe(22);
      expect(migrateAndParseStore('{"saves":{"case01":{"time":999,"sanity":-50,"activeId":"bad"}}}').saves.case01.sanity).toBe(0);
      expect(errSpy).not.toHaveBeenCalled();
    } finally {
      warnSpy.mockRestore();
      errSpy.mockRestore();
    }
  });

  it('migrates legacy v1.4 save JSON cleanly and never leaks API keys on export', () => {
    const v14Payload = JSON.stringify({
      saves: {
        case01: {
          time: 12,
          sanity: 85,
          activeType: 'location',
          activeId: 'study',
          clues: ['c1_tea_poison', 'c1_secret_clara'],
          items: ['c1_watch'],
          psychStress: { clara: 70 },
          psychBroken: { clara: true },
          notes: 'Ghi chú từ v1.4',
        },
      },
      records: {
        case01: {
          solved: true,
          isS: true,
          rankLabel: 'Hạng S — Thám Tử Huyền Thoại',
          bestTimeLeft: 9,
          bestSanity: 95,
          cluesFound: 15,
          brokenCount: 3,
        },
      },
      achievements: { first_clue: { unlockedAt: 1700000000000 } },
      achProgress: {
        unlockedSecrets: ['c1_secret_clara'],
        brokenCulprits: [],
        allCluesCases: ['case01'],
        allSecretsCases: ['case01'],
        totalCluesEver: 15,
        aiQuestions: 2,
        solvedNoHint: 1,
        solvedHighSanity: 1,
        solvedFast: 1,
        solvedHardAiWithSecret: 0,
      },
    });

    const migrated = migrateAndParseStore(v14Payload);
    expect(migrated.schemaVersion).toBe(2);
    expect(migrated.records.case01.grade).toBe('S');
    expect(migrated.saves.case01.notes).toBe('Ghi chú từ v1.4');
    expect(migrated.saves.case01.deductions).toEqual([]);
    expect(migrated.achProgress.unlockedSecrets).toContain('c1_secret_clara');

    const exported = exportStoreJson(migrated);
    expect(exported).not.toContain('apiKey');
  });

  it('handles stress log dataset (1,200+ entries) within fast budget and clamps safely', () => {
    const hugeLogs = Array.from({ length: 1200 }, (_, i) => ({
      tag: `MỤC #${i}`,
      text: `Nhật ký điều tra tiếng Việt có dấu & [ký tự đặc biệt] #${i}`,
      tone: 'normal',
      turn: i % 20,
    }));
    const raw = JSON.stringify({ saves: { case01: { logs: hugeLogs } } });
    const parsed = migrateAndParseStore(raw);
    expect(parsed.saves.case01.logs.length).toBeLessThanOrEqual(200);
  });

  it('enforces zero external CDN dependencies and zero raw UI emojis', () => {
    const indexHtml = fs.readFileSync(path.join(projectRoot, 'index.html'), 'utf8');
    expect(indexHtml).not.toContain('tailwindcss');
    expect(indexHtml).not.toContain('gstatic.com');

    const forbiddenEmojis = /[🏆💥🔎🔒🎯⭐👑🔥💬⚡🧠🎭🪞📜🎩🛡️👁️🧭🕯️]/u;
    const uiFiles = [
      'src/ui/components/hubView.ts',
      'src/ui/components/caseView.ts',
      'src/ui/components/modals.ts',
      'src/ui/appController.ts',
      'src/data/achievements.ts',
    ];
    for (const rel of uiFiles) {
      const text = fs.readFileSync(path.join(projectRoot, rel), 'utf8');
      expect(forbiddenEmojis.test(text), `Found forbidden raw emoji in ${rel}`).toBe(false);
    }
  });

  it('passes TS/JS static path-gate & empty-catch check across all src/ files', () => {
    const srcRoot = path.join(projectRoot, 'src');
    const walk = (dir: string): string[] => {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      const files: string[] = [];
      for (const e of entries) {
        const full = path.join(dir, e.name);
        if (e.isDirectory()) files.push(...walk(full));
        else if (e.name.endsWith('.ts') && !e.name.endsWith('.raw.ts')) files.push(full);
      }
      return files;
    };

    const userPathRe = /[A-Za-z]:\\Users\\[^\\"\r\n]+/;
    const emptyCatchRe = /catch\s*(\([^)]*\))?\s*\{\s*\}/;
    for (const file of walk(srcRoot)) {
      const content = fs.readFileSync(file, 'utf8');
      expect(userPathRe.test(content), `Hardcoded user path in ${file}`).toBe(false);
      expect(emptyCatchRe.test(content), `Empty catch block in ${file}`).toBe(false);
    }
  });

  it('Red-Team #1/#2/#4 regressions: strict import validation, lastAccusation persistence, and safe storage fallback', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
    try {
      // Red-Team #2: Reject empty, broken, or unrelated JSON files without wiping progress
      expect(parseImportedStore('').ok).toBe(false);
      expect(parseImportedStore('{ invalid').ok).toBe(false);
      expect(parseImportedStore('[]').ok).toBe(false);
      expect(parseImportedStore('{"name":"package.json","version":"1.0.0"}').ok).toBe(false);

      // Red-Team #4: Preserve lastAccusation across export -> re-import
      const store = createEmptyStore();
      const aiConfig = createDefaultAiConfig();
      const state = createFreshCaseState(CASES[0], 'normal', false);
      store.saves.case01 = state;
      submitAccusation('case01', CASES[0].accusation.answer, state, store, aiConfig);
      const exported = exportStoreJson(store);
      const imported = parseImportedStore(exported);
      expect(imported.ok).toBe(true);
      if (imported.ok) {
        expect(imported.store.saves.case01.lastAccusation?.grade).toBe('S');
        expect(imported.store.saves.case01.lastAccusation?.culprit).toBe('julian');
      }

      // Red-Team #1: Restricted storage throws SecurityError -> loadAppStore falls back cleanly
      const throwingStorage = {
        getItem: () => {
          throw new Error('SecurityError');
        },
        setItem: () => {
          throw new Error('SecurityError');
        },
        removeItem: () => {
          throw new Error('SecurityError');
        },
      };
      expect(loadAppStore(throwingStorage).schemaVersion).toBe(2);
    } finally {
      warnSpy.mockRestore();
    }
  });

  it('Red-Team #3 regression: failed async AI request never overwrites turns spent during flight or mutates finished case', async () => {
    const store = createEmptyStore();
    const aiConfig = createDefaultAiConfig();
    aiConfig.apiKey = 'test-key';
    aiConfig.turnCost = 0;

    const state = createFreshCaseState(CASES[0], 'normal', true);
    store.saves.case01 = state;
    const ctrl = new AiInterrogationController();

    let rejectFetch!: (reason: Error) => void;
    const failingFetch = (() =>
      new Promise<Response>((_res, rej) => {
        rejectFetch = rej;
      })) as typeof fetch;

    const pending = ctrl.sendQuestion({
      caseId: 'case01',
      suspectId: 'clara',
      question: 'Câu hỏi đang chờ',
      attachedEvidenceId: null,
      state,
      store,
      aiConfig,
      fetchImpl: failingFetch,
    });

    // While AI request is in flight, player spends 2 turns inspecting spots
    inspectSpot('case01', 'c1_study_desk', state, store);
    inspectSpot('case01', 'c1_study_door', state, store);
    expect(state.time).toBe(20);

    rejectFetch(new Error('Network down'));
    const res = await pending;
    expect(res.ok).toBe(false);
    // Turns spent during flight MUST NOT be overwritten back to 22!
    expect(state.time).toBe(20);
  });

  it('encodes and decodes Vietnamese UTF-8 Save Codes cleanly for Messenger/Mobile transfer', () => {
    const store = createEmptyStore();
    const state = createFreshCaseState(CASES[0], 'normal', false);
    state.notes = 'Ghi chú tiếng Việt có dấu: Bác sĩ Julian Thorne lúc 22:15';
    store.saves.case01 = state;

    const code = encodeSaveCode(store);
    expect(code.startsWith('HSSM2:')).toBe(true);
    expect(code).not.toContain('apiKey');

    const decoded = decodeSaveCode(code);
    expect(decoded.ok).toBe(true);
    if (decoded.ok) {
      expect(decoded.store.saves.case01.notes).toBe(state.notes);
    }

    expect(decodeSaveCode('HSSM2:not_valid_base64!!!').ok).toBe(false);
    expect(decodeSaveCode('').ok).toBe(false);
  });
});
