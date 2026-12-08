import { getCaseById, getSuspectProfile } from '../data/cases';
import { evaluateAchievements } from '../engine/achievementEngine';
import { addCluesAndItems, addLogEntry } from '../engine/gameEngine';
import { applyPsychDelta, ensureSuspectPsychState, getPsychStageInfo } from '../engine/psychEngine';
import type {
  AchievementDef,
  AiConfig,
  AppStore,
  CaseDefinition,
  CaseSaveState,
  CaseSuspect,
  SuspectPsychProfile,
} from '../engine/types';

export interface AiParsedPayload {
  reply: string;
  emotion: string;
  stress_delta: number;
  psych_reason: string;
  discovered_context: string;
  unlock_clue_ids: string[];
}

export const ALLOWED_EMOTIONS = [
  'Điềm tĩnh',
  'Phòng thủ',
  'Căng thẳng',
  'Bực bội',
  'Lung lay',
  'Hoảng loạn',
  'Sụp đổ',
] as const;

export function isAiConfigured(config: AiConfig): boolean {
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

export function getActiveModelName(config: AiConfig): string {
  if (config.provider === 'gemini') {
    return config.geminiModel === '__custom__'
      ? config.geminiCustomModel.trim() || 'gemini-2.5-flash'
      : config.geminiModel;
  }
  return config.openaiModel.trim() || 'gpt-4o-mini';
}

export function getEffectiveAiTurnCost(config: AiConfig): 0 | 1 {
  if (config.psychDifficulty === 'hard') return 0;
  return config.turnCost === 1 ? 1 : 0;
}

/**
 * Vá lỗi #6 v1.4: Fallback JSON parser trả đúng `stress_delta` (không trả trường cũ `pressure`).
 */
export function extractAiJsonResponse(rawText: string): AiParsedPayload {
  const cleaned = (rawText || '').trim();
  const candidates: string[] = [cleaned];

  const fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch?.[1]) {
    candidates.unshift(fenceMatch[1].trim());
  }

  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace !== -1 && lastBrace > firstBrace) {
    candidates.push(cleaned.slice(firstBrace, lastBrace + 1));
  }

  for (const candidate of candidates) {
    try {
      const obj = JSON.parse(candidate) as Record<string, unknown>;
      if (obj && typeof obj === 'object' && typeof obj.reply === 'string') {
        const rawDelta =
          typeof obj.stress_delta === 'number' && Number.isFinite(obj.stress_delta)
            ? obj.stress_delta
            : 6;
        const clampedDelta = Math.max(-15, Math.min(50, Math.round(rawDelta)));
        const emotion =
          typeof obj.emotion === 'string' &&
          (ALLOWED_EMOTIONS as readonly string[]).includes(obj.emotion)
            ? obj.emotion
            : 'Phòng thủ';
        const unlockIds = Array.isArray(obj.unlock_clue_ids)
          ? obj.unlock_clue_ids.filter((id): id is string => typeof id === 'string')
          : [];

        return {
          reply: obj.reply.trim(),
          emotion,
          stress_delta: clampedDelta,
          psych_reason:
            typeof obj.psych_reason === 'string'
              ? obj.psych_reason.trim()
              : 'Phản ứng trước câu hỏi thẩm vấn',
          discovered_context:
            typeof obj.discovered_context === 'string' ? obj.discovered_context.trim() : '',
          unlock_clue_ids: unlockIds,
        };
      }
    } catch (err) {
      // Thử ứng viên JSON kế tiếp nếu đoạn hiện tại không hợp lệ
      void err;
    }
  }

  return {
    reply: cleaned || '...Đối tượng im lặng nhìn xuống mặt bàn, né tránh ánh mắt của bạn.',
    emotion: 'Phòng thủ',
    stress_delta: 6,
    psych_reason: 'Đối tượng giữ thế phòng vệ trước câu hỏi',
    discovered_context: '',
    unlock_clue_ids: [],
  };
}

