import { CASES, getCaseById } from '../data/cases';
import { evaluateAchievements } from '../engine/achievementEngine';
import {
  askQuestion,
  attemptDeduction,
  clearSuspectAiChat,
  createFreshCaseState,
  inspectSpot,
  notifyPsychModeChanged,
  presentEvidence,
  submitAccusation,
  useHint,
} from '../engine/gameEngine';
import {
  createEmptyStore,
  decodeSaveCode,
  encodeSaveCode,
  exportStoreJson,
  loadAiConfig,
  loadAppStore,
  parseImportedStore,
  saveAiConfig,
  saveAppStore,
} from '../engine/storage';
import type {
  AchievementDef,
  AiConfig,
  AppStore,
  CaseSaveState,
  InterrogationTab,
  NotebookTab,
  PsychDifficulty,
} from '../engine/types';
import { AiInterrogationController, isAiConfigured } from '../services/aiService';
import { AtmosphericAudioService } from '../services/audioService';
import { renderCaseMarkup } from './components/caseView';
import { renderHubMarkup } from './components/hubView';
import {
  ModalManager,
  openAchievementsModal,
  openAiSettingsModal,
  openConfirmModal,
  openGuideModal,
  openSaveCodeModal,
  openVerdictModal,
} from './components/modals';
import { escapeHtml } from './helpers';
import { iconSvg } from './icons';

export class AppController {
  private readonly appEl: HTMLElement;
  private readonly vignetteEl: HTMLElement;
  private readonly toastEl: HTMLElement;
  private readonly modal: ModalManager;
  private readonly audio = new AtmosphericAudioService();
  private readonly aiController = new AiInterrogationController();

  private store: AppStore;
  private aiConfig: AiConfig;
  private currentView: 'hub' | 'case' = 'hub';
  private activeCaseId: string | null = null;
  private selectedEvidenceId: string | null = null;
  private deductionSelection: string[] = [];
  private aiErrors = new Map<string, string>();
  private deductionFeedback: { type: 'ok' | 'err'; text: string } | null = null;
  private fracturedNow = false;
  private notesDebounceTimer: number | null = null;
  private showInAppBanner = false;

  constructor(
    appEl: HTMLElement,
    vignetteEl: HTMLElement,
    toastEl: HTMLElement,
    modalRoot: HTMLElement,
  ) {
    this.appEl = appEl;
    this.vignetteEl = vignetteEl;
    this.toastEl = toastEl;
    this.modal = new ModalManager(modalRoot);

    const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
    this.showInAppBanner = /FBAN|FBAV|Messenger|Instagram|Zalo/i.test(ua);

    this.store = loadAppStore();
    this.aiConfig = loadAiConfig();
    this.audio.setEnabled(this.store.soundEnabled);
    this.applyTheme();
    evaluateAchievements(this.store);
    this.persistStore();

    this.bindGlobalEvents();
    this.render();
  }

  private persistStore(): void {
    saveAppStore(this.store);
  }

  private persistAiConfig(): void {
    saveAiConfig(this.aiConfig);
  }

  private applyTheme(): void {
    document.documentElement.setAttribute('data-theme', this.store.theme);
  }

  private updateSanityAtmosphere(): void {
    this.vignetteEl.classList.remove('mid', 'low');
    if (this.currentView !== 'case' || !this.activeCaseId) return;
    const state = this.store.saves[this.activeCaseId];
    if (!state) return;
    if (state.sanity <= 30) {
      this.vignetteEl.classList.add('low');
    } else if (state.sanity <= 60) {
      this.vignetteEl.classList.add('mid');
    }
  }

  private clearToasts(): void {
    this.toastEl.innerHTML = '';
  }

  private showToast(title: string, desc: string, iconName = 'trophy'): void {
    // Giữ tối đa 2 thông báo cùng lúc để không che khuất giao diện
    while (this.toastEl.children.length >= 2) {
      this.toastEl.firstElementChild?.remove();
    }
    const card = document.createElement('div');
    card.className = 'toast-card';
    card.innerHTML = `
      <div class="toast-icon">${iconSvg(iconName)}</div>
      <div style="min-width:0">
        <div class="toast-title">${escapeHtml(title)}</div>
        <div class="toast-desc">${escapeHtml(desc)}</div>
      </div>
    `;
    this.toastEl.appendChild(card);
    window.setTimeout(() => {
      card.remove();
    }, 4200);
  }

