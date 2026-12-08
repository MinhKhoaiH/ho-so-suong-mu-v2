import { ACHIEVEMENTS } from '../data/achievements';
import { CASES, SUSPECT_PROFILES } from '../data/cases';
import type { AchievementDef, AchievementProgress, AppStore } from './types';

export function createEmptyAchievementProgress(): AchievementProgress {
  return {
    unlockedSecrets: [],
    brokenCulprits: [],
    allCluesCases: [],
    allSecretsCases: [],
    totalCluesEver: 0,
    aiQuestions: 0,
    solvedNoHint: 0,
    solvedHighSanity: 0,
    solvedFast: 0,
    solvedHardAiWithSecret: 0,
    deductionsCompleted: 0,
  };
}

function pushUnique(list: string[], value: string): void {
  if (value && !list.includes(value)) {
    list.push(value);
  }
}

export function syncProgressFromStore(store: AppStore): void {
  const p = store.achProgress;

  for (const c of CASES) {
    const save = store.saves[c.id];
    const rec = store.records[c.id];
    const totalClues = Object.keys(c.clues).length;
    const suspectIds = Object.keys(c.suspects);

    if (save) {
      if (save.clues.length > 0) {
        p.totalCluesEver = Math.max(p.totalCluesEver, save.clues.length);
      }

      if (save.deductions.length > 0) {
        p.deductionsCompleted = Math.max(p.deductionsCompleted, save.deductions.length);
      }

      let brokenInCase = 0;
      for (const sId of suspectIds) {
        const prof = SUSPECT_PROFILES[sId];
        if (!prof) continue;
        const secretId = prof.deepSecret.clueId;
        if (save.psychBroken[sId] || save.clues.includes(secretId)) {
          brokenInCase++;
          pushUnique(p.unlockedSecrets, secretId);
          if (prof.isCulprit) {
            pushUnique(p.brokenCulprits, sId);
          }
        }
      }

      if (save.clues.length >= totalClues) {
        pushUnique(p.allCluesCases, c.id);
      }
      if (brokenInCase >= suspectIds.length && suspectIds.length > 0) {
        pushUnique(p.allSecretsCases, c.id);
      }
    }

    if (rec) {
      if (rec.cluesFound >= totalClues) {
        pushUnique(p.allCluesCases, c.id);
      }
      if (rec.brokenCount >= suspectIds.length && suspectIds.length > 0) {
        pushUnique(p.allSecretsCases, c.id);
      }
      if (rec.solved && rec.bestSanity >= 90 && p.solvedHighSanity < 1) {
        p.solvedHighSanity = 1;
      }
      if (rec.solved && rec.bestTimeLeft >= 8 && p.solvedFast < 1) {
        p.solvedFast = 1;
      }
    }
  }
}

export function evaluateAchievements(store: AppStore, now = Date.now()): AchievementDef[] {
  syncProgressFromStore(store);
  const newlyUnlocked: AchievementDef[] = [];

  for (const ach of ACHIEVEMENTS) {
    if (store.achievements[ach.id]) continue;
    const prog = ach.getProgress(store.achProgress, store, CASES);
    if (prog.cur >= prog.max) {
      store.achievements[ach.id] = { unlockedAt: now };
      newlyUnlocked.push(ach);
    }
  }

  return newlyUnlocked;
}
