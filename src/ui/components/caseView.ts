import { ACHIEVEMENTS } from '../../data/achievements';
import {
  ARTWORK,
  getLocationArtwork,
  getSuspectPortrait,
  type ArtworkKey,
} from '../../data/artwork';
import { getSuspectProfile } from '../../data/cases';
import { getDeductionsForCase } from '../../data/deductions';
import { getTimelineCountForCase, getUnlockedTimelineForCase } from '../../data/timeline';
import {
  getPsychStageInfo,
  isHardModeBackgroundRevealed,
  isHardModeDefenseRevealed,
  PSYCH_MODE_META,
} from '../../engine/psychEngine';
import type {
  AiConfig,
  AppStore,
  CaseDefinition,
  CaseSaveState,
  InterrogationTab,
  NotebookTab,
} from '../../engine/types';
import { getEffectiveAiTurnCost, isAiConfigured } from '../../services/aiService';
import { escapeHtml, getInitials } from '../helpers';
import { iconSvg } from '../icons';

export interface CaseRenderContext {
  caseObj: CaseDefinition;
  state: CaseSaveState;
  store: AppStore;
  aiConfig: AiConfig;
  selectedEvidenceId: string | null;
  deductionSelection: string[];
  aiBusyForActiveSuspect: boolean;
  aiError: string | null;
  deductionFeedback: { type: 'ok' | 'err'; text: string } | null;
  ambienceActive: boolean;
  fracturedNow: boolean;
}

