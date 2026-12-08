import { ACH_CATEGORIES, ACH_TIER_LABELS, ACHIEVEMENTS } from '../../data/achievements';
import { GEMINI_MODELS, OPENAI_PRESETS } from '../../data/aiPresets';
import { ARTWORK, type ArtworkKey } from '../../data/artwork';
import { CASES } from '../../data/cases';
import type {
  AccusationVerdict,
  AchievementCategory,
  AiConfig,
  AppStore,
  CaseDefinition,
  CaseSaveState,
} from '../../engine/types';
import { escapeHtml } from '../helpers';
import { iconSvg } from '../icons';

export interface ModalActionButton {
  label: string;
  variant?: 'primary' | 'danger' | 'default';
  onClick: () => void;
}

export class ModalManager {
  private readonly root: HTMLElement;
  private onCloseCallback: (() => void) | null = null;

  constructor(root: HTMLElement) {
    this.root = root;
    this.root.addEventListener('click', (e) => {
      if (e.target === this.root) {
        this.close();
      }
    });
  }

  isOpen(): boolean {
    return !this.root.classList.contains('hidden');
  }

  open(title: string, bodyHtml: string, actions: ModalActionButton[] = [], onClose?: () => void): void {
    this.onCloseCallback = onClose ?? null;
    this.root.innerHTML = `
      <div class="modal-dialog" role="document">
        <div class="modal-header">
          <h2 id="modal-heading" class="modal-heading">${escapeHtml(title)}</h2>
          <button type="button" class="btn btn-sm" data-modal-close aria-label="Đóng hộp thoại">
            ${iconSvg('close', 'icon-sm')}
            <span>Đóng</span>
          </button>
        </div>
        <div class="modal-body">${bodyHtml}</div>
        <div class="modal-footer" id="modal-footer-actions"></div>
      </div>
    `;

    const closeBtn = this.root.querySelector<HTMLButtonElement>('[data-modal-close]');
    closeBtn?.addEventListener('click', () => this.close());

    const footer = this.root.querySelector<HTMLElement>('#modal-footer-actions');
    if (footer) {
      if (actions.length === 0) {
        const defaultClose = document.createElement('button');
        defaultClose.type = 'button';
        defaultClose.className = 'btn btn-primary';
        defaultClose.textContent = 'Đóng lại';
        defaultClose.addEventListener('click', () => this.close());
        footer.appendChild(defaultClose);
      } else {
        for (const act of actions) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className =
            act.variant === 'primary'
              ? 'btn btn-primary'
              : act.variant === 'danger'
                ? 'btn btn-danger'
                : 'btn';
          btn.textContent = act.label;
          btn.addEventListener('click', act.onClick);
          footer.appendChild(btn);
        }
      }
    }

    this.root.classList.remove('hidden');
  }

  close(): void {
    if (this.root.classList.contains('hidden')) return;
    this.root.classList.add('hidden');
    this.root.innerHTML = '';
    const cb = this.onCloseCallback;
    this.onCloseCallback = null;
    cb?.();
  }

  getBodyElement(): HTMLElement | null {
    return this.root.querySelector('.modal-body');
  }
}

export function openConfirmModal(
  modal: ModalManager,
  title: string,
  message: string,
  confirmLabel: string,
  onConfirm: () => void,
  danger = true,
): void {
  modal.open(
    title,
    `<p style="margin:0">${escapeHtml(message)}</p>`,
    [
      { label: 'Hủy bỏ', onClick: () => modal.close() },
      {
        label: confirmLabel,
        variant: danger ? 'danger' : 'primary',
        onClick: () => {
          modal.close();
          onConfirm();
        },
      },
    ],
  );
}

