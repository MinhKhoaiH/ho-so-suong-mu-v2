import type { CaseDefinition, SuspectPsychProfile } from '../engine/types';
import { RAW_CASES } from './cases.raw';
import { RAW_SUSPECT_PROFILES } from './profiles.raw';

/**
 * Bản dữ liệu v2 chuẩn hóa từ v1.4:
 * - Giữ nguyên 100% nội dung 5 vụ án, 77 manh mối (18 bí mật), 27 vật phẩm, 18 nghi phạm.
 * - Vá lỗi #1 của v1.4: Đồng bộ 4 cặp evidenceStress mồ côi vào evidenceResponses (nhất quán Offline & AI).
 * - Vá lỗi #2 của v1.4: Nới biên độ tâm lý cho 4 nghi phạm có biên độ hẹp (4–5 điểm) và nâng nhẹ
 *   quỹ lượt case01 (22 lượt) để người chơi Offline không bị khóa cứng khi trình nhầm 1 bằng chứng.
 */
function buildEnhancedCases(): CaseDefinition[] {
  const cloned: CaseDefinition[] = structuredClone(RAW_CASES);

  const byId = Object.fromEntries(cloned.map((c) => [c.id, c]));

  // Tinh chỉnh tiêu đề 5 vụ án đã được duyệt (v2)
  const v2Titles: Record<string, string> = {
    case01: 'Tiếng Vọng Cõi Âm Trong Căn Phòng Kín',
    case02: 'Nét Sơn Chưa Khô Tại Phòng Triển Lãm Đỏ',
    case03: 'Vị Khách Không Hình Bóng',
    case04: 'Đêm Nguyệt Thực Trên Tháp Cổ',
    case05: 'Hồi Kết Dưới Sương Đen',
  };
  for (const [cid, nextTitle] of Object.entries(v2Titles)) {
    if (byId[cid]) {
      byId[cid].title = nextTitle;
    }
  }

  // Fix #2a: case01 có 9 điểm khám + nhiều lần đối chất => nâng nhẹ maxTime 20 -> 22
  if (byId.case01) {
    byId.case01.maxTime = 22;
    byId.case01.brief = byId.case01.brief.replace('20 lượt', '22 lượt');
    byId.case01.startLog = byId.case01.startLog.replace('20 lượt', '22 lượt');
  }

  // Fix #1: Đồng bộ 4 cặp bằng chứng mồ côi vào evidenceResponses
  if (byId.case03?.suspects.finch) {
    byId.case03.suspects.finch.evidenceResponses.c3_seizure_receipt = {
      text: 'Finch nhìn dòng chữ viết tắt "O.C." trên biên bản rồi hạ giọng đầy bất an: "Chết tiệt... Tôi chỉ buôn ít thuốc phiện lậu chứ không dính dáng tới đường dây Cảng Bạc của Giáo sư Owen đâu! Chính tôi thấy ông ta lượn lờ gần khoang Marcus suốt buổi tối đấy!"',
      unlockClues: [],
    };
  }

  if (byId.case04?.suspects.felix) {
    byId.case04.suspects.felix.evidenceResponses.c4_suicide_note = {
      text: 'Felix run tay lật mặt tờ thư tuyệt mệnh: "Khoan đã... nét mực này cũ kỹ lắm, y hệt cuốn nhật ký năm 1887 mà tôi thấy Bá tước Sebastian đứng lật trong Phòng Bản Đồ lúc 23:50! Thầy Leonard tuyệt đối không thể viết thư tuyệt mệnh bằng giấy xé từ 3 năm trước!"',
      unlockClues: [],
    };
  }

  if (byId.case04?.suspects.gideon) {
    byId.case04.suspects.gideon.evidenceResponses.c4_sawed_railing = {
      text: 'Mặt lão Gideon trắng bệch khi nghe về vết cưa ngầm 3/4 bôi sáp: "Trời ơi... lan can bị cưa sẵn sao?! Tối nay tôi... tôi đã không lên kiểm tra lan can Mái Vòm như lệ thường... Tôi không hề biết chuyện lại thành ra chết người thế này!"',
      unlockClues: [],
    };
  }

  if (byId.case05?.suspects.vivienne) {
    byId.case05.suspects.vivienne.evidenceResponses.c5_mirror_rule = {
      text: 'Vivienne siết chặt chiếc quạt ren, ánh mắt lạnh đi hẳn: "Gương Đảo Ngược Khoảnh Khắc... Hoán đổi hai vật ngang trọng lượng trong bóng tối! Thảo nào ngay giữa 60 giây tắt đèn tôi nghe tiếng lách cách ở Lô hàng số 3 của Roland Sterling!"',
      unlockClues: [],
    };
  }

  return cloned;
}

function buildEnhancedProfiles(): Record<string, SuspectPsychProfile> {
  const cloned: Record<string, SuspectPsychProfile> = structuredClone(RAW_SUSPECT_PROFILES);

  // Fix #2b: Nới biên độ để mọi nghi phạm vẫn có thể phá vỡ tâm lý Offline kể cả sau 1–2 lần thử sai
  if (cloned.finch) {
    cloned.finch.questionStress = 10;
    cloned.finch.evidenceStress = { ...cloned.finch.evidenceStress, c3_opium_tin: 72, c3_seizure_receipt: 30 };
  }
  if (cloned.felix) {
    cloned.felix.questionStress = 10;
    cloned.felix.evidenceStress = { ...cloned.felix.evidenceStress, c4_journal_1887: 58, c4_suicide_note: 28 };
  }
  if (cloned.gideon) {
    cloned.gideon.questionStress = 10;
    cloned.gideon.evidenceStress = { ...cloned.gideon.evidenceStress, c4_red_shard: 66, c4_sawed_railing: 32 };
  }
  if (cloned.vivienne) {
    cloned.vivienne.questionStress = 10;
    cloned.vivienne.evidenceStress = { ...cloned.vivienne.evidenceStress, c5_fake_key_frost: 84, c5_mirror_rule: 36 };
  }

  return cloned;
}

export const CASES: CaseDefinition[] = buildEnhancedCases();
export const SUSPECT_PROFILES: Record<string, SuspectPsychProfile> = buildEnhancedProfiles();

export function getCaseById(caseId: string): CaseDefinition | undefined {
  return CASES.find((c) => c.id === caseId);
}

export function getSuspectProfile(suspectId: string): SuspectPsychProfile | undefined {
  return SUSPECT_PROFILES[suspectId];
}

export const ALL_DEEP_SECRET_IDS: string[] = Object.values(SUSPECT_PROFILES).map(
  (p) => p.deepSecret.clueId,
);
