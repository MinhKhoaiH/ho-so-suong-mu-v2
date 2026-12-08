import { getCaseById, getSuspectProfile } from '../data/cases';
import { findMatchingDeduction } from '../data/deductions';
import { evaluateAchievements } from './achievementEngine';
import { applyPsychDelta, ensureSuspectPsychState } from './psychEngine';
import type {
  AccusationVerdict,
  AchievementDef,
  AiConfig,
  AppStore,
  CaseDefinition,
  CaseSaveState,
  DeductionRecipe,
  LogTone,
  PsychDifficulty,
  RankGrade,
} from './types';

const RANK_PRIORITY: Record<RankGrade, number> = {
  S: 5,
  A: 4,
  B: 3,
  C: 2,
  F: 1,
};

export function isAiConfigReady(config: AiConfig): boolean {
  if (config.provider === 'gemini') {
    return config.apiKey.trim().length > 0;
  }
  if (config.openaiPreset === 'ollama') {
    return config.openaiUrl.trim().length > 0 && config.openaiModel.trim().length > 0;
  }
  return (
    config.apiKey.trim().length > 0 &&
    config.openaiUrl.trim().length > 0 &&
    config.openaiModel.trim().length > 0
  );
}

export function createFreshCaseState(
  caseObj: CaseDefinition,
  psychDifficulty: PsychDifficulty = 'normal',
  aiReady = false,
): CaseSaveState {
  const aiChats: CaseSaveState['aiChats'] = {};
  const aiMood: CaseSaveState['aiMood'] = {};
  const psychStress: CaseSaveState['psychStress'] = {};
  const psychBroken: CaseSaveState['psychBroken'] = {};
  const psychDiscovered: CaseSaveState['psychDiscovered'] = {};
  const psychLastEvent: CaseSaveState['psychLastEvent'] = {};

  for (const sId of Object.keys(caseObj.suspects)) {
    aiChats[sId] = [];
    aiMood[sId] = 'Điềm tĩnh';
    psychStress[sId] = 0;
    psychBroken[sId] = false;
    psychDiscovered[sId] = [];
    psychLastEvent[sId] = null;
  }

  return {
    caseId: caseObj.id,
    time: caseObj.maxTime,
    sanity: caseObj.maxSanity,
    activeType: 'location',
    activeId: caseObj.defaultLocation,
    notebookTab: 'clues',
    interrogationTab: 'questions',
    mobileTab: 'main',
    inspectedSpots: [],
    askedQuestions: [],
    presentedPairs: [],
    clues: [],
    items: [],
    deductions: [],
    notes: '',
    usedHint: false,
    lockedHardMode: psychDifficulty === 'hard' && aiReady,
    finished: false,
    logs: [
      {
        tag: 'KHỞI ĐẦU',
        text: caseObj.startLog,
        tone: 'normal',
        turn: caseObj.maxTime,
        timestamp: Date.now(),
      },
    ],
    aiChats,
    aiMood,
    psychStress,
    psychBroken,
    psychDiscovered,
    psychLastEvent,
  };
}

export function addLogEntry(
  state: CaseSaveState,
  tag: string,
  text: string,
  tone: LogTone = 'normal',
): void {
  state.logs.unshift({
    tag,
    text,
    tone,
    turn: state.time,
    timestamp: Date.now(),
  });
  if (state.logs.length > 120) {
    state.logs.length = 120;
  }
}

export function addCluesAndItems(
  caseObj: CaseDefinition,
  state: CaseSaveState,
  store: AppStore,
  newClues: string[] = [],
  newItems: string[] = [],
): { addedClues: string[]; addedItems: string[] } {
  const addedClues: string[] = [];
  const addedItems: string[] = [];

  for (const cid of newClues) {
    if (caseObj.clues[cid] && !state.clues.includes(cid)) {
      state.clues.push(cid);
      addedClues.push(cid);
      store.achProgress.totalCluesEver++;
    }
  }

  for (const iid of newItems) {
    if (caseObj.items[iid] && !state.items.includes(iid)) {
      state.items.push(iid);
      addedItems.push(iid);
    }
  }

  if (addedClues.length > 0) {
    const names = addedClues.map((cid) => `"${caseObj.clues[cid].title}"`).join(', ');
    addLogEntry(state, 'MANH MỐI MỚI', `Đã ghi vào Sổ Tay: ${names}.`, 'clue');
  }

  if (addedItems.length > 0) {
    const names = addedItems.map((iid) => `"${caseObj.items[iid].name}"`).join(', ');
    addLogEntry(state, 'VẬT PHẨM', `Thu thập: ${names}.`, 'clue');
  }

  return { addedClues, addedItems };
}