export function renderCaseMarkup(ctx: CaseRenderContext): string {
  const { caseObj, state, store, aiConfig, ambienceActive } = ctx;
  const totalClues = Object.keys(caseObj.clues).length;
  const timePct = Math.round((state.time / Math.max(1, caseObj.maxTime)) * 100);
  const sanityPct = Math.round((state.sanity / Math.max(1, caseObj.maxSanity)) * 100);
  const sanityClass = state.sanity > 60 ? 'emerald' : state.sanity > 30 ? 'warning' : 'crimson';
  const timeClass = state.time > 6 ? 'brass' : state.time > 3 ? 'warning' : 'crimson';
  const aiReady = isAiConfigured(aiConfig);
  const achCount = Object.keys(store.achievements).length;

  const statusText = state.finished
    ? state.lastAccusation
      ? `Đã chốt • Hạng ${state.lastAccusation.grade}`
      : 'Đã kết thúc'
    : state.time <= 0
      ? 'Hết lượt — Chốt án'
      : 'Đang điều tra';

  const locationsHtml = Object.values(caseObj.locations)
    .map((loc) => {
      const doneSpots = loc.spots.filter((s) => state.inspectedSpots.includes(s.id)).length;
      const active = state.activeType === 'location' && state.activeId === loc.id;
      return `
        <button type="button" class="nav-item ${active ? 'active' : ''}" data-action="select-location" data-id="${loc.id}">
          <div class="ledger-icon" style="width:32px;height:32px">${iconSvg('mapPin', 'icon-sm')}</div>
          <div class="nav-item-main">
            <div class="nav-item-title">${escapeHtml(loc.name)}</div>
            <div class="nav-item-sub">${escapeHtml(loc.subtitle)}</div>
          </div>
          <span class="pill tabular ${doneSpots === loc.spots.length ? 'pill-emerald' : ''}">${doneSpots}/${loc.spots.length}</span>
        </button>
      `;
    })
    .join('');

  const suspectsHtml = Object.values(caseObj.suspects)
    .map((s) => {
      const prof = getSuspectProfile(s.id);
      const stress = state.psychStress[s.id] ?? 0;
      const stage = getPsychStageInfo(stress, prof?.threshold ?? 100);
      const broken = Boolean(state.psychBroken[s.id]);
      const active = state.activeType === 'suspect' && state.activeId === s.id;
      const shortName = s.name.replace(/\s*\([^)]*tuổi\)\s*/i, '').trim();
      const portraitSrc = getSuspectPortrait(s.id);
      const avatarHtml = portraitSrc
        ? `<img class="suspect-avatar ${broken ? 'broken' : ''}" src="${portraitSrc}" alt="${escapeHtml(shortName)}" decoding="sync" />`
        : `<div class="monogram ${broken ? 'broken' : ''}">${escapeHtml(getInitials(s.name))}</div>`;
      return `
        <button type="button" class="nav-item ${active ? 'active' : ''}" data-action="select-suspect" data-id="${s.id}">
          ${avatarHtml}
          <div class="nav-item-main">
            <div class="nav-item-title">${escapeHtml(shortName)}</div>
            <div class="nav-item-sub">${escapeHtml(s.role)}</div>
          </div>
          <span class="pill tabular ${broken ? 'pill-crimson' : stage.stage >= 3 ? 'pill-occult' : ''}">
            ${broken ? 'Vỡ 100%' : `${stage.pct}%`}
          </span>
        </button>
      `;
    })
    .join('');

  const rec = store.records[caseObj.id];
  const bestRecHtml = rec
    ? `<div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);font-size:12px;color:var(--ink-muted)">
        Kỷ lục: <strong style="color:var(--ink)">${escapeHtml(rec.rankLabel)}</strong> • Còn ${rec.bestTimeLeft} lượt • Lý trí ${rec.bestSanity}
      </div>`
    : '';

  return `
    <div id="view-case" style="display:flex;flex-direction:column;gap:14px">
      <header class="case-topbar">
        <div class="case-topbar-left">
          <button type="button" class="btn btn-sm" data-action="back-hub">
            ${iconSvg('arrowLeft', 'icon-sm')}
            <span>Hồ sơ</span>
          </button>
          <div class="case-heading-wrap">
            <h1 class="case-title">${escapeHtml(caseObj.title)}</h1>
            <div class="case-meta-line">
              <span class="pill pill-brass">${escapeHtml(caseObj.code)}</span>
              <span class="pill">${escapeHtml(caseObj.date)}</span>
              <span class="pill ${state.finished ? 'pill-emerald' : state.time <= 3 ? 'pill-crimson' : ''}">${escapeHtml(statusText)}</span>
            </div>
          </div>
        </div>

        <div class="case-topbar-right">
          <div class="gauge-box" aria-label="Số lượt điều tra còn lại">
            <div class="gauge-head">
              <span class="gauge-label">${iconSvg('clock', 'icon-sm')} Lượt</span>
              <strong class="tabular">${state.time} / ${caseObj.maxTime}</strong>
            </div>
            <div class="gauge-track"><div class="gauge-fill ${timeClass}" style="width:${timePct}%"></div></div>
          </div>

          <div class="gauge-box" aria-label="Chỉ số Lý trí">
            <div class="gauge-head">
              <span class="gauge-label">${iconSvg('eye', 'icon-sm')} Lý trí</span>
              <strong class="tabular">${state.sanity} / ${caseObj.maxSanity}</strong>
            </div>
            <div class="gauge-track"><div class="gauge-fill ${sanityClass}" style="width:${sanityPct}%"></div></div>
          </div>

          <select id="case-psych-select" class="field-select" style="width:auto;min-height:36px" aria-label="Độ khó tâm lý">
            <option value="simple" ${aiConfig.psychDifficulty === 'simple' ? 'selected' : ''}>Tâm lý: Đơn giản</option>
            <option value="normal" ${aiConfig.psychDifficulty === 'normal' ? 'selected' : ''}>Tâm lý: Bình thường</option>
            <option value="hard" ${aiConfig.psychDifficulty === 'hard' ? 'selected' : ''}>Tâm lý: Khó (AI)</option>
          </select>

          <button type="button" class="btn btn-sm" data-action="toggle-theme" title="Chuyển Dark / Light (Alt+T)">
            ${iconSvg(store.theme === 'dark' ? 'sun' : 'moon', 'icon-sm')}
          </button>
          <button type="button" class="btn btn-sm" data-action="toggle-sound" title="Bật / Tắt âm thanh">
            ${iconSvg(store.soundEnabled ? 'volumeOn' : 'volumeOff', 'icon-sm')}
          </button>
          <button type="button" class="btn btn-sm" data-action="toggle-ambience" title="${ambienceActive ? 'Tắt mưa nền' : 'Bật mưa đêm'}">
            ${iconSvg('rain', 'icon-sm')}
          </button>
          <button type="button" class="btn btn-sm" data-action="open-achievements" title="Thành tựu">
            ${iconSvg('trophy', 'icon-sm')}
            <span class="tabular">${achCount}/${ACHIEVEMENTS.length}</span>
          </button>
          <button type="button" class="btn btn-sm" data-action="open-ai-settings" title="Cấu hình hỏi cung AI">
            ${iconSvg('sliders', 'icon-sm')}
            <span>${aiReady ? 'AI: Bật' : 'AI: Tắt'}</span>
          </button>
          <button type="button" class="btn btn-sm" data-action="use-hint" ${state.finished || state.time < 2 ? 'disabled' : ''}>
            ${iconSvg('lamp', 'icon-sm')}
            <span>Gợi ý (-2)</span>
          </button>
          <button type="button" class="btn btn-sm" data-action="open-guide">Hướng dẫn</button>
          <button type="button" class="btn btn-sm" data-action="reset-case">Chơi lại</button>
        </div>
      </header>

      <nav class="mobile-nav" aria-label="Chuyển khu vực trên màn hình nhỏ">
        <button type="button" class="tab-btn ${state.mobileTab === 'map' ? 'active' : ''}" data-action="set-mobile-tab" data-tab="map">
          1. Địa điểm &amp; Nghi phạm
        </button>
        <button type="button" class="tab-btn ${state.mobileTab === 'main' ? 'active' : ''}" data-action="set-mobile-tab" data-tab="main">
          2. Khung Điều Tra
        </button>
        <button type="button" class="tab-btn ${state.mobileTab === 'notebook' ? 'active' : ''}" data-action="set-mobile-tab" data-tab="notebook">
          3. Sổ Tay &amp; Kết Tội (${state.clues.length}/${totalClues})
        </button>
      </nav>

      <main class="workspace-grid">
        <aside class="col-stack ${state.mobileTab !== 'map' ? 'mobile-hidden' : ''}">
          <section class="panel">
            <div class="panel-head">
              <h2 class="panel-title">${iconSvg('dossier', 'icon-sm')} Tóm Tắt Vụ Án</h2>
            </div>
            <p class="brief-text">${caseObj.brief}</p>
            ${bestRecHtml}
          </section>

          <section class="panel">
            <div class="panel-head">
              <h2 class="panel-title">${iconSvg('mapPin', 'icon-sm')} Địa Điểm</h2>
              <span class="pill">0 lượt đi lại</span>
            </div>
            <div class="nav-list">${locationsHtml}</div>
          </section>

          <section class="panel">
            <div class="panel-head">
              <h2 class="panel-title">${iconSvg('users', 'icon-sm')} Nghi Phạm &amp; Nhân Chứng</h2>
            </div>
            <div class="nav-list">${suspectsHtml}</div>
          </section>
        </aside>

        <section class="col-stack ${state.mobileTab !== 'main' ? 'mobile-hidden' : ''}">
          ${renderCenterScene(ctx)}
          ${renderStoryLog(state)}
        </section>

        <aside class="col-stack ${state.mobileTab !== 'notebook' ? 'mobile-hidden' : ''}">
          ${renderNotebookPanel(ctx)}
          ${renderAccusationPanel(caseObj, state)}
        </aside>
      </main>
    </div>
  `;
}

