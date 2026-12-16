/* ============================================================================
 * DỮ LIỆU HỌC THUẬT MÔN TRÍ TUỆ NHÂN TẠO (CHƯƠNG 1 → CHƯƠNG 6)
 * Bám sát slide bài giảng ĐH Kinh tế Quốc dân — ThS. Nguyễn Quốc Thái
 * ============================================================================ */

const TREE_CHAPTERS = [
  {
    id: "ch1",
    tier: 1,
    shortNav: "Ch.1 Tổng quan TTNT",
    title: "Chương 1: Tổng quan về Trí tuệ nhân tạo",
    subtitle: "Lịch sử TTNT, 4 thao tác trí tuệ, 8 khả năng, 4 cách tiếp cận, LLM/Agent & giới hạn đạo đức.",
    ornaments: [
      {
        id: "ch1-lichsu",
        label: "Lịch sử & 4 lớp",
        color: "c-gold",
        title: "Lịch sử phát triển & 4 khái niệm lồng nhau",
        points: [
          "Các cột mốc chính: 1950 (Phép thử Turing), 1956 (Hội thảo Dartmouth khai sinh ngành TTNT), 1960 (Ngôn ngữ LISP), 1997 (Deep Blue), 2012 (AlexNet mở kỷ nguyên học sâu), 2017 (Transformer), 2022–2025 (TTNT tạo sinh & AI Agent).",
          "Ba làn sóng lớn: TTNT biểu tượng (1956–1990: mã hóa luật) → Học máy & Học sâu (1990–2017: rút quy luật từ dữ liệu) → Tạo sinh & Tác tử (2017–nay).",
          "Bốn khái niệm lồng nhau (từ rộng tới hẹp): Trí tuệ nhân tạo ⊃ Học máy (tự rút quy luật từ dữ liệu) ⊃ Học sâu (mạng nơ-ron nhiều lớp) ⊃ TTNT tạo sinh (tạo nội dung mới)."
        ],
        formulas: [
          { expr: "TTNT  ⊃  Học máy (ML)  ⊃  Học sâu (DL)  ⊃  TTNT Tạo sinh (GenAI)", note: "TTNT hiện đại còn kết hợp LLM với RAG (tạo sinh tăng cường truy xuất) để giảm bịa đặt." }
        ],
        tip: "Đề thi hay hỏi: 'Hội thảo nào được coi là mốc khai sinh ngành TTNT?' → Hội thảo Dartmouth (1956) với J. McCarthy, M. Minsky, A. Newell, H. Simon."
      },
      {
        id: "ch1-tuduy",
        label: "4 thao tác & 4 hướng",
        color: "c-red",
        title: "Trí tuệ con người, 8 khả năng máy & 4 cách định nghĩa",
        points: [
          "4 thao tác cơ bản của trí tuệ con người: (1) Xác định đích → (2) Xác định sự kiện, luật liên quan → (3) Thu gọn không gian tìm kiếm → (4) Dùng cơ chế suy diễn để đạt đích.",
          "8 khả năng của trí tuệ máy: Học; Mô phỏng hành vi người; Trừu tượng hóa/suy diễn; Tự giải thích; Thích nghi tình huống mới; Xử lý biểu diễn hình thức; Dùng tri thức heuristic; Xử lý thông tin không đầy đủ.",
          "4 cách tiếp cận định nghĩa TTNT (theo 2 trục Người/Hợp lý và Suy nghĩ/Hành động): Nghĩ như người, Nghĩ hợp lý, Hành động như người (Phép thử Turing), Hành động hợp lý (Tác tử hợp lý — Russell & Norvig chọn)."
        ],
        formulas: [
          { expr: "Nguyên lý TTNT = Cấu trúc dữ liệu biểu diễn tri thức + Thuật toán + Kỹ thuật lập trình", note: "Phép thử Turing (1950) chỉ đo bắt chước hội thoại, không đo hiểu biết hay tính đúng đắn." }
        ],
        tip: "Cần nhớ: Trong 4 cách tiếp cận TTNT, 'Hành động hợp lý (Tác tử hợp lý)' là cách được dùng phổ biến nhất hiện nay và dẫn sang Chương 2."
      },
      {
        id: "ch1-ruiro",
        label: "LLM, Rủi ro & Luật",
        color: "c-cyan",
        title: "Tác tử LLM, 8 giới hạn rủi ro & Luật TTNT Việt Nam",
        points: [
          "LLM trải qua 2 giai đoạn: Tiền huấn luyện (Pre-training) và Hậu huấn luyện (Instruction tuning & Alignment). Ba khái niệm hay gặp: Token, Tham số, Cửa sổ ngữ cảnh.",
          "Tác tử LLM khác Chatbot: Chatbot trả lời 1 lượt rồi dừng; Tác tử LLM có 4 năng lực (Lập kế hoạch, Bộ nhớ, Công cụ, Hành động) và tự kiểm tra kết quả sau mỗi bước.",
          "8 giới hạn & rủi ro: Ảo giác (hallucination), Thiên kiến (bias — khác 'độ lệch' trong bias-variance), Hộp đen, Năng lượng, Việc làm, Riêng tư & bản quyền, Lạm dụng (deepfake), Liêm chính học thuật.",
          "Luật TTNT Việt Nam số 134/2025/QH15 (hiệu lực 01/3/2026) chia 3 mức rủi ro: Cao (đánh giá hợp chuẩn), Trung bình (gắn nhãn minh bạch), Thấp."
        ],
        formulas: [
          { expr: "4 năng lực Tác tử LLM = { Lập kế hoạch, Bộ nhớ, Công cụ, Hành động }", note: "Case study Air Canada (2024): Hãng vẫn phải chịu trách nhiệm pháp lý về thông tin sai từ chatbot của mình." }
        ],
        tip: "Phân biệt trong bài thi: 'Ảo giác' là sinh nội dung nghe hợp lý nhưng sai sự thật với giọng chắc chắn; còn 'Thiên kiến' là kế thừa định kiến từ dữ liệu huấn luyện."
      }
    ]
  },
  {
    id: "ch2",
    tier: 2,
    shortNav: "Ch.2 Tác tử thông minh",
    title: "Chương 2: Tác tử thông minh",
    subtitle: "Khái niệm tác tử, tính hợp lý, khung PEAS, đặc điểm môi trường, 5 loại tác tử & ReAct.",
    ornaments: [
      {
        id: "ch2-khainiem",
        label: "Tác tử & Hợp lý",
        color: "c-blue",
        title: "Tác tử, Hàm tác tử & Khái niệm 'Hợp lý'",
        points: [
          "Tác tử (Agent) cảm nhận môi trường qua Cảm biến (Sensors) và tác động trở lại qua Bộ kích hoạt (Actuators/Effectors).",
          "Hàm tác tử ánh xạ dãy cảm nhận (percepts) trong quá khứ sang hành động tương ứng: f : P* → A. Chương trình dựa trên bảng (Table-driven) có nhược điểm bùng nổ kích thước bảng.",
          "Tính hợp lý phụ thuộc 4 yếu tố: Hàm đo hiệu năng, Tri thức tiên nghiệm về môi trường, Tập hành động có thể làm, Chuỗi cảm nhận tới hiện tại.",
          "Tác tử tự trị: Hành vi được xác định bởi kinh nghiệm của chính bản thân nó (có khả năng học và thích nghi)."
        ],
        formulas: [
          { expr: "f : P* → A   (Hàm tác tử ánh xạ chuỗi cảm nhận → hành động)", note: "Tác tử hợp lý tối đa hóa giá trị KỲ VỌNG của hàm hiệu năng (KHÔNG phải toàn tri hay hoàn hảo)." }
        ],
        tip: "Bẫy lý thuyết trong slide: Tác tử hợp lý KHÔNG phải toàn tri (biết trước kết quả thật) và KHÔNG phải hoàn hảo (tối đa hóa kết quả thật đã xảy ra), mà là tối đa hóa kết quả KỲ VỌNG!"
      },
      {
        id: "ch2-peas",
        label: "PEAS & Môi trường",
        color: "c-gold",
        title: "Thiết kế PEAS & 5 đặc điểm của môi trường",
        points: [
          "Khung PEAS khi thiết kế tác tử gồm 4 yếu tố: P (Performance measure — Hàm đo hiệu năng), E (Environment — Môi trường), A (Actuator — Bộ kích hoạt), S (Sensor — Cảm biến).",
          "5 đặc điểm môi trường trong slide Chương 2: (1) Tính quan sát được (Đầy đủ / Bộ phận), (2) Tính xác định được (Tất định / Không xác định), (3) Tính động (Tĩnh / Động), (4) Liên tục hay rời rạc, (5) Đơn tác tử hay Đa tác tử.",
          "Ví dụ PEAS xe lái tự động: P = độ an toàn, tốc độ, đúng luật; E = đường, giao thông, người đi bộ; A = bánh xe, chân ga, phanh; S = camera, máy đo tốc độ."
        ],
        formulas: [
          { expr: "PEAS = { Performance measure, Environment, Actuator, Sensor }", note: "Mỗi môi trường phân loại theo 5 cặp thuộc tính (Đầy đủ/Bộ phận, Xác định/Không, Tĩnh/Động, Rời rạc/Liên tục, Đơn/Đa)." }
        ],
        tip: "Nhớ phân biệt Bộ cảm biến (Sensors: nhận dữ liệu vào như camera, ảnh màn hình) và Bộ kích hoạt (Actuators: thực thi hành động ra như bánh xe, chuột/bàn phím, gọi API)."
      },
      {
        id: "ch2-phanloai",
        label: "5 tác tử & ReAct",
        color: "c-purple",
        title: "5 loại tác tử cổ điển, Q-Learning & Vòng lặp ReAct",
        points: [
          "5 loại tác tử cổ điển tăng dần: (1) Phản xạ đơn giản (chỉ luật điều kiện–hành động hiện tại), (2) Phản xạ có trạng thái (lưu internal state bù phần khuất), (3) Hướng mục đích (cân nhắc tương lai tới đích), (4) Hướng lợi ích (cân đo 'nhanh hay an toàn' bằng Utility), (5) Có khả năng học.",
          "Tác tử có khả năng học gồm 4 thành phần: Bộ phận phê bình (Critic), Bộ phận học (Learning element), Bộ phận thực thi (Performance element), Bộ sinh vấn đề (Problem generator).",
          "Tác tử học tăng cường dùng Q-Learning (tỷ lệ thăm dò ε). Tác tử LLM dùng vòng lặp ReAct: Suy nghĩ (hành động nội tại) → Hành động (gọi công cụ) → Quan sát."
        ],
        formulas: [
          { expr: "Q(s, a) ← Q(s, a) + α · [ r + γ · max Q(s′, a′) − Q(s, a) ]", note: "Cập nhật giá trị Q trong Học tăng cường (r: phần thưởng, γ: hệ số chiết khấu)." },
          { expr: "Sai tích lũy chuỗi dài (ReAct): 0.95²⁰ ≈ 36%", note: "Mỗi bước đúng 95% nhưng chuỗi 20 bước phụ thuộc nhau chỉ còn ~36% thành công trọn vẹn." }
        ],
        tip: "Câu hỏi hay gặp: Khi có nhiều tuyến đường đều tới đích (nhanh nhưng đông vs an toàn nhưng chậm), chỉ 'Tác tử hướng lợi ích' mới chọn được vì gán được độ lợi ích (Utility)!"
      }
    ]
  },
  {
    id: "ch3",
    tier: 3,
    shortNav: "Ch.3 Tìm kiếm",
    title: "Chương 3: Giải quyết vấn đề bằng tìm kiếm",
    subtitle: "KGTT, Tìm kiếm mù (BFS/DFS), Đồ thị VÀ/HOẶC, Heuristic (Best-First/Leo đồi), A* & Nhánh–Cận.",
    ornaments: [
      {
        id: "ch3-mu",
        label: "KGTT, BFS & DFS",
        color: "c-blue",
        title: "Biểu diễn KGTT & Tìm kiếm mù (BFS / DFS)",
        points: [
          "KGTT gồm 3 thành phần: (1) Trạng thái ban đầu u₀ ∈ U, (2) Tập toán tử R: U → U, (3) Tập trạng thái kết thúc T ⊂ U. Bài toán sắp số 3×3 kiểm tra giải được nhờ cùng tính chẵn lẻ số nghịch thế.",
          "BFS (Chiều rộng): Danh sách L là Hàng đợi (FIFO — thêm v vào CUỐI L). Đầy đủ, tìm ra đỉnh đích nông nhất theo số cung, nhưng tốn bộ nhớ O(b^d).",
          "DFS (Chiều sâu): Danh sách L là Ngăn xếp (LIFO — thêm v vào ĐẦU L). Tiết kiệm bộ nhớ nhưng có thể lạc vào nhánh sâu hoặc lặp vô hạn nếu đồ thị có chu trình mà thiếu tập đã thăm."
        ],
        formulas: [
          { expr: "BFS: L.append(v) (Hàng đợi)  |  DFS: L.insert(0, v) (Ngăn xếp)", note: "Mã giả BFS và DFS chỉ khác đúng 1 dòng đặt v vào CUỐI hay ĐẦU danh sách L!" },
          { expr: "Độ phức tạp BFS: Thời gian & Bộ nhớ = O(b^d)", note: "Lưu ý cái bẫy trong slide: nếu thiếu tập đã thăm, father(v) ← u có thể bị ghi đè làm lệch đường truy vết!" }
        ],
        tip: "Cẩn thận: Thêm tập đã thăm giúp BFS tìm đúng đường ít cung nhất, nhưng với DFS dù có tập đã thăm vẫn KHÔNG đảm bảo tìm ra đường ngắn nhất!"
      },
      {
        id: "ch3-andor",
        label: "VÀ/HOẶC & Heuristic",
        color: "c-cyan",
        title: "Đồ thị VÀ/HOẶC (Solvable) & Heuristic (Best-First / Leo đồi)",
        points: [
          "Đồ thị VÀ/HOẶC quy bài toán lớn về bài toán con: giữa các toán tử R tại u là quan hệ HOẶC, giữa các đỉnh con v của cùng một toán tử R là quan hệ VÀ.",
          "Thuật toán Solvable(u): Đỉnh kết thúc → GĐ; không kết thúc và không có đỉnh kề → KGĐ. Dùng cắt sớm (1 con KGĐ thì bỏ luôn R) và quay lui; khắc phục tính lại đỉnh bằng ghi nhớ (memoization).",
          "Tìm kiếm Heuristic dùng hàm đánh giá h(u) đo 'sự gần đích' (chọn h nhỏ nhất): Tốt nhất – Đầu tiên = BFS + h(u) (chèn v và sắp tăng dần toàn bộ L); Leo đồi = DFS + h(u) (sắp danh sách con L₁ tăng dần rồi đẩy lên ĐẦU L)."
        ],
        formulas: [
          { expr: "Best-First = Tìm theo chiều rộng + h(u) (sắp toàn bộ L)", note: "Leo đồi (Hill-Climbing) = Tìm theo chiều sâu + h(u) (sắp cục bộ L₁ rồi đặt vào đầu L)." }
        ],
        tip: "Phân biệt nhanh: Best-First có thể nhảy sang nhánh ở mức trên nếu h nhỏ hơn; Leo đồi luôn lao xuống đỉnh con tốt nhất của đỉnh vừa phát triển!"
      },
      {
        id: "ch3-astar-bnb",
        label: "A* & Nhánh–Cận",
        color: "c-gold",
        title: "Tìm kiếm tối ưu: Thuật toán A* & Nhánh–Cận (Nhánh cận)",
        points: [
          "Hàm đánh giá đường đi ngắn nhất qua u: f(u) = g(u) + h(u), với g(u) là độ dài ngắn nhất từ u₀ tới u, h(u) ước lượng từ u tới đích.",
          "Thuật toán A* = Tốt nhất – Đầu tiên + f(u): Sắp xếp toàn bộ L tăng dần theo f. Nếu h(u) chấp nhận được (h(u) ≤ độ dài ngắn nhất thực tế tới đích), A* dừng ngay khi lấy đỉnh đích ra khỏi đầu L.",
          "Thuật toán Nhánh–Cận = Leo đồi + f(u) + biến cost (ban đầu +∞): Sắp xếp cục bộ L₁ tăng dần theo f rồi đẩy lên đầu L. Gặp đích cập nhật cost := g(u) nếu g(u) ≤ cost; cắt nhánh khi f(u) > cost; chỉ dừng khi L rỗng."
        ],
        formulas: [
          { expr: "f(u) = g(u) + h(u)   với  g(v) = g(u) + k(u, v)", note: "h(u) chấp nhận được (Admissible) khi: 0 ≤ h(u) ≤ h*(u) với mọi u." },
          { expr: "Nhánh–Cận: Cắt nhánh nếu f(u) > cost  |  Cập nhật nếu u ∈ T và g(u) ≤ cost", note: "Trên đồ thị ví dụ trong slide: A* ra đường đi độ dài 19; Nhánh–Cận thấy B(21) trước rồi cập nhật xuống B(19) rồi cắt hết các nhánh > 19." }
        ],
        tip: "Bẫy kinh điển khi làm bài tập bảng A* và Nhánh–Cận: A* sắp toàn bộ L và dừng ngay khi lấy đích ở bước 2.3; Nhánh–Cận chỉ sắp L₁ đặt lên đầu L, phải cập nhật cost rồi quay lại 2.1 tới khi L rỗng!"
      }
    ]
  },
  {
    id: "ch4",
    tier: 4,
    shortNav: "Ch.4 Lôgíc mệnh đề",
    title: "Chương 4: Lôgíc mệnh đề và Chứng minh tự động",
    subtitle: "Cú pháp/ngữ nghĩa, Chuẩn hội/tuyển/Horn, Luật suy diễn, Wong.H (Vương Hạo) & Robinson.",
    ornaments: [
      {
        id: "ch4-chuan",
        label: "Dạng chuẩn & Horn",
        color: "c-cyan",
        title: "Cú pháp, Ngữ nghĩa, Dạng chuẩn & Câu Horn",
        points: [
          "Ngôn ngữ biểu diễn tri thức = Cú pháp + Ngữ nghĩa (Bảng chân lý) + Cơ chế suy diễn. Literal dương (P) và literal âm (¬P).",
          "Biến đổi về chuẩn Hội (CNF): (1) Bỏ ⇒ bằng A ⇒ B ≡ ¬A ∨ B; (2) Đưa ¬ vào sát biến bằng De Morgan; (3) Áp dụng luật phân phối A ∨ (B ∧ C) ≡ (A ∨ B) ∧ (A ∨ C).",
          "Câu Kowalski: ¬P₁ ∨ … ∨ ¬Pₘ ∨ Q₁ ∨ … ∨ Qₙ ≡ P₁ ∧ … ∧ Pₘ ⇒ Q₁ ∨ … ∨ Qₙ. Khi n ≤ 1 (nhiều nhất 1 literal dương) gọi là Câu Horn (luật if-then, câu đơn Q, hoặc phủ định hội)."
        ],
        formulas: [
          { expr: "A ⇒ B ≡ ¬A ∨ B   |   ¬(A ∨ B) ≡ ¬A ∧ ¬B   |   ¬(A ∧ B) ≡ ¬A ∨ ¬B", note: "Các luật suy diễn cơ bản: Modus Ponens (α⇒β, α ≡ β), Modus Tollens (α⇒β, ¬β ≡ ¬α), Bắc cầu, Phân giải." }
        ],
        tip: "Câu Kowalski chỉ trở thành câu Horn khi vế kết luận có tối đa 1 literal dương (n ≤ 1)!"
      },
      {
        id: "ch4-wongh",
        label: "Wong.H (Vương Hạo)",
        color: "c-red",
        title: "Thuật toán Tách – Chuyển vế Wong.H (Vương Hạo)",
        points: [
          "B1: Viết lại dạng GT₁, GT₂, …, GTₙ → KL₁, KL₂, …, KLₘ (đưa từng GTᵢ, KLᵢ về chuẩn HOẶC bằng TRANS — chỉ gồm ¬, ∨).",
          "B2 (Chuyển vế — CHUYEN): Chuyển các phủ định ở vế trái sang dạng khẳng định ở vế phải và ngược lại (ví dụ: a, ¬b, c → d thành a, c → d, b).",
          "B3 (Tách — TACH): Nếu GTᵢ ở vế trái có phép ∨ thì tách thành 2 dòng con; nếu KLᵢ ở vế phải có phép ∧ thì tách thành 2 dòng con.",
          "B4–B5: Một dòng được chứng minh nếu VT ∩ VP ≠ ∅. Bài toán thành công khi TẤT CẢ các dòng lá đều được chứng minh."
        ],
        formulas: [
          { expr: "VT ∩ VP ≠ ∅  ⟹  Dòng được chứng minh", note: "Vế trái dấu → hiểu dấu phẩy là HỘI (∧); vế phải dấu → hiểu dấu phẩy là TUYỂN (∨)." },
          { expr: "¬p ∨ q, Γ → Δ  ⟹  Nhánh 1: ¬p, Γ → Δ  &  Nhánh 2: q, Γ → Δ", note: "Trong slide: chứng minh {d} từ GT={a,b}, luật a∧b→c, b∧c→d sinh 5 dòng lá đều có VT ∩ VP ≠ ∅." }
        ],
        tip: "Quy tắc vàng Wong.H: Trước khi tách nhớ đưa từng GTᵢ, KLᵢ về chuẩn HOẶC (¬, ∨), và phải chứng minh ĐỦ mọi dòng lá (chỉ cần 1 dòng lá hết ∧, ∨ mà VT ∩ VP = ∅ là thất bại)!"
      },
      {
        id: "ch4-robinson",
        label: "Hợp giải Robinson",
        color: "c-purple",
        title: "Thuật toán Hợp giải Robinson (Phản chứng)",
        points: [
          "Ý tưởng: Chứng minh bằng phản chứng — đưa các giả thiết GT₁,…,GTₙ (chuẩn HOẶC) và PHỦ ĐỊNH của kết luận ¬KL₁,…,¬KLₘ vào tập P.",
          "Đưa về chuẩn hội nếu có (ví dụ p → q ∧ t ≡ (¬p ∨ q) ∧ (¬p ∨ t)).",
          "Hợp giải (hopgiai): Từ p₁ = ¬a ∨ b và p₂ = a ∨ c sinh mệnh đề mới p₃ = b ∨ c bổ sung vào P.",
          "Lặp cho tới khi xuất hiện hai mệnh đề đối nhau trong P (mauthuan(P): p và ¬p) thì 'Thành công!'; nếu P không sinh thêm được gì mà chưa mâu thuẫn thì 'Không thành công!'."
        ],
        formulas: [
          { expr: "P = { GT₁, …, GTₙ, ¬KL₁, …, ¬KLₘ }", note: "Khởi tạo tập mệnh đề phản chứng trong Robinson." },
          { expr: "(¬a ∨ b) ∧ (a ∨ c)  ⊢  (b ∨ c)   |   Đích dừng: { c, ¬c } ⇒ Mâu thuẫn", note: "Chứng minh lôgíc mệnh đề là bài toán co-NP-đầy đủ (dừng sau hữu hạn bước nhưng có thể bùng nổ mũ)." }
        ],
        tip: "Phân biệt 2 thuật toán Chương 4: Wong.H giữ nguyên → rồi chuyển vế & tách nhánh cho tới khi VT ∩ VP ≠ ∅; Robinson phủ định kết luận ghép vào GT rồi hợp giải tìm mâu thuẫn {c, ¬c}!"
      }
    ]
  },
  {
    id: "ch5",
    tier: 5,
    shortNav: "Ch.5 Tri thức & Suy diễn",
    title: "Chương 5: Biểu diễn và xử lý tri thức",
    subtitle: "Tri thức vs Dữ liệu, Độ chắc chắn CF, 5 phương pháp biểu diễn (O-A-V, Frame, Mạng ngữ nghĩa) & Suy diễn tiến/lùi.",
    ornaments: [
      {
        id: "ch5-bieudien",
        label: "Tri thức, CF & O-A-V",
        color: "c-gold",
        title: "Tri thức, 5 phương pháp biểu diễn & Độ chắc chắn CF",
        points: [
          "Dữ liệu mang tính định lượng; Tri thức mang tính định tính. Hệ dựa trên tri thức = Tri thức + Suy diễn. 4 loại tri thức: Định lượng, Thủ tục (If..Then), Mô tả, Điều khiển.",
          "5 phương pháp biểu diễn: (1) Lôgíc hình thức + Độ chắc chắn CF, (2) Luật sản xuất (mệnh đề Horn: p₁ ∧ … ∧ pₙ → q), (3) Bộ 3 O–A–V (Object–Attribute–Value, vd Tuổi(An, 32)), (4) Khung tri thức (Frame — tập hợp các bộ ba O–A–V), (5) Mạng ngữ nghĩa (Semantic Network — nút sự kiện & cung quan hệ).",
          "Độ chắc chắn CF(h, e) đo mức tin cậy vào giả thuyết h khi có chứng cớ e, dựa trên độ tin tưởng MB(h, e) ∈ [0; 1] và độ nghi ngờ MD(h, e) ∈ [0; 1]."
        ],
        formulas: [
          { expr: "CF(h, e) = MB(h, e) − MD(h, e)   với  CF(h, e) ∈ [−1; 1]", note: "Hệ dựa trên tri thức = Tri thức + Suy diễn (khác chương trình truyền thống = CTDL + Giải thuật)." }
        ],
        tip: "Lưu ý từ slide Chương 5: Khung tri thức (Frame) chính là tập hợp nhiều bộ ba O–A–V gắn với một đối tượng; Mạng ngữ nghĩa mô phỏng gần nhất cách biểu diễn trong não người!"
      },
      {
        id: "ch5-tien",
        label: "Suy diễn tiến",
        color: "c-blue",
        title: "Suy diễn tiến (Forward Chaining / Reasoning)",
        points: [
          "Là quá trình thực hiện chu trình đối sánh – thực thi (match–execute): xuất phát từ tập sự kiện ban đầu T = F, kiểm tra vế trái left(rᵢ) ⊆ T thì thêm vế phải right(rᵢ) vào T.",
          "Thuật toán lặp cho tới khi tập kết luận G ⊆ T ('thành công') hoặc tập luật khả hợp S = loc(R, T) rỗng.",
          "Ưu điểm: Phù hợp bài toán thu thập thông tin rồi suy ra tri thức mới (lập kế hoạch, điều hành, điều khiển, diễn dịch). Nhược điểm: Dễ hỏi lan man câu không liên quan đến đích."
        ],
        formulas: [
          { expr: "Khởi tạo: T := F;   Nếu left(rᵢ) ⊆ T  ⟹  T := T + right(rᵢ),  R := R \\ {rᵢ}", note: "Khi làm bài tập lập bảng suy diễn tiến, ghi đủ 4 cột: (r được chọn | T | S = loc(R,T) | R còn lại)." }
        ],
        tip: "Trong slide Chương 5, mỗi luật rᵢ đã dùng xong sẽ được loại khỏi tập R (R := R \\ {r}) rồi tính lại tập luật khả hợp S."
      },
      {
        id: "ch5-lui",
        label: "Suy diễn lùi",
        color: "c-pink",
        title: "Suy diễn lùi (Backward Chaining / Reasoning)",
        points: [
          "Xuất phát từ tập kết luận cần chứng minh T = G: lấy phần tử p ∈ T, tìm tập luật có vế phải là p: S(p) = {rᵢ ∈ R | right(rᵢ) = p}.",
          "Thay p bằng vế trái left(rᵢ) vào T rồi tiếp tục truy ngược cho tới khi T ⊆ F (mọi sự kiện đều nằm trong giả thiết ban đầu). Nếu một nhánh hỏng thì quay lui thử luật khác trong S(p).",
          "Ưu điểm: Tập trung thẳng vào đích, chỉ xét phần CSTT liên quan, rất mạnh cho bài toán chẩn đoán, dự đoán, tìm lỗi."
        ],
        formulas: [
          { expr: "S(p) = { rᵢ ∈ R | right(rᵢ) = p };   T := (T \\ right(rᵢ)) ∪ left(rᵢ)", note: "Slide chỉ rõ 4 điểm cần hiệu chỉnh khi cài thủ tục đệ quy: (1) Lưu T để quay lui, (2) Đánh dấu đang xét tránh lặp vô hạn, (3) Sửa tham số truyền T, (4) Kiểm tra p ∈ F trước khi báo thất bại!" }
        ],
        tip: "Câu hỏi so sánh kinh điển Chương 5: Lập kế hoạch/điều hành dùng Suy diễn TIẾN; Chẩn đoán bệnh/dự đoán/tìm lỗi dùng Suy diễn LÙI!"
      }
    ]
  },
  {
    id: "ch6",
    tier: 6,
    shortNav: "Ch.6 Học máy",
    title: "Chương 6: Học máy (Machine Learning)",
    subtitle: "Tổng quan ML & Đánh giá mô hình, Mạng Nơ-ron (HopField, Perceptron, MLP) & Lôgíc mờ (Tập mức α).",
    ornaments: [
      {
        id: "ch6-ml",
        label: "ML & Precision/Recall",
        color: "c-blue",
        title: "Tổng quan Học máy, Đánh giá mô hình & Overfitting",
        points: [
          "Bài toán Học máy biểu diễn bởi bộ ba (T: Công việc, P: Tiêu chí hiệu năng, E: Kinh nghiệm). 4 nhóm chính: Có giám sát (Phân lớp / Hồi quy), Không giám sát (Phân cụm / Luật kết hợp P(A|B)), Bán giám sát, Học tăng cường.",
          "Định lý No-free-lunch (Wolpert & Macready, 1997): Không có thuật toán nào tốt nhất trên mọi miền ứng dụng. Dữ liệu chia 3 tập: Training, Validation (tối ưu tham số), Test.",
          "Overfitting (học vẹt): tồn tại h' kém hơn h trên tập học nhưng tốt hơn trên toàn tập dữ liệu. Khắc phục: thêm dữ liệu, giảm độ phức tạp, dừng sớm (early stopping), k-fold cross-validation (k=5 hoặc 10).",
          "Ma trận nhầm lẫn: TP, TN, FP (bắt oan), FN (bỏ lọt) để tính Accuracy, Độ chuẩn xác (Precision) và Độ bao phủ (Recall)."
        ],
        formulas: [
          { expr: "Accuracy = (TP + TN) / Tổng   |   Precision = TP / (TP + FP)   |   Recall = TP / (TP + FN)", note: "Precision: máy báo 'rác' thì đúng mấy phần; Recall: thư rác thật máy bắt được mấy phần." }
        ],
        tip: "Phân biệt trong slide: 'Thiếu khớp (Underfitting)' do mô hình quá đơn giản (high bias); còn 'Quá khớp (Overfitting)' do nhiễu, ít mẫu hoặc mô hình quá phức tạp."
      },
      {
        id: "ch6-hopfield",
        label: "HopField & Perceptron",
        color: "c-gold",
        title: "Nơ-ron, Mạng HopField & Mạng Perceptron",
        points: [
          "Nơ-ron nhân tạo: Net = ∑ w_j·s_j (có ngưỡng θ: gộp S' = (s₁,…,sₙ, θ), W' = (w₁,…,wₙ, −1) để Net = ∑ w_i·s_i − θ). Hàm kích hoạt: step, sign, Sigmoid(x) = 1/(1 + exp(−α(x+θ))).",
          "Mạng HopField (1982): Mạng hồi quy 1 lớp tự kết hợp (auto-association), tín hiệu lưỡng cực {−1, +1}, hàm kích hoạt sign(Net_j) với sign(x)=1 nếu x≥0, −1 nếu x<0. Lặp X(t+1) = Y(t) tới khi Y(t) = X(t).",
          "Mạng Perceptron (Rosenblatt, 1960): Khởi tạo W ∈ [−0.5; 0.5], cập nhật W_j = W_j + α·X_sj·Err với Err = Y_s − out_s. Chỉ phân tách tuyến tính (VÀ, HOẶC, KHÔNG) — KHÔNG giải được XOR!"
        ],
        formulas: [
          { expr: "HopField: Net = ∑ k_s·X_s − pX   (w_ji = ∑_s x_sj·x_si,  w_ii = 0)", note: "k_s = X^(s)·X là tích vô hướng với mẫu thứ s; thành phần −pX giúp triệt tiêu đường chéo chính w_ii = 0." },
          { expr: "Perceptron: Err = Y_s − out_s   ⟹   W_j ← W_j + α · X_sj · Err", note: "Trong ví dụ cổng VÀ: W = (0.1; 0.1; −0.2) tương ứng ngưỡng θ = −w₀ = 0.2." }
        ],
        tip: "Cẩn thận khi giải bài tập HopField: Đường chéo chính w_ii PHẢI bằng 0, quy ước sign(0) = 1, và khi lặp khôi phục mẫu méo phải tính lại Net tới khi Y(t) = X(t) mới dừng!"
      },
      {
        id: "ch6-mlp",
        label: "MLP & Sai số δ",
        color: "c-red",
        title: "Mạng Nơ-ron nhiều lớp (MLP) & Lan truyền ngược",
        points: [
          "Mạng truyền thẳng nhiều lớp khắc phục giới hạn XOR của Perceptron: với 1 lớp ẩn xấp xỉ được hàm liên tục bất kỳ; với 2 lớp ẩn xấp xỉ được hàm bất kỳ.",
          "Huấn luyện từng mẫu gồm 3 bước: (1) Lan truyền tiến tính out_s, (2) Tính sai số Err_s = Y_s − out_s, (3) Lan truyền ngược hiệu chỉnh trọng số từ lớp ra xuống các lớp ẩn.",
          "Chú ý khi tính tay: Để tính δ_j của lớp ẩn phải nhân với trọng số w_ij CŨ (trước khi cập nhật ở lớp ra)!"
        ],
        formulas: [
          { expr: "Lớp ra: δ_i = Err_i · g′(Net_i)   ⟹   w_ij ← w_ij + α · a_j · δ_i", note: "Với hàm Sigmoid chuẩn (α=1): g′(Net) = g·(1 − g) = out·(1 − out)." },
          { expr: "Lớp ẩn: δ_j = g′(Net_j) · ∑_i (w_ij · δ_i)   ⟹   w_jk ← w_jk + α · a_k · δ_j", note: "Tại lớp ẩn thứ nhất nối từ lớp vào thì a_k = I_k (tín hiệu đầu vào)." }
        ],
        tip: "Bẫy tính tay BTVD 5 trong slide Chương 6: Phải tính δ lớp ẩn bằng w53, w54 CŨ trước khi thay w53, w54 MỚI vừa cập nhật!"
      },
      {
        id: "ch6-fuzzy",
        label: "Lôgíc mờ & Mức α",
        color: "c-purple",
        title: "Tập mờ, Chỉ số mờ, Tập mức α & Hệ điều khiển mờ",
        points: [
          "Tập mờ A ⊆ U xác định bởi hàm thuộc μ_A: U → [0; 1]. Ba phép toán cơ bản: Hợp (max), Giao (min), Phần bù (1 − μ_A(x)); Hội tuyển A ⊕ B = (A ∩ B̄) ∪ (Ā ∩ B).",
          "Khoảng cách Hamming d(A,B) = ∑|μ_i − μ′_i|, Ơclít e(A,B) = √∑(μ_i − μ′_i)². Tập rõ gần nhất Ȧ lấy ngưỡng 0,5 (bằng 1 nếu μ_A(x) ≥ 0,5). Chỉ số mờ ν(A) và η(A) càng gần 1 càng mờ (mờ nhất khi mọi μ = 0,5).",
          "Tập mức α (A_α): Chặt (>) hay thường (≥) đều trả về TẬP RÕ; A°₀ gọi là giá (support) của tập mờ. Mọi tập mờ phân tích được qua tập rõ: A = ⋃ α_i · A_αi.",
          "Điều khiển mờ gồm 3 khối: Đầu vào rõ → Mờ hóa → Hệ luật mờ NẾU…THÌ… → Giải mờ → Đầu ra rõ."
        ],
        formulas: [
          { expr: "A_α = { x ∈ U | μ_A(x) ≥ α }   |   A = α₁·A_α1 ∪ α₂·A_α2 ∪ … ∪ αₙ·A_αn", note: "Hai tính chất tập rõ BỊ MẤT ở tập mờ: A ∪ Ā ≠ U và A ∩ Ā ≠ ∅." },
          { expr: "ν(A) = (2/n) · d(A, Ȧ)   |   η(A) = (2/√n) · e(A, Ȧ)", note: "Tổng đại số: μ_(A+B) = μ_A + μ_B − μ_A·μ_B; Tích đại số: μ_(A∘B) = μ_A · μ_B." }
        ],
        tip: "Hai câu trắc nghiệm cực hay ra từ Chương 6 mờ: (1) A ∪ Ā ≠ U và A ∩ Ā ≠ ∅; (2) Tập mức α của một tập mờ là TẬP RÕ!"
      }
    ]
  }
];