export interface ActionResult {
  ok: boolean;
  reason?: string;
  sanityZero?: boolean;
  outOfTime?: boolean;
  brokenNow?: boolean;
  unlockedAchievements: AchievementDef[];
  addedClues?: string[];
  addedItems?: string[];
  deductionUnlocked?: DeductionRecipe;
}

export function inspectSpot(
  caseId: string,
  spotId: string,
  state: CaseSaveState,
  store: AppStore,
): ActionResult {
  const caseObj = getCaseById(caseId);
  if (!caseObj) return { ok: false, reason: 'Không tìm thấy vụ án.', unlockedAchievements: [] };
  if (state.finished) return { ok: false, reason: 'Vụ án đã kết thúc.', unlockedAchievements: [] };

  const location = caseObj.locations[state.activeId];
  const spot = location?.spots.find((s) => s.id === spotId);
  if (!spot) return { ok: false, reason: 'Không tìm thấy điểm khám.', unlockedAchievements: [] };

  const alreadyInspected = state.inspectedSpots.includes(spotId);
  if (alreadyInspected) {
    const protectedHit =
      spot.reducedSanityWithItem && state.items.includes(spot.reducedSanityWithItem.itemId);
    const reviewText = spot.reducedSanityWithItem
      ? protectedHit
        ? (spot.resultTextWithItem ?? '')
        : (spot.resultTextNoItem ?? '')
      : (spot.resultText ?? '');
    addLogEntry(state, 'XEM LẠI', reviewText, 'normal');
    return { ok: true, unlockedAchievements: [] };
  }

  if (state.time < spot.costTime) {
    return {
      ok: false,
      reason: 'Hết lượt điều tra — hãy chuyển sang Bảng Kết Tội để chốt án.',
      outOfTime: true,
      unlockedAchievements: [],
    };
  }

  state.time = Math.max(0, state.time - spot.costTime);
  state.inspectedSpots.push(spotId);

  let sanityLoss = spot.costSanity;
  let text = spot.resultText ?? '';

  if (spot.reducedSanityWithItem) {
    const hasProtection = state.items.includes(spot.reducedSanityWithItem.itemId);
    if (hasProtection) {
      sanityLoss = spot.reducedSanityWithItem.newCost;
      text = spot.resultTextWithItem ?? text;
    } else {
      text = spot.resultTextNoItem ?? text;
    }
  }

  if (sanityLoss > 0) {
    state.sanity = Math.max(0, state.sanity - sanityLoss);
  }

  addLogEntry(
    state,
    sanityLoss >= 15 ? 'CHẤN ĐỘNG TÂM LÝ' : 'KHÁM HIỆN TRƯỜNG',
    text,
    sanityLoss >= 15 ? 'danger' : sanityLoss > 0 ? 'warning' : 'normal',
  );

  const { addedClues, addedItems } = addCluesAndItems(
    caseObj,
    state,
    store,
    spot.unlockClues,
    spot.unlockItems,
  );

  let sanityZero = false;
  if (state.sanity <= 0) {
    state.finished = true;
    sanityZero = true;
    addLogEntry(
      state,
      'SỤP ĐỔ LÝ TRÍ',
      `Lý trí cạn kiệt! Gợi ý cho lượt sau: ${caseObj.sanityFailTip}`,
      'danger',
    );
  }

  const unlockedAchievements = evaluateAchievements(store);
  return {
    ok: true,
    sanityZero,
    outOfTime: state.time <= 0,
    addedClues,
    addedItems,
    unlockedAchievements,
  };
}