function renderCenterScene(ctx: CaseRenderContext): string {
  const { caseObj, state } = ctx;
  const artSrc = ARTWORK[caseObj.id as ArtworkKey] ?? ARTWORK.hub;

  if (state.activeType === 'location') {
    const loc = caseObj.locations[state.activeId] ?? Object.values(caseObj.locations)[0];
    const locArtSrc = getLocationArtwork(caseObj.id, loc.id);
    const spotsHtml = loc.spots
      .map((spot) => {
        const inspected = state.inspectedSpots.includes(spot.id);
        const hasProtection =
          spot.reducedSanityWithItem && state.items.includes(spot.reducedSanityWithItem.itemId);
        const sanityCost = spot.reducedSanityWithItem
          ? hasProtection
            ? spot.reducedSanityWithItem.newCost
            : spot.costSanity
          : spot.costSanity;
        const disabled = state.finished || (!inspected && state.time < spot.costTime);

        return `
          <button type="button" class="action-card-btn ${inspected ? 'done' : ''}" data-action="inspect-spot" data-spot-id="${spot.id}" ${disabled ? 'disabled' : ''}>
            <span class="action-card-label">${escapeHtml(spot.label)}</span>
            <span class="action-card-badges">
              ${
                !inspected && sanityCost > 0
                  ? `<span class="pill ${sanityCost >= 20 ? 'pill-crimson' : 'pill-brass'} tabular">-${sanityCost} Lý trí</span>`
                  : ''
              }
              <span class="pill ${inspected ? 'pill-emerald' : 'pill-brass'}">
                ${inspected ? 'Đã khám (Xem lại)' : `-${spot.costTime} lượt`}
              </span>
            </span>
          </button>
        `;
      })
      .join('');

    return `
      <div class="panel panel-flush">
        <div class="scene-banner">
          <img class="scene-banner-img" src="${locArtSrc}" alt="${escapeHtml(loc.name)}" decoding="sync" />
          <div class="mist-layer"></div>
          <div class="scene-banner-scrim"></div>
          <div class="scene-banner-top">
            <span class="scene-badge">${iconSvg('mapPin', 'icon-sm')} Hiện trường</span>
            <span class="scene-badge">Điểm mới: -1 lượt</span>
          </div>
          <div class="scene-banner-bottom">
            <div>
              <h2 class="scene-title">${escapeHtml(loc.name)}</h2>
              <div class="scene-sub">${escapeHtml(loc.subtitle)}</div>
            </div>
          </div>
        </div>
        <div class="scene-body">
          <p class="scene-desc">${escapeHtml(loc.desc)}</p>
          <div class="action-list">${spotsHtml}</div>
        </div>
      </div>
    `;
  }

  // SUSPECT INTERROGATION VIEW
  const suspect = caseObj.suspects[state.activeId] ?? Object.values(caseObj.suspects)[0];
  const profile = getSuspectProfile(suspect.id);
  const stress = state.psychStress[suspect.id] ?? 0;
  const threshold = profile?.threshold ?? 100;
  const stage = getPsychStageInfo(stress, threshold);
  const broken = Boolean(state.psychBroken[suspect.id]);
  const lastEv = state.psychLastEvent[suspect.id];
  const mode = ctx.aiConfig.psychDifficulty;
  const showBg = mode !== 'hard' || (profile ? isHardModeBackgroundRevealed(state, suspect.id, profile) : false);
  const showDef = mode !== 'hard' || (profile ? isHardModeDefenseRevealed(state, suspect.id, profile) : false);
  const showWeakness = mode === 'simple';

  const psychHtml = profile
    ? `
      <div class="psych-box ${ctx.fracturedNow ? 'fractured' : ''}">
        <div class="psych-head">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
            ${iconSvg('mind', 'icon-sm')}
            <strong style="font-size:13px">Giới Hạn Tâm Lý</strong>
            <span class="pill">${escapeHtml(PSYCH_MODE_META[mode].shortLabel)}</span>
          </div>
          <span class="pill ${broken ? 'pill-crimson' : stage.stage >= 3 ? 'pill-occult' : 'pill-brass'}">
            ${escapeHtml(stage.label)}
          </span>
        </div>

        <div>
          <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-bottom:5px;color:var(--ink-muted)">
            <span>Áp lực tâm lý / Ngưỡng chịu đựng</span>
            <strong class="tabular" style="color:var(--ink)">${stress} / ${threshold} (${stage.pct}%)</strong>
          </div>
          <div class="psych-meter-track">
            <div class="psych-meter-fill ${stage.tone}" style="width:${stage.pct}%"></div>
            <div class="psych-tick-35"></div>
            <div class="psych-tick-70"></div>
          </div>
          <div class="psych-stages-row" style="margin-top:4px">
            <span>Ổn định</span><span>Dao động</span><span>Nứt vỡ</span><span>Vỡ 100%</span>
          </div>
        </div>

        ${
          lastEv
            ? `<div class="psych-event-banner ${lastEv.delta >= 0 ? 'up' : 'down'}">
                <strong class="tabular">${lastEv.delta >= 0 ? `+${lastEv.delta}` : lastEv.delta} áp lực</strong> — ${escapeHtml(lastEv.reason)}
              </div>`
            : ''
        }

        <div class="psych-details">
          <div><strong>Lứa tuổi:</strong> ${escapeHtml(profile.ageStage)}</div>
          <div><strong>Bối cảnh:</strong> ${
            showBg
              ? escapeHtml(profile.background)
              : '<em>Đang bị che (Chế độ Khó) — tiếp tục khai thác hoặc đẩy áp lực &ge; 30% để lộ.</em>'
          }</div>
          <div><strong>Cơ chế phòng vệ:</strong> ${
            showDef
              ? escapeHtml(profile.defenseMechanism)
              : '<em>Đang bị che (Chế độ Khó) — đẩy áp lực &ge; 60% để lộ.</em>'
          }</div>
          ${showWeakness ? `<div style="color:var(--brass)"><strong>${escapeHtml(profile.weaknessHint)}</strong></div>` : ''}
        </div>

        ${
          broken
            ? `<div class="breakdown-box">
                <div class="breakdown-head">${iconSvg('fracture', 'icon-sm')} Vỡ Giới Hạn Tâm Lý — Bí Mật Sâu Thẳm Nhất</div>
                <div class="breakdown-title">${escapeHtml(profile.deepSecret.title)}</div>
                <p class="breakdown-text">${escapeHtml(profile.deepSecret.monologue)}</p>
              </div>`
            : ''
        }
      </div>
    `
    : '';

  const activeTab: InterrogationTab = state.interrogationTab;
  const ownedEvidenceCount = state.items.length + state.clues.length;
  const suspectPortrait = getSuspectPortrait(suspect.id);
  const bannerPortraitHtml = suspectPortrait
    ? `<img class="interrogation-portrait ${broken ? 'broken' : ''}" src="${suspectPortrait}" alt="Chân dung ${escapeHtml(suspect.name)}" decoding="sync" />`
    : `<div class="monogram ${broken ? 'broken' : ''}" style="width:42px;height:42px;font-size:15px">${escapeHtml(getInitials(suspect.name))}</div>`;

  return `
    <div class="panel panel-flush">
      <div class="scene-banner ${suspectPortrait ? 'has-portrait' : ''}">
        <img class="scene-banner-img" src="${artSrc}" alt="${escapeHtml(suspect.name)}" decoding="sync" />
        <div class="mist-layer"></div>
        <div class="scene-banner-scrim"></div>
        <div class="scene-banner-top">
          <span class="scene-badge">${iconSvg('users', 'icon-sm')} Phòng thẩm vấn</span>
          <span class="scene-badge">Tâm trạng: ${escapeHtml(state.aiMood[suspect.id] ?? 'Điềm tĩnh')}</span>
        </div>
        <div class="scene-banner-bottom">
          <div>
            <h2 class="scene-title">${escapeHtml(suspect.name)}</h2>
            <div class="scene-sub">${escapeHtml(suspect.role)}</div>
          </div>
          ${bannerPortraitHtml}
        </div>
      </div>

      <div class="scene-body">
        <p class="scene-desc">${escapeHtml(suspect.initialDesc)}</p>
        ${psychHtml}

        <div class="tabs-bar" role="tablist" aria-label="Phương thức thẩm vấn">
          <button type="button" role="tab" aria-selected="${activeTab === 'questions'}" class="tab-btn ${activeTab === 'questions' ? 'active' : ''}" data-action="set-interrogation-tab" data-tab="questions">
            ${iconSvg('book', 'icon-sm')}
            <span>Lời khai (0 lượt)</span>
          </button>
          <button type="button" role="tab" aria-selected="${activeTab === 'present'}" class="tab-btn ${activeTab === 'present' ? 'active' : ''}" data-action="set-interrogation-tab" data-tab="present">
            ${iconSvg('dossier', 'icon-sm')}
            <span>Trình bằng chứng (${ownedEvidenceCount})</span>
          </button>
          <button type="button" role="tab" aria-selected="${activeTab === 'ai'}" class="tab-btn ${activeTab === 'ai' ? 'active' : ''}" data-action="set-interrogation-tab" data-tab="ai">
            ${iconSvg('chat', 'icon-sm')}
            <span>Hỏi cung AI</span>
          </button>
        </div>

        ${
          activeTab === 'questions'
            ? renderQuestionsTab(suspect, state, ctx.aiConfig)
            : activeTab === 'present'
              ? renderPresentTab(caseObj, suspect.id, state, ctx.selectedEvidenceId)
              : renderAiTab(ctx, suspect.id)
        }
      </div>
    </div>
  `;
}