/* ============================================================================
 * 3 HỘP QUÀ BÊN DƯỚI THÂN CÂY: PHAO NHẨM NHANH & BẪY THI
 * ============================================================================ */
const GIFT_TRAPS = [
  {
    id: "gift-1",
    label: "🎁 Bẫy Ch.1–3",
    color: "#e11d48",
    ribbon: "#fde047",
    badge: "🎁 Hộp quà 1 • Phao & Bẫy Chương 1–3",
    title: "Bẫy Kinh Điển: Tác tử, BFS/DFS, A* & Nhánh–Cận",
    subtitle: "Những chi tiết rất dễ mất điểm trong đề thi lý thuyết & tính tay 3 chương đầu.",
    points: [
      "Bẫy Ch.1 (Ảo giác vs Thiên kiến): Ảo giác là sinh nội dung sai sự thật với giọng chắc chắn; Thiên kiến là định kiến từ dữ liệu huấn luyện (khác 'độ lệch' trong bias–variance).",
      "Bẫy Ch.2 (Hợp lý ≠ Toàn tri/Hoàn hảo): Tác tử hợp lý tối đa hóa kết quả KỲ VỌNG, không phải kết quả thật đã xảy ra.",
      "Bẫy Ch.3 (BFS & DFS): Thiếu tập đã thăm làm father(v) trong BFS bị ghi đè sai đường; DFS dù có tập đã thăm vẫn KHÔNG đảm bảo đường ngắn nhất!",
      "Bẫy Ch.3 (A* vs Nhánh–Cận): A* sắp toàn bộ L và dừng ngay khi lấy đích ra; Nhánh–Cận chỉ sắp cục bộ L₁ đặt lên đầu L, cập nhật cost khi gặp đích và chỉ dừng khi L rỗng."
    ],
    formulas: [
      { expr: "A*: f(u) = g(u) + h(u)  (dừng khi u ∈ T ở bước lấy ra)", note: "Nhánh–Cận: cắt khi f(u) > cost; nếu u ∈ T và g(u) ≤ cost thì gán cost := g(u) rồi quay lại 2.1." },
      { expr: "Q(s, a) ← Q(s, a) + α·[r + γ·max Q(s′, a′) − Q(s, a)]", note: "Độ phức tạp BFS: Thời gian & Bộ nhớ = O(b^d)." }
    ],
    tip: "Trong câu hỏi về ReAct: mỗi bước đúng 95% nhưng chuỗi 20 bước phụ thuộc nhau thì xác suất thành công trọn vẹn chỉ còn 0.95²⁰ ≈ 36%!"
  },
  {
    id: "gift-2",
    label: "🎁 Bẫy Ch.4–5",
    color: "#2563eb",
    ribbon: "#fde047",
    badge: "🎁 Hộp quà 2 • Phao & Bẫy Chương 4–5",
    title: "Bẫy Kinh Điển: Wong.H, Robinson, CF & Suy diễn",
    subtitle: "Quy tắc nhẩm nhanh Chương 4 (Lôgíc mệnh đề) và Chương 5 (Tri thức & Suy diễn).",
    points: [
      "Bẫy Ch.4 (Wong.H): Vế TRÁI dấu → hiểu dấu phẩy là HỘI (∧), gặp phép ∨ thì tách 2 nhánh; Vế PHẢI dấu → hiểu dấu phẩy là TUYỂN (∨), gặp phép ∧ thì tách 2 nhánh. Phải chứng minh ĐỦ mọi dòng lá (VT ∩ VP ≠ ∅).",
      "Bẫy Ch.4 (Robinson): Phủ định KẾT LUẬN (¬KL₁,…,¬KLₘ) ghép vào tập P rồi hợp giải tìm mâu thuẫn {c, ¬c}.",
      "Bẫy Ch.5 (CF): Độ chắc chắn CF(h,e) = MB(h,e) − MD(h,e) nằm trong đoạn [−1; 1], KHÔNG phải [0; 1].",
      "Bẫy Ch.5 (Suy diễn lùi): Slide 26 chỉ 4 lỗi phải sửa trong thủ tục đệ quy: lưu T quay lui, đánh dấu đang xét tránh vòng lặp, truyền đúng tham số cần CM, và kiểm tra p ∈ F trước khi báo thất bại."
    ],
    formulas: [
      { expr: "Wong.H: ¬A, Γ → Δ  ≡  Γ → A, Δ   |   Dừng khi VT ∩ VP ≠ ∅", note: "Câu Kowalski thành Câu Horn khi vế phải có nhiều nhất 1 literal dương (n ≤ 1)." },
      { expr: "CF(h, e) = MB(h, e) − MD(h, e) ∈ [−1; 1]", note: "Suy diễn tiến: left(rᵢ) ⊆ T ⇒ T += right(rᵢ); Suy diễn lùi: tìm S(p) = {rᵢ | right(rᵢ) = p}." }
    ],
    tip: "Mẹo phân biệt ứng dụng: Lập kế hoạch/điều hành/giám sát → Suy diễn TIẾN; Chẩn đoán/dự đoán/tìm lỗi → Suy diễn LÙI!"
  },
  {
    id: "gift-3",
    label: "🎁 Phao Ch.6",
    color: "#16a34a",
    ribbon: "#fef08a",
    badge: "🎁 Hộp quà 3 • Phao Công Thức Chương 6",
    title: "Phao Nhẩm Nhanh: HopField, MLP & Tập mờ",
    subtitle: "Tổng hợp toàn bộ công thức tính tay trọng tâm của Chương 6 (Học máy).",
    points: [
      "HopField: Ma trận trọng số đối xứng với đường chéo chính w_ii = 0. Công thức rút gọn Net = ∑ k_s·X_s − pX, lấy sign(x) = 1 nếu x ≥ 0, −1 nếu x < 0.",
      "Perceptron: Một lớp chỉ tách tuyến tính (VÀ, HOẶC, KHÔNG) — KHÔNG giải được XOR. Cập nhật W_j += α·X_sj·(Y_s − out_s).",
      "MLP Lan truyền ngược: Tính δ lớp ra = Err·g′(Net), cập nhật w lớp ra, NHƯNG khi tính δ lớp ẩn phải dùng trọng số w CŨ!",
      "Tập mờ: A ∪ Ā ≠ U và A ∩ Ā ≠ ∅. Tập mức α (A_α) là TẬP RÕ. Mờ nhất khi mọi μ_A(x) = 0,5."
    ],
    formulas: [
      { expr: "Precision = TP/(TP+FP)   |   Recall = TP/(TP+FN)   |   Acc = (TP+TN)/Tổng", note: "Precision chia cho tổng ĐOÁN dương; Recall chia cho tổng THẬT dương." },
      { expr: "MLP: δ_i = Err_i·g′(Net_i),  δ_j = g′(Net_j)·∑(w_ij·δ_i),  w ← w + α·a·δ", note: "Sigmoid chuẩn: g′(Net) = out·(1 − out) (cực đại 0,25 tại Net = 0)." },
      { expr: "ν(A) = (2/n)·∑|μ_i − Ȧ_i|   |   η(A) = (2/√n)·√∑(μ_i − Ȧ_i)²", note: "Tập rõ gần nhất Ȧ lấy 1 nếu μ_i ≥ 0,5; 0 nếu μ_i < 0,5." }
    ],
    tip: "Dùng ngay '🧮 Máy tính thuật toán' ở thanh trên để kiểm tra đáp án tính tay HopField, Suy diễn tiến/lùi, Precision/Recall và Tập mức α!"
  }
];