export function askQuestion(
  caseId: string,
  suspectId: string,
  questionId: string,
  state: CaseSaveState,
  store: AppStore,
): ActionResult {
  const caseObj = getCaseById(caseId);
  const suspect = caseObj?.suspects[suspectId];
  const profile = getSuspectProfile(suspectId);
  const question = suspect?.questions.find((q) => q.id === questionId);

  if (!caseObj || !suspect || !profile || !question) {
    return { ok: false, reason: 'Không tìm thấy câu hỏi thẩm vấn.', unlockedAchievements: [] };
  }
  if (state.finished) {
    return { ok: false, reason: 'Vụ án đã kết thúc.', unlockedAchievements: [] };
  }

  ensureSuspectPsychState(state, suspectId);
  const firstTime = !state.askedQuestions.includes(questionId);
  if (firstTime) {
    state.askedQuestions.push(questionId);
  }

  addLogEntry(state, `HỎI ${suspect.name.toUpperCase()}`, question.answer, 'normal');

  let brokenNow = false;
  if (firstTime && !state.psychBroken[suspectId]) {
    const outcome = applyPsychDelta(
      caseObj,
      suspectId,
      profile,
      state,
      profile.questionStress,
      `Khai thác lời khai nền: "${question.label}"`,
    );
    brokenNow = outcome.brokenNow;
    if (brokenNow) {
      addLogEntry(
        state,
        'VỠ GIỚI HẠN TÂM LÝ',
        `${suspect.name} sụp đổ hoàn toàn và bộc lộ bí mật: ${profile.deepSecret.title}.`,
        'danger',
      );
    }
  }

  const unlockedAchievements = evaluateAchievements(store);
  return { ok: true, brokenNow, unlockedAchievements };
}

export function presentEvidence(
  caseId: string,
  suspectId: string,
  evidenceId: string,
  state: CaseSaveState,
  store: AppStore,
): ActionResult {
  const caseObj = getCaseById(caseId);
  const suspect = caseObj?.suspects[suspectId];
  const profile = getSuspectProfile(suspectId);

  if (!caseObj || !suspect || !profile) {
    return { ok: false, reason: 'Không tìm thấy nghi phạm.', unlockedAchievements: [] };
  }
  if (state.finished) {
    return { ok: false, reason: 'Vụ án đã kết thúc.', unlockedAchievements: [] };
  }

  const hasEvidence = state.clues.includes(evidenceId) || state.items.includes(evidenceId);
  if (!hasEvidence) {
    return { ok: false, reason: 'Bạn chưa sở hữu bằng chứng này.', unlockedAchievements: [] };
  }

  ensureSuspectPsychState(state, suspectId);

  const pairKey = `${suspectId}:${evidenceId}`;
  const isNewPair = !state.presentedPairs.includes(pairKey);

  if (isNewPair) {
    if (state.time < 1) {
      return {
        ok: false,
        reason: 'Đã hết lượt — hãy chốt án ngay tại Bảng Kết Tội.',
        outOfTime: true,
        unlockedAchievements: [],
      };
    }
    state.time = Math.max(0, state.time - 1);
    state.presentedPairs.push(pairKey);
  }

  const evTitle = caseObj.items[evidenceId]?.name ?? caseObj.clues[evidenceId]?.title ?? evidenceId;
  const response = suspect.evidenceResponses[evidenceId];
  let brokenNow = false;
  let addedClues: string[] = [];

  if (response) {
    addLogEntry(state, `ĐỐI CHẤT • ${evTitle}`, response.text, 'clue');
    const added = addCluesAndItems(caseObj, state, store, response.unlockClues ?? [], []);
    addedClues = added.addedClues;

    if (isNewPair && !state.psychBroken[suspectId]) {
      const stressGain = profile.evidenceStress[evidenceId] ?? 26;
      const outcome = applyPsychDelta(
        caseObj,
        suspectId,
        profile,
        state,
        stressGain,
        `Trình bằng chứng chí mạng "${evTitle}"`,
      );
      brokenNow = outcome.brokenNow;
      if (brokenNow) {
        addLogEntry(
          state,
          'VỠ GIỚI HẠN TÂM LÝ',
          `${suspect.name} sụp đổ hoàn toàn và bộc lộ bí mật: ${profile.deepSecret.title}.`,
          'danger',
        );
      }
    }
  } else {
    addLogEntry(
      state,
      `ĐỐI CHẤT • ${evTitle}`,
      `${suspect.name} nhún vai bình thản: "Thứ này chẳng dính dáng gì tới tôi cả, thám tử đừng phí thời gian."`,
      'warning',
    );
    if (isNewPair && !state.psychBroken[suspectId]) {
      applyPsychDelta(
        caseObj,
        suspectId,
        profile,
        state,
        -profile.bluffRecovery,
        `Trình nhầm bằng chứng "${evTitle}" — đối tượng lấy lại bình tĩnh`,
      );
    }
  }

  const unlockedAchievements = evaluateAchievements(store);
  return {
    ok: true,
    brokenNow,
    outOfTime: state.time <= 0,
    addedClues,
    unlockedAchievements,
  };
}