function renderQuestionsTab(
  suspect: CaseDefinition['suspects'][string],
  state: CaseSaveState,
  aiConfig: AiConfig,
): string {
  const hidePreset = aiConfig.psychDifficulty === 'hard' && isAiConfigured(aiConfig);
  if (hidePreset) {
    return `<div class="empty-state">Chế độ Khó (AI) ẩn câu hỏi gợi ý sẵn — hãy chuyển sang tab <strong>Hỏi cung AI</strong> hoặc <strong>Trình bằng chứng</strong> để tự chất vấn!</div>`;
  }

  const rows = suspect.questions
    .map((q) => {
      const asked = state.askedQuestions.includes(q.id);
      return `
        <button type="button" class="action-card-btn ${asked ? 'done' : ''}" data-action="ask-question" data-suspect-id="${suspect.id}" data-question-id="${q.id}" ${state.finished ? 'disabled' : ''}>
          <span class="action-card-label">${escapeHtml(q.label)}</span>
          <span class="pill ${asked ? 'pill-emerald' : ''}">${asked ? 'Đã hỏi' : '0 lượt'}</span>
        </button>
      `;
    })
    .join('');

  return `<div class="action-list">${rows}</div>`;
}

function renderPresentTab(
  caseObj: CaseDefinition,
  suspectId: string,
  state: CaseSaveState,
  selectedEvidenceId: string | null,
): string {
  if (state.items.length === 0 && state.clues.length === 0) {
    return `<div class="empty-state">Bạn chưa thu thập vật phẩm hay manh mối nào. Hãy khám hiện trường trước khi đối chất.</div>`;
  }

  const renderChip = (id: string, label: string, kind: 'item' | 'clue' | 'secret') => {
    const used = state.presentedPairs.includes(`${suspectId}:${id}`);
    const selected = selectedEvidenceId === id;
    return `
      <button type="button" class="evidence-chip ${selected ? 'selected' : ''} ${used ? 'used' : ''}" data-action="select-evidence" data-evidence-id="${id}">
        ${iconSvg(kind === 'item' ? 'key' : kind === 'secret' ? 'fracture' : 'search', 'icon-sm')}
        <span>${escapeHtml(label)}</span>
        ${used ? '<span class="pill" style="padding:1px 6px">Đã trình</span>' : ''}
      </button>
    `;
  };

  const itemChips = state.items
    .map((id) => renderChip(id, caseObj.items[id]?.name ?? id, 'item'))
    .join('');

  const regularClues = state.clues.filter((id) => caseObj.clues[id]?.tag !== 'Bí mật sâu thẳm');
  const secretClues = state.clues.filter((id) => caseObj.clues[id]?.tag === 'Bí mật sâu thẳm');

  const clueChips = regularClues
    .map((id) => renderChip(id, caseObj.clues[id]?.title ?? id, 'clue'))
    .join('');

  const secretChips = secretClues
    .map((id) => renderChip(id, caseObj.clues[id]?.title ?? id, 'secret'))
    .join('');

  let previewHtml = `<div class="empty-state" style="margin-top:10px">Chọn một vật phẩm hoặc manh mối phía trên để xem mô tả trước khi trình đối chất (tránh mất lượt oan).</div>`;

  if (selectedEvidenceId && (state.items.includes(selectedEvidenceId) || state.clues.includes(selectedEvidenceId))) {
    const item = caseObj.items[selectedEvidenceId];
    const clue = caseObj.clues[selectedEvidenceId];
    const title = item ? item.name : (clue?.title ?? selectedEvidenceId);
    const desc = item ? item.desc : (clue?.desc ?? '');
    const tag = item ? 'Vật phẩm' : (clue?.tag ?? 'Manh mối');
    const alreadyUsed = state.presentedPairs.includes(`${suspectId}:${selectedEvidenceId}`);
    const disabled = state.finished || (!alreadyUsed && state.time < 1);

    previewHtml = `
      <div class="evidence-preview">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
          <strong style="font-size:13.5px">${escapeHtml(title)}</strong>
          <span class="pill pill-brass">${escapeHtml(tag)}</span>
        </div>
        <div style="font-size:12.5px;color:var(--ink-muted)">${escapeHtml(desc)}</div>
        <div class="evidence-preview-foot">
          <span style="font-size:12px;color:var(--ink-muted)">${
            alreadyUsed ? 'Cặp đối chất này đã thực hiện (xem lại 0 lượt).' : 'Trình đối chất lần đầu tốn 1 lượt.'
          }</span>
          <button type="button" class="btn btn-primary btn-sm" data-action="confirm-present-evidence" data-suspect-id="${suspectId}" data-evidence-id="${selectedEvidenceId}" ${disabled ? 'disabled' : ''}>
            ${iconSvg('dossier', 'icon-sm')}
            <span>${alreadyUsed ? 'Nhắc lại bằng chứng (0 lượt)' : 'Trình bằng chứng đối chất (-1 lượt)'}</span>
          </button>
        </div>
      </div>
    `;
  }

  return `
    <div>
      ${itemChips ? `<div class="evidence-group-label">Vật phẩm hiện trường (${state.items.length})</div><div class="evidence-grid">${itemChips}</div>` : ''}
      ${clueChips ? `<div class="evidence-group-label">Manh mối đã ghi (${regularClues.length})</div><div class="evidence-grid">${clueChips}</div>` : ''}
      ${secretChips ? `<div class="evidence-group-label">Bí mật sâu thẳm (${secretClues.length})</div><div class="evidence-grid">${secretChips}</div>` : ''}
      ${previewHtml}
    </div>
  `;
}

