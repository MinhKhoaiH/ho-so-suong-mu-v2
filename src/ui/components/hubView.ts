import { ACHIEVEMENTS, getDetectiveTitle } from '../../data/achievements';
import { ARTWORK, type ArtworkKey } from '../../data/artwork';
import { CASES } from '../../data/cases';
import { PSYCH_MODE_META } from '../../engine/psychEngine';
import type { AiConfig, AppStore, PsychDifficulty } from '../../engine/types';
import { getActiveModelName, isAiConfigured } from '../../services/aiService';
import { escapeHtml } from '../helpers';
import { iconSvg } from '../icons';

export interface HubRenderContext {
  store: AppStore;
  aiConfig: AiConfig;
  ambienceActive: boolean;
  showInAppBanner: boolean;
}

export function renderHubMarkup(ctx: HubRenderContext): string {
  const { store, aiConfig, ambienceActive, showInAppBanner } = ctx;
  const solvedCount = CASES.filter((c) => store.records[c.id]?.solved).length;
  const sCount = CASES.filter((c) => store.records[c.id]?.isS).length;
  const title = getDetectiveTitle(solvedCount, sCount);
  const achCount = Object.keys(store.achievements).length;
  const aiReady = isAiConfigured(aiConfig);
  const psychMeta = PSYCH_MODE_META[aiConfig.psychDifficulty];

  const modeButtons = (['simple', 'normal', 'hard'] as PsychDifficulty[])
    .map(
      (mode) => `
      <button type="button" class="seg-btn ${aiConfig.psychDifficulty === mode ? 'active' : ''}" data-action="set-psych-mode" data-mode="${mode}">
        ${escapeHtml(PSYCH_MODE_META[mode].title)}
      </button>`,
    )
    .join('');

  const caseCards = CASES.map((c) => {
    const rec = store.records[c.id];
    const save = store.saves[c.id];
    const totalClues = Object.keys(c.clues).length;
    const totalSuspects = Object.keys(c.suspects).length;
    const inProgress = Boolean(save && !save.finished && (save.clues.length > 0 || save.time < c.maxTime));
    const cluesFound = Math.max(rec?.cluesFound ?? 0, save?.clues.length ?? 0);
    const brokenCount = Math.max(
      rec?.brokenCount ?? 0,
      save ? Object.keys(c.suspects).filter((id) => save.psychBroken[id]).length : 0,
    );

    const badgeClass = rec?.isS ? 'solved-s' : rec?.solved ? 'solved' : '';
    const badgeText = rec ? `Hạng ${rec.grade}` : inProgress ? 'Đang điều tra' : 'Hồ sơ mở';
    const artSrc = ARTWORK[c.id as ArtworkKey] ?? ARTWORK.hub;
    const filledStars = (c.difficultyLabel.match(/★/g) ?? []).length;
    const diffWord = c.difficultyLabel.replace(/[★☆]/g, '').trim();
    const starsHtml = Array.from({ length: 5 }, (_, i) =>
      `<svg class="icon-sm" style="width:11px;height:11px;${i < filledStars ? 'fill:currentColor;' : 'opacity:0.4;'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="12 2.5 14.9 8.4 21.4 9.3 16.7 13.9 17.8 20.4 12 17.3 6.2 20.4 7.3 13.9 2.6 9.3 9.1 8.4 12 2.5"/></svg>`,
    ).join('');

    return `
      <article class="folio-card" data-case-card="${c.id}">
        <div class="folio-cover-wrap">
          <img class="folio-cover" src="${artSrc}" alt="${escapeHtml(c.title)}" decoding="sync" />
          <div class="folio-cover-scrim"></div>
          <div class="folio-cover-top">
            <span class="folio-code" style="display:inline-flex;align-items:center;gap:5px">${escapeHtml(c.code)} <span style="display:inline-flex;gap:1px" aria-label="Độ khó ${filledStars} trên 5">${starsHtml}</span> ${escapeHtml(diffWord)}</span>
            <span class="folio-rank-badge ${badgeClass}">${escapeHtml(badgeText)}</span>
          </div>
          <div class="folio-cover-bottom">
            <div class="folio-date">${escapeHtml(c.date)}</div>
            <h3 class="folio-title">${escapeHtml(c.title)}</h3>
          </div>
        </div>
        <div class="folio-body">
          <p class="folio-teaser">${escapeHtml(c.teaser)}</p>
          <div class="folio-meta-row">
            <span class="pill tabular">${iconSvg('search', 'icon-sm')} ${cluesFound}/${totalClues} manh mối</span>
            <span class="pill tabular">${iconSvg('fracture', 'icon-sm')} ${brokenCount}/${totalSuspects} bí mật</span>
            <span class="pill tabular">${iconSvg('clock', 'icon-sm')} ${c.maxTime} lượt</span>
          </div>
          <div class="folio-actions">
            <button type="button" class="btn btn-primary" data-action="open-case" data-case-id="${c.id}">
              ${inProgress ? 'Tiếp tục điều tra' : rec ? 'Mở lại hồ sơ' : 'Khởi động điều tra'}
            </button>
            ${
              save
                ? `<button type="button" class="btn" data-action="reset-case-hub" data-case-id="${c.id}" title="Tạo lượt điều tra mới cho vụ án này">
                    ${iconSvg('refresh', 'icon-sm')}
                    <span>Mới</span>
                  </button>`
                : ''
            }
          </div>
        </div>
      </article>
    `;
  }).join('');

  return `
    <div id="view-hub" style="display:flex;flex-direction:column;gap:16px">
      ${
        showInAppBanner
          ? `<div class="inapp-banner" role="status">
              <div>
                <strong>Mở bằng trình duyệt ngoài để lưu tiến độ bền vững:</strong> Bạn đang chơi trong khung trình duyệt của Messenger/Zalo. Nhấn dấu <strong>⋯</strong> góc trên → <strong>Mở bằng Safari / Chrome</strong>, hoặc dùng nút <strong>Mã lưu</strong> để giữ tiến độ.
              </div>
              <button type="button" class="btn btn-sm" data-action="dismiss-inapp-banner" aria-label="Ẩn thông báo">
                ${iconSvg('close', 'icon-sm')}
              </button>
            </div>`
          : ''
      }
      <header class="hub-hero">
        <img class="hub-hero-img" src="${ARTWORK.hub}" alt="Phố Sương Mù 1889" />
        <div class="mist-layer"></div>
        <div class="hub-hero-scrim"></div>
        <div class="hub-hero-content">
          <div class="hub-brand">
            <div class="hub-emblem">${iconSvg('eclipse', 'icon-lg')}</div>
            <div>
              <h1 class="hub-title">Hồ Sơ Phố Sương Mù (1889–1890)</h1>
              <p class="hub-subtitle">
                Năm vụ án trinh thám huyền bí thuộc Hội Quan Sát Hoàng Hôn. Khám hiện trường, bảo toàn Lý trí trước dị vật cổ, ghép mâu thuẫn trên Bảng Suy Luận và phá vỡ giới hạn tâm lý nghi phạm.
              </p>
            </div>
          </div>
          <div class="hub-toolbar">
            <button type="button" class="btn btn-overlay" data-action="toggle-theme" title="Chuyển chế độ màu Dark / Light (Alt+T)">
              ${iconSvg(store.theme === 'dark' ? 'sun' : 'moon', 'icon-sm')}
              <span>${store.theme === 'dark' ? 'Bản Ban Ngày' : 'Bản Đêm Sương'}</span>
            </button>
            <button type="button" class="btn btn-overlay" data-action="toggle-sound" title="Bật hoặc tắt hiệu ứng âm thanh">
              ${iconSvg(store.soundEnabled ? 'volumeOn' : 'volumeOff', 'icon-sm')}
              <span>${store.soundEnabled ? 'Âm: Bật' : 'Âm: Tắt'}</span>
            </button>
            <button type="button" class="btn btn-overlay" data-action="toggle-ambience" title="Bật hoặc tắt tiếng mưa phố sương mù">
              ${iconSvg('rain', 'icon-sm')}
              <span>${ambienceActive ? 'Mưa: Đang phát' : 'Mưa đêm'}</span>
            </button>
            <button type="button" class="btn btn-overlay" data-action="open-achievements">
              ${iconSvg('trophy', 'icon-sm')}
              <span class="tabular">Thành tựu (${achCount}/${ACHIEVEMENTS.length})</span>
            </button>
            <button type="button" class="btn btn-overlay" data-action="open-ai-settings">
              ${iconSvg('sliders', 'icon-sm')}
              <span>${aiReady ? `AI: ${escapeHtml(getActiveModelName(aiConfig))}` : 'Cài đặt AI'}</span>
            </button>
            <button type="button" class="btn btn-overlay" data-action="open-guide">
              ${iconSvg('book', 'icon-sm')}
              <span>Luật chơi</span>
            </button>
            <button type="button" class="btn btn-overlay" data-action="open-save-code" title="Sao chép hoặc dán mã lưu tiến độ (tối ưu cho điện thoại & Messenger)">
              ${iconSvg('key', 'icon-sm')}
              <span>Mã lưu</span>
            </button>
            <button type="button" class="btn btn-overlay" data-action="export-save" title="Xuất file lưu tiến độ JSON">
              ${iconSvg('download', 'icon-sm')}
              <span>Xuất lưu</span>
            </button>
            <label class="btn btn-overlay" title="Nhập file lưu v2 hoặc file lưu cũ từ v1.4">
              ${iconSvg('upload', 'icon-sm')}
              <span>Nhập lưu</span>
              <input id="hub-import-input" type="file" accept=".json" class="sr-only" />
            </label>
            <button type="button" class="btn btn-overlay" data-action="clear-all">
              ${iconSvg('trash', 'icon-sm')}
              <span>Xóa tiến độ</span>
            </button>
          </div>
        </div>
      </header>

      <section class="ledger-ribbon" aria-label="Tổng quan hồ sơ thám tử">
        <div class="ledger-cell">
          <div class="ledger-icon">${iconSvg('dossier')}</div>
          <div>
            <div class="ledger-label">Vụ án đã phá giải</div>
            <div class="ledger-value tabular">${solvedCount} / ${CASES.length}</div>
          </div>
        </div>
        <div class="ledger-cell">
          <div class="ledger-icon">${iconSvg('star')}</div>
          <div>
            <div class="ledger-label">Hồ sơ đạt Hạng S</div>
            <div class="ledger-value tabular">${sCount} / ${CASES.length}</div>
          </div>
        </div>
        <div class="ledger-cell">
          <div class="ledger-icon">${iconSvg('crown')}</div>
          <div>
            <div class="ledger-label">Danh hiệu hiện tại</div>
            <div class="ledger-value">${escapeHtml(title)}</div>
          </div>
        </div>
        <div class="ledger-cell" style="padding:0">
          <button type="button" class="ledger-cell ledger-cell-btn" style="border:none" data-action="open-ai-settings">
            <div class="ledger-icon">${iconSvg('chat')}</div>
            <div>
              <div class="ledger-label">Chế độ hỏi cung</div>
              <div class="ledger-value">${aiReady ? 'AI Tự Do Đã Sẵn Sàng' : 'Suy Luận Chuẩn (Offline)'}</div>
            </div>
          </button>
        </div>
      </section>

      <section class="psych-strip" aria-label="Độ khó tâm lý thẩm vấn">
        <div>
          <div class="psych-strip-title">
            <span>Độ Khó Tâm Lý Thẩm Vấn</span>
            <span class="pill pill-brass">${escapeHtml(psychMeta.shortLabel)}</span>
          </div>
          <p class="psych-strip-desc">${escapeHtml(psychMeta.desc)}</p>
        </div>
        <div class="segmented-group">${modeButtons}</div>
      </section>

      <section aria-label="Danh sách 5 tập hồ sơ">
        <div class="section-head">
          <h2 class="section-title">Mục Lục Hồ Sơ Lưu Trữ</h2>
          <span class="section-hint">Mở tự do — khuyên phá giải theo trình tự 01 đến 05 để ghép trọn bức tranh Hội Quan Sát Hoàng Hôn</span>
        </div>
        <div class="cases-grid" style="margin-top:12px">${caseCards}</div>
      </section>
    </div>
  `;
}
