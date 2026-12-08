# Luật Điều Phối Cấp Dự Án (AGENTS.md)

## 1. Thông Tin Dự Án
- **Tên dự án:** Hồ Sơ Phố Sương Mù v2 (`ho-so-suong-mu-v2`)
- **Công nghệ:** TypeScript + Vite 6 + CSS Design System tự chủ (0 phụ thuộc CDN) + Web Audio API + Vitest + Playwright
- **Kiến trúc chi tiết:** Xem `docs/ARCHITECTURE.md`
- **Tác vụ hiện hành:** Xem `CURRENT_TASK.md`

## 2. Ranh Giới Thư Mục & Vùng Cấm Ghi
- **Mã nguồn chính:** `./src/`
  - `src/engine/` — Logic thuần TypeScript (cấm nhập DOM/window trực tiếp để chạy test 100% qua CLI)
  - `src/data/` — Dữ liệu 5 vụ án, hồ sơ tâm lý, bảng ghép suy luận, mốc thời gian, 16 thành tựu, 6 tranh WebP gốc
  - `src/services/` — AI Providers, Web Audio Soundscape, Storage & v1.4 Save Migration
  - `src/ui/` — Giao diện 2 theme (Dark "Đêm Sương Mù" / Light "Lưu Trữ Ban Ngày"), SVG icons, Modal, Hub, Case Workspace
- **Kiểm thử tự động:** `./tests/` (`tests/unit/` bằng Vitest cho Lớp 1–2; `tests/e2e/` bằng Playwright trình duyệt thật cho Lớp 3)
- **Ảnh bằng chứng UI:** `./artifacts/ui-snapshots/`
- **Bản đóng gói chơi offline:** `./dist-portable/ho_so_suong_mu_v2.html`
- **Vùng đóng băng (chỉ đọc, cấm sửa):** `../ho_so_suong_mu_v1_4.html`

## 3. Lệnh Build & Cổng Kiểm Thử Bắt Buộc
```powershell
# Kiểm tra kiểu TypeScript
npm run typecheck

# Lớp 1 & 2 — Unit test lõi, dữ liệu bẩn, di cư save v1.4, quét đường dẫn & quy tắc UI copy
npm run test:unit

# Build Web tiêu chuẩn & Build Single-File Offline HTML
npm run build
npm run build:portable

# Lớp 3 — Kiểm thử giao diện trình duyệt thật (Playwright, 3 viewport x 2 theme + PNG)
npm run test:e2e
```

## 4. Phạm Vi Kiểm Thử Dự Án (Theo TEST_MATRIX_STANDARD)
- **Màn hình / View chính:** `Hub` (Chọn vụ án + Hồ sơ thám tử), `CaseInvestigation` (Khám hiện trường + Sổ tay + Dòng thời gian + Bảng suy luận), `CaseInterrogation` (Thẩm vấn + Thanh Giới hạn tâm lý + Trình bằng chứng + Hỏi cung AI)
- **Trạng thái phụ cần chụp:** `DeductionBoard` (Ghép manh mối), `TimelineView` (Trục thời gian), `LowSanityAtmosphere` (Lý trí <= 30), `BreakdownReveal` (Vỡ giới hạn tâm lý 100%)
- **Dialog trọng tâm (Dark/Light):** `AchievementsModal`, `AiSettingsModal`, `VerdictModal` (kèm hiệu ứng đóng dấu sáp)
- **Mục bỏ qua (có lý do):**
  - `Lớp 4 Windows Start Menu .lnk / App Paths`: Không áp dụng vì đây là ứng dụng Web/Single-file HTML chạy trên trình duyệt, thay bằng kiểm thử mở file `dist-portable/ho_so_suong_mu_v2.html` độc lập (`file://` & local server) không cần Internet.

## 5. Ràng Buộc Riêng Của Dự Án
- **Khóa test cũ:** Cấm sửa hoặc xóa assertion của test hiện có để ép kết quả pass; báo `SPEC_CONFLICT` nếu đổi nghiệp vụ.
- **Không phụ thuộc CDN:** Cấm tải `tailwindcss.min.js` hoặc thư viện runtime từ Internet để game chạy 100% offline.
- **Không emoji làm icon UI:** Toàn bộ icon giao diện dùng bộ SVG đồng nhất nét vẽ.
- **Đường lui:** Tạo checkpoint trước khi chỉnh sửa lớn.
