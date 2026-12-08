import type { AchievementCategory, AchievementDef, AchievementTier } from '../engine/types';

export const ACH_TIER_LABELS: Record<AchievementTier, string> = {
  bronze: 'Đồng',
  silver: 'Bạc',
  gold: 'Vàng',
  legendary: 'Huyền Thoại',
};

export const ACH_CATEGORIES: { id: 'all' | AchievementCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả (16)' },
  { id: 'investigation', label: 'Điều tra & Manh mối' },
  { id: 'psychology', label: 'Tâm lý & Bí mật' },
  { id: 'mastery', label: 'Phá án & Thử thách' },
  { id: 'ai', label: 'Hỏi cung AI' },
];

export const ACHIEVEMENTS: AchievementDef[] = [
  {
    id: 'first_clue',
    category: 'investigation',
    tier: 'bronze',
    iconKey: 'search',
    title: 'Ánh Đèn Khí Đốt Đầu Tiên',
    desc: 'Thu thập manh mối đầu tiên trong bất kỳ vụ án nào.',
    getProgress: (p) => ({ cur: Math.min(1, p.totalCluesEver), max: 1, unit: 'manh mối' }),
  },
  {
    id: 'all_clues_one_case',
    category: 'investigation',
    tier: 'silver',
    iconKey: 'compass',
    title: 'Kính Lúp Không Bỏ Sót',
    desc: 'Khám phá 100% toàn bộ manh mối (kể cả manh mối ẩn & bí mật sâu thẳm) trong ít nhất 1 vụ án.',
    getProgress: (p) => ({ cur: Math.min(1, p.allCluesCases.length), max: 1, unit: 'vụ đạt 100%' }),
  },
  {
    id: 'all_clues_all_cases',
    category: 'investigation',
    tier: 'legendary',
    iconKey: 'eye',
    title: 'Mắt Thần Phố Sương Mù',
    desc: 'Khám phá trọn vẹn 100% manh mối trên toàn bộ 5/5 vụ án.',
    getProgress: (p) => ({ cur: p.allCluesCases.length, max: 5, unit: 'vụ đạt 100%' }),
  },
  {
    id: 'guardian_of_sanity',
    category: 'investigation',
    tier: 'silver',
    iconKey: 'shield',
    title: 'Tâm Trí Bất Khả Xâm Phạm',
    desc: 'Phá thành công một vụ án (3/3) với Lý trí còn lại >= 90.',
    getProgress: (p) => ({ cur: Math.min(1, p.solvedHighSanity), max: 1, unit: 'vụ' }),
  },
  {
    id: 'first_breakdown',
    category: 'psychology',
    tier: 'bronze',
    iconKey: 'fracture',
    title: 'Vết Nứt Đầu Tiên',
    desc: 'Phá vỡ Giới Hạn Tâm Lý (100%) của một nhân vật và bộc lộ Bí Mật Sâu Thẳm Nhất đầu tiên.',
    getProgress: (p) => ({ cur: Math.min(1, p.unlockedSecrets.length), max: 1, unit: 'bí mật' }),
  },
  {
    id: 'break_culprit',
    category: 'psychology',
    tier: 'silver',
    iconKey: 'mask',
    title: 'Lột Trần Mặt Nạ Hung Thủ',
    desc: 'Đẩy Hung thủ thực sự của một vụ án đến trạng thái Vỡ Giới Hạn Tâm Lý (100%).',
    getProgress: (p) => ({ cur: Math.min(1, p.brokenCulprits.length), max: 1, unit: 'hung thủ' }),
  },
  {
    id: 'all_secrets_one_case',
    category: 'psychology',
    tier: 'gold',
    iconKey: 'mind',
    title: 'Kẻ Đọc Vị Tâm Hồn',
    desc: 'Phá vỡ giới hạn tâm lý và mở khóa toàn bộ Bí Mật Sâu Thẳm của mọi nhân vật trong cùng 1 vụ án.',
    getProgress: (p) => ({ cur: Math.min(1, p.allSecretsCases.length), max: 1, unit: 'vụ mở hết' }),
  },
  {
    id: 'all_secrets_all_cases',
    category: 'psychology',
    tier: 'legendary',
    iconKey: 'flame',
    title: 'Bậc Thầy Tâm Lý Phố Sương Mù',
    desc: 'Mở khóa trọn bộ 18/18 Bí Mật Sâu Thẳm của tất cả nhân vật trong cả 5 vụ án.',
    getProgress: (p) => ({ cur: p.unlockedSecrets.length, max: 18, unit: 'bí mật sâu thẳm' }),
  },
  {
    id: 'unmask_mastermind',
    category: 'psychology',
    tier: 'gold',
    iconKey: 'key',
    title: 'Kẻ Phá Cánh Cổng Hoàng Hôn',
    desc: 'Phá vỡ ngưỡng tâm lý cực đại (120 điểm) của trùm cuối Roland Sterling ở Vụ Án #05.',
    getProgress: (p) => ({
      cur: p.unlockedSecrets.includes('c5_secret_roland') ? 1 : 0,
      max: 1,
      unit: 'trùm cuối',
    }),
  },
  {
    id: 'first_solved',
    category: 'mastery',
    tier: 'bronze',
    iconKey: 'seal',
    title: 'Hồ Sơ Đóng Dấu Đỏ',
    desc: 'Phá thành công (đúng 3/3 yếu tố) vụ án đầu tiên.',
    getProgress: (_p, store, cases) => ({
      cur: Math.min(1, cases.filter((c) => store.records[c.id]?.solved).length),
      max: 1,
      unit: 'vụ',
    }),
  },
  {
    id: 'first_rank_s',
    category: 'mastery',
    tier: 'silver',
    iconKey: 'star',
    title: 'Tư Duy Sherlock',
    desc: 'Đạt Hạng S (3/3 đúng, Lý trí >= 75, còn >= 4 lượt) trong ít nhất 1 vụ án.',
    getProgress: (_p, store, cases) => ({
      cur: Math.min(1, cases.filter((c) => store.records[c.id]?.isS).length),
      max: 1,
      unit: 'Hạng S',
    }),
  },
  {
    id: 'no_hint_victory',
    category: 'mastery',
    tier: 'silver',
    iconKey: 'feather',
    title: 'Độc Lập Suy Luận',
    desc: 'Phá thành công 1 vụ án (3/3) mà không dùng nút Gợi ý (-2 lượt) lần nào.',
    getProgress: (p) => ({ cur: Math.min(1, p.solvedNoHint), max: 1, unit: 'vụ' }),
  },
  {
    id: 'speed_detective',
    category: 'mastery',
    tier: 'gold',
    iconKey: 'clock',
    title: 'Tốc Độ Sấm Sét',
    desc: 'Phá thành công 1 vụ án (3/3) khi vẫn còn dư >= 8 lượt điều tra.',
    getProgress: (p) => ({ cur: Math.min(1, p.solvedFast), max: 1, unit: 'vụ' }),
  },
  {
    id: 'all_cases_rank_s',
    category: 'mastery',
    tier: 'legendary',
    iconKey: 'crown',
    title: 'Huyền Thoại 1889–1890',
    desc: 'Phá giải trọn vẹn cả 5/5 vụ án đều đạt Hạng S.',
    getProgress: (_p, store, cases) => ({
      cur: cases.filter((c) => store.records[c.id]?.isS).length,
      max: 5,
      unit: 'Hạng S',
    }),
  },
  {
    id: 'ai_interrogator',
    category: 'ai',
    tier: 'bronze',
    iconKey: 'chat',
    title: 'Đối Thoại Trong Sương',
    desc: 'Thực hiện thành công ít nhất 1 lượt Hỏi Cung Tự Do bằng AI (Phương án B).',
    getProgress: (p) => ({ cur: Math.min(1, p.aiQuestions), max: 1, unit: 'lượt hỏi AI' }),
  },
  {
    id: 'hard_mode_master',
    category: 'ai',
    tier: 'gold',
    iconKey: 'lock',
    title: 'Bản Lĩnh Thẩm Vấn Mù',
    desc: 'Phá thành công 1 vụ án (3/3) giữ trọn Chế độ Khó (AI — ẩn bối cảnh & phòng vệ) kèm ít nhất 1 Bí Mật Sâu Thẳm.',
    getProgress: (p) => ({ cur: Math.min(1, p.solvedHardAiWithSecret), max: 1, unit: 'vụ' }),
  },
];

export function getDetectiveTitle(solvedCount: number, sCount: number): string {
  if (sCount >= 5) return 'Đại Thám Tử Hoàng Hôn';
  if (solvedCount >= 5) return 'Kẻ Phá Màn Sương 1890';
  if (solvedCount >= 3) return 'Thanh Tra Hiện Trường';
  if (solvedCount >= 1) return 'Điều Tra Viên Hội Kín';
  return 'Tân Binh Sương Mù';
}