export function getSuspectUnlockableClues(
  caseObj: CaseDefinition,
  suspect: CaseSuspect,
  state: CaseSaveState,
): string[] {
  const result = new Set<string>();
  for (const resp of Object.values(suspect.evidenceResponses)) {
    for (const cid of resp.unlockClues ?? []) {
      if (caseObj.clues[cid] && !state.clues.includes(cid)) {
        result.add(cid);
      }
    }
  }
  return [...result];
}

export function buildSuspectSystemPrompt(
  caseObj: CaseDefinition,
  suspect: CaseSuspect,
  profile: SuspectPsychProfile,
  state: CaseSaveState,
  candidateClueIds: string[],
): string {
  const stress = state.psychStress[suspect.id] ?? 0;
  const stage = getPsychStageInfo(stress, profile.threshold);
  const ownedClues = state.clues.map((id) => `- ${id}: ${caseObj.clues[id]?.title ?? id}`).join('\n');
  const candidateLines = candidateClueIds
    .map((id) => `- ${id}: ${caseObj.clues[id]?.title ?? id}`)
    .join('\n');

  return [
    `Bạn đang nhập vai nhân vật ${suspect.name} (${suspect.role}) trong vụ án "${caseObj.title}" (${caseObj.date}, bối cảnh London 1889–1890).`,
    `Giọng điệu: ${profile.voice}`,
    `Độ tuổi & tâm lý: ${profile.ageStage}`,
    `Bối cảnh nội tâm: ${profile.background}`,
    `Cơ chế phòng vệ: ${profile.defenseMechanism}`,
    `Sự thật nhân vật biết: ${profile.secret}`,
    `Trạng thái áp lực hiện tại: ${stress}/${profile.threshold} (${stage.pct}% — ${stage.label}).`,
    ownedClues ? `Manh mối thám tử đã biết:\n${ownedClues}` : 'Thám tử chưa có nhiều manh mối.',
    candidateLines
      ? `Các clue ID có thể mở khóa nếu thám tử xoáy trúng trọng tâm:\n${candidateLines}`
      : 'Không có clue ID ẩn nào cần mở khóa thêm.',
    'LUẬT NHẬP VAI:',
    '1. Trả lời bằng tiếng Việt cổ điển sắc sảo, tối đa 3–5 câu, có mô tả cử chỉ ngắn.',
    '2. Ở Tầng 1–2 giữ phòng vệ đúng nhân cách; Tầng 3 bắt đầu lộ sơ hở; nếu bị ép chạm 100% thì sụp đổ.',
    '3. CHỈ trả về JSON hợp lệ với đúng các trường: {"reply": string, "emotion": "Điềm tĩnh"|"Phòng thủ"|"Căng thẳng"|"Bực bội"|"Lung lay"|"Hoảng loạn"|"Sụp đổ", "stress_delta": number (-12..45), "psych_reason": string, "discovered_context": string, "unlock_clue_ids": string[]}.',
  ].join('\n');
}

/**
 * Vá lỗi #5 v1.4: Cô lập trạng thái đang gọi AI theo từng suspectId (không dùng cờ global duy nhất).
 */
export class AiInterrogationController {
  private readonly busyMap = new Map<string, boolean>();

  isBusy(caseId: string, suspectId: string): boolean {
    return this.busyMap.get(`${caseId}:${suspectId}`) === true;
  }

