# Kiến Trúc Hệ Thống — Hồ Sơ Phố Sương Mù v2

## 1. Tổng Quan Phân Lớp (Clean Layered Architecture)
Dự án tách bạch 4 lớp độc lập nhằm đảm bảo **Design for Testability** (100% logic cốt lõi kiểm thử được qua Vitest mà không cần trình duyệt):

```text
ho-so-suong-mu-v2/
├── src/
│   ├── engine/                 # Lớp 1: Logic lõi thuần (Pure TS, 0 phụ thuộc DOM)
│   │   ├── types.ts            # Schema dữ liệu 5 vụ án, tâm lý, suy luận, save v2
│   │   ├── gameEngine.ts       # Hành động: inspectSpot, askQuestion, presentEvidence, hint, deduct, accuse
│   │   ├── psychEngine.ts      # Toán tâm lý 4 tầng, áp lực, vỡ giới hạn, chế độ khó
│   │   ├── achievementEngine.ts# Đánh giá 16 thành tựu + backfill tiến độ
│   │   └── storage.ts          # Đọc/ghi an toàn, chịu JSON hỏng, tự nâng cấp save v1.4 -> v2
│   ├── data/                   # Lớp 2: Dữ liệu nội dung & Tài sản nhúng
│   │   ├── artwork.ts          # 6 tranh sơn dầu WebP gốc trích xuất nguyên vẹn từ v1.4
│   │   ├── cases.raw.ts        # Dữ liệu gốc 5 vụ án + 18 hồ sơ tâm lý (trích từ v1.4)
│   │   ├── cases.ts            # Dữ liệu v2 đã vá 4 cặp bằng chứng mồ côi + cân bằng stress/lượt
│   │   ├── deductions.ts       # Các công thức Bảng Ghép Suy Luận (15 cặp mâu thuẫn / 5 vụ)
│   │   ├── timeline.ts         # Trích xuất & gắn mốc Trục Thời Gian đêm án mạng
│   │   └── achievements.ts     # 16 thành tựu & danh hiệu thám tử
│   ├── services/               # Lớp 3: Dịch vụ ngoài & Đa phương tiện
│   │   ├── aiService.ts        # Giao tiếp Gemini / OpenAI-compatible, cô lập aiBusy theo nghi phạm
│   │   └── audioService.ts     # Web Audio API tổng hợp SFX & mưa phố sương mù (0 file ngoài)
│   └── ui/                     # Lớp 4: Giao diện Hồ Sơ Cổ Điển 1889 (Dark & Light)
│       ├── icons.ts            # Bộ icon SVG đồng nhất nét vẽ (0 emoji)
│       ├── styles/             # CSS Design Tokens, Typography, Layout, Wax Seal Motion
│       ├── components/         # HubView, CaseView, InterrogationPanel, NotebookPanel, Modals
│       └── appController.ts    # Điều phối UI, cập nhật chọn lọc giữ vị trí cuộn, phím tắt
├── tests/
│   ├── unit/                   # Lớp 1 & 2 (Vitest): Engine, 5-case solvability, Dirty JSON, v1.4 Migration
│   └── e2e/                    # Lớp 3 (Playwright): 390x844, 1280x800, 1920x1080 x Dark/Light + PNG
├── dist/                       # Bản build Web tiêu chuẩn
└── dist-portable/              # Bản 1 file HTML tự chạy offline (ho_so_suong_mu_v2.html)
```

## 2. Quy Ước Thiết Kế & Trải Nghiệm (UI Design Studio + Craft Floor)
- **Hệ màu 2 chế độ (WCAG 2.2 AA `>= 4.5:1`):**
  - `dark` (*Đêm Sương Mù 1889*): nền `#0e0d0b`, bề mặt `#171512`, giấy mực sáng `#ece3d2`, đồng thau `#d4a24c`, sáp đỏ `#d9534f`, huyền bí `#a796e8`.
  - `light` (*Hồ Sơ Lưu Trữ Ban Ngày*): nền `#f5efe4`, bề mặt `#ebe2d2`, mực đen `#1c1915`, đồng cổ `#8c5812`, sáp đỏ thẫm `#9b1c1c`, huyền bí đậm `#5b3fa8`.
- **Chuyển động chủ đạo (Authored Motion):**
  - Hiệu ứng đóng dấu sáp niêm phong (`wax-seal-stamp`) trên biên bản chốt án.
  - Hiệu ứng rạn vỡ giới hạn tâm lý (`psych-fracture`) khi nghi phạm chạm 100%.
  - Toàn bộ hoạt ảnh có đường dẫn giảm chuyển động (`prefers-reduced-motion: reduce`).

## 3. Khả Năng Tương Thích Ngược Save v1.4
- `storage.ts` tự động nhận diện cả khóa lưu mới (`ho_so_suong_mu_v2`) lẫn khóa lưu `v1.4` (`khoi_mist_files_official_v1`) và file JSON xuất từ `v1.4`, tự nâng cấp dữ liệu lên schema `v2` mà không làm mất hồ sơ phá án hay thành tựu cũ.