function renderAiTab(ctx: CaseRenderContext, suspectId: string): string {
  const { caseObj, state, aiConfig, aiBusyForActiveSuspect, aiError } = ctx;
  const aiReady = isAiConfigured(aiConfig);
  const cost = getEffectiveAiTurnCost(aiConfig);

  if (!aiReady) {
    return `
      <div class="clue-card" style="border-color:var(--brass);background:var(--brass-tint);display:flex;flex-direction:column;gap:10px">
        <div class="clue-title">Hỏi Cung Tự Do Bằng AI (Phương Án B)</div>
        <div class="clue-desc" style="color:var(--ink)">
          Gắn <strong>Gemini API Key</strong> (hoặc OpenAI / OpenRouter / Groq / Ollama) để tự đặt câu hỏi xoáy sâu vào mâu thuẫn lời khai, ép cung nghi phạm nhập vai sống động theo 4 tầng tâm lý.
        </div>
        <div>
          <button type="button" class="btn btn-primary btn-sm" data-action="open-ai-settings">
            ${iconSvg('sliders', 'icon-sm')}
            <span>Cài đặt API Key ngay</span>
          </button>
        </div>
      </div>
    `;
  }

  const profile = getSuspectProfile(suspectId);
  const chats = state.aiChats[suspectId] ?? [];
  const showQuick = aiConfig.psychDifficulty !== 'hard' && profile?.quickPrompts?.length;

  const messagesHtml =
    chats.length === 0
      ? `<div class="empty-state">Chưa có đoạn chất vấn AI nào với nhân vật này. Hãy đặt câu hỏi đầu tiên bên dưới (${cost} lượt).</div>`
      : chats
          .map((m) => {
            if (m.role === 'user') {
              return `
                <div class="ai-bubble user">
                  ${m.attachedLabel ? `<div class="pill pill-brass" style="margin-bottom:5px">Đính kèm: ${escapeHtml(m.attachedLabel)}</div>` : ''}
                  <div>${escapeHtml(m.text)}</div>
                </div>
              `;
            }
            const deltaText =
              typeof m.stressDelta === 'number'
                ? `${m.stressDelta >= 0 ? `+${m.stressDelta}` : m.stressDelta} áp lực`
                : '';
            return `
              <div class="ai-bubble model">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px">
                  ${m.emotion ? `<span class="pill">${escapeHtml(m.emotion)}</span>` : ''}
                  ${deltaText ? `<span class="pill ${m.stressDelta && m.stressDelta > 0 ? 'pill-crimson' : 'pill-brass'} tabular">${deltaText}</span>` : ''}
                </div>
                <div>${escapeHtml(m.text)}</div>
              </div>
            `;
          })
          .join('');

  const typingHtml = aiBusyForActiveSuspect
    ? `<div class="ai-bubble model" style="display:inline-flex;align-items:center;gap:6px">
        <span>Đang phản hồi</span><span class="ai-dot"></span><span class="ai-dot"></span><span class="ai-dot"></span>
      </div>`
    : '';

  const quickChips = showQuick
    ? `<div class="evidence-grid">
        ${profile!.quickPrompts
          .map(
            (q) =>
              `<button type="button" class="evidence-chip" data-action="fill-ai-prompt" data-prompt="${escapeHtml(q)}">${escapeHtml(q)}</button>`,
          )
          .join('')}
      </div>`
    : '';

  const attachOptions = [
    '<option value="">Không đính kèm bằng chứng</option>',
    ...state.items.map(
      (id) => `<option value="${id}">[Vật phẩm] ${escapeHtml(caseObj.items[id]?.name ?? id)}</option>`,
    ),
    ...state.clues.map(
      (id) => `<option value="${id}">[Manh mối] ${escapeHtml(caseObj.clues[id]?.title ?? id)}</option>`,
    ),
  ].join('');

  return `
    <div style="display:flex;flex-direction:column;gap:10px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
        <span class="pill pill-brass tabular">Chi phí: ${cost} lượt / câu hỏi</span>
        <div style="display:flex;gap:6px">
          <button type="button" class="btn btn-sm" data-action="open-ai-settings">Đổi Key</button>
          ${
            chats.length > 0
              ? `<button type="button" class="btn btn-sm" data-action="clear-ai-chat" data-suspect-id="${suspectId}" ${aiBusyForActiveSuspect ? 'disabled' : ''}>Xóa thoại</button>`
              : ''
          }
        </div>
      </div>

      <div id="ai-chat-log" class="ai-chat-log">
        ${messagesHtml}
        ${typingHtml}
      </div>

      ${quickChips}

      <div class="ai-composer">
        <select id="ai-attach-select" class="field-select" aria-label="Đính kèm bằng chứng khi hỏi cung AI">${attachOptions}</select>
        <div class="ai-composer-row">
          <textarea id="ai-input-box" rows="2" class="field-textarea" placeholder="Nhập câu hỏi chất vấn nghi phạm (Enter để gửi, Shift+Enter xuống dòng)..." ${state.finished || aiBusyForActiveSuspect ? 'disabled' : ''}></textarea>
          <button type="button" class="btn btn-primary" style="min-height:54px" data-action="send-ai-question" data-suspect-id="${suspectId}" ${state.finished || aiBusyForActiveSuspect ? 'disabled' : ''}>
            Hỏi cung
          </button>
        </div>
        ${aiError ? `<div class="psych-event-banner up">${escapeHtml(aiError)}</div>` : ''}
      </div>
    </div>
  `;
}