export function openGuideModal(modal: ModalManager): void {
  const html = `
    <div class="clue-card">
      <div class="clue-title">1. Nguyên tắc điều tra 1889</div>
      <div class="clue-desc">Di chuyển giữa các địa điểm và đặt câu hỏi cơ bản tốn <strong>0 lượt</strong>. Khám điểm mới, trình một cặp bằng chứng mới tốn <strong>1 lượt</strong>; dùng Gợi ý tốn <strong>2 lượt</strong>.</div>
    </div>
    <div class="clue-card">
      <div class="clue-title">2. Bảo toàn Lý trí (Sanity) trước Dị vật</div>
      <div class="clue-desc">Mỗi vụ án đều ẩn chứa một vật phẩm cách ly (Găng tay lụa, Khăn giấm, Kính lọc...). Hãy tìm nó trước khi tiếp xúc trực diện với dị vật để tránh mất 25–30 Lý trí. Nếu Lý trí về 0, vụ án lập tức thất bại.</div>
    </div>
    <div class="clue-card">
      <div class="clue-title">3. Phá vỡ Giới hạn Tâm lý (4 Tầng) &amp; Hỏi cung AI</div>
      <div class="clue-desc">Mỗi nghi phạm có ngưỡng chịu đựng riêng (65–120 điểm). Khai thác lời khai và trình bằng chứng chí mạng để đẩy áp lực tới <strong>100%</strong>, mở khóa <strong>Bí Mật Sâu Thẳm Nhất</strong>. Bạn cũng có thể gắn Gemini / OpenAI API Key để chất vấn tự do.</div>
    </div>
    <div class="clue-card">
      <div class="clue-title">4. Bảng Ghép Suy Luận &amp; Trục Thời Gian (Mới ở v2)</div>
      <div class="clue-desc">Trong Sổ Tay, mở tab <strong>Thời gian</strong> để đối chiếu các mốc mâu thuẫn đêm án mạng và tab <strong>Suy luận</strong> để ghép cặp 2 manh mối (0 lượt) tạo Thẻ Suy Diễn khóa sự thật.</div>
    </div>
    <div class="clue-card">
      <div class="clue-title">5. Xếp hạng Chốt Án &amp; Phím tắt nhanh</div>
      <div class="clue-desc">Đúng 3/3 yếu tố: <strong>Hạng S</strong> (Lý trí &ge; 75 &amp; còn &ge; 4 lượt) hoặc <strong>Hạng A</strong>. Đúng 2/3: <strong>Hạng B</strong>; 1/3: <strong>Hạng C</strong>; 0/3: <strong>Hạng F</strong>. Phím tắt: <code>Esc</code> đóng hộp thoại, <code>Alt+T</code> đổi Dark/Light, phím <code>1–5</code> chuyển tab Sổ Tay.</div>
    </div>
  `;
  modal.open('Hướng Dẫn Điều Tra — Hồ Sơ Phố Sương Mù v2', html);
}

export function openAchievementsModal(
  modal: ModalManager,
  store: AppStore,
  activeCat: 'all' | AchievementCategory = 'all',
): void {
  const unlockedCount = Object.keys(store.achievements).length;
  const filtered =
    activeCat === 'all' ? ACHIEVEMENTS : ACHIEVEMENTS.filter((a) => a.category === activeCat);

  const catTabs = ACH_CATEGORIES.map(
    (c) =>
      `<button type="button" class="tab-btn ${c.id === activeCat ? 'active' : ''}" data-ach-cat="${c.id}">${escapeHtml(c.label)}</button>`,
  ).join('');

  const cards = filtered
    .map((ach) => {
      const unlocked = Boolean(store.achievements[ach.id]);
      const prog = ach.getProgress(store.achProgress, store, CASES);
      const pct = Math.min(100, Math.round((prog.cur / Math.max(1, prog.max)) * 100));
      return `
        <div class="ach-card ${unlocked ? 'unlocked' : ''}">
          <div class="ledger-icon" style="${unlocked ? 'color:var(--brass)' : 'opacity:0.55'}">
            ${iconSvg(ach.iconKey)}
          </div>
          <div style="min-width:0;flex:1">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap">
              <strong style="font-size:13px">${escapeHtml(ach.title)}</strong>
              <span class="pill ${unlocked ? 'pill-brass' : ''}">${escapeHtml(ACH_TIER_LABELS[ach.tier])}</span>
            </div>
            <div class="clue-desc">${escapeHtml(ach.desc)}</div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-top:6px;font-size:11px;color:var(--ink-muted)">
              <span class="tabular">${prog.cur} / ${prog.max} ${escapeHtml(prog.unit)}</span>
              <span>${unlocked ? 'Đã mở khóa' : `${pct}%`}</span>
            </div>
          </div>
        </div>
      `;
    })
    .join('');

  const body = `
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
      <div class="tabs-bar" style="border-bottom:none;padding-bottom:0">${catTabs}</div>
      <span class="pill pill-emerald tabular">${unlockedCount} / ${ACHIEVEMENTS.length} đã mở</span>
    </div>
    <div class="ach-grid">${cards}</div>
  `;

  modal.open('Huy Chương & Thành Tựu Phố Sương Mù', body);

  const bodyEl = modal.getBodyElement();
  bodyEl?.querySelectorAll<HTMLButtonElement>('[data-ach-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = (btn.dataset.achCat as 'all' | AchievementCategory) ?? 'all';
      openAchievementsModal(modal, store, cat);
    });
  });
}