/**
 * Bảng Ghép Suy Luận (0 lượt): ghép 2 manh mối mâu thuẫn để rút ra Thẻ Suy Diễn.
 */
export function attemptDeduction(
  caseId: string,
  clueA: string,
  clueB: string,
  state: CaseSaveState,
  store: AppStore,
): ActionResult {
  if (state.finished) {
    return { ok: false, reason: 'Vụ án đã kết thúc.', unlockedAchievements: [] };
  }
  if (!state.clues.includes(clueA) || !state.clues.includes(clueB)) {
    return { ok: false, reason: 'Cần có đủ cả 2 manh mối trong Sổ Tay.', unlockedAchievements: [] };
  }

  const recipe = findMatchingDeduction(caseId, clueA, clueB);
  if (!recipe) {
    return {
      ok: false,
      reason: 'Hai manh mối này chưa tạo thành mắt xích mâu thuẫn trực tiếp. Hãy thử cặp khác.',
      unlockedAchievements: [],
    };
  }

  if (state.deductions.includes(recipe.id)) {
    return {
      ok: false,
      reason: 'Kết luận suy diễn này đã được mở khóa trong Bảng Suy Luận.',
      unlockedAchievements: [],
    };
  }

  state.deductions.push(recipe.id);
  store.achProgress.deductionsCompleted++;
  addLogEntry(state, 'SUY DIỄN MỚI', `${recipe.title}: ${recipe.conclusion}`, 'deduction');
  const unlockedAchievements = evaluateAchievements(store);

  return {
    ok: true,
    deductionUnlocked: recipe,
    unlockedAchievements,
  };
}

export function useHint(
  caseId: string,
  state: CaseSaveState,
  store: AppStore,
): { ok: boolean; hintText?: string; reason?: string; unlockedAchievements: AchievementDef[] } {
  const caseObj = getCaseById(caseId);
  if (!caseObj) return { ok: false, reason: 'Không tìm thấy vụ án.', unlockedAchievements: [] };
  if (state.finished) return { ok: false, reason: 'Vụ án đã kết thúc.', unlockedAchievements: [] };
  if (state.time < 2) {
    return { ok: false, reason: 'Cần ít nhất 2 lượt để dùng Suy luận gợi ý.', unlockedAchievements: [] };
  }

  state.time = Math.max(0, state.time - 2);
  state.usedHint = true;

  const nextHint = caseObj.hints.find((h) => !state.clues.includes(h.missingClue));
  const hintText =
    nextHint?.text ??
    'Bạn đã nắm đủ manh mối trọng tâm! Hãy rà lại Trục Thời Gian, Bảng Suy Luận và chốt án tại Bảng Kết Tội.';

  addLogEntry(state, 'GỢI Ý (-2 LƯỢT)', hintText, 'warning');
  const unlockedAchievements = evaluateAchievements(store);
  return { ok: true, hintText, unlockedAchievements };
}

/**
 * Vá lỗi #3 v1.4: Xóa thoại AI chỉ xóa lịch sử chat, tuyệt đối không làm lệch aiMood so với psychStress/psychBroken.
 */
export function clearSuspectAiChat(state: CaseSaveState, suspectId: string): void {
  ensureSuspectPsychState(state, suspectId);
  state.aiChats[suspectId] = [];
}

/**
 * Vá lỗi #4 v1.4 & Red-Team #5: Nếu người chơi hạ độ khó khỏi 'hard' hoặc tắt AI,
 * vô hiệu hóa cờ lockedHardMode trên MỌI vụ án chưa kết thúc trong store.
 */
export function notifyPsychModeChanged(
  store: AppStore,
  newMode: PsychDifficulty,
  aiReady: boolean,
): void {
  if (newMode === 'hard' && aiReady) return;
  for (const save of Object.values(store.saves)) {
    if (!save.finished) {
      save.lockedHardMode = false;
    }
  }
}