  async sendQuestion(params: {
    caseId: string;
    suspectId: string;
    question: string;
    attachedEvidenceId: string | null;
    state: CaseSaveState;
    store: AppStore;
    aiConfig: AiConfig;
    fetchImpl?: typeof fetch;
  }): Promise<{
    ok: boolean;
    error?: string;
    brokenNow?: boolean;
    unlockedAchievements: AchievementDef[];
  }> {
    const { caseId, suspectId, question, attachedEvidenceId, state, store, aiConfig } = params;
    const fetchFn = params.fetchImpl ?? globalThis.fetch;
    const busyKey = `${caseId}:${suspectId}`;

    if (this.busyMap.get(busyKey)) {
      return { ok: false, error: 'Đang chờ phản hồi của nhân vật này...', unlockedAchievements: [] };
    }

    const caseObj = getCaseById(caseId);
    const suspect = caseObj?.suspects[suspectId];
    const profile = getSuspectProfile(suspectId);

    if (!caseObj || !suspect || !profile) {
      return { ok: false, error: 'Không tìm thấy hồ sơ nghi phạm.', unlockedAchievements: [] };
    }
    if (!isAiConfigured(aiConfig)) {
      return { ok: false, error: 'Chưa cấu hình API Key AI.', unlockedAchievements: [] };
    }
    if (state.finished) {
      return { ok: false, error: 'Vụ án đã kết thúc.', unlockedAchievements: [] };
    }

    const trimmed = question.trim();
    if (!trimmed) {
      return { ok: false, error: 'Vui lòng nhập câu hỏi chất vấn.', unlockedAchievements: [] };
    }

    const turnCost = getEffectiveAiTurnCost(aiConfig);
    if (turnCost > 0 && state.time < turnCost) {
      return { ok: false, error: 'Hết lượt điều tra.', unlockedAchievements: [] };
    }

    ensureSuspectPsychState(state, suspectId);

    const attachedLabel = attachedEvidenceId
      ? (caseObj.items[attachedEvidenceId]?.name ?? caseObj.clues[attachedEvidenceId]?.title ?? null)
      : null;

    if (turnCost > 0) {
      state.time = Math.max(0, state.time - turnCost);
    }

    const pendingUserMsg = {
      role: 'user' as const,
      text: trimmed,
      attachedLabel,
    };
    state.aiChats[suspectId].push(pendingUserMsg);
    this.busyMap.set(busyKey, true);

    try {
      const candidateClues = getSuspectUnlockableClues(caseObj, suspect, state);
      const systemPrompt = buildSuspectSystemPrompt(caseObj, suspect, profile, state, candidateClues);
      const userPrompt = attachedLabel
        ? `[Đính kèm bằng chứng: ${attachedLabel}]\nCâu hỏi của thám tử: ${trimmed}`
        : trimmed;
      const history = state.aiChats[suspectId].slice(-10, -1);

      const rawText = await callAiProvider({
        aiConfig,
        systemPrompt,
        history,
        userMessage: userPrompt,
        fetchFn,
      });

      // Red-Team #3: Hủy ghi kết quả nếu vụ án đã kết thúc hoặc đã bị reset trong lúc chờ API
      const staleSave = store.saves[caseId] && store.saves[caseId] !== state;
      if (state.finished || staleSave) {
        return { ok: false, error: 'Vụ án đã kết thúc hoặc được làm mới trong lúc chờ AI.', unlockedAchievements: [] };
      }

      const parsed = extractAiJsonResponse(rawText);

      // Đồng bộ toán tâm lý khi có đính kèm bằng chứng
      let finalDelta = parsed.stress_delta;
      let finalReason = parsed.psych_reason;
      const unlockSet = new Set(parsed.unlock_clue_ids.filter((id) => candidateClues.includes(id)));

      if (attachedEvidenceId) {
        const canonicalResp = suspect.evidenceResponses[attachedEvidenceId];
        if (canonicalResp) {
          const canonicalStress = profile.evidenceStress[attachedEvidenceId] ?? 26;
          finalDelta = Math.max(finalDelta, canonicalStress);
          finalReason = `Đối chất bằng chứng "${attachedLabel ?? attachedEvidenceId}" — ${finalReason}`;
          for (const cid of canonicalResp.unlockClues ?? []) {
            unlockSet.add(cid);
          }
        } else {
          finalDelta = -profile.bluffRecovery;
          finalReason = `Đính kèm bằng chứng chưa liên quan "${attachedLabel ?? attachedEvidenceId}"`;
        }
      }

      if (parsed.discovered_context && !state.psychDiscovered[suspectId].includes(parsed.discovered_context)) {
        state.psychDiscovered[suspectId].push(parsed.discovered_context);
      }

      const outcome = applyPsychDelta(caseObj, suspectId, profile, state, finalDelta, finalReason);
      if (!state.psychBroken[suspectId]) {
        state.aiMood[suspectId] = parsed.emotion;
      }

      state.aiChats[suspectId].push({
        role: 'model',
        text: parsed.reply,
        emotion: state.psychBroken[suspectId] ? 'Sụp đổ' : parsed.emotion,
        stressDelta: outcome.appliedDelta,
        psychReason: finalReason,
      });

      addLogEntry(
        state,
        `HỎI CUNG AI • ${suspect.name.toUpperCase()}`,
        parsed.reply,
        outcome.brokenNow ? 'danger' : 'normal',
      );

      if (unlockSet.size > 0) {
        addCluesAndItems(caseObj, state, store, [...unlockSet], []);
      }

      if (outcome.brokenNow) {
        addLogEntry(
          state,
          'VỠ GIỚI HẠN TÂM LÝ',
          `${suspect.name} sụp đổ hoàn toàn và bộc lộ bí mật: ${profile.deepSecret.title}.`,
          'danger',
        );
      }

      store.achProgress.aiQuestions++;
      const unlockedAchievements = evaluateAchievements(store);
      return { ok: true, brokenNow: outcome.brokenNow, unlockedAchievements };
    } catch (err) {
      // Red-Team #3: Chỉ hoàn đúng số lượt đã trừ (không ghi đè state.time = prevTime) và chỉ pop đúng tin nhắn vừa gửi
      const staleSave = store.saves[caseId] && store.saves[caseId] !== state;
      if (!state.finished && !staleSave) {
        const list = state.aiChats[suspectId];
        if (list.length > 0 && list[list.length - 1] === pendingUserMsg) {
          list.pop();
        }
        if (turnCost > 0) {
          state.time = Math.min(caseObj.maxTime, state.time + turnCost);
        }
      }
      const msg = err instanceof Error ? err.message : 'Lỗi kết nối dịch vụ AI.';
      return { ok: false, error: msg, unlockedAchievements: [] };
    } finally {
      this.busyMap.delete(busyKey);
    }
  }
}