export function openAiSettingsModal(
  modal: ModalManager,
  aiConfig: AiConfig,
  onSave: (updated: AiConfig) => void,
): void {
  const geminiOptions = [
    ...GEMINI_MODELS.map(
      (m) =>
        `<option value="${escapeHtml(m.id)}" ${aiConfig.geminiModel === m.id ? 'selected' : ''}>${escapeHtml(m.label)}</option>`,
    ),
    `<option value="__custom__" ${aiConfig.geminiModel === '__custom__' ? 'selected' : ''}>Nhập tên model tùy chỉnh...</option>`,
  ].join('');

  const openAiOptions = OPENAI_PRESETS.map(
    (p) =>
      `<option value="${escapeHtml(p.id)}" ${aiConfig.openaiPreset === p.id ? 'selected' : ''}>${escapeHtml(p.label)}</option>`,
  ).join('');

  const html = `
    <p style="margin:0;color:var(--ink-muted)">
      API Key chỉ lưu cục bộ trong <code>localStorage</code> trình duyệt của bạn và <strong>không bao giờ</strong> được đưa vào file xuất sao lưu JSON.
    </p>
    <div class="form-stack">
      <div>
        <label class="field-label" for="cfg-provider">Nhà cung cấp AI</label>
        <select id="cfg-provider" class="field-select">
          <option value="gemini" ${aiConfig.provider === 'gemini' ? 'selected' : ''}>Google Gemini API (Khuyên dùng)</option>
          <option value="openai" ${aiConfig.provider === 'openai' ? 'selected' : ''}>OpenAI / OpenRouter / Groq / DeepSeek / Ollama</option>
        </select>
      </div>
      <div>
        <label class="field-label" for="cfg-apikey">API Key</label>
        <input id="cfg-apikey" type="password" class="field-input" value="${escapeHtml(aiConfig.apiKey)}" placeholder="Dán API Key (bỏ trống nếu dùng Ollama Local)" autocomplete="off" />
      </div>
      <div id="cfg-gemini-group" class="${aiConfig.provider === 'gemini' ? '' : 'hidden'} form-stack">
        <div>
          <label class="field-label" for="cfg-gemini-model">Model Gemini</label>
          <select id="cfg-gemini-model" class="field-select">${geminiOptions}</select>
        </div>
        <div id="cfg-gemini-custom-wrap" class="${aiConfig.geminiModel === '__custom__' ? '' : 'hidden'}">
          <label class="field-label" for="cfg-gemini-custom">Tên Model tùy chỉnh</label>
          <input id="cfg-gemini-custom" type="text" class="field-input" value="${escapeHtml(aiConfig.geminiCustomModel)}" placeholder="Ví dụ: gemini-2.5-flash" />
        </div>
      </div>
      <div id="cfg-openai-group" class="${aiConfig.provider === 'openai' ? '' : 'hidden'} form-stack">
        <div>
          <label class="field-label" for="cfg-openai-preset">Mẫu cấu hình nhanh</label>
          <select id="cfg-openai-preset" class="field-select">${openAiOptions}</select>
        </div>
        <div>
          <label class="field-label" for="cfg-openai-url">Endpoint Chat Completions</label>
          <input id="cfg-openai-url" type="url" class="field-input" value="${escapeHtml(aiConfig.openaiUrl)}" />
        </div>
        <div>
          <label class="field-label" for="cfg-openai-model">Tên Model</label>
          <input id="cfg-openai-model" type="text" class="field-input" value="${escapeHtml(aiConfig.openaiModel)}" />
        </div>
      </div>
      <div>
        <label class="field-label" for="cfg-turn-cost">Chi phí lượt mỗi câu hỏi AI (Chế độ Khó luôn 0 lượt)</label>
        <select id="cfg-turn-cost" class="field-select">
          <option value="0" ${aiConfig.turnCost === 0 ? 'selected' : ''}>0 lượt — Hỏi đáp nhập vai thoải mái (Khuyên dùng)</option>
          <option value="1" ${aiConfig.turnCost === 1 ? 'selected' : ''}>1 lượt — Chế độ thử thách căng thẳng</option>
        </select>
      </div>
    </div>
  `;

  modal.open('Cấu Hình Hỏi Cung AI Tự Do (Phương Án B)', html, [
    { label: 'Hủy', onClick: () => modal.close() },
    {
      label: 'Xóa Key',
      variant: 'danger',
      onClick: () => {
        onSave({ ...aiConfig, apiKey: '' });
        modal.close();
      },
    },
    {
      label: 'Lưu cấu hình',
      variant: 'primary',
      onClick: () => {
        const body = modal.getBodyElement();
        if (!body) return;
        const provider = (body.querySelector<HTMLSelectElement>('#cfg-provider')?.value === 'openai'
          ? 'openai'
          : 'gemini') as AiConfig['provider'];
        const next: AiConfig = {
          ...aiConfig,
          provider,
          apiKey: body.querySelector<HTMLInputElement>('#cfg-apikey')?.value.trim() ?? '',
          geminiModel: body.querySelector<HTMLSelectElement>('#cfg-gemini-model')?.value ?? 'gemini-2.5-flash',
          geminiCustomModel: body.querySelector<HTMLInputElement>('#cfg-gemini-custom')?.value.trim() ?? '',
          openaiPreset: body.querySelector<HTMLSelectElement>('#cfg-openai-preset')?.value ?? 'openai',
          openaiUrl: body.querySelector<HTMLInputElement>('#cfg-openai-url')?.value.trim() ?? '',
          openaiModel: body.querySelector<HTMLInputElement>('#cfg-openai-model')?.value.trim() ?? '',
          turnCost: body.querySelector<HTMLSelectElement>('#cfg-turn-cost')?.value === '1' ? 1 : 0,
        };
        onSave(next);
        modal.close();
      },
    },
  ]);

  const body = modal.getBodyElement();
  if (!body) return;
  const provSel = body.querySelector<HTMLSelectElement>('#cfg-provider');
  const gemGrp = body.querySelector<HTMLElement>('#cfg-gemini-group');
  const oaiGrp = body.querySelector<HTMLElement>('#cfg-openai-group');
  const gemModel = body.querySelector<HTMLSelectElement>('#cfg-gemini-model');
  const gemCustomWrap = body.querySelector<HTMLElement>('#cfg-gemini-custom-wrap');
  const oaiPreset = body.querySelector<HTMLSelectElement>('#cfg-openai-preset');
  const oaiUrl = body.querySelector<HTMLInputElement>('#cfg-openai-url');
  const oaiModel = body.querySelector<HTMLInputElement>('#cfg-openai-model');

  provSel?.addEventListener('change', () => {
    const isGem = provSel.value === 'gemini';
    gemGrp?.classList.toggle('hidden', !isGem);
    oaiGrp?.classList.toggle('hidden', isGem);
  });

  gemModel?.addEventListener('change', () => {
    gemCustomWrap?.classList.toggle('hidden', gemModel.value !== '__custom__');
  });

  oaiPreset?.addEventListener('change', () => {
    const found = OPENAI_PRESETS.find((p) => p.id === oaiPreset.value);
    if (found && oaiUrl && oaiModel) {
      if (found.url) oaiUrl.value = found.url;
      if (found.defaultModel) oaiModel.value = found.defaultModel;
    }
  });
}