/* ============================================================================
 * FLASHCARDS BÁM SÁT SLIDE CHƯƠNG 1 → 6
 * ============================================================================ */
const FLASHCARDS = [
  { ch: "Chương 1", q: "Bốn khái niệm lồng nhau từ rộng đến hẹp ở Chương 1 là gì?", a: "Trí tuệ nhân tạo ⊃ Học máy (rút quy luật từ dữ liệu) ⊃ Học sâu (mạng nơ-ron nhiều lớp) ⊃ TTNT tạo sinh." },
  { ch: "Chương 1", q: "Theo slide Chương 1, 4 cách tiếp cận định nghĩa TTNT là gì và cách nào phổ biến nhất?", a: "Nghĩ như người, Nghĩ hợp lý, Hành động như người (Turing), Hành động hợp lý (Tác tử hợp lý — phổ biến nhất)." },
  { ch: "Chương 2", q: "Tác tử hợp lý khác gì với 'toàn tri' và 'hoàn hảo'?", a: "Toàn tri là biết trước kết quả thật; Hoàn hảo là tối đa kết quả thật; Hợp lý là tối đa hóa giá trị KỲ VỌNG dựa trên cảm nhận hiện tại." },
  { ch: "Chương 2", q: "Khung PEAS gồm 4 yếu tố nào? Kể 5 đặc điểm phân loại môi trường trong Chương 2?", a: "PEAS: Performance, Environment, Actuator, Sensor. 5 đặc điểm: Quan sát được (đầy đủ/bộ phận), Xác định được, Động/Tĩnh, Liên tục/Rời rạc, Đơn/Đa tác tử." },
  { ch: "Chương 2", q: "Khi nào cần dùng 'Tác tử hướng lợi ích' thay cho 'Tác tử hướng mục đích'?", a: "Khi nhiều phương án đều đạt đích (vd nhanh nhưng đông vs an toàn nhưng chậm) và cần hàm Utility để cân đo." },
  { ch: "Chương 3", q: "Mã giả DFS khác BFS ở đúng dòng nào và vì sao vẫn cần tập đã thăm?", a: "BFS đặt đỉnh kề v vào CUỐI L (Queue); DFS đặt vào ĐẦU L (Stack). Thiếu tập đã thăm dễ lặp vô hạn (DFS) hoặc ghi đè sai father(v) (BFS)." },
  { ch: "Chương 3", q: "Phân biệt cơ chế danh sách và điều kiện dừng của A* với Nhánh–Cận?", a: "A* sắp toàn bộ L theo f=g+h và dừng ngay khi lấy đích ra; Nhánh–Cận sắp cục bộ L₁ đẩy lên đầu L, cập nhật cost và dừng khi L rỗng." },
  { ch: "Chương 3", q: "Trong đồ thị VÀ/HOẶC (Solvable), khi nào u giải được (GĐ) và khi nào cắt sớm?", a: "u GĐ khi có MỘT toán tử R mà MỌI đỉnh con theo R đều GĐ; cắt sớm ngay khi gặp 1 đỉnh con KGĐ trong toán tử R đang xét." },
  { ch: "Chương 4", q: "Câu Kowalski trở thành Câu Horn khi nào? Kể 3 dạng câu Horn trong slide?", a: "Khi vế kết luận có tối đa 1 literal dương (n ≤ 1): (1) Luật if-then P₁∧…∧Pₘ ⇒ Q, (2) Câu đơn Q, (3) ¬(P₁∧…∧Pₘ)." },
  { ch: "Chương 4", q: "Nêu quy tắc Chuyển vế, Tách và Dừng của thuật toán Wong.H (Vương Hạo)?", a: "Đưa GT/KL về chuẩn HOẶC; Chuyển phủ định sang vế kia; Tách ∨ ở VT hoặc ∧ ở VP; Dừng thắng khi MỌI dòng lá đều có VT ∩ VP ≠ ∅." },
  { ch: "Chương 4", q: "Thuật toán Hợp giải Robinson chứng minh bằng cách nào?", a: "Phản chứng: gộp giả thiết và ¬KL vào P (chuẩn hội), áp dụng (¬a∨b)∧(a∨c) ⇒ b∨c tới khi xuất hiện 2 mệnh đề đối nhau (c và ¬c)." },
  { ch: "Chương 5", q: "5 phương pháp biểu diễn tri thức & công thức Độ chắc chắn CF ở Chương 5?", a: "Lôgíc hình thức, Luật sản xuất (Horn), Bộ ba O–A–V, Khung (Frame), Mạng ngữ nghĩa. CF(h,e) = MB(h,e) − MD(h,e) ∈ [−1; 1]." },
  { ch: "Chương 5", q: "Nêu 4 chỗ cần hiệu chỉnh trong thủ tục Suy diễn lùi của giáo trình (slide 26 Ch.5)?", a: "(1) Lưu T để quay lui, (2) Đánh dấu đang xét tránh lặp vô hạn, (3) Dùng đúng tham số sự kiện cần CM thay vì T:=G, (4) Kiểm tra p ∈ F trước khi báo thất bại." },
  { ch: "Chương 6", q: "Phân biệt Accuracy, Precision và Recall trong Ma trận nhầm lẫn?", a: "Accuracy = (TP+TN)/Tổng; Precision = TP/(TP+FP) [độ chuẩn xác khi đoán dương]; Recall = TP/(TP+FN) [độ bao phủ dương thật]." },
  { ch: "Chương 6", q: "Viết công thức ma trận trọng số mạng HopField và quy tắc cập nhật Perceptron / MLP?", a: "HopField: w_ji = ∑ x_sj·x_si (i≠j), w_ii=0. Perceptron: W_j += α·X_sj·Err. MLP: δ_i = Err_i·g′(Net_i), δ_j = g′(Net_j)·∑ w_ij·δ_i." },
  { ch: "Chương 6", q: "Tập mức α (A_α) là gì? Hai tính chất nào của tập rõ bị MẤT khi sang tập mờ?", a: "A_α = {x ∈ U | μ_A(x) ≥ α} (là TẬP RÕ). Hai tính chất bị mất ở tập mờ: A ∪ Ā ≠ U và A ∩ Ā ≠ ∅." }
,
  // --- CÂU HỎI TRẮC NGHIỆM FIT-NEU (CNTT1140) ---
  {"ch": "NEU • Tổng quan TTNT", "q": "Trí tuệ nhân tạo là gì?\nA. Trí tuệ máy móc\nB. Ngành của khoa học máy tính\nC. Trí tuệ con người\nD. Nơ ron sinh học", "a": "Đáp án: B. Ngành của khoa học máy tính"},
  {"ch": "NEU • Tổng quan TTNT", "q": "Hệ chuyên gia là:\nA. Hệ thống giải toán\nB. Hệ thống máy tính mô phỏng khả năng ra quyết định và giải quyết vấn đề của chuyên gia trong một lĩnh vực cụ thể\nC. Hệ thống truyền dữ liệu\nD. Hệ thống xử lý dữ liệu", "a": "Đáp án: B. Hệ thống máy tính mô phỏng khả năng ra quyết định và giải quyết vấn đề của chuyên gia trong một lĩnh vực cụ thể"},
  {"ch": "NEU • Tổng quan TTNT", "q": "Hệ thống giải trí là:\nA. Các chương trình trò chơi\nB. Hệ thống giải bài tập\nC. Hệ thống cả phần mềm và phần cứng\nD. hệ thống phần mềm quản lý", "a": "Đáp án: A. Các chương trình trò chơi"},
  {"ch": "NEU • Tổng quan TTNT", "q": "NLP là viết tắt của:\nA. Null Language Processing\nB. Natural Language Processing\nC. Natural Language Program\nD. Natural Language Product", "a": "Đáp án: B. Natural Language Processing"},
  {"ch": "NEU • Tổng quan TTNT", "q": "Học máy được hiểu là?\nA. Một lĩnh vực của trí tuệ nhân tạo\nB. Một lĩnh vực nằm trong học sâu\nC. Một lĩnh vực nằm trong thống kê kinh tế\nD. Một lĩnh vực trong toán học", "a": "Đáp án: A. Một lĩnh vực của trí tuệ nhân tạo"},
  {"ch": "NEU • Tổng quan TTNT", "q": "Vai trò của học máy là gì?\nA. Phát triển các phần mềm máy tính\nB. Nghiên cứu và xây dựng các kĩ thuật cho phép các hệ thống có thể \"học\"\nC. Nghiên cứu và phát triển các kĩ thuật tính toán\nD. Nghiên cứu và phát triển các rô-bốt", "a": "Đáp án: B. Nghiên cứu và xây dựng các kĩ thuật cho phép các hệ thống có thể \"học\""},
  {"ch": "NEU • Tổng quan TTNT", "q": "Mạng nơ ron nhân tạo được hiểu là:\nA. Một mạng máy tính\nB. Nơ ron của bộ não con người\nC. Mô hình tính toán được xây dựng dựa trên các mạng nơ ron sinh học\nD. Không có phương án nào đúng", "a": "Đáp án: C. Mô hình tính toán được xây dựng dựa trên các mạng nơ ron sinh học"},
  {"ch": "NEU • Tổng quan TTNT", "q": "Trí tuệ con người trong lĩnh vực trí tuệ nhân tạo được hiểu đúng nhất là:\nA. Trí tuệ máy móc do con người tạo ra\nB. Đã có các định nghĩa về trí tuệ con người\nC. Độ thông minh của bộ não con người\nD. Chỉ có dấu hiệu nhận biết", "a": "Đáp án: B. Đã có các định nghĩa về trí tuệ con người"},
  {"ch": "NEU • Tổng quan TTNT", "q": "Trí tuệ máy được hiểu đúng nhất là:\nA. Trí tuệ do con người tạo ra cho máy móc\nB. Chỉ có dấu hiệu nhận biết\nC. Độ thông minh của người máy\nD. Đã có các định nghĩa cụ thể", "a": "Đáp án: B. Chỉ có dấu hiệu nhận biết"},
  {"ch": "NEU • Tổng quan TTNT", "q": "Người máy là?\nA. Một loại máy móc do con người tạo ra\nB. Một loại máy có thể thực hiện những công việc tự động bằng sự điều khiển của máy tính\nC. Một loại máy có thể thực hiện những công việc một cách tự động\nD. Không có phương án nào đúng", "a": "Đáp án: B. Một loại máy có thể thực hiện những công việc tự động bằng sự điều khiển của máy tính"},
  {"ch": "NEU • Tác tử thông minh", "q": "Tác tử trong trí tuệ nhân tạo là gì?\nA. Một chương trình phần mềm có thể tự sao chép\nB. Một thực thể có thể cảm nhận môi trường và hành động lên nó\nC. Một hệ thống lưu trữ dữ liệu lớn\nD. Một thuật toán tìm kiếm tối ưu", "a": "Đáp án: B. Một thực thể có thể cảm nhận môi trường và hành động lên nó"},
  {"ch": "NEU • Tác tử thông minh", "q": "Đa tác tử là:\nA. Một hệ thống gồm nhiều tác tử (agent) phụ thuộc nhau, để giải quyết một nhiều vấn đề chung khác nhau\nB. Một hệ thống gồm nhiều tác tử (agent) độc lập, tương tác với nhau để giải quyết một vấn đề chung hoặc thực hiện một nhiệm vụ nào đó\nC. Một hệ thống gồm các tác tử tự sao chép\nD. Một thuật toán tìm kiếm nào đó", "a": "Đáp án: B. Một hệ thống gồm nhiều tác tử (agent) độc lập, tương tác với nhau để giải quyết một vấn đề chung hoặc thực hiện một nhiệm vụ nào đó"},
  {"ch": "NEU • Tác tử thông minh", "q": "Thành phần nào không nằm trong mô hình PEAS?\nA. Độ đo hiệu năng (Performance measure)\nB. Môi trường (Environment)\nC. Bộ điều khiển hành động (Action controller)\nD. Cảm biến (Sensor)", "a": "Đáp án: C. Bộ điều khiển hành động (Action controller)"},
  {"ch": "NEU • Tác tử thông minh", "q": "Đâu là tác tử học?\nA. Bộ điều nhiệt cơ học\nB. Tác tử tìm kiếm Google\nC. Robot có khả năng thích nghi với địa hình mới\nD. Cửa tự động đóng mở", "a": "Đáp án: C. Robot có khả năng thích nghi với địa hình mới"},
  {"ch": "NEU • Tác tử thông minh", "q": "Tác tử phản xạ đơn giản hoạt động dựa trên:\nA. Tri thức thu thập từ quá khứ\nB. Mục tiêu dài hạn\nC. Cảm nhận hiện tại và luật điều kiện-hành động\nD. Suy diễn logic phức tạp", "a": "Đáp án: C. Cảm nhận hiện tại và luật điều kiện-hành động"},
  {"ch": "NEU • Tác tử thông minh", "q": "Tính \"tự trị\" của một tác tử thể hiện ở khả năng:\nA. Thực hiện chính xác lệnh đã lập trình\nB. Phản ứng nhanh với môi trường\nC. Quyết định hành vi dựa trên kinh nghiệm riêng\nD. Chạy các chương trình nền hiệu quả", "a": "Đáp án: C. Quyết định hành vi dựa trên kinh nghiệm riêng"},
  {"ch": "NEU • Tác tử thông minh", "q": "Tác tử hướng mục đích (mục tiêu) cần có khả năng:\nA. Tự động tạo cảm biến\nB. Lập kế hoạch để đạt mục tiêu\nC. Hành động ngẫu nhiên\nD. Lưu trữ toàn bộ trạng thái môi trường", "a": "Đáp án: B. Lập kế hoạch để đạt mục tiêu"},
  {"ch": "NEU • Tác tử thông minh", "q": "Trong môi trường \"không xác định\", điều gì là đúng?\nA. Kết quả hành động luôn có thể dự đoán\nB. Môi trường không thay đổi khi tác tử hoạt động\nC. Kết quả hành động có thể thay đổi không lường trước\nD. Chỉ có một tác tử tồn tại", "a": "Đáp án: C. Kết quả hành động có thể thay đổi không lường trước"},
  {"ch": "NEU • Tác tử thông minh", "q": "Tác tử hướng lợi ích khác tác tử hướng mục đích (mục tiêu) ở điểm chủ yếu nào?\nA. Không cần cảm biến\nB. Không cần mục tiêu cụ thể\nC. Cân nhắc mức độ lợi ích của các hành động\nD. Chỉ sử dụng bảng điều khiển", "a": "Đáp án: C. Cân nhắc mức độ lợi ích của các hành động"},
  {"ch": "NEU • Tác tử thông minh", "q": "Môi trường nào sau đây được coi là \"động\"?\nA. Môi trường thay đổi khi tác tử không hành động\nB. Môi trường không thay đổi trong suốt quá trình tác tử hoạt động\nC. Môi trường chứa một tác tử duy nhất\nD. Môi trường có trạng thái rời rạc", "a": "Đáp án: A. Môi trường thay đổi khi tác tử không hành động"},
  {"ch": "NEU • Tác tử thông minh", "q": "Tác tử phản xạ có trạng thái khác tác tử phản xạ đơn giản ở điểm nào?\nA. Có khả năng học tập từ dữ liệu lớn\nB. Không cần cảm biến\nC. Lưu trữ trạng thái nội tại để phản ánh những phần không quan sát được của môi trường\nD. Không cần bộ kích hoạt", "a": "Đáp án: C. Lưu trữ trạng thái nội tại để phản ánh những phần không quan sát được của môi trường"},
  {"ch": "NEU • Tìm kiếm", "q": "Giải quyết vấn đề (Solving problem) trong trí tuệ nhân tạo là:\nA. Xử lý một vấn đề nào đó xảy ra trong đời sống thường nhật\nB. Giải quyết một bài toán nào đó trong trí tuệ nhân tạo\nC. Phát triển một ứng dụng trí tuệ nhân tạo\nD. Giải quyết một bài toán trong lĩnh vực máy tính và công nghệ thông tin", "a": "Đáp án: B. Giải quyết một bài toán nào đó trong trí tuệ nhân tạo"},
  {"ch": "NEU • Tìm kiếm", "q": "Các phương pháp giải quyết vấn đề chủ yếu có thể kể đến là:\nA. Giải bài toán nhờ một chuyên gia, tìm kiếm heuristic, phương pháp Thử và Sai, phương pháp Nhánh - Cận\nB. Tính toán nhờ một giải thuật, tìm kiếm heuristic, phương pháp Thử và Sai, phương pháp Nhánh - Cận\nC. Giải bài toán nhờ một chuyên gia, sử dụng chat GPT, phương pháp vét cạn, phương pháp Nhánh - Cận\nD. Giải bài toán bằng một phần mềm chuyên dụng, tìm kiếm bằng công cụ Google Search, phương pháp Thử và Sai, phương pháp Nhánh - Cận", "a": "Đáp án: B. Tính toán nhờ một giải thuật, tìm kiếm heuristic, phương pháp Thử và Sai, phương pháp Nhánh - Cận"},
  {"ch": "NEU • Tìm kiếm", "q": "Vấn đề được chia thành các loại chủ yếu là:\nA. Vấn đề phát biểu chính xác và vấn đề phát biểu đúng đắn\nB. Vấn đề phát biểu hoàn chỉnh và vấn đề phát biểu không hoàn chỉnh\nC. Vấn đề phát biểu vô hạn và vấn đề phát biểu hữu hạn\nD. Vấn đề phát biểu hoàn chỉnh, vấn đề phát biểu không hoàn chỉnh và vấn đề phát biểu bán hoàn chỉnh", "a": "Đáp án: B. Vấn đề phát biểu hoàn chỉnh và vấn đề phát biểu không hoàn chỉnh"},
  {"ch": "NEU • Tìm kiếm", "q": "Hệ thống GQVĐ:\nA. Chỉ có cơ sở dữ liệu\nB. Vừa có cơ sở dữ liệu và vừa cơ sở trí thức\nC. Chỉ có cơ sở trí thức\nD. Không có phương án nào đúng", "a": "Đáp án: B. Vừa có cơ sở dữ liệu và vừa cơ sở trí thức"},
  {"ch": "NEU • Tìm kiếm", "q": "Biểu diễn một vấn đề trong KGTT cần biết\nA. Trạng thái ban đầu (bài toán cần giải), tập các toán tử, tập các trạng thái kết thúc (trạng thái đích)\nB. Trạng thái ban đầu (bài toán cần giải), một toán tử, tập các trạng thái kết thúc (trạng thái đích)\nC. Trạng thái ban đầu (bài toán cần giải), tập các toán tử, một trạng thái kết thúc (trạng thái đích)\nD. Trạng thái ban đầu (bài toán cần giải), một toán tử, một trạng thái kết thúc (trạng thái đích)", "a": "Đáp án: A. Trạng thái ban đầu (bài toán cần giải), tập các toán tử, tập các trạng thái kết thúc (trạng thái đích)"},
  {"ch": "NEU • Tìm kiếm", "q": "Để biểu diễn một vấn đề trong KGTT thì việc đầu tiên cần thực hiện là:\nA. Xác định trạng thái ban đầu (bài toán cần giải), tập các toán tử, tập các trạng thái kết thúc (trạng thái đích)\nB. Tìm dạng biểu diễn thích hợp của các trạng thái\nC. Trạng thái ban đầu (bài toán cần giải), một toán tử, tập các trạng thái kết thúc (trạng thái đích)\nD. Trạng thái ban đầu (bài toán cần giải), một toán tử, một trạng thái kết thúc (trạng thái đích)", "a": "Đáp án: B. Tìm dạng biểu diễn thích hợp của các trạng thái"},
  {"ch": "NEU • Tìm kiếm", "q": "Khi biểu diễn một vấn đề thông qua các trạng thái và các toán tử thì việc tìm lời giải của vấn đề được quy về việc:\nA. Tìm cây nghiệm\nB. Tìm đường đi từ trạng thái ban đầu tới một trạng thái kết thúc nào đó\nC. Tìm cây tìm kiếm\nD. Tìm cây nhị phân", "a": "Đáp án: B. Tìm đường đi từ trạng thái ban đầu tới một trạng thái kết thúc nào đó"},
  {"ch": "NEU • Tìm kiếm", "q": "Trong kỹ thuật tìm kiếm theo chiều rộng, tại mỗi bước ta sẽ chọn trạng thái để phát triển là:\nA. Trạng thái được sinh ra trước các trạng thái chờ phát triển khác\nB. Trạng thái được sinh ra sau các trạng thái chờ phát triển khác\nC. Trạng thái được sinh ra ngẫu nhiên\nD. Trạng thái được sinh ra do người dùng tự chọn", "a": "Đáp án: A. Trạng thái được sinh ra trước các trạng thái chờ phát triển khác"},
  {"ch": "NEU • Tìm kiếm", "q": "Trong kỹ thuật tìm kiếm theo chiều sâu, tại mỗi bước ta sẽ chọn trạng thái để phát triển là:\nA. Trạng thái được sinh ra trước các trạng thái chờ phát triển\nB. Trạng thái được sinh ra sau cùng trong số các trạng thái chờ phát triển\nC. Trạng thái được sinh ra ngẫu nhiên\nD. Trạng thái được sinh ra sau một số trạng thái chờ phát triển", "a": "Đáp án: B. Trạng thái được sinh ra sau cùng trong số các trạng thái chờ phát triển"},
  {"ch": "NEU • Tìm kiếm", "q": "Đồ thị VÀ/HOẶC (AND/OR):\nA. Là mạng lưới giao thông\nB. Mô tả việc quy vấn đề về các vấn đề con\nC. Là mạng LAN\nD. Đồ thị biểu diễn hàm số toán học", "a": "Đáp án: B. Mô tả việc quy vấn đề về các vấn đề con"},
  {"ch": "NEU • Lôgíc & Chứng minh", "q": "Mệnh đề là:\nA. Mệnh lệnh cần thực hiện\nB. Phát biểu khẳng định tính ĐÚNG/SAI (True/False)\nC. Câu phát biểu của người dùng\nD. Công cụ lập trình", "a": "Đáp án: B. Phát biểu khẳng định tính ĐÚNG/SAI (True/False)"},
  {"ch": "NEU • Lôgíc & Chứng minh", "q": "Câu trong lôgíc mệnh đề:\nA. Được cấu tạo từ các ký hiệu sơ cấp theo các luật: Tất cả các ký hiệu mệnh đề, ký hiệu chân lý,…đều là câu\nB. Được cấu tạo từ các ký tự, dấu ngắt câu,…trong bảng từ điển\nC. Gồm chủ ngữ và vị ngữ.\nD. Không có phương án nào đúng.", "a": "Đáp án: A. Được cấu tạo từ các ký hiệu sơ cấp theo các luật: Tất cả các ký hiệu mệnh đề, ký hiệu chân lý,…đều là câu"},
  {"ch": "NEU • Lôgíc & Chứng minh", "q": "Công thức trong lôgíc mệnh đề:\nA. Là câu bất kỳ\nB. Là câu hợp lệ\nC. Là công thức tính toán\nD. Để tính toán giá trị lôgíc", "a": "Đáp án: B. Là câu hợp lệ"},
  {"ch": "NEU • Lôgíc & Chứng minh", "q": "Các câu trong ngôn ngữ biểu diễn tri thức gồm:\nA. Cú pháp và Ngữ nghĩa\nB. Chủ ngữ và vị ngữ\nC. Trạng ngữ, chủ ngữ và vị ngữ\nD. Tri thức, chủ ngữ và vị ngữ", "a": "Đáp án: A. Cú pháp và Ngữ nghĩa"},
  {"ch": "NEU • Lôgíc & Chứng minh", "q": "Cú pháp trong lôgíc mệnh đề được hiểu là:\nA. Ngữ pháp của câu\nB. Tập các ký hiệu và tập các luật xây dựng công thức\nC. Ngữ nghĩa của câu\nD. Quy định luật tạo ra biểu thức", "a": "Đáp án: B. Tập các ký hiệu và tập các luật xây dựng công thức"},
  {"ch": "NEU • Lôgíc & Chứng minh", "q": "Ngữ nghĩa trong lôgíc mệnh đề:\nA. Xác định giá trị Đúng (True) của các câu\nB. Xác định ý nghĩa của các công thức\nC. Xác định giá trị Sai (False) của các câu\nD. Xác định ý nghĩa của các câu", "a": "Đáp án: B. Xác định ý nghĩa của các công thức"},
  {"ch": "NEU • Lôgíc & Chứng minh", "q": "Dạng chuẩn HỘI (CNF - Conjunctive Normal Form) là:\nA. Tuyển của các biểu thức hội\nB. Hội của các biểu thức tuyển/literal\nC. Gồm phép toán VÀ (AND) và phép kéo theo\nD. Biểu thức lôgíc bất kỳ", "a": "Đáp án: B. Hội của các biểu thức tuyển/literal"},
  {"ch": "NEU • Lôgíc & Chứng minh", "q": "Dạng chuẩn TUYỂN (DNF - Disjunctive Normal Form) là:\nA. Tuyển của các biểu thức hội/literal\nB. Hội của các biểu thức tuyển\nC. Gồm phép toán VÀ (AND) và phép kéo theo\nD. Biểu thức lôgíc bất kỳ", "a": "Đáp án: A. Tuyển của các biểu thức hội/literal"},
  {"ch": "NEU • Lôgíc & Chứng minh", "q": "Dạng chuẩn Horn (câu Horn) là:\nA. Tuyển của các biểu thức hội\nB. Hội của các biểu thức tuyển, trong đó các biểu thức tuyển có nhiều nhất 1 ký hiệu khẳng định (literal dương)\nC. Tuyển của các biểu thức HỘI, trong đó các biểu thức HỘI có nhiều nhất 1 ký hiệu khẳng định (literal dương)\nD. Gồm phép toán VÀ (AND) và phép kéo theo", "a": "Đáp án: B. Hội của các biểu thức tuyển, trong đó các biểu thức tuyển có nhiều nhất 1 ký hiệu khẳng định (literal dương)"},
  {"ch": "NEU • Lôgíc & Chứng minh", "q": "Ý nghĩa của các tính chất, các luật trong lôgíc mệnh đề:\nA. Cho biết các đặc trưng của biểu thức lôgíc.\nB. Để biến đổi các biểu thức lôgíc về một trong các dạng chuẩn\nC. Cho biết tính phức tạp của biểu thức lôgíc\nD. Cho biết dạng chuẩn của biểu thức lôgíc", "a": "Đáp án: B. Để biến đổi các biểu thức lôgíc về một trong các dạng chuẩn"},
  {"ch": "NEU • Lôgíc & Chứng minh", "q": "Trong lôgíc vị từ, công thức ∀x P(x) có nghĩa là:\nA. Tồn tại x để P(x) đúng\nB. P(x) đúng với mọi x trong miền đang xét\nC. P(x) đúng với đúng một giá trị x\nD. P(x) sai với mọi x", "a": "Đáp án: B. P(x) đúng với mọi x trong miền đang xét"},
  {"ch": "NEU • Lôgíc & Chứng minh", "q": "Skolem hóa dùng để:\nA. Loại lượng từ tồn tại bằng hằng hoặc hàm Skolem\nB. Loại phép kéo theo\nC. Đưa phủ định vào sát vị từ\nD. Hợp nhất hai vị từ", "a": "Đáp án: A. Loại lượng từ tồn tại bằng hằng hoặc hàm Skolem"},
  {"ch": "NEU • Lôgíc & Chứng minh", "q": "Phép thế hợp nhất tổng quát nhất của P(x, b) và P(a, y) là:\nA. {x/a, y/b}\nB. {a/x, b/y}\nC. Không hợp nhất được\nD. {x/b, y/a}", "a": "Đáp án: A. {x/a, y/b}"},
  {"ch": "NEU • Lôgíc & Chứng minh", "q": "Hai biểu thức P(x, x) và P(a, b), với a và b là hai hằng khác nhau:\nA. Hợp nhất bằng {x/a}\nB. Hợp nhất bằng {x/b}\nC. Không hợp nhất được\nD. Hợp nhất bằng {x/a, x/b}", "a": "Đáp án: C. Không hợp nhất được"},
  {"ch": "NEU • Lôgíc & Chứng minh", "q": "Trước khi phân giải, công thức của lôgíc vị từ được đưa về dạng:\nA. Dạng chuẩn tuyển\nB. Tập các câu tuyển không còn lượng từ\nC. Chỉ các câu Horn\nD. Cây nghiệm", "a": "Đáp án: B. Tập các câu tuyển không còn lượng từ"},
  {"ch": "NEU • Tri thức & Suy diễn", "q": "Tri thức được hiểu là:\nA. Học thức của con người\nB. Mô tả thế giới bên ngoài dưới dạng sao cho các máy tính thông minh có thể hiểu được\nC. Hiểu biết của con người về xã hội\nD. Các thông tin máy tính cung cấp cho con người", "a": "Đáp án: B. Mô tả thế giới bên ngoài dưới dạng sao cho các máy tính thông minh có thể hiểu được"},
  {"ch": "NEU • Tri thức & Suy diễn", "q": "Tri thức định lượng thường được biểu diễn dưới dạng:\nA. Các luật IF–THEN\nB. Bit, số nguyên, mảng\nC. Khung và mạng ngữ nghĩa\nD. Văn bản ngôn ngữ tự nhiên", "a": "Đáp án: B. Bit, số nguyên, mảng"},
  {"ch": "NEU • Tri thức & Suy diễn", "q": "Tri thức được phân loại thành các loại chính là:\nA. Tri thức tính toán, tri thức định tính\nB. Tri thức định lượng, tri thức định tính\nC. Tri thức định lượng, tri thức lập luận\nD. Tri thức định tính, tri thức bán tự động", "a": "Đáp án: B. Tri thức định lượng, tri thức định tính"},
  {"ch": "NEU • Tri thức & Suy diễn", "q": "Tri thức định tính bao gồm các loại chủ yếu là:\nA. Tri thức thủ tục, tri thức mô tả, tri thức định lượng\nB. Tri thức thủ tục, tri thức mô tả, tri thức điều khiển\nC. Tri thức định lượng, tri thức mô tả, tri thức điều khiển\nD. Tri thức thủ tục, tri thức điều khiển, tri thức định lượng", "a": "Đáp án: B. Tri thức thủ tục, tri thức mô tả, tri thức điều khiển"},
  {"ch": "NEU • Tri thức & Suy diễn", "q": "Phương pháp biểu diễn tri thức bằng lôgíc hình thức là:\nA. Tri thức được thể hiện qua các biến lôgíc\nB. Tri thức được thể hiện qua các biểu thức lôgíc\nC. Tri thức được thể hiện qua các phép toán lôgíc\nD. Tri thức được thể hiện qua các hình thức khác nhau", "a": "Đáp án: B. Tri thức được thể hiện qua các biểu thức lôgíc"},
  {"ch": "NEU • Tri thức & Suy diễn", "q": "Phương pháp biểu diễn tri thức bằng luật sản xuất là:\nA. Tri thức được thể hiện qua các biểu thức lôgíc ở dạng chuẩn hội\nB. Tri thức được thể hiện qua các sự kiện\nC. Tri thức được thể hiện qua các biểu thức lôgíc ở dạng chuẩn Horn\nD. Tri thức được thể hiện qua các biểu thức lôgíc ở dạng chuẩn hoặc", "a": "Đáp án: C. Tri thức được thể hiện qua các biểu thức lôgíc ở dạng chuẩn Horn"},
  {"ch": "NEU • Tri thức & Suy diễn", "q": "Phương pháp biểu diễn tri thức bằng khung tri thức (Frame) là:\nA. Tri thức gồm tập hợp các bộ ba tham số O-A-V (trong đó O–Đối tượng (Object), A–Thuộc tính (Attribute), V–Giá trị (Value))\nB. Tri thức gồm một bộ ba tham số O-A-V (trong đó O–Đối tượng (Object), A–Thuộc tính (Attribute), V–Giá trị (Value))\nC. Tri thức gồm hai hoặc ba bộ ba tham số O-A-V (trong đó O–Đối tượng (Object), A–Thuộc tính (Attribute), V–Giá trị (Value))\nD. Tri thức gồm tập hợp các bộ ba tham số O-A-V (trong đó O–Đối tượng (Object), A–Thuộc tính (Attribute), V–Véc tơ (Vector))", "a": "Đáp án: A. Tri thức gồm tập hợp các bộ ba tham số O-A-V (trong đó O–Đối tượng (Object), A–Thuộc tính (Attribute), V–Giá trị (Value))"},
  {"ch": "NEU • Tri thức & Suy diễn", "q": "Trong phương pháp biểu diễn tri thức bằng mạng ngữ nghĩa (semantic) thì mạng ngữ nghĩa gồm:\nA. Một mạng không dây (Wifi)\nB. Một mạng cục bộ LAN\nC. Mạng ngữ nghĩa gồm các nút biểu diễn các sự kiện của đối tượng và giữa các nút có quan hệ với nhau bằng các cung\nD. Một mạng nơ ron nhân tạo", "a": "Đáp án: C. Mạng ngữ nghĩa gồm các nút biểu diễn các sự kiện của đối tượng và giữa các nút có quan hệ với nhau bằng các cung"},
  {"ch": "NEU • Tri thức & Suy diễn", "q": "Suy diễn tri thức là:\nA. Cơ chế liên kết các tri thức đã có để làm giảm bớt tri thức\nB. Cơ chế loại bỏ bớt các tri thức không có ý nghĩa\nC. Cơ chế xác định tất cả các tri thức của hệ thống có sử dụng tri thức\nD. Cơ chế liên kết các tri thức đã có để suy ra tri thức mới", "a": "Đáp án: D. Cơ chế liên kết các tri thức đã có để suy ra tri thức mới"},
  {"ch": "NEU • Tri thức & Suy diễn", "q": "Suy diễn tri thức gồm 2 loại phổ biến là:\nA. Suy diễn tiến, suy diễn lùi\nB. Suy diễn tiến, suy diễn ngang bằng\nC. Suy ngẫu nhiên, suy diễn lùi\nD. Suy diễn dựa trên ngôn ngữ tự nhiên, suy diễn dựa trên ảnh", "a": "Đáp án: A. Suy diễn tiến, suy diễn lùi"},
  {"ch": "NEU • Học máy, MNR & Mờ", "q": "Học máy là:\nA. Máy học như con người\nB. Máy bắt chước con người\nC. Ngành khoa học nghiên cứu các thuật toán cho phép máy tính có thể học được các khái niệm\nD. Lĩnh vực thuộc khoa học dữ liệu", "a": "Đáp án: C. Ngành khoa học nghiên cứu các thuật toán cho phép máy tính có thể học được các khái niệm"},
  {"ch": "NEU • Học máy, MNR & Mờ", "q": "Các giai đoạn quan trọng của hệ thống học máy có thể gồm:\nA. Thu thập dữ liệu, tiền xử lý dữ liệu\nB. Xử lý dữ liệu, trực quan hóa dữ liệu\nC. Kiểm tra, kiểm thử\nD. Huấn luyện, kiểm thử", "a": "Đáp án: D. Huấn luyện, kiểm thử"},
  {"ch": "NEU • Học máy, MNR & Mờ", "q": "Hai nhóm giải thuật học máy chủ yếu là:\nA. Học có giám sát, học bán giám sát\nB. Học có giám sát, học không giám sát\nC. Học có giám sát, học tăng cường\nD. Học bán giám sát, học tăng cường", "a": "Đáp án: B. Học có giám sát, học không giám sát"},
  {"ch": "NEU • Học máy, MNR & Mờ", "q": "Nhóm các thuật học máy có giám sát có thể là:\nA. Máy véc tơ hỗ trợ (SVM - Support Vector Machine); Các kỹ thuật cây quyết định & rừng ngẫu nhiên; Phân lớp dựa trên xác suất; Các kỹ thuật hồi quy\nB. Máy véc tơ hỗ trợ (SVM - Support Vector Machine): Kỹ thuật phân cụm dữ liệu K-means; phân lớp dựa trên xác suất; Phân lớp dựa trên K-láng giềng gần nhất\nC. Quản lý giá trị thu được (EVM - Earned Value Management); Phân tích thành phần suy biến; Phân lớp dựa trên xác suất; Phân lớp dựa trên K-láng giềng gần nhất\nD. Kỹ thuật phân cụm dữ liệu dựa trên lưới; Phân tích thành phần suy biến, Phân lớp dựa trên xác suất; Phân lớp dựa trên K-láng giềng gần nhất", "a": "Đáp án: A. Máy véc tơ hỗ trợ (SVM - Support Vector Machine); Các kỹ thuật cây quyết định & rừng ngẫu nhiên; Phân lớp dựa trên xác suất; Các kỹ thuật hồi quy"},
  {"ch": "NEU • Học máy, MNR & Mờ", "q": "Nhóm các thuật học máy không giám sát có thể là:\nA. Phân cụm dữ liệu dựa trên lưới; Phân cụm dữ liệu dựa trên mật độ; Kỹ thuật hồi quy tuyến tính\nB. Phân cụm dữ liệu dựa trên mật độ; Phân cụm dữ liệu dựa trên lưới; Kỹ thuật K-láng giềng gần nhất\nC. Phân cụm dữ liệu dựa trên lưới; Phân cụm dữ liệu dựa trên mật độ; Phân cụm phân hoạch dữ liệu\nD. Phân cụm dữ liệu dựa trên mật độ; Phân cụm dữ liệu dựa trên lưới; Kỹ thuật cây quyết định CART", "a": "Đáp án: C. Phân cụm dữ liệu dựa trên lưới; Phân cụm dữ liệu dựa trên mật độ; Phân cụm phân hoạch dữ liệu"},
  {"ch": "NEU • Học máy, MNR & Mờ", "q": "Mạng nơ ron nhân tạo là:\nA. Một mạng cục bộ LAN\nB. Một công cụ tính toán\nC. Một mạng diện rộng WAN\nD. Mạng Internet", "a": "Đáp án: B. Một công cụ tính toán"},
  {"ch": "NEU • Học máy, MNR & Mờ", "q": "Mô hình nơ ron nhân tạo:\nA. Thể hiện cấu trúc của mạng nơ ron nhân tạo\nB. Thể hiện cấu tạo của nơ ron nhân tạo\nC. Thể hiện hình ảnh trực quan của nơ ron\nD. Thể hiện cấu tạo của nơ ron sinh học", "a": "Đáp án: B. Thể hiện cấu tạo của nơ ron nhân tạo"},
  {"ch": "NEU • Học máy, MNR & Mờ", "q": "Mạng nơ ron nhân tạo được phân loại dựa kiểu liên kết gồm:\nA. Mạng nơ ron một lớp, mạng nơ ron nhiều lớp\nB. Mạng nơ ron một lớp, mạng nơ ron hồi qui\nC. Mạng nơ ron truyền thẳng, mạng nơ ron hồi qui\nD. Mạng nơ ron nhiều lớp, mạng nơ ron truyền thẳng", "a": "Đáp án: C. Mạng nơ ron truyền thẳng, mạng nơ ron hồi qui"},
  {"ch": "NEU • Học máy, MNR & Mờ", "q": "Kỹ thuật học tham số trong mạng nơ ron nhằm:\nA. Hiệu chỉnh các trọng số liên kết\nB. Hiệu chỉnh cấu trúc của ANN (số lớp, số nơ ron trong 1 lớp,….).\nC. Hiệu chỉnh hàm kích hoạt tại các nơ ron.\nD. Hiệu chỉnh số tín hiệu vào tại các nơ ron.", "a": "Đáp án: A. Hiệu chỉnh các trọng số liên kết"},
  {"ch": "NEU • Học máy, MNR & Mờ", "q": "Kỹ thuật học cấu trúc trong mạng nơ ron nhằm:\nA. Hiệu chỉnh các trọng số liên kết.\nB. Hiệu chỉnh hàm kích hoạt tại các nơ ron.\nC. Hiệu chỉnh cấu trúc của ANN (số lớp, số nơ ron trong 1 lớp,….)\nD. Hiệu chỉnh số tín hiệu vào tại các nơ ron.", "a": "Đáp án: C. Hiệu chỉnh cấu trúc của ANN (số lớp, số nơ ron trong 1 lớp,….)"},
  {"ch": "NEU • Học máy, MNR & Mờ", "q": "Lôgíc mờ được phát triển từ lý thuyết tập mờ để:\nA. Thực hiện tính toán các giá trị lôgíc cổ điển.\nB. Thực hiện lập luận một cách xấp xỉ\nC. Lập luận chính xác theo lôgíc cổ điển.\nD. Là ứng dụng của lý thuyết tập rõ để xử lý các giá trị trong thế giới thực cho các bài toán phức tạp.", "a": "Đáp án: B. Thực hiện lập luận một cách xấp xỉ"},
  {"ch": "NEU • Học máy, MNR & Mờ", "q": "Chỉ số mờ của một tập mờ:\nA. Được xác định dựa vào 2 tập mờ khác nhau.\nB. Được xác định dựa vào tập mờ và tập rõ gần tập mờ nhất\nC. Không phụ thuộc vào loại khoảng cách giữa 2 tập mờ.\nD. Được xác định dựa vào tập mờ và một tập rõ bất kỳ.", "a": "Đáp án: B. Được xác định dựa vào tập mờ và tập rõ gần tập mờ nhất"},
  {"ch": "NEU • Học máy, MNR & Mờ", "q": "Các bài toán khai phá dữ liệu phổ biến gồm:\nA. Khai phá tập mục thường xuyên (Frequent Itemset Mining), khai phá luật kết hợp (Association Rule Mining), phân lớp (Classification), phân cụm (Clustering)\nB. Khai phá tập mục thường xuyên (Frequent Itemset Mining), khai phá luật kết hợp (Association Rule Mining), phân lớp (Classification), tiền xử lý dữ liệu\nC. Trực quan hóa dữ liệu, Khai phá tập mục thường xuyên (Frequent Itemset Mining), khai phá luật kết hợp (Association Rule Mining), phân lớp (Classification)\nD. Khai phá luật kết hợp (Association Rule Mining), phân lớp (Classification), phân cụm (Clustering), thu thập dữ liệu.", "a": "Đáp án: A. Khai phá tập mục thường xuyên (Frequent Itemset Mining), khai phá luật kết hợp (Association Rule Mining), phân lớp (Classification), phân cụm (Clustering)"},
  {"ch": "NEU • Học máy, MNR & Mờ", "q": "Trong giải thuật di truyền, độ thích nghi (fitness) của một cá thể dùng để:\nA. Đánh giá chất lượng lời giải và định xác suất được chọn lọc\nB. Mã hóa nhiễm sắc thể\nC. Đảo bit ngẫu nhiên\nD. Giảm kích thước quần thể", "a": "Đáp án: A. Đánh giá chất lượng lời giải và định xác suất được chọn lọc"},
  {"ch": "NEU • Học máy, MNR & Mờ", "q": "Toán tử lai ghép (crossover) trong giải thuật di truyền:\nA. Trao đổi đoạn gen giữa hai cá thể cha mẹ để tạo cá thể con\nB. Xóa cá thể kém nhất\nC. Tính độ thích nghi\nD. Chỉ đổi một gen ngẫu nhiên của một cá thể", "a": "Đáp án: A. Trao đổi đoạn gen giữa hai cá thể cha mẹ để tạo cá thể con"}
];

