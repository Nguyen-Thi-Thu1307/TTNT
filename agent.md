# AGENT.md — Hướng dẫn dự án Cây Thông Noel Kiến Thức TTNT

## 1. Tổng quan dự án
Ứng dụng web tương tác hỗ trợ ôn thi môn **Trí tuệ nhân tạo (TTNT)** từ **Chương 1 đến Chương 6** (bám sát slide bài giảng ĐH Kinh tế Quốc dân — ThS. Nguyễn Quốc Thái). Không sử dụng thư viện ngoài hay build tool, chạy trực tiếp bằng Live Server, trình duyệt (`file://`) hoặc GitHub Pages.

- **Repository Git:** `https://github.com/Nguyen-Thi-Thu1307/TTNT.git` (nhánh `main`)
- **GitHub Pages:** `https://nguyen-thi-thu1307.github.io/TTNT/`

---

## 2. Cấu trúc file mã nguồn
- `index.html`: Khung HTML ngữ nghĩa, thanh header full-width 3 vùng + menu thu gọn responsive, banner nhắc ôn tập, bố cục 2 cột (Cây thông SVG nền trời đêm + Thẻ kiến thức), Mind Map SVG bên dưới và 4 modal (`#flashcardModal`, `#quizModal`, `#calcModal`, `#plannerModal`).
- `styles.css`: Giao diện sáng phong cách giáo dục + responsive đa thiết bị, hiệu ứng đèn nhấp nháy, quả châu đung đưa, chế độ Trình chiếu (`.presentation-mode`), style Quiz, Máy tính thuật toán và Lộ trình ôn tập.
- `js/data.js`: Nguồn dữ liệu duy nhất gồm:
  - `TREE_CHAPTERS` (6 chương, 19 cụm kiến thức bám sát slide Chương 1 → 6)
  - `GIFT_TRAPS` (3 hộp quà *Phao nhẩm nhanh & Bẫy thi* dưới gốc cây)
  - `FLASHCARDS` (87 thẻ lật 3D: 16 thẻ tóm tắt slide + 71 câu trắc nghiệm từ FIT-NEU CNTT1140, có lọc `Đã nhớ` / `Chưa nhớ`)
  - `QUIZ_BANK` (111 câu: 40 câu Slide kèm giải thích & bẫy thi + 71 câu FIT-NEU CNTT1140 tự động đồng bộ theo Chương 1 → 6)
- `js/planner.js`: Âm thanh phản hồi Web Audio (`Vua tốc độ`, `Làm tốt lắm`, khích lệ khi sai), đánh dấu `Đã nhớ`/`Chưa nhớ` lưu `localStorage` (`ttnt_study_hub_v1`), phân tích lỗ hổng kiến thức theo chương, gợi ý lộ trình theo số ngày còn lại, thời gian biểu cá nhân và nhắc nhở ôn tập.
- `js/tree.js`: Dựng cây thông SVG 6 tầng (`buildSvgTree`), huy hiệu tiến độ từ `localStorage`, hộp quà bẫy thi, và Chế độ Trình chiếu (phím `1–6`, `↑↓`, `←→`, `Esc`).
- `js/quiz.js`: Luyện trắc nghiệm theo từng chương (111 câu), ôn lại câu sai & chưa nhớ, và **Đề thi thử 40 câu / 60 phút** có đồng hồ đếm ngược, âm thanh + lời động viên, chấm điểm và lưu tiến độ vào `localStorage` (`ttnt_noel_progress_v1`).
- `js/calculators.js`: **Máy tính thuật toán bỏ túi** gồm 3 công cụ chạy từng bước:
  1. **HopField:** tính ma trận $W$ ($w_{ii}=0$), $Net = \sum k_s X_s - pX$, `sign(x >= 0) = 1` lặp tới khi dừng.
  2. **Suy diễn tiến & lùi:** hiển thị bảng $(r, T, S, R)$ cho tiến và $(p, r, T, S(p))$ cho lùi.
  3. **Đánh giá mô hình & Tập mờ:** thanh trượt `TP, TN, FP, FN` (`Accuracy`, `Precision`, `Recall`, `F1`) và nhập $\mu_i$, thanh trượt $\alpha$ (tập mức $A_\alpha$, tập rõ gần nhất $\dot{A}$, Hamming $d, \nu$ và Ơclít $e, \eta$).
- `js/app.js`: Điều phối tìm kiếm từ khóa, thẻ kiến thức, Mind Map SVG tương tác, nhạc Giáng sinh Web Audio API kèm lời karaoke, Flashcard và hiệu ứng tuyết rơi / sao đêm.

---

## 3. Quy ước & Kiểm thử trước khi push
- Không dùng `type="module"` trong `<script>` để trang web vẫn chạy bình thường khi mở trực tiếp bằng `file://`.
- Giữ nhãn `orn.label` ngắn gọn ($\le 22$ ký tự) để hiển thị vừa vặn trong quả châu SVG và nút lá Mind Map.
- Kiểm tra cú pháp toàn bộ file JS trước khi commit:
  ```powershell
  Get-ChildItem js\*.js | ForEach-Object { node --check $_.FullName }
  ```
