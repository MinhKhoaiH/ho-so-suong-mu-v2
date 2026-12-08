# Phiếu Giao Việc Hiện Hành (CURRENT_TASK.md)

## Trạng Thái: HOÀN THÀNH (PASS ĐỦ 4 LỚP KIỂM THỬ)

## 1. Mục Tiêu
Tạo mới **Hồ Sơ Phố Sương Mù v2**: giữ nguyên 100% cốt lõi 5 vụ án, 18 nghi phạm, 77 manh mối, 27 vật phẩm, 16 thành tựu, 6 tranh WebP gốc và hệ thống hỏi cung AI của v1.4; đồng thời nâng cấp toàn diện kiến trúc, thẩm mỹ 2 theme Dark/Light, Bảng Ghép Suy Luận, Trục Thời Gian, âm thanh Web Audio và vá triệt để 8 lỗi lõi v1.4 + 5 lỗi Red-Team + 3 lỗi UI Reviewer.

## 2. Tiêu Chí Chấp Nhận (Acceptance Criteria)
- [x] **AC-1 (Bảo toàn 100% cốt lõi):** Đủ 5 vụ án (`case01`–`case05`), 15 địa điểm, 18 nghi phạm, 77 manh mối (18 bí mật sâu thẳm), 27 vật phẩm, 16 thành tựu và 6 tranh sơn dầu WebP gốc.
- [x] **AC-2 (Vá 8 lỗi lõi v1.4):** 0 cặp `evidenceStress` mồ côi, toàn bộ 18 nghi phạm đều phá vỡ tâm lý Offline được ngay cả sau 1 lần trình nhầm, `clearSuspectAiChat` không lệch trạng thái, khóa chống lách `hard_mode_master` (hỗ trợ cả Ollama không key), cô lập `aiBusy` & `aiError` theo nghi phạm, fallback AI chuẩn `stress_delta`, đủ 5 bậc `S/A/B/C/F`, 0 phụ thuộc CDN ngoài.
- [x] **AC-3 (Tính năng mới):** Bảng Ghép Suy Luận (15 cặp mâu thuẫn / 5 vụ, 0 lượt), Trục Thời Gian đêm án mạng, Trình Bằng Chứng có thẻ xem trước mô tả, Web Audio procedural SFX & mưa đêm, tương thích ngược nhập file save v1.4, phím tắt `Esc` / `Alt+T` / `1-5`.
- [x] **AC-4 (Kiểm chứng 4 Lớp):**
  - `npm run typecheck`: 0 lỗi.
  - `npm run test:unit` (Vitest Lớp 1–2): `14/14` PASS (bao gồm test hồi quy cho toàn bộ 5 lỗi Red-Team & quét path-gate TS).
  - `path-gate.ps1`: 0 vi phạm.
  - `npm run test:e2e` (Playwright trình duyệt thật Lớp 3): `7/7` PASS ở `390x844`, `1280x800`, `1920x1080` × Dark & Light + `10` ảnh `.png` trong `artifacts/ui-snapshots/`.
  - **Independent UI Reviewer:** `PASS` sau vòng xác minh lại ảnh `.png` mới (6/6 mục P0/P1/P2 `RESOLVED`).
  - **Independent Red-Team:** 1 lượt hoàn tất, toàn bộ `5/5` lỗi P0/P1 đã vá dứt điểm kèm test hồi quy.
  - **Packager:** Đóng gói sạch `dist/` và file đơn offline `dist-portable/ho_so_suong_mu_v2.html` (`615.9 KB`).

## 3. Kiểm Tra Trước Khi Chốt (Pre-Delivery Gate)
- [x] Đã tạo điểm đường lui (`checkpoint.ps1`: baseline & release)
- [x] Đã chạy lại typecheck + unit + path-gate + build + build:portable + e2e sau lần sửa cuối cùng
- [x] Đã xuất và kiểm tra trực quan 10 ảnh UI Snapshot mới qua UI Reviewer độc lập (`PASS`)
- [x] Đã hoàn tất 1 lượt Red-Team độc lập và vá sạch 0 lỗi P0/P1 tồn đọng