/* ============================================================================
 * NGÂN HÀNG 40 CÂU TRẮC NGHIỆM ÔN THI (CHƯƠNG 1 → 6, BÁM SÁT SLIDE)
 * ============================================================================ */
const QUIZ_BANK = [
  // --- CHƯƠNG 1 (7 câu) ---
  {
    id: "q1", ch: "ch1",
    q: "Sự kiện nào năm 1956 được xem là mốc khai sinh ngành Trí tuệ nhân tạo (TTNT)?",
    options: ["Phép thử Turing được công bố", "Hội thảo Dartmouth với McCarthy, Minsky, Newell, Simon", "Ngôn ngữ Prolog ra đời", "Deep Blue thắng cờ vua"],
    ans: 1,
    explain: "Slide Ch.1: Hội thảo Dartmouth (1956) đưa ra khái niệm TTNT và khai sinh ngành; năm 1950 mới là Phép thử Turing."
  },
  {
    id: "q2", ch: "ch1",
    q: "Thứ tự bao hàm đúng của bốn khái niệm lồng nhau từ rộng đến hẹp là gì?",
    options: ["Học máy ⊃ TTNT ⊃ Học sâu ⊃ TTNT tạo sinh", "TTNT ⊃ Học sâu ⊃ Học máy ⊃ TTNT tạo sinh", "TTNT ⊃ Học máy ⊃ Học sâu ⊃ TTNT tạo sinh", "TTNT tạo sinh ⊃ Học sâu ⊃ Học máy ⊃ TTNT"],
    ans: 2,
    explain: "Slide 22 Ch.1: TTNT là bao trùm nhất, bên trong là Học máy (tự rút quy luật), rồi Học sâu (mạng nhiều lớp), rồi TTNT tạo sinh."
  },
  {
    id: "q3", ch: "ch1",
    q: "Trong 4 cách tiếp cận định nghĩa TTNT, cách tiếp cận nào được Russell & Norvig chọn và phổ biến nhất hiện nay?",
    options: ["Suy nghĩ như người", "Suy nghĩ hợp lý", "Hành động như người (Turing)", "Hành động hợp lý (Tác tử hợp lý)"],
    ans: 3,
    explain: "Slide 17–18 Ch.1: 'Hành động hợp lý – tác tử hợp lý' là cách dùng phổ biến nhất hiện nay và dẫn sang Chương 2."
  },
  {
    id: "q4", ch: "ch1",
    q: "Hạn chế cốt lõi của Phép thử Turing (1950) được nêu trong slide Chương 1 là gì?",
    options: ["Chỉ đo khả năng bắt chước hội thoại, không đo hiểu biết hay tính đúng đắn", "Chỉ áp dụng cho bài toán nhận dạng ảnh", "Không thể kiểm tra bằng văn bản", "Đòi hỏi phần cứng GPU hiện đại"],
    ans: 0,
    explain: "Slide 13 Ch.1: Phép thử Turing chỉ đo khả năng bắt chước hội thoại, không đo hiểu biết, suy luận hay tính đúng đắn."
  },
  {
    id: "q5", ch: "ch1",
    q: "Kỹ thuật RAG (Tạo sinh tăng cường truy xuất) trong mô hình ngôn ngữ lớn giải quyết vấn đề gì?",
    options: ["Thay thế hoàn toàn quá trình tiền huấn luyện", "Tra cứu tài liệu ngoài trước khi sinh câu trả lời để giảm bịa đặt và cập nhật tri thức mới", "Loại bỏ hoàn toàn ảo giác (0% sai)", "Biến tác tử thành bảng điều khiển tĩnh"],
    ans: 1,
    explain: "Slide 24 Ch.1: RAG giúp giảm (chú ý bẫy: KHÔNG phải loại bỏ hoàn toàn) bịa đặt và cập nhật tri thức mới."
  },
  {
    id: "q6", ch: "ch1",
    q: "Phân biệt đúng giữa 'Ảo giác' và 'Thiên kiến' trong 8 giới hạn của TTNT?",
    options: ["Ảo giác là định kiến từ dữ liệu; Thiên kiến là lỗi phần cứng", "Ảo giác là sinh nội dung nghe hợp lý nhưng sai sự thật; Thiên kiến là kế thừa định kiến từ dữ liệu", "Cả hai đều đồng nghĩa với 'độ lệch' trong cặp độ lệch–phương sai", "Ảo giác chỉ xảy ra ở chatbot truyền thống không dùng AI"],
    ans: 1,
    explain: "Slide 29 Ch.1: Lưu ý phân biệt 'Thiên kiến (bias)' của dữ liệu với 'độ lệch' trong bias–variance của học máy."
  },
  {
    id: "q7", ch: "ch1",
    q: "Theo Luật TTNT số 134/2025/QH15 (hiệu lực 01/3/2026), hệ thống AI có thể gây hiểu nhầm cho người dùng thuộc mức rủi ro nào và yêu cầu gì?",
    options: ["Rủi ro thấp — không cần ghi chú", "Rủi ro trung bình — phải minh bạch, gắn nhãn nội dung do TTNT tạo ra", "Rủi ro cao — cấm hoàn toàn", "Rủi ro đặc biệt — chỉ dùng trong quân sự"],
    ans: 1,
    explain: "Slide 31 Ch.1: Rủi ro trung bình phải minh bạch, gắn nhãn nội dung do TTNT tạo ra; Rủi ro cao phải đánh giá hợp chuẩn."
  },

  // --- CHƯƠNG 2 (7 câu) ---
  {
    id: "q8", ch: "ch2",
    q: "Hàm tác tử (Agent function) ánh xạ từ tập nào sang tập nào?",
    options: ["Từ tập hành động sang tập cảm nhận", "Từ chuỗi cảm nhận trong quá khứ (P*) sang hành động (A)", "Từ bộ kích hoạt sang cảm biến", "Từ tập trạng thái ẩn sang phần thưởng"],
    ans: 1,
    explain: "Slide 5 Ch.2: Hàm tác tử là ánh xạ f : P* → A từ dãy cảm nhận (percepts) trong quá khứ tới hành động."
  },
  {
    id: "q9", ch: "ch2",
    q: "Phát biểu nào ĐÚNG về 'Tác tử hợp lý' (Rational Agent) theo slide Chương 2?",
    options: ["Tác tử hợp lý phải toàn tri (biết trước kết quả thật)", "Tác tử hợp lý đồng nghĩa với tác tử hoàn hảo", "Tác tử hợp lý chọn hành động tối đa hóa giá trị KỲ VỌNG của hàm đo hiệu năng", "Tác tử hợp lý luôn dùng bảng tra cứu Table-driven"],
    ans: 2,
    explain: "Slide 10 Ch.2: Bẫy hay gặp — Tác tử hợp lý KHÔNG phải toàn tri và KHÔNG phải hoàn hảo, mà tối đa hóa giá trị KỲ VỌNG."
  },
  {
    id: "q10", ch: "ch2",
    q: "Trong mô hình PEAS của tác tử lọc thư rác, yếu tố 'A (Actuators - Bộ kích hoạt)' là gì?",
    options: ["Nội dung thư, tiêu đề, thời gian", "Phần mềm email trên server/client", "Tỷ lệ phân loại sai thư", "Các thư được gán nhãn (hoặc chuyển vào hộp thư rác)"],
    ans: 3,
    explain: "Slide 11 Ch.2: P = #phân loại sai; E = phần mềm email; A = các thư được gán nhãn; S = nội dung, tiêu đề, thời gian."
  },
  {
    id: "q11", ch: "ch2",
    q: "Khi tác tử lái xe tự động gặp xe bên cạnh vừa khuất vào điểm mù, loại tác tử tối thiểu nào khắc phục được?",
    options: ["Tác tử phản xạ đơn giản", "Tác tử phản xạ có trạng thái (lưu trạng thái bên trong)", "Tác tử chỉ dựa trên bảng tra", "Không loại tác tử nào xử lý được"],
    ans: 1,
    explain: "Slide 16 Ch.2: Tác tử phản xạ có trạng thái giữ trạng thái bên trong 'xe X vẫn ở làn bên' để bù phần môi trường cảm biến không thấy."
  },
  {
    id: "q12", ch: "ch2",
    q: "Có 3 tuyến đường đều tới được Bệnh viện Bạch Mai (nhanh nhưng đông vs an toàn nhưng chậm vs ít tốn xăng). Tác tử nào giải quyết được câu hỏi 'nhanh hay an toàn'?",
    options: ["Tác tử hướng mục đích", "Tác tử phản xạ đơn giản", "Tác tử hướng lợi ích (Utility-based)", "Tác tử dựa trên bảng"],
    ans: 2,
    explain: "Slide 18 Ch.2: Tác tử hướng mục đích coi 3 tuyến đạt đích như nhau; chỉ Tác tử hướng lợi ích mới gán độ lợi ích cho từng tiêu chí để chọn."
  },
  {
    id: "q13", ch: "ch2",
    q: "Trong sơ đồ tác tử có khả năng học (slide 19–21 Ch.2), thành phần nào tương ứng với tín hiệu phần thưởng r của Học tăng cường?",
    options: ["Bộ phận thực thi (Performance element)", "Bộ phận phê bình (Critic)", "Bộ sinh vấn đề (Problem generator)", "Cơ cấu chấp hành (Actuators)"],
    ans: 1,
    explain: "Slide 21 Ch.2: Bộ phận phê bình tương ứng với tín hiệu phần thưởng r môi trường trả về; Bộ sinh vấn đề tương ứng thăm dò ε."
  },
  {
    id: "q14", ch: "ch2",
    q: "Trong vòng lặp ReAct của Tác tử LLM (Suy nghĩ – Hành động – Quan sát), nếu mỗi bước đúng 95% thì chuỗi 20 bước phụ thuộc nhau đạt tỷ lệ hoàn thành trọn vẹn xấp xỉ bao nhiêu?",
    options: ["95%", "75%", "50%", "36% (0.95²⁰)"],
    ans: 3,
    explain: "Slide 23 Ch.2: Sai tích lũy qua chuỗi dài: 0.95²⁰ ≈ 36%, nên cần bước tự kiểm tra."
  },

  // --- CHƯƠNG 3 (7 câu) ---
  {
    id: "q15", ch: "ch3",
    q: "Trong bài toán sắp số 3×3 (8-puzzle), khi nào trạng thái S0 có thể biến đổi được về trạng thái đích Sđ?",
    options: ["Luôn giải được với mọi S0", "Khi số nghịch thế của S0 và Sđ có cùng tính chẵn lẻ", "Khi ô trống nằm ở góc trên bên trái", "Khi số nghịch thế của S0 bằng 0"],
    ans: 1,
    explain: "Slide 8 Ch.3.2: Số nghịch thế của S0 (=11) và Sđ (=7) cùng tính lẻ ⇒ giải được."
  },
  {
    id: "q16", ch: "ch3",
    q: "Sự khác biệt duy nhất trong mã giả cài đặt cơ bản giữa BFS và DFS ở bước phát triển đỉnh kề v của u là gì?",
    options: ["BFS sắp xếp theo h(v); DFS không sắp xếp", "BFS đặt v vào CUỐI danh sách L; DFS đặt v vào ĐẦU danh sách L", "BFS dùng đệ quy; DFS dùng hàng đợi", "Không có điểm nào khác nhau"],
    ans: 1,
    explain: "Slide 21 & 24 Ch.3.2: L.append(v) cho BFS (hàng đợi FIFO) và L.insert(0, v) cho DFS (ngăn xếp LIFO)."
  },
  {
    id: "q17", ch: "ch3",
    q: "Nhận định nào ĐÚNG về việc bổ sung 'tập trạng thái đã thăm' cho BFS và DFS?",
    options: ["Giúp cả BFS và DFS đều tìm ra đường ngắn nhất theo số cung", "Giúp BFS tìm đúng đường ngắn nhất theo số cung, còn DFS vẫn KHÔNG đảm bảo đường ngắn nhất", "Chỉ cần cho BFS, DFS không cần vì DFS không bao giờ lặp", "Làm BFS mất tính đầy đủ"],
    ans: 1,
    explain: "Slide 17 & 24 Ch.3.2: Thêm tập đã thăm tránh ghi đè father(v) cho BFS; còn DFS không có cơ chế ưu tiên đường ngắn nhất."
  },
  {
    id: "q18", ch: "ch3",
    q: "Trên đồ thị VÀ/HOẶC, một đỉnh không phải kết thúc u được đánh dấu Giải Được (GĐ) khi nào?",
    options: ["Khi mọi toán tử R tại u đều có ít nhất 1 đỉnh con GĐ", "Khi có ít nhất MỘT toán tử R tại u mà MỌI đỉnh kề theo R đều GĐ", "Khi tất cả đỉnh trong toàn đồ thị đều GĐ", "Khi u không có đỉnh kề nào"],
    ans: 1,
    explain: "Slide 34 & 38 Ch.3.2: HOẶC giữa các toán tử R, VÀ giữa các đỉnh con của cùng một toán tử R."
  },
  {
    id: "q19", ch: "ch3",
    q: "So sánh thuật toán Tìm kiếm Tốt nhất – Đầu tiên (Best-First) và Leo đồi (Hill-Climbing):",
    options: ["Best-First = DFS + h(u); Leo đồi = BFS + h(u)", "Best-First sắp xếp toàn bộ danh sách L theo h(u); Leo đồi sắp xếp cục bộ L₁ rồi đẩy lên đầu L", "Cả hai đều luôn tìm ra đường đi ngắn nhất", "Leo đồi luôn kiểm tra lại các nhánh mức trên trước khi đi xuống"],
    ans: 1,
    explain: "Slide 43 & 48 Ch.3.2: Best-First = BFS + h(u) (sắp toàn bộ L); Leo đồi = DFS + h(u) (sắp cục bộ L₁ rồi đẩy lên đầu L)."
  },
  {
    id: "q20", ch: "ch3",
    q: "Trong thuật toán A* với f(u) = g(u) + h(u), thế nào là hàm h(u) 'chấp nhận được' (admissible)?",
    options: ["h(u) ≥ độ dài đường đi ngắn nhất thực tế từ u tới đích", "h(u) ≤ độ dài đường đi ngắn nhất thực tế từ u tới đích với mọi u", "h(u) = g(u) với mọi u", "h(u) luôn tăng dần khi tiến gần đích"],
    ans: 1,
    explain: "Slide 54 Ch.3.2: h(u) chấp nhận được khi 0 ≤ h(u) ≤ độ dài đường ngắn nhất thực tế từ u tới đích."
  },
  {
    id: "q21", ch: "ch3",
    q: "Thuật toán Nhánh–Cận (Branch & Bound) dừng khi nào?",
    options: ["Dừng ngay khi vừa sinh ra một đỉnh đích v", "Dừng ngay khi lấy được một đỉnh đích u đầu tiên ở bước 2.2", "Chỉ dừng khi danh sách L rỗng (sau khi cập nhật cost và cắt nhánh có f(u) > cost)", "Dừng sau cố định 10 vòng lặp"],
    ans: 2,
    explain: "Slide 60–61 Ch.3.2: Khác với A*, Nhánh–Cận cập nhật cost := g(u) khi gặp đích và tiếp tục quay lui kiểm tra các nhánh khác tới khi L rỗng."
  },

  // --- CHƯƠNG 4 (6 câu) ---
  {
    id: "q22", ch: "ch4",
    q: "Câu Kowalski ¬P₁ ∨ … ∨ ¬Pₘ ∨ Q₁ ∨ … ∨ Qₙ trở thành Câu Horn khi nào?",
    options: ["Khi m = 0 và n = 0", "Khi n ≤ 1 (chứa nhiều nhất một literal dương)", "Khi m = n", "Khi mọi literal đều âm"],
    ans: 1,
    explain: "Slide 13 Ch.4: Câu Horn là trường hợp riêng của câu Kowalski với n ≤ 1 (tối đa 1 literal dương)."
  },
  {
    id: "q23", ch: "ch4",
    q: "Đưa biểu thức kéo theo (A ⇒ B) về dạng không còn dấu kéo theo ta được công thức tương đương nào?",
    options: ["A ∧ ¬B", "¬A ∧ B", "¬A ∨ B", "A ∨ ¬B"],
    ans: 2,
    explain: "Slide 11 & 15 Ch.4: A ⇒ B ≡ ¬A ∨ B."
  },
  {
    id: "q24", ch: "ch4",
    q: "Trong luật suy diễn Modus Tollens, từ α ⇒ β và ¬β ta suy ra được gì?",
    options: ["β", "α", "¬α", "α ∧ β"],
    ans: 2,
    explain: "Slide 17 Ch.4: Modus Ponens (α⇒β, α ≡ β); Modus Tollens (α⇒β, ¬β ≡ ¬α)."
  },
  {
    id: "q25", ch: "ch4",
    q: "Trong thuật toán Tách – Chuyển vế Wong.H (Vương Hạo), phép toán nào ở vế trái và vế phải làm tách thành 2 dòng con?",
    options: ["Phép ∧ ở vế trái hoặc phép ∨ ở vế phải", "Phép ∨ ở vế trái hoặc phép ∧ ở vế phải", "Chỉ phép phủ định ¬ ở vế trái", "Bất kỳ dấu phẩy nào ở hai vế"],
    ans: 1,
    explain: "Slide 22 Ch.4: Vế trái dấu → hiểu dấu phẩy là ∧ nên gặp ∨ phải tách; vế phải hiểu dấu phẩy là ∨ nên gặp ∧ phải tách."
  },
  {
    id: "q26", ch: "ch4",
    q: "Điều kiện để một dòng trong thuật toán Wong.H được coi là ĐÃ CHỨNG MINH?",
    options: ["Vế trái rỗng", "Hai vế có chung ít nhất 1 biến mệnh đề (VT ∩ VP ≠ ∅)", "Vế phải chứa dấu phủ định", "Số biến hai vế bằng nhau"],
    ans: 1,
    explain: "Slide 23 Ch.4: Một dòng được chứng minh khi VT ∩ VP ≠ ∅; toàn bài toán đúng khi MỌI dòng lá đều được chứng minh."
  },
  {
    id: "q27", ch: "ch4",
    q: "Thuật toán Hợp giải Robinson khởi tạo tập P bằng cách nào để chứng minh GT₁,…,GTₙ → KL₁,…,KLₘ?",
    options: ["Giữ nguyên GT và KL rồi chuyển vế", "Đưa GTᵢ (chuẩn HOẶC) và PHỦ ĐỊNH của KLᵢ (¬KL₁,…,¬KLₘ) vào P để tìm mâu thuẫn", "Chỉ đưa KL vào P", "Tách đôi GT khi gặp phép ∨"],
    ans: 1,
    explain: "Slide 30–32 Ch.4: Robinson chứng minh bằng phản chứng: P ← {GTᵢ, ¬KLⱼ}, lặp hopgiai tới khi mauthuan(P) (có p và ¬p)."
  },

  // --- CHƯƠNG 5 (6 câu) ---
  {
    id: "q28", ch: "ch5",
    q: "Theo slide Chương 5, hệ dựa trên tri thức được mô tả bằng công thức khái niệm nào?",
    options: ["CTDL + Giải thuật", "Tri thức + Suy diễn", "Dữ liệu + Mạng nơ-ron", "Cảm biến + Bộ kích hoạt"],
    ans: 1,
    explain: "Slide 5 Ch.5: Chương trình = CTDL + Giải thuật; Hệ dựa trên tri thức = Tri thức + Suy diễn."
  },
  {
    id: "q29", ch: "ch5",
    q: "Trong biểu diễn tri thức kèm Độ chắc chắn CF(h, e) = MB(h, e) − MD(h, e), miền giá trị của CF là đoạn nào?",
    options: ["[0; 1]", "[−1; 1]", "[0; 100]", "(−∞; +∞)"],
    ans: 1,
    explain: "Slide 8 Ch.5: MB ∈ [0;1], MD ∈ [0;1] nên CF(h, e) = MB(h, e) − MD(h, e) ∈ [−1; 1]."
  },
  {
    id: "q30", ch: "ch5",
    q: "Khung tri thức (Frame) trong Chương 5 được định nghĩa là tập hợp của gì?",
    options: ["Các cây tìm kiếm nhị phân", "Các bộ ba O–A–V (Object – Attribute – Value) gắn với đối tượng", "Các ma trận trọng số đối xứng", "Các câu tuyển không có literal dương"],
    ans: 1,
    explain: "Slide 10–11 Ch.5: Bộ 3 O–A–V biểu diễn thuộc tính đơn (vd Tuổi(An, 32)); Frame là tập hợp các bộ ba O–A–V cho một đối tượng."
  },
  {
    id: "q31", ch: "ch5",
    q: "Trong thuật toán Suy diễn tiến (Forward Chaining) ở slide Chương 5, khi chọn được luật r ∈ S = loc(R, T) thì bước tiếp theo làm gì?",
    options: ["Loại left(r) khỏi T", "Thêm right(r) vào T và loại luật r khỏi R rồi tính lại S", "Thay T bằng G", "Phủ định right(r)"],
    ans: 1,
    explain: "Slide 19 Ch.5: T := T + right(r); R := R \\ {r}; S := loc(R, T)."
  },
  {
    id: "q32", ch: "ch5",
    q: "So sánh ứng dụng thực tế giữa Suy diễn tiến và Suy diễn lùi:",
    options: ["Suy diễn tiến phù hợp chẩn đoán bệnh; Suy diễn lùi phù hợp điều khiển", "Suy diễn tiến phù hợp lập kế hoạch, điều hành, diễn dịch; Suy diễn lùi phù hợp chẩn đoán, dự đoán, tìm lỗi", "Cả hai đều hỏi nhiều câu không liên quan như nhau", "Suy diễn lùi chỉ chạy khi không có tập luật R"],
    ans: 1,
    explain: "Slide 28–30 Ch.5: Suy diễn lùi tập trung vào đích nên rất mạnh cho chẩn đoán, dự đoán và tìm lỗi."
  },
  {
    id: "q33", ch: "ch5",
    q: "Slide 26 Chương 5 chỉ ra lỗi gì nếu thủ tục Suy diễn lùi thiếu kiểm tra p ∈ F trước khi kiểm tra S(p) = ∅?",
    options: ["Mạng không hội tụ trọng số", "Báo 'không chứng minh được' ngay cả khi p vốn đã là giả thiết đúng trong F", "Chuyển thành suy diễn tiến", "Tự động xóa toàn bộ F"],
    ans: 1,
    explain: "Slide 26 Ch.5: Nếu p là giả thiết (p ∈ F) nhưng không có luật nào sinh ra p thì S(p) = ∅ sẽ báo sai nếu không kiểm tra p ∈ F trước."
  },

  // --- CHƯƠNG 6 (7 câu) ---
  {
    id: "q34", ch: "ch6",
    q: "Định lý No-free-lunch (Wolpert & Macready, 1997) trong Học máy khẳng định điều gì?",
    options: ["Mạng nơ-ron nhiều lớp luôn thắng mọi thuật toán khác", "Không có thuật toán nào luôn hiệu quả nhất trên mọi miền ứng dụng", "Thêm dữ liệu luôn làm giảm độ chính xác", "Mọi tập mờ đều có độ đo bằng nhau"],
    ans: 1,
    explain: "Slide 21 Ch.6: 'No algorithm can beat another on all domains' — tốt trên lớp bài toán này phải trả giá trên lớp bài toán khác."
  },
  {
    id: "q35", ch: "ch6",
    q: "Trong ma trận nhầm lẫn lọc thư rác (TP = 80, FN = 20, FP = 10, TN = 890), Độ chuẩn xác (Precision) và Độ bao phủ (Recall) lần lượt bằng bao nhiêu?",
    options: ["Precision = 80%, Recall = 88,9%", "Precision = 88,9% (80/90), Recall = 80% (80/100)", "Precision = 97%, Recall = 80%", "Precision = 80/890, Recall = 80/10"],
    ans: 1,
    explain: "Slide 25 Ch.6: Precision = TP/(TP+FP) = 80/90 = 88,9%; Recall = TP/(TP+FN) = 80/100 = 80%."
  },
  {
    id: "q36", ch: "ch6",
    q: "Đặc điểm bắt buộc của ma trận trọng số W trong mạng HopField (1982) là gì?",
    options: ["Đường chéo chính bằng 1 và không đối xứng", "Ma trận đối xứng (w_ji = w_ij) và đường chéo chính bằng 0 (w_ii = 0)", "Chỉ chứa các số 0 và 1", "Có ít nhất 2 lớp ẩn"],
    ans: 1,
    explain: "Slide 49 & 52 Ch.6: w_ji = ∑ x_sj·x_si nếu i ≠ j và w_ji = 0 nếu i = j ⇒ ma trận đối xứng với đường chéo bằng 0."
  },
  {
    id: "q37", ch: "ch6",
    q: "Vì sao mạng Perceptron 1 lớp KHÔNG thể học được hàm lôgíc XOR?",
    options: ["Vì hàm XOR không có bảng chân lý", "Vì Perceptron chỉ tách được bằng một đường thẳng, còn 2 lớp của XOR nằm chéo nhau không tách tuyến tính được", "Vì hệ số học α phải âm", "Vì Perceptron dùng hàm sigmoid"],
    ans: 1,
    explain: "Slide 57–58 Ch.6: Perceptron một lớp chỉ phân lớp các tập phân tách tuyến tính; XOR không tách tuyến tính nên phải ghép nhiều lớp (MLP)."
  },
  {
    id: "q38", ch: "ch6",
    q: "Khi tính tay một bước lan truyền ngược trên mạng MLP (BTVD 5), để tính sai số δ_j của nơ-ron ẩn ta phải dùng giá trị nào?",
    options: ["Trọng số w_ij MỚI vừa cập nhật ở lớp ra", "Trọng số w_ij CŨ trước khi cập nhật ở lớp ra", "Trung bình cộng của w cũ và w mới", "Chỉ dùng Err của lớp ra mà không nhân trọng số"],
    ans: 1,
    explain: "Slide 64 Ch.6: Lớp ẩn phải tính δ_j = g′(Net_j)·∑(w_ij_CŨ · δ_i) trước khi dùng trọng số mới!"
  },
  {
    id: "q39", ch: "ch6",
    q: "Hai tính chất nào của tập rõ bị MẤT khi chuyển sang đại số tập mờ?",
    options: ["Tính giao hoán và tính kết hợp", "Luật De Morgan và tính lũy đẳng", "A ∪ Ā = U và A ∩ Ā = ∅ (trong tập mờ: A ∪ Ā ≠ U và A ∩ Ā ≠ ∅)", "Tính phân phối giữa hợp và giao"],
    ans: 2,
    explain: "Slide 85 Ch.6: Khi sang tập mờ, giao hoán, kết hợp, lũy đẳng, phân phối, De Morgan vẫn giữ, nhưng mất A ∪ Ā = U và A ∩ Ā = ∅."
  },
  {
    id: "q40", ch: "ch6",
    q: "Cho tập mờ A = 0.3/x₁ + 0.9/x₂ + 0.7/x₃ + 0.4/x₄. Tập rõ gần nhất Ȧ và tập mức α = 0,7 (A₀,₇) lần lượt là gì?",
    options: ["Ȧ = {x₂, x₃} và A₀,₇ = {x₂, x₃}", "Ȧ = {x₁, x₄} và A₀,₇ = {x₂}", "Ȧ = {x₂} và A₀,₇ = {x₂, x₃, x₄}", "A₀,₇ là một tập mờ"],
    ans: 0,
    explain: "Slide 76, 78, 79 Ch.6: Ngưỡng 0,5 cho Ȧ = {x₂, x₃} (0.0/x₁ + 1.0/x₂ + 1.0/x₃ + 0.0/x₄); tập mức α=0,7 lấy μ≥0,7 là {x₂, x₃} (là TẬP RÕ)."
  }
];