function renderStoryLog(state: CaseSaveState): string {
  const entries = state.logs
    .map(
      (l) => `
      <div class="log-entry ${l.tone}">
        <div class="log-meta">
          <span>${escapeHtml(l.tag)}</span>
          <span class="tabular">Lượt ${l.turn}</span>
        </div>
        <div>${escapeHtml(l.text)}</div>
      </div>
    `,
    )
    .join('');

  return `
    <section class="panel">
      <div class="panel-head">
        <h3 class="panel-title">${iconSvg('book', 'icon-sm')} Nhật Ký Điều Tra</h3>
        <span class="pill tabular">${state.logs.length} ghi chép</span>
      </div>
      <div id="story-log" class="story-log">${entries}</div>
    </section>
  `;
}

function renderNotebookPanel(ctx: CaseRenderContext): string {
  const { caseObj, state, deductionSelection, deductionFeedback } = ctx;
  const totalClues = Object.keys(caseObj.clues).length;
  const recipes = getDeductionsForCase(caseObj.id);
  const timelineItems = getUnlockedTimelineForCase(caseObj.id, state.clues);
  const timelineTotal = getTimelineCountForCase(caseObj.id);
  const tab: NotebookTab = state.notebookTab;

  let contentHtml = '';
  if (tab === 'clues') {
    if (state.clues.length === 0) {
      contentHtml = `<div class="empty-state">Chưa có manh mối nào. Hãy bắt đầu khám hiện trường ở cột giữa.</div>`;
    } else {
      contentHtml = [...state.clues]
        .reverse()
        .map((cid) => {
          const clue = caseObj.clues[cid];
          if (!clue) return '';
          const isSecret = clue.tag === 'Bí mật sâu thẳm';
          return `
            <div class="clue-card ${isSecret ? 'secret' : ''}">
              <span class="pill ${isSecret ? 'pill-crimson' : clue.tag === 'Huyền bí' ? 'pill-occult' : 'pill-brass'}">${escapeHtml(clue.tag)}</span>
              <div class="clue-title">${escapeHtml(clue.title)}</div>
              <div class="clue-desc">${escapeHtml(clue.desc)}</div>
            </div>
          `;
        })
        .join('');
    }
  } else if (tab === 'items') {
    if (state.items.length === 0) {
      contentHtml = `<div class="empty-state">Chưa thu thập vật phẩm nào. Lưu ý tìm vật phẩm cách ly trước khi chạm dị vật!</div>`;
    } else {
      contentHtml = state.items
        .map((iid) => {
          const item = caseObj.items[iid];
          if (!item) return '';
          return `
            <div class="clue-card">
              <div class="clue-title">${iconSvg('key', 'icon-sm')} ${escapeHtml(item.name)}</div>
              <div class="clue-desc">${escapeHtml(item.desc)}</div>
            </div>
          `;
        })
        .join('');
    }
  } else if (tab === 'timeline') {
    if (timelineItems.length === 0) {
      contentHtml = `<div class="empty-state">Trục Thời Gian tự động ghi nhận các mốc giờ quan trọng (0/${timelineTotal} mốc đã lộ). Hãy thu thập thêm manh mối!</div>`;
    } else {
      contentHtml = `
        <div class="timeline-list">
          ${timelineItems
            .map(
              (ev) => `
              <div class="timeline-item ${ev.anomaly ? 'anomaly' : ''}">
                <span class="timeline-dot" aria-hidden="true"></span>
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                  <span class="timeline-time">${escapeHtml(ev.time)}</span>
                  ${ev.anomaly ? '<span class="pill pill-crimson">Mâu thuẫn</span>' : ''}
                </div>
                <div class="clue-title">${escapeHtml(ev.title)}</div>
                <div class="clue-desc">${escapeHtml(ev.detail)}</div>
              </div>
            `,
            )
            .join('')}
        </div>
      `;
    }
  } else if (tab === 'deduction') {
    const slotA = deductionSelection[0] ? caseObj.clues[deductionSelection[0]]?.title : 'Chọn manh mối 1...';
    const slotB = deductionSelection[1] ? caseObj.clues[deductionSelection[1]]?.title : 'Chọn manh mối 2...';

    const unlockedCards = state.deductions
      .map((did) => {
        const rec = recipes.find((r) => r.id === did);
        if (!rec) return '';
        const targetLabel =
          rec.connectsTo === 'culprit'
            ? 'Gợi ý Hung thủ'
            : rec.connectsTo === 'mechanism'
              ? 'Gợi ý Cơ chế'
              : 'Gợi ý Động cơ';
        return `
          <div class="deduction-result-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
              <strong style="font-size:12.5px">${escapeHtml(rec.title)}</strong>
              <span class="pill pill-emerald">${targetLabel}</span>
            </div>
            <div class="clue-desc" style="color:var(--ink)">${escapeHtml(rec.conclusion)}</div>
          </div>
        `;
      })
      .join('');

    const pickableClues =
      state.clues.length < 2
        ? `<div class="empty-state">Cần ít nhất 2 manh mối trong Sổ Tay để ghép mâu thuẫn trên Bảng Suy Luận.</div>`
        : state.clues
            .map((cid) => {
              const c = caseObj.clues[cid];
              if (!c) return '';
              const picked = deductionSelection.includes(cid);
              return `
                <button type="button" class="clue-card selectable ${picked ? 'picked' : ''}" style="text-align:left;width:100%" data-action="toggle-deduction-clue" data-clue-id="${cid}">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                    <span class="pill">${escapeHtml(c.tag)}</span>
                    ${picked ? '<span class="pill pill-occult">Đang chọn</span>' : ''}
                  </div>
                  <div class="clue-title">${escapeHtml(c.title)}</div>
                </button>
              `;
            })
            .join('');

    contentHtml = `
      <div class="deduction-tray">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
          <strong style="font-size:12.5px">${iconSvg('link', 'icon-sm')} Ghép cặp manh mối (0 lượt)</strong>
          <span class="pill pill-occult tabular">${state.deductions.length}/${recipes.length} suy diễn</span>
        </div>
        <div class="deduction-slots">
          <div class="deduction-slot ${deductionSelection[0] ? 'filled' : ''}">${escapeHtml(slotA ?? '')}</div>
          <div class="deduction-slot ${deductionSelection[1] ? 'filled' : ''}">${escapeHtml(slotB ?? '')}</div>
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" class="btn btn-primary btn-sm" style="flex:1" data-action="run-deduction" ${deductionSelection.length !== 2 || state.finished ? 'disabled' : ''}>
            ${iconSvg('sparkles', 'icon-sm')}
            <span>Ghép suy luận</span>
          </button>
          ${
            deductionSelection.length > 0
              ? `<button type="button" class="btn btn-sm" data-action="clear-deduction">Bỏ chọn</button>`
              : ''
          }
        </div>
        ${
          deductionFeedback
            ? `<div class="psych-event-banner ${deductionFeedback.type === 'ok' ? '' : 'down'}">${escapeHtml(deductionFeedback.text)}</div>`
            : ''
        }
      </div>
      ${unlockedCards}
      ${pickableClues}
    `;
  } else {
    contentHtml = `
      <label class="sr-only" for="case-notes-area">Ghi chú cá nhân cho vụ án</label>
      <textarea id="case-notes-area" class="field-textarea" rows="10" placeholder="Ghi chép giả thuyết, mốc thời gian, hoặc lời khai nghi vấn của bạn (tự động lưu)...">${escapeHtml(state.notes)}</textarea>
    `;
  }

  return `
    <section class="panel">
      <div class="panel-head">
        <h2 class="panel-title">${iconSvg('book', 'icon-sm')} Sổ Tay Thám Tử</h2>
        <span class="pill pill-brass tabular">${state.clues.length}/${totalClues}</span>
      </div>
      <div class="notebook-tabs" role="tablist" aria-label="Chuyển mục Sổ Tay">
        <button type="button" class="tab-btn ${tab === 'clues' ? 'active' : ''}" data-action="set-notebook-tab" data-tab="clues">Manh mối</button>
        <button type="button" class="tab-btn ${tab === 'items' ? 'active' : ''}" data-action="set-notebook-tab" data-tab="items">Vật phẩm (${state.items.length})</button>
        <button type="button" class="tab-btn ${tab === 'timeline' ? 'active' : ''}" data-action="set-notebook-tab" data-tab="timeline">Thời gian (${timelineItems.length})</button>
        <button type="button" class="tab-btn ${tab === 'deduction' ? 'active' : ''}" data-action="set-notebook-tab" data-tab="deduction">Suy luận (${state.deductions.length}/${recipes.length})</button>
        <button type="button" class="tab-btn ${tab === 'notes' ? 'active' : ''}" data-action="set-notebook-tab" data-tab="notes">Ghi chú</button>
      </div>
      <div id="notebook-body" class="notebook-body">${contentHtml}</div>
    </section>
  `;
}

