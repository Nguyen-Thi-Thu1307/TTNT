# AGENT.md — Hướng dẫn dự án Cây Thông Noel Kiến Thức TTNT

## 1. Tổng quan dự án
Dự án này là một **ứng dụng web tĩnh một file duy nhất** ([index.html](index.html)) giúp sinh viên ôn tập môn **Trí tuệ nhân tạo (TTNT)** từ **Chương 1 đến Chương 6**, bám sát nội dung slide bài giảng của học phần (ĐH Kinh tế Quốc dân — ThS. Nguyễn Quốc Thái).

Giao diện sử dụng phong cách **sáng, thân thiện với giáo dục** kết hợp chủ đề Giáng sinh tương tác và hoạt động **100% offline** (không phụ thuộc CDN hay thư viện ngoài).

---

## 2. Cấu trúc thư mục & Triển khai
- `index.html`: Toàn bộ giao diện HTML, CSS và logic JavaScript.
- `agent.md`: Tài liệu hướng dẫn ngữ cảnh và quy ước cho AI Agent / cộng tác viên.
- **Repository Git:** `https://github.com/Nguyen-Thi-Thu1307/TTNT.git` (nhánh chính `main`).
- **GitHub Pages:** Xuất bản trực tiếp từ nhánh `main`, thư mục `/ (root)` tại `https://nguyen-thi-thu1307.github.io/TTNT/`.

---

## 3. Kiến trúc chức năng trong `index.html`

1. **Thanh Header cố định (`.top-header`):**
   - `position: sticky; top: 10px; z-index: 60` giữ cố định thanh tìm kiếm từ khóa (`#searchInput`), nút bật/tắt đèn Noel (`#toggleLightsBtn`), nút nhạc Noel (`#headerMusicBtn`), nút cuộn nhanh tới Mind Map (`#scrollMindmapBtn`) và nút mở Flashcard (`#openFlashcardBtn`).
2. **Cây thông Noel 6 tầng kiến thức (`.tree-stage` & `TREE_CHAPTERS`):**
   - **Ngôi sao đỉnh (`#starTrigger`):** Mở modal Flashcard 3D ngẫu nhiên (`FLASHCARDS`, 16 thẻ).
   - **6 tầng tán lá (Tầng 1 → Tầng 6):** Tương ứng trực tiếp Chương 1 → Chương 6:
     - Tầng 1 (`ch1`): Tổng quan về TTNT (lịch sử, 4 lớp AI/ML/DL/GenAI, 4 thao tác, 8 khả năng, LLM & Luật TTNT 134/2025/QH15).
     - Tầng 2 (`ch2`): Tác tử thông minh (`f: P* → A`, tính hợp lý, **PEAS**, 5 đặc điểm môi trường, 5 loại tác tử, Q-Learning, vòng lặp ReAct).
     - Tầng 3 (`ch3`): Giải quyết vấn đề bằng tìm kiếm (KGTT, **BFS/DFS**, đồ thị VÀ/HOẶC `Solvable(u)`, Best-First/Leo đồi, **$A^*$** `f(u) = g(u) + h(u)` & **Nhánh–Cận**).
     - Tầng 4 (`ch4`): Lôgíc mệnh đề & Chứng minh tự động (Dạng chuẩn, Kowalski/Horn, **`Wong.H`** Tách–Chuyển vế, Hợp giải **`Robinson`**).
     - Tầng 5 (`ch5`): Biểu diễn & xử lý tri thức (Dữ liệu vs Tri thức, $CF = MB - MD$, `O–A–V`, `Frame`, Mạng ngữ nghĩa, **Suy diễn tiến/lùi**).
     - Tầng 6 (`ch6`): Học máy (`(T, P, E)`, No-free-lunch, `Precision`/`Recall`, Overfitting/k-fold, **`HopField`**, `Perceptron`, **`MLP` Backprop $\delta$**, **Lôgíc mờ** & **Tập mức $\alpha$**).
   - **Hiệu ứng trang trí:** Tuyết rơi 3 tầng chiều sâu trên `<canvas id="snowCanvas">` và SVG Ông già Noel cùng tuần lộc Rudolph bay ngang qua bầu trời (`.santa-sky`).
3. **Bảng thẻ kiến thức chi tiết (`#knowledgePanel`):**
   - `position: sticky; top: 102px` (có cuộn nội bộ `max-height: calc(100vh - 118px)` để không bị header cố định che).
   - Hiển thị ý trọng tâm, hộp công thức toán học, mẹo làm trắc nghiệm và tô vàng từ khóa tìm kiếm (`mark.hl`).
4. **Hộp nhạc Giáng sinh kèm lời chạy Karaoke (`#musicCard`):**
   - Tổng hợp âm thanh hộp nhạc/chuông bằng **Web Audio API** (`playBellTone`), không cần file âm thanh ngoài.
   - Hỗ trợ 2 bài (`CHRISTMAS_SONGS`: *We Wish You a Merry Christmas* và *Jingle Bells*) với hiệu ứng chạy lời từng từ đồng bộ theo nhịp.
5. **Sơ đồ tư duy tương tác (`#mindmapSection`):**
   - Vẽ SVG động từ `TREE_CHAPTERS` qua `renderMindmap()`.
   - Hỗ trợ thu gọn/mở rộng từng nhánh chương (`±`), phóng to/thu nhỏ (`0.7x` – `1.45x`), đồng bộ chọn nút và highlight tìm kiếm hai chiều với Cây thông & Bảng thẻ kiến thức.

---

## 4. Quy ước chỉnh sửa & Kiểm thử
- **Giữ nguyên tính tự chứa (Single-file):** Mọi thay đổi HTML/CSS/JS phải nằm gọn trong `index.html`, không thêm link CDN bắt buộc để đảm bảo chạy offline.
- **Một nguồn dữ liệu duy nhất:** Không nhân bản nội dung chương học; thanh điều hướng, cây thông 6 tầng, tìm kiếm và Mind Map đều đọc trực tiếp từ mảng `TREE_CHAPTERS`.
- **Giới hạn độ dài nhãn:** Giữ `orn.label` ngắn gọn ($\le 22$ ký tự) để chữ hiển thị vừa vặn trong quả châu và các ô lá của Mind Map (`leafW = 224`).
- **Kiểm tra trước khi push:** Tách khối `<script>` kiểm tra cú pháp bằng Node trước khi commit:
  ```powershell
  python -c "import re; s=re.findall(r'<script>(.*?)</script>', open('index.html', encoding='utf-8').read(), re.S)[0]; open('tmp_check.js','w',encoding='utf-8').write(s)"
  node --check tmp_check.js
  Remove-Item tmp_check.js
  ```