/* Bổ sung 71 câu hỏi trắc nghiệm từ bộ Flashcard FIT-NEU (CNTT1140) vào đúng 6 chương ôn thi */
const NEU_CH_TO_TIER_ID = {
  "NEU • Tổng quan TTNT": "ch1",
  "NEU • Tác tử thông minh": "ch2",
  "NEU • Tìm kiếm": "ch3",
  "NEU • Lôgíc & Chứng minh": "ch4",
  "NEU • Tri thức & Suy diễn": "ch5",
  "NEU • Học máy, MNR & Mờ": "ch6"
};

const SLIDE_CH_TO_TIER_ID = {
  "Chương 1": "ch1",
  "Chương 2": "ch2",
  "Chương 3": "ch3",
  "Chương 4": "ch4",
  "Chương 5": "ch5",
  "Chương 6": "ch6"
};

FLASHCARDS.forEach((fc, idx) => {
  fc.fcId = `fc_${idx + 1}`;
  fc.tierCh = NEU_CH_TO_TIER_ID[fc.ch] || SLIDE_CH_TO_TIER_ID[fc.ch] || "ch1";
  if (!fc.ch.startsWith("NEU •")) return;

  const lines = fc.q.split("\n").map(s => s.trim()).filter(Boolean);
  const optA = (lines.find(l => l.startsWith("A.")) || "").replace(/^A\.\s*/, "");
  const optB = (lines.find(l => l.startsWith("B.")) || "").replace(/^B\.\s*/, "");
  const optC = (lines.find(l => l.startsWith("C.")) || "").replace(/^C\.\s*/, "");
  const optD = (lines.find(l => l.startsWith("D.")) || "").replace(/^D\.\s*/, "");
  const ansMatch = fc.a.match(/Đáp án:\s*([A-D])/);
  const letterIdx = { A: 0, B: 1, C: 2, D: 3 };

  if (lines[0] && optA && optB && optC && optD && ansMatch) {
    QUIZ_BANK.push({
      id: `neu_${idx + 1}`,
      ch: fc.tierCh,
      source: "FIT-NEU CNTT1140",
      q: lines[0],
      options: [optA, optB, optC, optD],
      ans: letterIdx[ansMatch[1]],
      explain: `Nguồn FIT-NEU (CNTT1140): ${fc.a}`
    });
  }
});