export function gradeAccusation(
  correctCount: number,
  sanity: number,
  timeLeft: number,
): { grade: RankGrade; rankLabel: string; solved: boolean; isS: boolean } {
  if (correctCount === 3) {
    const isS = sanity >= 75 && timeLeft >= 4;
    return {
      grade: isS ? 'S' : 'A',
      rankLabel: isS ? 'Hạng S — Thám Tử Huyền Thoại' : 'Hạng A — Phá Án Xuất Sắc',
      solved: true,
      isS,
    };
  }
  if (correctCount === 2) {
    return { grade: 'B', rankLabel: 'Hạng B — Suýt Chạm Sự Thật', solved: false, isS: false };
  }
  if (correctCount === 1) {
    return { grade: 'C', rankLabel: 'Hạng C — Phán Đoán Mờ Nhạt', solved: false, isS: false };
  }
  return { grade: 'F', rankLabel: 'Hạng F — Lạc Lối Trong Sương Mù', solved: false, isS: false };
}

export function submitAccusation(
  caseId: string,
  selection: { culprit: string; mechanism: string; motive: string },
  state: CaseSaveState,
  store: AppStore,
  aiConfig: AiConfig,
): AccusationVerdict | null {
  const caseObj = getCaseById(caseId);
  if (!caseObj) return null;

  const ans = caseObj.accusation.answer;
  const culpritOk = selection.culprit === ans.culprit;
  const mechanismOk = selection.mechanism === ans.mechanism;
  const motiveOk = selection.motive === ans.motive;
  const correctCount = Number(culpritOk) + Number(mechanismOk) + Number(motiveOk);

  const { grade, rankLabel, solved, isS } = gradeAccusation(correctCount, state.sanity, state.time);

  state.finished = true;
  state.lastAccusation = {
    culprit: selection.culprit,
    mechanism: selection.mechanism,
    motive: selection.motive,
    grade,
    correctCount,
  };

  addLogEntry(
    state,
    solved ? `PHÁ ÁN • HẠNG ${grade}` : `KẾT ÁN • HẠNG ${grade}`,
    `${rankLabel} (${correctCount}/3 yếu tố chính xác).`,
    solved ? 'success' : 'danger',
  );

  const suspectIds = Object.keys(caseObj.suspects);
  const brokenCount = suspectIds.filter((sId) => Boolean(state.psychBroken[sId])).length;
  const totalClues = Object.keys(caseObj.clues).length;

  const prev = store.records[caseId];
  const prevScore = prev ? RANK_PRIORITY[prev.grade] : 0;
  const curScore = RANK_PRIORITY[grade];

  if (!prev || curScore > prevScore || (curScore === prevScore && state.time >= prev.bestTimeLeft)) {
    store.records[caseId] = {
      solved: solved || Boolean(prev?.solved),
      grade: curScore >= prevScore ? grade : prev.grade,
      rankLabel: curScore >= prevScore ? rankLabel : prev.rankLabel,
      isS: isS || Boolean(prev?.isS),
      bestTimeLeft: prev ? Math.max(prev.bestTimeLeft, state.time) : state.time,
      bestSanity: prev ? Math.max(prev.bestSanity, state.sanity) : state.sanity,
      cluesFound: prev ? Math.max(prev.cluesFound, state.clues.length) : state.clues.length,
      totalClues,
      brokenCount: prev ? Math.max(prev.brokenCount, brokenCount) : brokenCount,
      totalSuspects: suspectIds.length,
      deductionsFound: prev ? Math.max(prev.deductionsFound, state.deductions.length) : state.deductions.length,
    };
  } else {
    prev.cluesFound = Math.max(prev.cluesFound, state.clues.length);
    prev.brokenCount = Math.max(prev.brokenCount, brokenCount);
    prev.deductionsFound = Math.max(prev.deductionsFound, state.deductions.length);
  }

  if (solved) {
    if (!state.usedHint) store.achProgress.solvedNoHint++;
    if (state.sanity >= 90) store.achProgress.solvedHighSanity++;
    if (state.time >= 8) store.achProgress.solvedFast++;
    // Fix #4 & Red-Team #5: Yêu cầu lockedHardMode === true xuyên suốt vụ án + đang ở hard + AI hợp lệ (kể cả Ollama) + >= 1 bí mật
    if (
      state.lockedHardMode &&
      aiConfig.psychDifficulty === 'hard' &&
      isAiConfigReady(aiConfig) &&
      brokenCount >= 1
    ) {
      store.achProgress.solvedHardAiWithSecret++;
    }
  }

  const newlyUnlockedAchievements = evaluateAchievements(store);

  return {
    grade,
    rankLabel,
    solved,
    isS,
    correctCount,
    culpritOk,
    mechanismOk,
    motiveOk,
    newlyUnlockedAchievements,
  };
}