  private announceAchievements(list: AchievementDef[]): void {
    if (list.length === 0) return;
    if (list.length === 1) {
      this.showToast(`Mở khóa: ${list[0].title}`, list[0].desc, list[0].iconKey);
      return;
    }
    const names = list.map((a) => a.title).join(', ');
    this.showToast(`Mở khóa ${list.length} thành tựu mới`, names, 'trophy');
  }

  private getCurrentCaseState(): CaseSaveState | null {
    if (!this.activeCaseId) return null;
    return this.store.saves[this.activeCaseId] ?? null;
  }

  private openCase(caseId: string, forceReset = false): void {
    const caseObj = getCaseById(caseId);
    if (!caseObj) return;
    if (forceReset || !this.store.saves[caseId]) {
      this.store.saves[caseId] = createFreshCaseState(
        caseObj,
        this.aiConfig.psychDifficulty,
        isAiConfigured(this.aiConfig),
      );
    }
    this.activeCaseId = caseId;
    this.currentView = 'case';
    this.selectedEvidenceId = null;
    this.deductionSelection = [];
    this.deductionFeedback = null;
    this.audio.play('paper');
    this.persistStore();
    this.render();
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }

  private render(): void {
    // Preserve scroll positions across selective updates (fixes v1.4 scroll jump bug)
    const prevLogScroll = this.appEl.querySelector<HTMLElement>('#story-log')?.scrollTop ?? 0;
    const prevNotebookScroll = this.appEl.querySelector<HTMLElement>('#notebook-body')?.scrollTop ?? 0;
    const prevAiScroll = this.appEl.querySelector<HTMLElement>('#ai-chat-log')?.scrollTop ?? 0;

    if (this.currentView === 'hub' || !this.activeCaseId) {
      this.appEl.innerHTML = renderHubMarkup({
        store: this.store,
        aiConfig: this.aiConfig,
        ambienceActive: this.audio.isAmbienceRunning(),
        showInAppBanner: this.showInAppBanner,
      });
    } else {
      const caseObj = getCaseById(this.activeCaseId);
      const state = this.getCurrentCaseState();
      if (!caseObj || !state) {
        this.currentView = 'hub';
        this.render();
        return;
      }
      const busy =
        state.activeType === 'suspect' && this.aiController.isBusy(caseObj.id, state.activeId);
      const scopedAiError =
        state.activeType === 'suspect'
          ? (this.aiErrors.get(`${caseObj.id}:${state.activeId}`) ?? null)
          : null;

      this.appEl.innerHTML = renderCaseMarkup({
        caseObj,
        state,
        store: this.store,
        aiConfig: this.aiConfig,
        selectedEvidenceId: this.selectedEvidenceId,
        deductionSelection: this.deductionSelection,
        aiBusyForActiveSuspect: busy,
        aiError: scopedAiError,
        deductionFeedback: this.deductionFeedback,
        ambienceActive: this.audio.isAmbienceRunning(),
        fracturedNow: this.fracturedNow,
      });
      this.fracturedNow = false;
    }

    this.updateSanityAtmosphere();

    const newLog = this.appEl.querySelector<HTMLElement>('#story-log');
    if (newLog) newLog.scrollTop = prevLogScroll;
    const newNotebook = this.appEl.querySelector<HTMLElement>('#notebook-body');
    if (newNotebook) newNotebook.scrollTop = prevNotebookScroll;
    const newAiLog = this.appEl.querySelector<HTMLElement>('#ai-chat-log');
    if (newAiLog) newAiLog.scrollTop = prevAiScroll;

    this.bindDynamicInputs();
  }

  private bindDynamicInputs(): void {
    const importInput = this.appEl.querySelector<HTMLInputElement>('#hub-import-input');
    importInput?.addEventListener('change', () => {
      const file = importInput.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const text = typeof reader.result === 'string' ? reader.result : '';
        const res = parseImportedStore(text);
        if (!res.ok) {
          this.audio.play('warning');
          this.showToast('Nhập hồ sơ thất bại', res.error, 'alert');
          importInput.value = '';
          return;
        }
        const migrated = res.store;
        migrated.theme = this.store.theme;
        migrated.soundEnabled = this.store.soundEnabled;
        this.store = migrated;
        evaluateAchievements(this.store);
        this.persistStore();
        this.showToast('Nhập hồ sơ thành công', 'Đã nạp và đồng bộ tiến độ (hỗ trợ cả file lưu v1.4).', 'upload');
        this.render();
      };
      reader.readAsText(file, 'utf-8');
    });