export function openVerdictModal(params: {
  modal: ModalManager;
  caseObj: CaseDefinition;
  state: CaseSaveState;
  verdict: AccusationVerdict;
  onReplay: () => void;
  onHub: () => void;
  onNextCase?: () => void;
}): void {
  const { modal, caseObj, state, verdict, onReplay, onHub, onNextCase } = params;
  const artSrc = ARTWORK[caseObj.id as ArtworkKey] ?? ARTWORK.hub;
  const totalClues = Object.keys(caseObj.clues).length;
  const brokenCount = Object.keys(caseObj.suspects).filter((id) => state.psychBroken[id]).length;

  const row = (label: string, ok: boolean, answerText: string) => `
    <div class="clue-card ${ok ? '' : 'secret'}">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
        <span style="font-weight:700;font-size:12.5px">${escapeHtml(label)}</span>
        <span class="pill ${ok ? 'pill-emerald' : 'pill-crimson'}">${ok ? 'Chính xác' : 'Chưa khớp'}</span>
      </div>
      <div class="clue-desc" style="color:var(--ink);margin-top:4px">${escapeHtml(answerText)}</div>
    </div>
  `;

  const truthHtml = caseObj.accusation.truthParagraphs
    .map((p) => `<p style="margin:0 0 8px;color:var(--ink)">${escapeHtml(p)}</p>`)
    .join('');

  const newAchHtml =
    verdict.newlyUnlockedAchievements.length > 0
      ? `<div class="clue-card" style="border-color:var(--brass);background:var(--brass-tint)">
          <div class="clue-title">Thành tựu mới mở khóa</div>
          <div class="clue-desc" style="color:var(--ink)">${verdict.newlyUnlockedAchievements
            .map((a) => escapeHtml(a.title))
            .join(' • ')}</div>
        </div>`
      : '';

  const html = `
    <div class="verdict-hero">
      <img class="verdict-hero-bg" src="${artSrc}" alt="${escapeHtml(caseObj.title)}" />
      <div class="verdict-hero-scrim" aria-hidden="true"></div>
      <div class="verdict-hero-content">
        <div class="verdict-hero-badge ${verdict.solved ? 'solved' : 'failed'}">${escapeHtml(caseObj.code)} • ${verdict.correctCount}/3 yếu tố</div>
        <h3 style="margin:8px 0 6px;font-family:var(--font-display);font-size:21px;color:var(--overlay-ink)">${escapeHtml(verdict.rankLabel)}</h3>
        <div class="verdict-stats-row tabular">
          <span>Còn ${state.time}/${caseObj.maxTime} lượt</span>
          <span>Lý trí ${state.sanity}/100</span>
          <span>Manh mối ${state.clues.length}/${totalClues}</span>
          <span>Vỡ tâm lý ${brokenCount}/${Object.keys(caseObj.suspects).length}</span>
          <span>Suy diễn ${state.deductions.length}/3</span>
        </div>
      </div>
      <div class="wax-seal grade-${verdict.grade}" aria-label="Con dấu xếp hạng ${verdict.grade}">
        <span class="wax-seal-grade">${verdict.grade}</span>
        <span class="wax-seal-sub">NIÊM PHONG</span>
      </div>
    </div>
    ${newAchHtml}
    ${row('1. Hung thủ thực sự', verdict.culpritOk, caseObj.accusation.answerLabels.culprit)}
    ${row('2. Cơ chế gây án & phá phòng kín', verdict.mechanismOk, caseObj.accusation.answerLabels.mechanism)}
    ${row('3. Động cơ & Bằng chứng khóa án', verdict.motiveOk, caseObj.accusation.answerLabels.motive)}
    <div class="clue-card">
      <div class="clue-title" style="margin-bottom:6px">Hồ Sơ Toàn Bộ Sự Thật</div>
      ${truthHtml}
    </div>
  `;

  const actions: ModalActionButton[] = [
    { label: 'Về Mục Lục Hồ Sơ', onClick: () => { modal.close(); onHub(); } },
    { label: 'Điều tra lại vụ này', onClick: () => { modal.close(); onReplay(); } },
  ];
  if (onNextCase) {
    actions.push({
      label: 'Mở vụ án tiếp theo',
      variant: 'primary',
      onClick: () => { modal.close(); onNextCase(); },
    });
  }

  modal.open(`Biên Bản Kết Án — ${caseObj.title}`, html, actions);
}