async function callAiProvider(params: {
  aiConfig: AiConfig;
  systemPrompt: string;
  history: { role: 'user' | 'model'; text: string }[];
  userMessage: string;
  fetchFn: typeof fetch;
}): Promise<string> {
  const { aiConfig, systemPrompt, history, userMessage, fetchFn } = params;
  const model = getActiveModelName(aiConfig);

  if (aiConfig.provider === 'gemini') {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const contents = [
      ...history.map((h) => ({
        role: h.role === 'user' ? 'user' : 'model',
        parts: [{ text: h.text }],
      })),
      { role: 'user', parts: [{ text: userMessage }] },
    ];

    const res = await fetchFn(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': aiConfig.apiKey.trim(),
      },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: {
          maxOutputTokens: 700,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      throw new Error(`Gemini API HTTP ${res.status}: ${detail.slice(0, 180)}`);
    }

    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) {
      throw new Error('Gemini API không trả về nội dung phản hồi.');
    }
    return text;
  }

  // OpenAI-compatible (OpenAI, OpenRouter, Groq, DeepSeek, Ollama)
  const messages = [
    { role: 'system', content: systemPrompt },
    ...history.map((h) => ({
      role: h.role === 'user' ? 'user' : 'assistant',
      content: h.text,
    })),
    { role: 'user', content: userMessage },
  ];

  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (aiConfig.apiKey.trim()) {
    headers.Authorization = `Bearer ${aiConfig.apiKey.trim()}`;
  }

  const sendOpenAi = async (useJsonFormat: boolean) =>
    fetchFn(aiConfig.openaiUrl.trim(), {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model,
        messages,
        max_tokens: 700,
        ...(useJsonFormat ? { response_format: { type: 'json_object' } } : {}),
      }),
    });

  let res = await sendOpenAi(true);
  if (res.status === 400) {
    res = await sendOpenAi(false);
  }
  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`AI API HTTP ${res.status}: ${detail.slice(0, 180)}`);
  }

  const data = (await res.json()) as {
    choices?: Array<{ message?: { content?: string } }>;
  };
  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error('Nhà cung cấp AI không trả về nội dung.');
  }
  return content;
}