    const psychSel = this.appEl.querySelector<HTMLSelectElement>('#case-psych-select');
    psychSel?.addEventListener('change', () => {
      const mode = psychSel.value as PsychDifficulty;
      this.setPsychDifficulty(mode);
    });

    const notesEl = this.appEl.querySelector<HTMLTextAreaElement>('#case-notes-area');
    notesEl?.addEventListener('input', () => {
      const state = this.getCurrentCaseState();
      if (!state) return;
      state.notes = notesEl.value;
      if (this.notesDebounceTimer !== null) {
        window.clearTimeout(this.notesDebounceTimer);
      }
      this.notesDebounceTimer = window.setTimeout(() => {
        this.persistStore();
      }, 300);
    });

    const aiInput = this.appEl.querySelector<HTMLTextAreaElement>('#ai-input-box');
    aiInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        const state = this.getCurrentCaseState();
        if (state && state.activeType === 'suspect') {
          void this.handleSendAiQuestion(state.activeId);
        }
      }
    });
  }

  private setPsychDifficulty(mode: PsychDifficulty): void {
    this.aiConfig.psychDifficulty = mode;
    notifyPsychModeChanged(this.store, mode, isAiConfigured(this.aiConfig));
    this.persistAiConfig();
    this.persistStore();
    this.render();
  }

  private bindGlobalEvents(): void {
    this.appEl.addEventListener('click', (e) => {
      const target = (e.target as HTMLElement).closest<HTMLElement>('[data-action]');
      if (!target) return;
      const action = target.dataset.action;
      if (!action) return;
      this.handleAction(action, target);
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.modal.isOpen()) {
        this.modal.close();
        return;
      }

      if (e.altKey && e.key.toLowerCase() === 't') {
        e.preventDefault();
        this.toggleTheme();
        return;
      }

      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') return;

      if (this.currentView === 'case' && !this.modal.isOpen()) {
        const tabMap: Record<string, NotebookTab> = {
          '1': 'clues',
          '2': 'items',
          '3': 'timeline',
          '4': 'deduction',
          '5': 'notes',
        };
        const chosen = tabMap[e.key];
        const state = this.getCurrentCaseState();
        if (chosen && state) {
          state.notebookTab = chosen;
          this.persistStore();
          this.render();
        }
      }
    });
  }

  private toggleTheme(): void {
    this.store.theme = this.store.theme === 'dark' ? 'light' : 'dark';
    this.applyTheme();
    this.persistStore();
    this.render();
  }

  private handleAction(action: string, el: HTMLElement): void {
    const state = this.getCurrentCaseState();

    switch (action) {
      case 'toggle-theme':
        this.toggleTheme();
        break;

      case 'toggle-sound':
        this.store.soundEnabled = !this.store.soundEnabled;
        this.audio.setEnabled(this.store.soundEnabled);
        this.persistStore();
        this.render();
        break;

      case 'toggle-ambience':
        if (!this.store.soundEnabled) {
          this.store.soundEnabled = true;
          this.audio.setEnabled(true);
        }
        this.audio.toggleAmbience();
        this.persistStore();
        this.render();
        break;

      case 'open-achievements':
        openAchievementsModal(this.modal, this.store);
        break;

      case 'open-guide':
        openGuideModal(this.modal);
        break;

      case 'open-ai-settings':
        openAiSettingsModal(this.modal, this.aiConfig, (updated) => {
          this.aiConfig = updated;
          notifyPsychModeChanged(this.store, this.aiConfig.psychDifficulty, isAiConfigured(this.aiConfig));
          this.persistAiConfig();
          this.persistStore();
          this.showToast('Đã lưu cấu hình AI', 'Thiết lập hỏi cung AI đã được cập nhật cục bộ.', 'sliders');
          this.render();
        });
        break;

      case 'set-psych-mode': {
        const mode = el.dataset.mode as PsychDifficulty | undefined;
        if (mode) this.setPsychDifficulty(mode);
        break;
      }

      case 'open-case': {
        const caseId = el.dataset.caseId;
        if (caseId) this.openCase(caseId, false);
        break;
      }

      case 'reset-case-hub': {
        const caseId = el.dataset.caseId;
        if (!caseId) return;
        const c = getCaseById(caseId);
        openConfirmModal(
          this.modal,
          'Bắt đầu lại vụ án?',
          `Tiến độ đang điều tra của "${c?.title ?? caseId}" sẽ được làm mới về lượt đầu tiên (kỷ lục đã phá án vẫn được giữ).`,
          'Làm mới vụ án',
          () => this.openCase(caseId, true),
        );
        break;
      }

      case 'back-hub':
        this.currentView = 'hub';
        this.audio.play('paper');
        this.render();
        break;

      case 'dismiss-inapp-banner':
        this.showInAppBanner = false;
        this.render();
        break;

      case 'open-save-code':
        openSaveCodeModal({
          modal: this.modal,
          currentCode: encodeSaveCode(this.store),
          onCopied: () => {
            this.showToast('Đã sao chép mã tiến độ', 'Dán mã này trên thiết bị khác để tiếp tục phá án.', 'key');
          },
          onImportCode: (rawCode) => {
            const res = decodeSaveCode(rawCode);
            if (!res.ok) return { ok: false, error: res.error };
            const migrated = res.store;
            migrated.theme = this.store.theme;
            migrated.soundEnabled = this.store.soundEnabled;
            this.store = migrated;
            evaluateAchievements(this.store);
            this.persistStore();
            this.showToast('Khôi phục thành công', 'Đã nạp tiến độ từ Mã lưu nhanh.', 'upload');
            this.render();
            return { ok: true };
          },
        });
        break;

      case 'export-save': {
        const json = exportStoreJson(this.store);
        const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'ho_so_suong_mu_v2_save.json';
        a.click();
        URL.revokeObjectURL(url);
        this.showToast('Đã xuất file lưu', 'File sao lưu JSON không chứa API Key của bạn.', 'download');
        break;
      }

      case 'clear-all':
        openConfirmModal(
          this.modal,
          'Xóa toàn bộ tiến độ?',
          'Mọi bản lưu điều tra, kỷ lục xếp hạng và thành tựu trên trình duyệt này sẽ bị xóa sạch (API Key AI vẫn giữ nguyên).',
          'Xóa toàn bộ',
          () => {
            const theme = this.store.theme;
            const sound = this.store.soundEnabled;
            this.store = createEmptyStore();
            this.store.theme = theme;
            this.store.soundEnabled = sound;
            this.activeCaseId = null;
            this.currentView = 'hub';
            this.persistStore();
            this.render();
          },
        );
        break;

      case 'set-mobile-tab': {
        if (!state) return;
        const tab = el.dataset.tab as CaseSaveState['mobileTab'] | undefined;
        if (tab) {
          state.mobileTab = tab;
          this.persistStore();
          this.render();
        }
        break;
      }

      case 'select-location': {
        if (!state) return;
        const id = el.dataset.id;
        if (!id) return;
        state.activeType = 'location';
        state.activeId = id;
        state.mobileTab = 'main';
        this.selectedEvidenceId = null;
        this.audio.play('paper');
        this.persistStore();
        this.render();
        break;
      }

      case 'select-suspect': {
        if (!state) return;
        const id = el.dataset.id;
        if (!id) return;
        state.activeType = 'suspect';
        state.activeId = id;
        state.mobileTab = 'main';
        this.selectedEvidenceId = null;
        this.audio.play('paper');
        this.persistStore();
        this.render();
        break;
      }

      case 'set-interrogation-tab': {
        if (!state) return;
        const tab = el.dataset.tab as InterrogationTab | undefined;
        if (tab) {
          state.interrogationTab = tab;
          this.persistStore();
          this.render();
        }
        break;
      }

      case 'set-notebook-tab': {
        if (!state) return;
        const tab = el.dataset.tab as NotebookTab | undefined;
        if (tab) {
          state.notebookTab = tab;
          this.deductionFeedback = null;
          this.persistStore();
          this.render();
        }
        break;
      }

      case 'inspect-spot': {
        if (!state || !this.activeCaseId) return;
        const spotId = el.dataset.spotId;
        if (!spotId) return;
        const res = inspectSpot(this.activeCaseId, spotId, state, this.store);
        if (!res.ok) {
          this.showToast('Không thể khám', res.reason ?? 'Hành động bị khóa.', 'alert');
          return;
        }
        if (res.sanityZero) {
          this.audio.play('fracture');
          const caseObj = getCaseById(this.activeCaseId);
          this.modal.open('Lý Trí Cạn Kiệt — Vụ Án Thất Bại', `<p>${escapeHtml(caseObj?.sanityFailTip ?? '')}</p>`, [
            { label: 'Về Mục Lục', onClick: () => { this.modal.close(); this.currentView = 'hub'; this.render(); } },
            { label: 'Chơi lại vụ này', variant: 'primary', onClick: () => { this.modal.close(); this.openCase(this.activeCaseId!, true); } },
          ]);
        } else if (state.sanity <= 30) {
          this.audio.play('heartbeat');
        } else if ((res.addedClues?.length ?? 0) > 0 || (res.addedItems?.length ?? 0) > 0) {
          this.audio.play('clue');
        } else if (state.time <= 5) {
          this.audio.play('tick');
        } else {
          this.audio.play('paper');
        }
        this.announceAchievements(res.unlockedAchievements);
        this.persistStore();
        this.render();
        break;
      }

      case 'ask-question': {
        if (!state || !this.activeCaseId) return;
        const sId = el.dataset.suspectId;
        const qId = el.dataset.questionId;
        if (!sId || !qId) return;
        const res = askQuestion(this.activeCaseId, sId, qId, state, this.store);
        if (res.brokenNow) {
          this.fracturedNow = true;
          this.audio.play('fracture');
        } else {
          this.audio.play('paper');
        }
        this.announceAchievements(res.unlockedAchievements);
        this.persistStore();
        this.render();
        break;
      }

      case 'select-evidence': {
        const eid = el.dataset.evidenceId ?? null;
        this.selectedEvidenceId = this.selectedEvidenceId === eid ? null : eid;
        this.render();
        break;
      }

      case 'confirm-present-evidence': {
        if (!state || !this.activeCaseId) return;
        const sId = el.dataset.suspectId;
        const eid = el.dataset.evidenceId;
        if (!sId || !eid) return;
        const res = presentEvidence(this.activeCaseId, sId, eid, state, this.store);
        if (!res.ok) {
          this.showToast('Không thể đối chất', res.reason ?? 'Hết lượt.', 'alert');
          return;
        }
        if (res.brokenNow) {
          this.fracturedNow = true;
          this.audio.play('fracture');
        } else if ((res.addedClues?.length ?? 0) > 0) {
          this.audio.play('clue');
        } else {
          this.audio.play('warning');
        }
        this.announceAchievements(res.unlockedAchievements);
        this.persistStore();
        this.render();
        break;
      }

      case 'toggle-deduction-clue': {
        const cid = el.dataset.clueId;
        if (!cid) return;
        this.deductionFeedback = null;
        if (this.deductionSelection.includes(cid)) {
          this.deductionSelection = this.deductionSelection.filter((x) => x !== cid);
        } else if (this.deductionSelection.length < 2) {
          this.deductionSelection.push(cid);
        } else {
          this.deductionSelection = [this.deductionSelection[1], cid];
        }
        this.render();
        break;
      }

      case 'clear-deduction':
        this.deductionSelection = [];
        this.deductionFeedback = null;
        this.render();
        break;

      case 'run-deduction': {
        if (!state || !this.activeCaseId || this.deductionSelection.length !== 2) return;
        const [a, b] = this.deductionSelection;
        const res = attemptDeduction(this.activeCaseId, a, b, state, this.store);
        if (res.ok && res.deductionUnlocked) {
          this.deductionSelection = [];
          this.deductionFeedback = {
            type: 'ok',
            text: `Khớp mâu thuẫn: ${res.deductionUnlocked.title}`,
          };
          this.audio.play('deduction');
          this.announceAchievements(res.unlockedAchievements);
          this.persistStore();
        } else {
          this.deductionFeedback = {
            type: 'err',
            text: res.reason ?? 'Chưa khớp mâu thuẫn trực tiếp.',
          };
          this.audio.play('warning');
        }
        this.render();
        break;
      }

      case 'use-hint': {
        if (!state || !this.activeCaseId) return;
        const res = useHint(this.activeCaseId, state, this.store);
        if (!res.ok) {
          this.showToast('Chưa thể dùng gợi ý', res.reason ?? '', 'alert');
          return;
        }
        this.audio.play('clue');
        this.showToast('Suy luận nội tâm (-2 lượt)', res.hintText ?? '', 'lamp');
        this.persistStore();
        this.render();
        break;
      }

      case 'reset-case': {
        if (!this.activeCaseId) return;
        const cid = this.activeCaseId;
        openConfirmModal(
          this.modal,
          'Chơi lại vụ án này?',
          'Toàn bộ lượt điều tra và manh mối hiện tại của vụ án sẽ trở về ban đầu.',
          'Chơi lại ngay',
          () => this.openCase(cid, true),
        );
        break;
      }

      case 'fill-ai-prompt': {
        const prompt = el.dataset.prompt ?? '';
        const box = this.appEl.querySelector<HTMLTextAreaElement>('#ai-input-box');
        if (box) {
          box.value = prompt;
          box.focus();
        }
        break;
      }

      case 'clear-ai-chat': {
        if (!state || !this.activeCaseId) return;
        const sId = el.dataset.suspectId;
        if (!sId || this.aiController.isBusy(this.activeCaseId, sId)) return;
        clearSuspectAiChat(state, sId);
        this.aiErrors.delete(`${this.activeCaseId}:${sId}`);
        this.persistStore();
        this.render();
        break;
      }

      case 'send-ai-question': {
        const sId = el.dataset.suspectId;
        if (sId) void this.handleSendAiQuestion(sId);
        break;
      }

      case 'submit-accusation': {
        if (!state || !this.activeCaseId) return;
        const caseObj = getCaseById(this.activeCaseId);
        if (!caseObj) return;
        const culprit = this.appEl.querySelector<HTMLSelectElement>('#acc-culprit')?.value ?? '';
        const mechanism = this.appEl.querySelector<HTMLSelectElement>('#acc-mechanism')?.value ?? '';
        const motive = this.appEl.querySelector<HTMLSelectElement>('#acc-motive')?.value ?? '';

        const verdict = submitAccusation(
          this.activeCaseId,
          { culprit, mechanism, motive },
          state,
          this.store,
          this.aiConfig,
        );
        if (!verdict) return;

        this.audio.play('seal');
        this.clearToasts();
        this.persistStore();
        this.render();

        const idx = CASES.findIndex((c) => c.id === caseObj.id);
        const nextCase = idx >= 0 && idx + 1 < CASES.length ? CASES[idx + 1] : undefined;

        openVerdictModal({
          modal: this.modal,
          caseObj,
          state,
          verdict,
          onReplay: () => this.openCase(caseObj.id, true),
          onHub: () => {
            this.currentView = 'hub';
            this.render();
          },
          onNextCase: nextCase ? () => this.openCase(nextCase.id, false) : undefined,
        });
        break;
      }
    }
  }

  private async handleSendAiQuestion(suspectId: string): Promise<void> {
    const state = this.getCurrentCaseState();
    if (!state || !this.activeCaseId) return;

    const caseId = this.activeCaseId;
    const errKey = `${caseId}:${suspectId}`;
    const input = this.appEl.querySelector<HTMLTextAreaElement>('#ai-input-box');
    const attach = this.appEl.querySelector<HTMLSelectElement>('#ai-attach-select');
    const question = input?.value.trim() ?? '';
    const attachedId = attach?.value || null;

    if (!question) {
      this.aiErrors.set(errKey, 'Vui lòng nhập câu hỏi chất vấn trước khi gửi.');
      this.render();
      return;
    }

    this.aiErrors.delete(errKey);
    const pendingPromise = this.aiController.sendQuestion({
      caseId,
      suspectId,
      question,
      attachedEvidenceId: attachedId,
      state,
      store: this.store,
      aiConfig: this.aiConfig,
    });

    // Re-render ngay lập tức để hiển thị trạng thái đang gõ cô lập theo nghi phạm
    this.render();

    const res = await pendingPromise;
    const stillViewingSameSuspect =
      this.currentView === 'case' &&
      this.activeCaseId === caseId &&
      this.getCurrentCaseState() === state &&
      state.activeType === 'suspect' &&
      state.activeId === suspectId;

    if (!res.ok) {
      this.aiErrors.set(errKey, res.error ?? 'Gọi AI thất bại.');
      if (stillViewingSameSuspect) {
        this.audio.play('warning');
      }
    } else {
      if (res.brokenNow && stillViewingSameSuspect) {
        this.fracturedNow = true;
        this.audio.play('fracture');
      } else if (stillViewingSameSuspect) {
        this.audio.play('clue');
      }
      this.announceAchievements(res.unlockedAchievements);
    }

    this.persistStore();
    if (stillViewingSameSuspect || (this.currentView === 'case' && this.activeCaseId === caseId)) {
      this.render();
    }
  }
}