export function openSaveCodeModal(params: {
  modal: ModalManager;
  currentCode: string;
  onImportCode: (rawCode: string) => { ok: boolean; error?: string };
  onCopied: () => void;
}): void {
  const { modal, currentCode, onImportCode, onCopied } = params;
  const html = `
    <p style="margin:0;color:var(--ink-muted)">
      Dùng <strong>Mã lưu nhanh</strong> để chuyển tiến độ giữa Messenger, điện thoại và máy tính mà không cần tải file <code>.json</code> (tuyệt đối không chứa API Key).
    </p>
    <div class="form-stack">
      <div>
        <label class="field-label" for="save-code-out">1. Mã tiến độ hiện tại của bạn</label>
        <textarea id="save-code-out" class="field-textarea tabular" rows="3" readonly>${escapeHtml(currentCode)}</textarea>
      </div>
      <div>
        <button type="button" id="btn-copy-save-code" class="btn btn-primary btn-sm">
          ${iconSvg('download', 'icon-sm')}
          <span>Sao chép mã tiến độ</span>
        </button>
      </div>
      <div style="border-top:1px solid var(--border);padding-top:12px">
        <label class="field-label" for="save-code-in">2. Dán mã tiến độ (hoặc JSON từ v1.4/v2) để khôi phục</label>
        <textarea id="save-code-in" class="field-textarea tabular" rows="3" placeholder="Dán chuỗi HSSM2:... hoặc nội dung JSON tại đây..."></textarea>
        <div id="save-code-err" class="hidden psych-event-banner up" style="margin-top:8px"></div>
      </div>
    </div>
  `;

  modal.open('Mã Lưu Nhanh (Điện Thoại & Messenger)', html, [
    { label: 'Đóng', onClick: () => modal.close() },
    {
      label: 'Nạp mã tiến độ',
      variant: 'primary',
      onClick: () => {
        const body = modal.getBodyElement();
        const input = body?.querySelector<HTMLTextAreaElement>('#save-code-in')?.value ?? '';
        const errBox = body?.querySelector<HTMLElement>('#save-code-err');
        const res = onImportCode(input);
        if (!res.ok) {
          if (errBox) {
            errBox.textContent = res.error ?? 'Mã tiến độ không hợp lệ.';
            errBox.classList.remove('hidden');
          }
          return;
        }
        modal.close();
      },
    },
  ]);

  const body = modal.getBodyElement();
  const copyBtn = body?.querySelector<HTMLButtonElement>('#btn-copy-save-code');
  const outArea = body?.querySelector<HTMLTextAreaElement>('#save-code-out');
  copyBtn?.addEventListener('click', () => {
    if (!outArea) return;
    outArea.select();
    if (navigator.clipboard?.writeText) {
      void navigator.clipboard
        .writeText(outArea.value)
        .then(() => onCopied())
        .catch(() => {
          document.execCommand('copy');
          onCopied();
        });
    } else {
      document.execCommand('copy');
      onCopied();
    }
  });
}