function renderAccusationPanel(caseObj: CaseDefinition, state: CaseSaveState): string {
  const locked = state.finished;
  const saved = state.lastAccusation;

  const opts = (list: { value: string; label: string }[], selected?: string) =>
    list
      .map(
        (o) =>
          `<option value="${escapeHtml(o.value)}" ${selected === o.value ? 'selected' : ''}>${escapeHtml(o.label)}</option>`,
      )
      .join('');

  return `
    <section class="panel">
      <div class="panel-head">
        <h2 class="panel-title">${iconSvg('seal', 'icon-sm')} Bảng Kết Tội &amp; Chốt Án</h2>
        <span class="pill">3 yếu tố</span>
      </div>
      <div class="form-stack">
        <div>
          <label class="field-label" for="acc-culprit">1. Hung thủ thực sự là ai?</label>
          <select id="acc-culprit" class="field-select" ${locked ? 'disabled' : ''}>
            ${opts(caseObj.accusation.culprits, saved?.culprit)}
          </select>
        </div>
        <div>
          <label class="field-label" for="acc-mechanism">2. Cơ chế gây án &amp; phá phòng kín?</label>
          <select id="acc-mechanism" class="field-select" ${locked ? 'disabled' : ''}>
            ${opts(caseObj.accusation.mechanisms, saved?.mechanism)}
          </select>
        </div>
        <div>
          <label class="field-label" for="acc-motive">3. Động cơ &amp; Bằng chứng khóa án?</label>
          <select id="acc-motive" class="field-select" ${locked ? 'disabled' : ''}>
            ${opts(caseObj.accusation.motives, saved?.motive)}
          </select>
        </div>
        <button type="button" class="btn btn-primary" data-action="submit-accusation" ${locked ? 'disabled' : ''}>
          ${iconSvg('seal', 'icon-sm')}
          <span>${locked ? 'Hồ sơ đã đóng dấu niêm phong' : 'Tuyên Án & Phá Giải Sự Thật'}</span>
        </button>
      </div>
    </section>
  `;
}
