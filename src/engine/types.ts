export type PsychDifficulty = 'simple' | 'normal' | 'hard';
export type ThemeMode = 'dark' | 'light';
export type LogTone = 'normal' | 'clue' | 'warning' | 'danger' | 'success' | 'deduction';
export type AiProvider = 'gemini' | 'openai';
export type RankGrade = 'S' | 'A' | 'B' | 'C' | 'F';
export type NotebookTab = 'clues' | 'items' | 'timeline' | 'deduction' | 'notes';
export type InterrogationTab = 'questions' | 'present' | 'ai';

export interface SpotSanityReduction {
  itemId: string;
  newCost: number;
}

export interface LocationSpot {
  id: string;
  label: string;
  costTime: number;
  costSanity: number;
  reducedSanityWithItem?: SpotSanityReduction;
  resultText?: string;
  resultTextWithItem?: string;
  resultTextNoItem?: string;
  unlockClues: string[];
  unlockItems: string[];
}

export interface CaseLocation {
  id: string;
  name: string;
  subtitle: string;
  desc: string;
  spots: LocationSpot[];
}

export interface SuspectQuestion {
  id: string;
  label: string;
  answer: string;
}

export interface EvidenceResponse {
  text: string;
  unlockClues?: string[];
}

export interface CaseSuspect {
  id: string;
  name: string;
  role: string;
  initialDesc: string;
  questions: SuspectQuestion[];
  evidenceResponses: Record<string, EvidenceResponse>;
}

export interface CaseClue {
  tag: string;
  title: string;
  desc: string;
}

export interface CaseItem {
  name: string;
  desc: string;
}

export interface CaseHint {
  missingClue: string;
  text: string;
}

export interface AccusationOption {
  value: string;
  label: string;
}

export interface CaseAccusation {
  culprits: AccusationOption[];
  mechanisms: AccusationOption[];
  motives: AccusationOption[];
  answer: {
    culprit: string;
    mechanism: string;
    motive: string;
  };
  answerLabels: {
    culprit: string;
    mechanism: string;
    motive: string;
  };
  truthParagraphs: string[];
}

export interface CaseDefinition {
  id: string;
  code: string;
  date: string;
  title: string;
  difficultyLabel: string;
  teaser: string;
  brief: string;
  startLog: string;
  maxTime: number;
  maxSanity: number;
  defaultLocation: string;
  sanityFailTip: string;
  locations: Record<string, CaseLocation>;
  suspects: Record<string, CaseSuspect>;
  clues: Record<string, CaseClue>;
  items: Record<string, CaseItem>;
  hints: CaseHint[];
  accusation: CaseAccusation;
}

export interface SuspectDeepSecret {
  clueId: string;
  title: string;
  monologue: string;
}

export interface SuspectPsychProfile {
  isCulprit: boolean;
  age: number;
  ageStage: string;
  threshold: number;
  bluffRecovery: number;
  questionStress: number;
  background: string;
  defenseMechanism: string;
  weaknessHint: string;
  evidenceStress: Record<string, number>;
  deepSecret: SuspectDeepSecret;
  voice: string;
  secret: string;
  quickPrompts: string[];
}

export interface DeductionRecipe {
  id: string;
  caseId: string;
  pair: [string, string];
  title: string;
  conclusion: string;
  connectsTo: 'culprit' | 'mechanism' | 'motive';
}

export interface TimelineEventDef {
  id: string;
  caseId: string;
  time: string;
  sortOrder: number;
  title: string;
  detail: string;
  clueId: string;
  anomaly?: boolean;
}

export interface StoryLogEntry {
  tag: string;
  text: string;
  tone: LogTone;
  turn: number;
  timestamp?: number;
}

export interface PsychLastEvent {
  delta: number;
  reason: string;
  brokenNow?: boolean;
}

export interface AiChatMessage {
  role: 'user' | 'model';
  text: string;
  attachedLabel?: string | null;
  emotion?: string;
  stressDelta?: number;
  psychReason?: string;
}

export interface CaseSaveState {
  caseId: string;
  time: number;
  sanity: number;
  activeType: 'location' | 'suspect';
  activeId: string;
  notebookTab: NotebookTab;
  interrogationTab: InterrogationTab;
  mobileTab: 'map' | 'main' | 'notebook';
  inspectedSpots: string[];
  askedQuestions: string[];
  presentedPairs: string[];
  clues: string[];
  items: string[];
  deductions: string[];
  notes: string;
  usedHint: boolean;
  lockedHardMode: boolean;
  finished: boolean;
  lastAccusation?: {
    culprit: string;
    mechanism: string;
    motive: string;
    grade: RankGrade;
    correctCount: number;
  };
  logs: StoryLogEntry[];
  aiChats: Record<string, AiChatMessage[]>;
  aiMood: Record<string, string>;
  psychStress: Record<string, number>;
  psychBroken: Record<string, boolean>;
  psychDiscovered: Record<string, string[]>;
  psychLastEvent: Record<string, PsychLastEvent | null>;
}

export interface CaseRecord {
  solved: boolean;
  grade: RankGrade;
  rankLabel: string;
  isS: boolean;
  bestTimeLeft: number;
  bestSanity: number;
  cluesFound: number;
  totalClues: number;
  brokenCount: number;
  totalSuspects: number;
  deductionsFound: number;
}

export interface AchievementProgress {
  unlockedSecrets: string[];
  brokenCulprits: string[];
  allCluesCases: string[];
  allSecretsCases: string[];
  totalCluesEver: number;
  aiQuestions: number;
  solvedNoHint: number;
  solvedHighSanity: number;
  solvedFast: number;
  solvedHardAiWithSecret: number;
  deductionsCompleted: number;
}

export interface AchievementUnlockRecord {
  unlockedAt: number;
}

export interface AppStore {
  schemaVersion: 2;
  theme: ThemeMode;
  soundEnabled: boolean;
  saves: Record<string, CaseSaveState>;
  records: Record<string, CaseRecord>;
  achievements: Record<string, AchievementUnlockRecord>;
  achProgress: AchievementProgress;
}

export interface AiConfig {
  provider: AiProvider;
  apiKey: string;
  geminiModel: string;
  geminiCustomModel: string;
  openaiPreset: string;
  openaiUrl: string;
  openaiModel: string;
  turnCost: 0 | 1;
  psychDifficulty: PsychDifficulty;
}

export type AchievementCategory = 'investigation' | 'psychology' | 'mastery' | 'ai';
export type AchievementTier = 'bronze' | 'silver' | 'gold' | 'legendary';

export interface AchievementDef {
  id: string;
  category: AchievementCategory;
  tier: AchievementTier;
  iconKey: string;
  title: string;
  desc: string;
  getProgress: (p: AchievementProgress, store: AppStore, cases: CaseDefinition[]) => {
    cur: number;
    max: number;
    unit: string;
  };
}

export interface PsychStageInfo {
  stage: 1 | 2 | 3 | 4;
  pct: number;
  label: string;
  tone: 'stable' | 'shaken' | 'cracking' | 'broken';
}

export interface AccusationVerdict {
  grade: RankGrade;
  rankLabel: string;
  solved: boolean;
  isS: boolean;
  correctCount: number;
  culpritOk: boolean;
  mechanismOk: boolean;
  motiveOk: boolean;
  newlyUnlockedAchievements: AchievementDef[];
}
