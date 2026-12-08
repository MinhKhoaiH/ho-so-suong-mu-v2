import type { DeductionRecipe } from '../engine/types';

export const DEDUCTION_RECIPES: DeductionRecipe[] = [
  // CASE 01
  {
    id: 'ded_c1_time_gap',
    caseId: 'case01',
    pair: ['c1_tea_poison', 'c1_watch_2245'],
    title: 'Khoảng trống 30 phút bị đánh tráo',
    conclusion:
      'Arthur Vance đã tử vong vì trà độc lúc ~22:15 nhưng đồng hồ vỡ lại dừng ở 22:45 — hung thủ cố tình đẩy lùi giờ chết để hợp thức hóa ngoại phạm.',
    connectsTo: 'mechanism',
  },
  {
    id: 'ded_c1_fake_voice',
    caseId: 'case01',
    pair: ['c1_echo_relic', 'c1_looping_sound'],
    title: 'Tiếng ho "người sống" là âm thanh nhân tạo',
    conclusion:
      'Tiếng ho lặp đều mỗi 4 phút mà Clara nghe lúc 22:35 khớp tuyệt đối quy luật phát lặp 30 phút của Dị vật Hồi Âm (22:15 → 22:45).',
    connectsTo: 'mechanism',
  },
  {
    id: 'ded_c1_jt_motive',
    caseId: 'case01',
    pair: ['c1_burned_letter', 'c1_swapped_relics'],
    title: 'Động cơ bịt đầu mối của "J.T."',
    conclusion:
      'Tủ tầng hầm thực sự bị đánh tráo 2 cổ vật y hệt lời thư tố cáo J.T. — Bác sĩ Julian Thorne sát hại Vance để bịt miệng trước Hội.',
    connectsTo: 'motive',
  },

  // CASE 02
  {
    id: 'ded_c2_thermal_trap',
    caseId: 'case02',
    pair: ['c2_heater_timer', 'c2_moth_pigment'],
    title: 'Bẫy hơi độc kích hoạt theo nhiệt lúc 21:30',
    conclusion:
      'Bột Mộng Điệp gặp nhiệt độ cao từ đèn sưởi cài hẹn giờ lúc 21:30 tự bốc hơi gây ảo giác và liệt hô hấp trong phòng kín mà hung thủ không cần có mặt.',
    connectsTo: 'mechanism',
  },
  {
    id: 'ded_c2_setup_window',
    caseId: 'case02',
    pair: ['c2_guard_log', 'c2_ecstasy_death'],
    title: 'Bàn tay sắp đặt lúc 20:50 & Cú quệt sơn trong ảo giác',
    conclusion:
      'Henriette vào phòng lần cuối lúc 20:50 để bố trí khay màu và đèn sưởi; sau khi khóa cửa lúc 21:15, Edgar hít khí độc và tự quệt sơn lên tranh trước khi ngạt.',
    connectsTo: 'culprit',
  },
  {
    id: 'ded_c2_scapegoat_motive',
    caseId: 'case02',
    pair: ['c2_fake_masterpiece', 'c2_scapegoat_draft'],
    title: 'Cơn uất hận của vật thế thân làm tranh giả',
    conclusion:
      'Edgar chuẩn bị gửi thư tố cáo đổ toàn bộ tội làm giả cổ họa lên đầu Henriette — động cơ trực tiếp thúc đẩy cô ra tay trước.',
    connectsTo: 'motive',
  },

  // CASE 03
  {
    id: 'ded_c3_invisible_walk',
    caseId: 'case03',
    pair: ['c3_purple_soot', 'c3_shadow_lantern'],
    title: 'Kẻ vô hình đi thẳng từ Buồng 4 sang Buồng 2',
    conclusion:
      'Vệt muội tím nối liền Buồng 4 ↔ Buồng 2 khớp hoàn toàn năng lực bẻ cong ánh sáng của Đèn Lồng Bóng Khuất trong rương Giáo sư Owen.',
    connectsTo: 'mechanism',
  },
  {
    id: 'ded_c3_knock_deception',
    caseId: 'case03',
    pair: ['c3_thomas_confirm', 'c3_knock_trick'],
    title: 'Mánh 3 nhịp gõ giả Trưởng toa lúc 23:15',
    conclusion:
      'Owen dò hỏi nhịp gõ chuẩn của Trưởng toa rồi ẩn thân tới gõ cửa Buồng 2 lúc 23:15, khiến Marcus tưởng người quen mà tự mở chốt.',
    connectsTo: 'culprit',
  },
  {
    id: 'ded_c3_oc_manifest',
    caseId: 'case03',
    pair: ['c3_stolen_list', 'c3_elena_id_owen'],
    title: 'Danh tính "O.C." & Chiến dịch cướp lại sổ kho Cảng Bạc',
    conclusion:
      'Biên bản tịch thu "O.C." chỉ đích danh Owen Crest — vụ thủ tiêu nhằm đoạt lại danh sách kho dị vật lậu trước khi bị nộp cho tòa.',
    connectsTo: 'motive',
  },

  // CASE 04
  {
    id: 'ded_c4_blood_moon_trance',
    caseId: 'case04',
    pair: ['c4_red_lens_shard', 'c4_gideon_sleepwalk'],
    title: 'Cú thôi miên bằng Thấu Kính Trăng Đỏ lúc 00:12',
    conclusion:
      'Luồng sáng đỏ dị thường lúc 00:12 xuất phát từ Thấu Kính Trăng Đỏ bị tráo vào kính viễn vọng, khiến Leonard bước như mộng du thẳng ra lan can.',
    connectsTo: 'mechanism',
  },
  {
    id: 'ded_c4_double_trap',
    caseId: 'case04',
    pair: ['c4_sawed_railing', 'c4_velvet_case'],
    title: 'Cái bẫy kép: Cưa lan can & Thu hồi thấu kính',
    conclusion:
      'Cưa dây và hộp nhung dính bụi kính đỏ trong cặp Sebastian khớp cả hai công đoạn: cưa ngầm 3/4 lan can trước và quay lên tháo kính lúc 00:20.',
    connectsTo: 'culprit',
  },
  {
    id: 'ded_c4_forged_suicide',
    caseId: 'case04',
    pair: ['c4_fake_suicide_note', 'c4_torn_journal_1887'],
    title: 'Thư tuyệt mệnh ngụy tạo từ nhật ký năm 1887',
    conclusion:
      'Mép xé thư tuyệt mệnh khớp hoàn toàn cuốn nhật ký cũ 1887 — hung thủ dàn dựng tự sát để bịt miệng Leonard về tọa độ vết nứt dị giới.',
    connectsTo: 'motive',
  },

  // CASE 05
  {
    id: 'ded_c5_double_swap',
    caseId: 'case05',
    pair: ['c5_inhaler_frost', 'c5_mirror_rule'],
    title: 'Màn đánh tráo 2 chiều trong 60 giây bóng tối',
    conclusion:
      'Vòng sương bạc dưới đáy lọ thuốc hít chứng minh hung thủ dùng Gương Đảo Ngược tráo lọ xyanua lúc 22:00:10 rồi tráo ngược lại lọ sạch lúc 22:00:50.',
    connectsTo: 'mechanism',
  },
  {
    id: 'ded_c5_weight_formula',
    caseId: 'case05',
    pair: ['c5_weight_notes', 'c5_fake_key_frost'],
    title: 'Công thức cân bằng khối lượng 142g & 48g',
    conclusion:
      'Sổ mực xanh ghi chuẩn khối lượng Chìa Khóa Tro Tàn (142g) và lọ thuốc hít (48g) nhằm thỏa mãn điều kiện ngang khối lượng của Gương Đảo Ngược.',
    connectsTo: 'culprit',
  },
  {
    id: 'ded_c5_blackout_hand',
    caseId: 'case05',
    pair: ['c5_timed_blackout', 'c5_silas_confess'],
    title: 'Bàn tay dàn dựng bóng tối trên gác lửng',
    conclusion:
      'Chỉ Roland Sterling bước lên gác lửng ánh sáng trước phiên đấu giá, nơi cầu dao bị cài sáp hẹn giờ cắt điện đúng 60 giây.',
    connectsTo: 'motive',
  },
];

export function getDeductionsForCase(caseId: string): DeductionRecipe[] {
  return DEDUCTION_RECIPES.filter((r) => r.caseId === caseId);
}

export function findMatchingDeduction(
  caseId: string,
  clueA: string,
  clueB: string,
): DeductionRecipe | undefined {
  if (clueA === clueB) return undefined;
  return DEDUCTION_RECIPES.find(
    (r) =>
      r.caseId === caseId &&
      ((r.pair[0] === clueA && r.pair[1] === clueB) ||
        (r.pair[0] === clueB && r.pair[1] === clueA)),
  );
}
