import type {
  CaseDefinition,
  CaseSaveState,
  PsychDifficulty,
  PsychStageInfo,
  SuspectPsychProfile,
} from './types';

export interface PsychModeMeta {
  id: PsychDifficulty;
  shortLabel: string;
  title: string;
  desc: string;
}

export const PSYCH_MODE_META: Record<PsychDifficulty, PsychModeMeta> = {
  simple: {
    id: 'simple',
    shortLabel: 'Đơn giản',
    title: 'Đơn giản (Hiện gợi ý tử huyệt)',
    desc: 'Hiển thị đầy đủ Lứa tuổi, Bối cảnh, Cơ chế phòng vệ, Thanh Giới hạn tâm lý và Gợi ý tử huyệt.',
  },
  normal: {
    id: 'normal',
    shortLabel: 'Bình thường',
    title: 'Bình thường (Chuẩn trinh thám)',
    desc: 'Hiển thị Lứa tuổi, Bối cảnh, Cơ chế phòng vệ & Thanh Giới hạn tâm lý, nhưng ẩn Tử huyệt để bạn tự suy luận.',
  },
  hard: {
    id: 'hard',
    shortLabel: 'Khó (AI)',
    title: 'Khó (AI • Hỏi vô hạn)',
    desc: 'Giữ xuyên suốt vụ án để mở thành tựu Thẩm Vấn Mù. Ẩn Bối cảnh & Phòng vệ cho đến khi bạn khai thác được qua đối chất/AI (0 lượt).',
  },
};

export function getPsychStageInfo(stress: number, threshold: number): PsychStageInfo {
  const safeThreshold = Math.max(1, threshold);
  const clamped = Math.max(0, Math.min(safeThreshold, Math.round(stress)));
  const pct = Math.min(100, Math.round((clamped / safeThreshold) * 100));

  if (pct >= 100) {
    return { stage: 4, pct: 100, label: 'Tầng 4: Vỡ giới hạn', tone: 'broken' };
  }
  if (pct >= 70) {
    return { stage: 3, pct, label: 'Tầng 3: Nứt vỡ nhận thức', tone: 'cracking' };
  }
  if (pct >= 35) {
    return { stage: 2, pct, label: 'Tầng 2: Dao động phòng thủ', tone: 'shaken' };
  }
  return { stage: 1, pct, label: 'Tầng 1: Mặt nạ xã giao', tone: 'stable' };
}

export function ensureSuspectPsychState(state: CaseSaveState, suspectId: string): void {
  if (typeof state.psychStress[suspectId] !== 'number') {
    state.psychStress[suspectId] = 0;
  }
  if (typeof state.psychBroken[suspectId] !== 'boolean') {
    state.psychBroken[suspectId] = false;
  }
  if (!Array.isArray(state.psychDiscovered[suspectId])) {
    state.psychDiscovered[suspectId] = [];
  }
  if (!(suspectId in state.psychLastEvent)) {
    state.psychLastEvent[suspectId] = null;
  }
  if (!state.aiMood[suspectId]) {
    state.aiMood[suspectId] = state.psychBroken[suspectId] ? 'Sụp đổ' : 'Điềm tĩnh';
  }
  if (!Array.isArray(state.aiChats[suspectId])) {
    state.aiChats[suspectId] = [];
  }
}

export interface PsychDeltaOutcome {
  appliedDelta: number;
  newStress: number;
  threshold: number;
  brokenNow: boolean;
  unlockedSecretClueId: string | null;
  stageInfo: PsychStageInfo;
}

export function applyPsychDelta(
  caseObj: CaseDefinition,
  suspectId: string,
  profile: SuspectPsychProfile,
  state: CaseSaveState,
  delta: number,
  reason: string,
): PsychDeltaOutcome {
  ensureSuspectPsychState(state, suspectId);

  const threshold = Math.max(1, profile.threshold);
  const alreadyBroken = state.psychBroken[suspectId];

  if (alreadyBroken) {
    const stageInfo = getPsychStageInfo(threshold, threshold);
    state.psychStress[suspectId] = threshold;
    state.aiMood[suspectId] = 'Sụp đổ';
    return {
      appliedDelta: 0,
      newStress: threshold,
      threshold,
      brokenNow: false,
      unlockedSecretClueId: null,
      stageInfo,
    };
  }

  const prev = state.psychStress[suspectId] ?? 0;
  const next = Math.max(0, Math.min(threshold, Math.round(prev + delta)));
  const appliedDelta = next - prev;
  state.psychStress[suspectId] = next;

  const stageInfo = getPsychStageInfo(next, threshold);
  let brokenNow = false;
  let unlockedSecretClueId: string | null = null;

  if (stageInfo.pct >= 30 && !state.psychDiscovered[suspectId].includes('__bg__')) {
    state.psychDiscovered[suspectId].push('__bg__');
  }
  if (stageInfo.pct >= 60 && !state.psychDiscovered[suspectId].includes('__def__')) {
    state.psychDiscovered[suspectId].push('__def__');
  }

  if (next >= threshold) {
    brokenNow = true;
    state.psychBroken[suspectId] = true;
    state.aiMood[suspectId] = 'Sụp đổ';
    const secretId = profile.deepSecret.clueId;
    if (secretId && caseObj.clues[secretId] && !state.clues.includes(secretId)) {
      state.clues.push(secretId);
      unlockedSecretClueId = secretId;
    }
  } else if (stageInfo.stage === 3) {
    state.aiMood[suspectId] = 'Hoảng loạn';
  } else if (stageInfo.stage === 2) {
    state.aiMood[suspectId] = 'Căng thẳng';
  } else {
    state.aiMood[suspectId] = 'Điềm tĩnh';
  }

  state.psychLastEvent[suspectId] = {
    delta: appliedDelta,
    reason,
    brokenNow,
  };

  return {
    appliedDelta,
    newStress: next,
    threshold,
    brokenNow,
    unlockedSecretClueId,
    stageInfo,
  };
}

export function isHardModeBackgroundRevealed(
  state: CaseSaveState,
  suspectId: string,
  profile: SuspectPsychProfile,
): boolean {
  const discovered = state.psychDiscovered[suspectId] ?? [];
  const pct = getPsychStageInfo(state.psychStress[suspectId] ?? 0, profile.threshold).pct;
  return pct >= 30 || discovered.includes('__bg__') || discovered.some((d) => !d.startsWith('__'));
}

export function isHardModeDefenseRevealed(
  state: CaseSaveState,
  suspectId: string,
  profile: SuspectPsychProfile,
): boolean {
  const discovered = state.psychDiscovered[suspectId] ?? [];
  const pct = getPsychStageInfo(state.psychStress[suspectId] ?? 0, profile.threshold).pct;
  return pct >= 60 || discovered.includes('__def__') || Boolean(state.psychBroken[suspectId]);
}
