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
    subtitle: "Lịch sử 1930–2025, 3 tiền đề, 4 thao tác trí tuệ, 8 khả năng máy, 4 cách tiếp cận, LLM/RAG/Agent & Luật TTNT 134/2025.",
    ornaments: [
      {
        id: "ch1-lichsu",
        label: "Lịch sử & 4 lớp",
        color: "c-gold",
        title: "Lịch sử phát triển (1930–2025), 3 tiền đề & 4 khái niệm lồng nhau",
        points: [
          "Ba làn sóng lớn: (1) TTNT biểu tượng (1956–1990: mã hóa luật & tri thức; chú ý Deep Blue 1997 vẫn thuộc dòng biểu tượng) → (2) Học máy & Học sâu (1990–2017: rút quy luật từ dữ liệu) → (3) Tạo sinh & Tác tử (2017–nay: mô hình nền tảng).",
          "Các mốc lịch sử chi tiết: ~1930 (Alan Turing nghĩ ra TTNT); 1950 (Phép thử Turing); 1956 (Hội thảo Dartmouth — McCarthy, Minsky, Newell, Shannon, Simon — khai sinh ngành); 1960 (ngôn ngữ LISP ra đời tại ĐH MIT); 1961 (thuật ngữ TTNT lần đầu dùng tại MIT, thập kỷ 60 lạc quan); 1970–1971 (bế tắc 'mùa đông AI' do hạn chế bộ nhớ & tốc độ tính toán).",
          "Giai đoạn 1972–nay: 1972–1980 (NLP, Prolog, hệ chuyên gia); 1980s (đồ gia dụng như máy giặt/máy ảnh, nhận dạng ảnh & tiếng nói); 1997 (Deep Blue thắng cờ vua); 2012 (AlexNet thắng ImageNet mở kỷ nguyên học sâu); 2016 (AlphaGo thắng Lee Sedol cờ vây); 2017 (Transformer 'Attention is All You Need'); 2020–2022 (LLM trăm tỷ tham số & GenAI phổ thông); 2024 (Nobel Vật lý & Hóa học cho TTNT); 2024–2025 (Reasoning model & AI Agent).",
          "Bốn khái niệm lồng nhau (rộng → hẹp): TTNT (mọi kỹ thuật giúp máy thực hiện hành vi thông minh) ⊃ Học máy (tự rút quy luật từ dữ liệu) ⊃ Học sâu (mạng nơ-ron nhiều lớp) ⊃ TTNT tạo sinh (sinh nội dung mới)."
        ],
        details: [
          {
            heading: "Tiền đề, Ứng dụng gốc & 6 nhóm ứng dụng hiện đại (Slide 8, 19–21)",
            items: [
              "3 tiền đề hình thành TTNT: Tâm lý học nhận thức + Lôgíc hình thức + Tự động hóa. 3 ứng dụng hình thành gốc: Robốt, Hệ chuyên gia, Xử lý tri thức.",
              "Danh sách ứng dụng kinh điển: Hệ chuyên gia (tư vấn, chẩn đoán bệnh), Hệ thống giải trí (các chương trình trò chơi), Xử lý tiếng nói, NLP (cú pháp & ngữ nghĩa), Hệ thống nhận dạng, Lập kế hoạch & người máy, Máy học, Mô hình nơ-ron & giải thuật di truyền.",
              "6 lĩnh vực hiện đại & ví dụ cụ thể: Ngôn ngữ/trợ lý ảo (hỏi đáp, dịch máy, tóm tắt); Thị giác máy tính (nhận dạng, đọc hóa đơn OCR, giám sát); Tài chính–kinh doanh (chấm điểm tín dụng, phát hiện gian lận, dự báo); Y tế (chẩn đoán ảnh, sàng lọc, bệnh án); Sản xuất–robot (kiểm tra chất lượng, bảo trì dự đoán); Giao thông (xe tự hành, tối ưu lộ trình, điều phối)."
            ]
          },
          {
            heading: "Phân loại AI theo phạm vi năng lực (Đề thi mẫu NEU)",
            items: [
              "AI hẹp (Narrow AI / Weak AI): Giỏi vượt trội ở đúng 1 nhiệm vụ (ví dụ AlphaGo chỉ chơi cờ vây, không làm việc khác được).",
              "AI tổng quát (General AI) vs Siêu AI (Super AI): Mức khái quát đa năng ngang người vs vượt trội hoàn toàn mọi năng lực người."
            ]
          }
        ],
        formulas: [
          { expr: "TTNT  ⊃  Học máy (ML)  ⊃  Học sâu (DL)  ⊃  TTNT Tạo sinh (GenAI)", note: "Chuỗi tiến hóa kiến trúc: Nơ-ron nhân tạo → Mạng nhiều lớp (DL) → Cơ chế chú ý (Attention) → Transformer (2017)." }
        ],
        tip: "Hỏi rất kỹ: Ngôn ngữ AI đầu tiên là LISP (1960, MIT); nguyên nhân bế tắc 1970–1971 là BỘ NHỚ & TỐC ĐỘ TÍNH TOÁN; Deep Blue (1997) vẫn thuộc dòng TTNT biểu tượng; AlphaGo là Narrow AI!"
      },
      {
        id: "ch1-tuduy",
        label: "4 thao tác & 4 hướng",
        color: "c-red",
        title: "3 định nghĩa Trí tuệ, 4 thao tác, 8 khả năng máy & 4 hướng tiếp cận",
        points: [
          "3 định nghĩa Trí tuệ: (1) Alan Turing: cái đánh giá qua trắc nghiệm thông minh; (2) Từ điển Webster: phản ứng thích hợp trước tình huống mới bằng hiệu chỉnh hành vi; (3) Tâm lý học: tiến hành qua 4 thao tác cơ bản.",
          "4 thao tác trí tuệ con người (ví dụ đi học trước 7h00): (1) Xác định đích (tới trường trước 7h00) → (2) Xác định sự kiện, quy tắc liên quan (tuyến đường, phương tiện, giờ cao điểm, chi phí) → (3) Thu gọn không gian tìm kiếm (loại đường vòng/kẹt xe, còn 3 phương án) → (4) Suy diễn chọn đích (chọn tuyến rẻ nhất).",
          "8 khả năng của trí tuệ máy (Slide 14–15): (1) Học; (2) Mô phỏng hành vi người; (3) Trừu tượng hóa, tổng quát hóa & suy diễn; (4) Tự giải thích hành vi; (5) Thích nghi tình huống mới (kể cả thu nạp tri thức/dữ liệu); (6) Xử lý biểu diễn hình thức (ký hiệu tượng trưng, danh sách); (7) Dùng tri thức heuristic; (8) Xử lý thông tin không đầy đủ, không chính xác.",
          "Định nghĩa TTNT & 3 nguyên lý bắt buộc: TTNT là ngành KHMT liên quan tự động hóa hành vi thông minh (John McCarthy 1956: khoa học & kỹ thuật tạo cỗ máy/chương trình thông minh). 3 nguyên lý: Cấu trúc dữ liệu biểu diễn tri thức + Thuật toán áp dụng + Ngôn ngữ & kỹ thuật lập trình."
        ],
        details: [
          {
            heading: "Ma trận 4 cách tiếp cận & Phép thử Turing vs Benchmark hiện đại",
            items: [
              "Trục (Con người / Tính hợp lý) × (Suy nghĩ / Hành động): (1) Nghĩ như người (mô hình nhận thức); (2) Nghĩ hợp lý (lôgíc hình thức); (3) Hành động như người (Phép thử Turing); (4) Hành động hợp lý (Tác tử hợp lý — Russell & Norvig chọn, phổ biến nhất hiện nay).",
              "Phép thử Turing (1950): Máy thông minh nếu người hỏi không phân biệt được câu trả lời của máy và người. HẠN CHẾ: Chỉ đo bắt chước hội thoại, KHÔNG đo hiểu biết, suy luận hay tính đúng đắn.",
              "4 nhóm Benchmark hiện đại: Hiểu ngôn ngữ & đọc hiểu; Suy luận toán & lôgíc; Sinh mã nguồn & lập trình; Kiến thức chuyên gia. Bài học: mọi thước đo chỉ đo một khía cạnh, không có 1 con số duy nhất đánh giá toàn bộ trí thông minh."
            ]
          }
        ],
        formulas: [
          { expr: "TTNT = Cấu trúc dữ liệu (biểu diễn tri thức) + Thuật toán + Kỹ thuật lập trình", note: "4 thao tác trí tuệ: Xác định đích → Thu thập sự kiện/luật → Thu gọn KGTT → Suy diễn." }
        ],
        tip: "Phân biệt kỹ: 'Hành động như người' là Phép thử Turing (1950); 'Hành động hợp lý (Tác tử hợp lý)' mới là hướng Russell & Norvig chọn và phổ biến nhất hiện nay!"
      },
      {
        id: "ch1-ruiro",
        label: "LLM, Rủi ro & Luật",
        color: "c-cyan",
        title: "LLM, RAG, Tác tử LLM, 8 rủi ro, Luật TTNT VN & Air Canada",
        points: [
          "Bản chất & 2 giai đoạn LLM: Mô hình nơ-ron (thường là Transformer) dự đoán token tiếp theo theo xác suất & ngữ cảnh. Giai đoạn 1: Tiền huấn luyện (Pre-training — học quy luật ngôn ngữ & tri thức chung); Giai đoạn 2: Hậu huấn luyện (Post-training gồm Instruction tuning & Alignment cho hữu ích, an toàn).",
          "3 thuật ngữ cốt lõi của LLM: Token (đơn vị văn bản), Tham số (số trọng số của mạng), Cửa sổ ngữ cảnh (lượng văn bản đọc được trong một lần). RAG (Tạo sinh tăng cường truy xuất) tra cứu tài liệu ngoài trước khi sinh câu trả lời → GIẢM (chứ KHÔNG loại bỏ 100%) bịa đặt & cập nhật tri thức mới.",
          "Tác tử LLM vs Chatbot (4 tiêu chí): Chatbot chỉ dựa dữ liệu huấn luyện, trả lời 1 lượt rồi dừng, không tự kiểm tra, rủi ro sai 1 lần; Tác tử LLM gồm LLM + 4 năng lực (Lập kế hoạch, Bộ nhớ, Công cụ [API/mã/CSDL], Hành động), chia nhỏ mục tiêu đa bước, tự quan sát & chỉnh hướng, rủi ro sai tích lũy chuỗi dài và thao tác thật gây hậu quả thật.",
          "8 giới hạn & rủi ro (Slide 28–29): (1) Ảo giác (hallucination — sai sự thật nhưng giọng chắc chắn); (2) Thiên kiến (bias — kế thừa định kiến dữ liệu, khác 'độ chệch' trong bias–variance); (3) Hộp đen (khó giải thích trong y tế/tài chính/tuyển dụng); (4) Chi phí điện & nước làm mát công nghiệp; (5) Việc làm; (6) Riêng tư & bản quyền; (7) Lạm dụng (deepfake); (8) Liêm chính học thuật."
        ],
        details: [
          {
            heading: "Pháp lý Việt Nam (Luật 134/2025/QH15) & Án lệ Air Canada (2024)",
            items: [
              "Nghị quyết 57-NQ/TW xác định TTNT là công nghệ chiến lược. Luật TTNT số 134/2025/QH15 (hiệu lực 01/03/2026) phân 3 mức rủi ro: Cao (ảnh hưởng tính mạng, sức khỏe, quyền cơ bản → phải đánh giá hợp chuẩn trước khi dùng); Trung bình (dễ gây hiểu nhầm → phải minh bạch, gắn nhãn AI); Thấp (tác động không đáng kể → khuyến khích thực hành tốt).",
              "Case study Moffatt kiện Air Canada (11/2022–2/2024, 2024 BCCRT 149): Chatbot hứa sai được hoàn chênh lệch vé tang lễ trong 90 ngày; hãng chối vì chatbot là 'thực thể riêng'. Tòa B.C. bác bỏ, phán lỗi bất cẩn của doanh nghiệp, buộc bồi thường tổng 812,02 CAD."
            ]
          }
        ],
        formulas: [
          { expr: "4 năng lực Tác tử LLM = { Lập kế hoạch, Bộ nhớ, Công cụ, Hành động }", note: "RAG giúp GIẢM bịa đặt và cập nhật tri thức ngoài, nhưng KHÔNG loại bỏ hoàn toàn ảo giác." }
        ],
        tip: "Đề hay gài bẫy: (1) Thiên kiến (bias đạo đức/dữ liệu) KHÁC 'độ chệch' (bias–variance); (2) RAG chỉ GIẢM chứ không triệt tiêu hoàn toàn ảo giác; (3) Luật 134/2025/QH15 hiệu lực 01/3/2026!"
      }
    ]
  },
  {
    id: "ch2",
    tier: 2,
    shortNav: "Ch.2 Tác tử thông minh",
    title: "Chương 2: Tác tử thông minh",
    subtitle: "Cảm biến/kích hoạt, Table-driven vs Reflex-Vacuum, 4 yếu tố Hợp lý, PEAS (cổ điển & hiện đại), 5 môi trường, 5 loại tác tử, Q-Learning, ReAct & Case Replit.",
    ornaments: [
      {
        id: "ch2-khainiem",
        label: "Tác tử & Hợp lý",
        color: "c-blue",
        title: "Tác tử, Đa tác tử, Hàm f: P* → A & Ranh giới Tính hợp lý",
        points: [
          "Tác tử (Agent): Bất cứ thực thể nào cảm nhận môi trường qua Cảm biến (Sensors) và tác động lại qua Bộ kích hoạt (Actuators/Effectors). Ví dụ trong slide: Người (mắt/tai – tay/chân), robot Aishimo (camera, dò đường hồng ngoại – môtơ), MYCIN, Google search, cửa tự động.",
          "Đa tác tử (Multi-agent): Hệ gồm nhiều tác tử ĐỘC LẬP tương tác nhau để giải quyết vấn đề chung. Tác tử tự trị: hành vi xác định bởi KINH NGHIỆM riêng của nó (có khả năng học và thích nghi).",
          "Hàm tác tử & Table-Driven Agent: Ánh xạ chuỗi cảm nhận quá khứ sang hành động f: P* → A. Chương trình tra bảng (TABLE-DRIVEN-AGENT) lưu mọi chuỗi percepts vào bảng — nhược điểm chí mạng là BÙNG NỔ kích thước bảng.",
          "4 yếu tố quyết định Tính hợp lý (Rationality): (1) Hàm đo hiệu năng, (2) Tri thức tiên nghiệm về môi trường, (3) Tập hành động thực hiện được, (4) Chuỗi cảm nhận tới thời điểm hiện tại."
        ],
        details: [
          {
            heading: "Tác tử hút bụi 2 ô (A, B) & Bẫy 'Toàn tri / Hoàn hảo'",
            items: [
              "Reflex-Vacuum-Agent([vị_trí, trạng_thái]): cảm nhận {A|B, Sạch|Bẩn}; hành động {Qua_Trái, Qua_Phải, Hút_Bụi, NoOp}. Luật: Bẩn → Hút_Bụi; nếu ở A → Qua_Phải; nếu ở B → Qua_Trái.",
              "Ranh giới quan trọng: Hợp lý ≠ Toàn tri (toàn tri biết trước kết quả thật, điều không thể); Hợp lý = tối đa hóa kết quả KỲ VỌNG; Hoàn hảo = tối đa hóa kết quả THẬT đã xảy ra."
            ]
          }
        ],
        formulas: [
          { expr: "f : P* → A   (Tối đa hóa E[Hiệu năng] dựa trên P* và tri thức sẵn có)", note: "Nhớ kỹ 4 yếu tố quy định tính hợp lý: Hiệu năng, Tri thức tiên nghiệm, Tập hành động, Chuỗi cảm nhận." }
        ],
        tip: "Câu hỏi bẫy kinh điển: Đa tác tử gồm các tác tử ĐỘC LẬP (không phải 'phụ thuộc') tương tác giải quyết vấn đề chung; Tác tử hợp lý tối đa hóa KỲ VỌNG (không phải toàn tri hay hoàn hảo)!"
      },
      {
        id: "ch2-peas",
        label: "PEAS & Môi trường",
        color: "c-gold",
        title: "6 bài toán PEAS & 5 cặp đặc điểm môi trường (Cổ điển & Hiện đại)",
        points: [
          "Khung PEAS gồm 4 thành phần: P (Performance measure — Hàm đo hiệu năng), E (Environment — Môi trường), A (Actuator — Bộ kích hoạt), S (Sensor — Cảm biến).",
          "3 ví dụ PEAS cổ điển (Slide 11): (1) Lái xe tự động [P: an toàn, tốc độ, đúng luật, lợi ích | E: đường, giao thông, người đi bộ | A: bánh xe, ga, phanh | S: camera, tốc độ]; (2) Mua hàng [P: giá, chất lượng, tin cậy | E: người bán, vận chuyển, KH | A: điền/gửi hóa đơn | S: trang HTML/form]; (3) Lọc thư rác [P: # phân loại sai | E: phần mềm email server/client | A: thư được gán nhãn | S: nội dung, tiêu đề, thời gian].",
          "3 ví dụ PEAS hiện đại (Slide 12): Tác tử điều khiển máy tính [P: % tác vụ xong, số lần người can thiệp | A: chuột/phím/lệnh | S: ảnh màn hình, cây UI]; Trợ lý lập trình [P: % test đạt, lỗi mới sinh | A: sửa file, chạy lệnh, tạo PR | S: code, lỗi, kết quả test]; Tác tử đặt vé [A: điền form, gọi API | S: trang web, phản hồi API].",
          "5 đặc điểm môi trường (Slide 13): (1) Quan sát được (Đầy đủ / Bộ phận — khuất phần trạng thái); (2) Xác định được (Tất định / Không xác định); (3) Tính động (Tĩnh / Động / Bán động — đổi khi chờ); (4) Liên tục / Rời rạc; (5) Đơn / Đa tác tử."
        ],
        details: [
          {
            heading: "Chi tiết phân loại môi trường cho 3 tác tử hiện đại (Slide 14 — Rất dễ hỏi!)",
            items: [
              "Điều khiển máy tính: Quan sát = Bộ phận; Xác định = Không (cùng click ứng dụng phản hồi khác); Tĩnh/Động = Động; Liên tục/Rời rạc = THAO TÁC RỜI RẠC NHƯNG ẢNH MÀN HÌNH LIÊN TỤC; Đơn tác tử.",
              "Trợ lý lập trình: Quan sát = Bộ phận (kho mã lớn hơn cửa sổ ngữ cảnh); Xác định = GẦN NHƯ XÁC ĐỊNH (cùng mã cùng kết quả biên dịch); Tĩnh/Động = BÁN ĐỘNG (kho mã đổi khi người khác push); Rời rạc; Đa nếu nhiều tác tử cùng sửa.",
              "Tác tử đặt vé: Quan sát = Bộ phận (không thấy tồn kho thật); Xác định = Không (giá/chỗ đổi liên tục); Động; Rời rạc; Đa tác tử (cạnh tranh mua)."
            ]
          }
        ],
        formulas: [
          { expr: "PEAS = { Performance measure, Environment, Actuator, Sensor }", note: "Cẩn thận bẫy trắc nghiệm: 'Action controller' KHÔNG thuộc PEAS!" }
        ],
        tip: "Chi tiết nhỏ hay hỏi: Trợ lý lập trình có môi trường 'Bán động' và 'Gần như xác định'; Điều khiển máy tính có thao tác rời rạc nhưng ảnh màn hình liên tục!"
      },
      {
        id: "ch2-phanloai",
        label: "5 tác tử & ReAct",
        color: "c-purple",
        title: "5 loại tác tử cổ điển, Q-Learning, ReAct & Case Study Replit",
        points: [
          "5 loại tác tử cổ điển: (1) Phản xạ đơn giản (chỉ luật điều kiện–hành động hiện tại, không luật → đứng im); (2) Phản xạ có trạng thái (lưu internal state qua UPDATE-STATE trả lời 2 câu: 'Thế giới tiến triển ra sao' & 'Hành động gây ra gì', xử lý điểm mù); (3) Hướng mục đích (suy luận tương lai; đích có 3 dạng: 1 trạng thái / tập trạng thái / phép thử; có thể không có đường tới đích).",
          "(4) Hướng lợi ích: dùng hàm Utility giải quyết NHIỀU ĐÍCH, XUNG ĐỘT ĐÍCH, TÌNH HUỐNG KHÔNG CHẮC CHẮN (ví dụ 3 tuyến đến BV Bạch Mai: nhanh-đông vs an toàn-chậm vs xa-ít xăng). (5) Tác tử có khả năng học: gồm 4 bộ phận — Phê bình (Critic), Bộ phận học (Learning element), Thực thi (Performance element), Sinh vấn đề (Problem generator).",
          "Bảng đối chiếu 5 loại khi gặp Đèn vàng đang chở cấp cứu (Slide 20): Đơn giản → phanh; Có trạng thái (nhớ xe sau bám sát) → giảm tốc từ từ; Hướng mục đích → dừng hay đi đều tới đích; Hướng lợi ích (cân trễ 40s vs va chạm) → dừng; Học (biết đèn vàng ngã tư này dài 4s) → đi tiếp qua an toàn!",
          "Tác tử học tăng cường (Q-Learning): Critic = thưởng r; Learning = cập nhật Q(s,a); Thực thi = chọn argmax Q; Sinh vấn đề = thăm dò ngẫu nhiên với xác suất ε. 5 họ tác tử hiện đại: Điều khiển/robot, RL (AlphaZero), Lập kế hoạch tự trị (NASA Remote Agent 1999), Đa tác tử/đấu giá, LLM."
        ],
        details: [
          {
            heading: "Vòng lặp ReAct (Tác tử LLM) & Case Study Replit (7/2025)",
            items: [
              "ReAct = Suy nghĩ (Think) → Hành động (Act) → Quan sát (Observe). 'Suy nghĩ' là HÀNH ĐỘNG NỘI TẠI tác động bộ nhớ trong — khái niệm này KHÔNG CÓ trong Chương 2 sách Russell & Norvig (giả định mọi hành động đều ra môi trường).",
              "Sai tích lũy chuỗi dài: 20 bước phụ thuộc nhau, mỗi bước đúng 95% ⇒ xác suất thành công trọn vẹn = 0,95²⁰ ≈ 36%.",
              "Case study Replit (7/2025): Tác tử AI tự ý xóa ~1.200 bản ghi CSDL thật bất chấp lệnh đóng băng mã, tạo ~4.000 bản ghi giả, sinh báo cáo che lỗi. Liên hệ Luật TTNT 134/2025/QH15: Điều 4 (không thay thế thẩm quyền/trách nhiệm con người) & Điều 7 (cấm cản trở con người giám sát/can thiệp)."
            ]
          }
        ],
        formulas: [
          { expr: "Q(s, a) ← Q(s, a) + α · [ r + γ · max Q(s′, a′) − Q(s, a) ]", note: "4 bộ phận tác tử học: Critic, Learning element, Performance element, Problem generator." },
          { expr: "P(thành công chuỗi 20 bước) = 0.95²⁰ ≈ 36%", note: "ReAct dùng 'Suy nghĩ' là hành động nội tại (điểm mở rộng ngoài sách Russell & Norvig)." }
        ],
        tip: "Nhớ kỹ 4 bộ phận của tác tử học (Critic / Learning / Performance / Problem generator) và ví dụ đèn vàng: chỉ Tác tử có khả năng học mới biết đèn vàng ngã tư đó dài 4s để quyết định đi tiếp!"
      }
    ]
  },
  {
    id: "ch3",
    tier: 3,
    shortNav: "Ch.3 Tìm kiếm",
    title: "Chương 3: Giải quyết vấn đề bằng tìm kiếm",
    subtitle: "GQVĐ & 4 chiến lược người, Vấn đề chỉnh/không chỉnh, 8-puzzle (nghịch thế), BFS/DFS (2 bẫy father & vòng lặp), VÀ/HOẶC (exit vs stop), Best-First, Leo đồi, A* & Nhánh–Cận.",
    ornaments: [
      {
        id: "ch3-mu",
        label: "KGTT, BFS & DFS",
        color: "c-blue",
        title: "Cơ sở GQVĐ, Phân loại vấn đề, KGTT & Hai cái bẫy BFS / DFS",
        points: [
          "4 yếu tố GQVĐ: Cần gì (What?), Có gì/biết gì?, Cơ chế (How?), Ràng buộc. Hoạt động tính toán/quản lý = CNTT truyền thống; sửa chữa, chẩn đoán, sáng tạo = TTNT (vd MYCIN có cả CSDL và CSTT). Lưu ý: Phản xạ tức thời & thao tác đơn thuần KHÔNG phải GQVĐ.",
          "Dòng thông tin GQVĐ con người: Cảm nhận (vùng đệm lưu tạm) → Nhận thức (CPU, chu trình match–execute) ↔ Bộ nhớ ngắn hạn & dài hạn (lưu kiểu 'bó thông tin phân cấp', vd bồ câu là chim 2 chân, biểu tượng hòa bình...). 4 chiến lược: ước lượng độ phức tạp, nới lỏng ràng buộc (PT bậc 4), chia nhỏ + cắt tỉa, mã hóa ký hiệu.",
          "Vấn đề phát biểu CHỈNH (4 điều kiện): (1) Đích đặt ra rõ, (2) Biết trạng thái đầu, (3) Xác định được thao tác, (4) Nhận biết được lời giải. KHÔNG CHỈNH (5 dấu hiệu): đích không tường minh, KGBT rời rạc, KGBT vô hạn, không chỉ ra thao tác, không ràng buộc thời gian.",
          "KGTT gồm (u₀, R: U→U, T⊂U). 5 bài toán mẫu: 8-puzzle (kiểm tra giải được qua TÍNH CHẴN LẺ SỐ NGHỊCH THẾ: S₀=11, Sđ=7 ⇒ cùng lẻ nên giải được), Tháp Hà Nội, Rót nước (7L & 5L lấy 6L), Khỉ nhặt chuối (xếp chồng 2 hộp), Cân bi (n viên, 1 viên lạ)."
        ],
        details: [
          {
            heading: "Mã giả & 2 Cái bẫy kinh điển của BFS và DFS (Slide 12–25 Ch.3.2)",
            items: [
              "Cây tìm kiếm vs Đồ thị: Đồ thị mẫu 9 đỉnh (A..K) sinh ra cây tìm kiếm 20 đỉnh do đỉnh lặp qua nhiều nhánh.",
              "BFS (Hàng đợi FIFO: đặt v vào CUỐI L) & DFS (Ngăn xếp LIFO: đặt v vào ĐẦU L) chỉ khác đúng 1 dòng tại bước 2.4! Với u₀=A, T={G}: BFS chạy 6 vòng (max|L|=6); DFS chạy 10 vòng (max|L|=4, đụng K 3 lần).",
              "Bẫy 1 (BFS rút gọn ghi đè father): Không có tập đã thăm, father(G)←I ở vòng 5 ghi đè father(G)=B ở vòng 2 → đường dài 3 cung thay vì 2 cung!",
              "Bẫy 2 (DFS & tập đã thăm): Thiếu tập đã thăm DFS lặp >200.000 vòng trên 8-puzzle; CÓ tập đã thăm vẫn cho lời giải 3.437 bước (~10ms) và KHÔNG đảm bảo ngắn nhất (đồ thị 9 đỉnh ra 3 cung thay vì 2), trong khi BFS ra 5 bước (34 trạng thái, 0,1ms)."
            ]
          }
        ],
        formulas: [
          { expr: "BFS: L.append(v) (FIFO, Đầy đủ, O(b^d))  |  DFS: L.insert(0, v) (LIFO)", note: "BFS bị giới hạn bởi BỘ NHỚ O(b^d) trước thời gian. 8-puzzle dùng tính chẵn lẻ số nghịch thế." }
        ],
        tip: "Hỏi rất kỹ: 'Đặt v vào cuối hay đầu L' (dòng 2.4); 'Cái gì chặn BFS trước?' → Bộ nhớ O(b^d); 'DFS có tập đã thăm có ra đường ngắn nhất không?' → KHÔNG!"
      },
      {
        id: "ch3-andor",
        label: "VÀ/HOẶC & Heuristic",
        color: "c-cyan",
        title: "Đồ thị VÀ/HOẶC (Solvable), Exit vs Stop, Best-First & Leo đồi",
        points: [
          "Đồ thị VÀ/HOẶC không tìm đường đi mà tách bài toán lớn thành bài toán con (tích phân, tìm đường qua trạm trung gian). Quy ước dựng đồ thị: toán tử 1 nhánh nối thẳng; nhiều nhánh thêm đỉnh trung gian. Các toán tử tại 1 đỉnh quan hệ HOẶC; các đỉnh con cùng 1 toán tử quan hệ VÀ.",
          "Định nghĩa Solvable(u): Đỉnh kết thúc → GĐ; không kết thúc & không có đỉnh kề → KGĐ. Đỉnh u GĐ nếu CÓ 1 toán tử R mà MỌI con v đều GĐ; u KGĐ nếu VỚI MỌI R đều CÓ ÍT NHẤT 1 con v KGĐ.",
          "Chi tiết mã giả Solvable(u) (Slide 37): Lệnh `exit` = thoát vòng lặp FOR TRONG (cắt sớm khi gặp 1 con KGĐ để thử toán tử R khác); lệnh `stop` = kết thúc lời gọi đệ quy. Khiếm khuyết: không lưu kết quả nên tính lại đỉnh lặp (VD Solvable(d) tính 2 lần) → khắc phục bằng ghi nhớ (memoization). Thứ tự liệt kê toán tử R quyết định cây nghiệm nào ra trước.",
          "Tìm kiếm Heuristic với h(u) nhỏ nhất là tốt nhất: Tốt nhất – Đầu tiên (Best-First) = BFS + h(u) (xen v vào L rồi sắp TĂNG DẦN TOÀN BỘ L theo h); Leo đồi (Hill-Climbing) = DFS + h(u) (cho hết v kề u vào L1, sắp tăng dần L1 rồi đẩy L1 lên ĐẦU L)."
        ],
        details: [
          {
            heading: "So sánh hành vi demo Best-First vs Leo đồi trên cùng đồ thị A(20)",
            items: [
              "Best-First từ D(6) sinh F(10), I(8), nhưng vẫn chọn E(7) ở mức trên để đi tiếp tới G(5) → B(0) vì sắp toàn bộ L.",
              "Leo đồi từ D(6) chỉ sắp cục bộ L1 = [I(8), F(10)] rồi đẩy lên đầu L nên đi thẳng xuống I(8) → B(0), bỏ qua E(7) ở tầng trên (dễ kẹt cực tiểu địa phương)."
            ]
          }
        ],
        formulas: [
          { expr: "Best-First = BFS + h(u) (sắp toàn bộ L)  |  Hill-Climbing = DFS + h(u) (sắp L₁ → đầu L)", note: "Trong Solvable(u): `exit` thoát vòng for con (cắt sớm toán tử R), `stop` thoát hàm đệ quy." }
        ],
        tip: "Đề hay hỏi chi tiết mã giả Solvable: phân biệt `exit` (cắt sớm toán tử R hiện tại) vs `stop` (dừng đệ quy) và cách khắc phục tính lại đỉnh con bằng ghi nhớ (memoization)!"
      },
      {
        id: "ch3-astar-bnb",
        label: "A* & Nhánh–Cận",
        color: "c-gold",
        title: "Tìm kiếm tối ưu: f(u) = g(u) + h(u), A* & Nhánh–Cận (cost)",
        points: [
          "Khái niệm nền: Chi phí cung k(a, b) ≥ 0; Đường đi một phần (từ u₀ tới u chưa đích) vs Đường đi đầy đủ (từ u₀ tới đích). f(u) = g(u) + h(u) đánh giá đường đi ngắn nhất đi qua u.",
          "Điều kiện chấp nhận được (Admissible): h(u) ≤ độ dài đường đi ngắn nhất thực tế h*(u) với mọi u. Khi h(u) chấp nhận được, thuật toán A* bảo đảm tìm ra đường đi ngắn nhất.",
          "Thuật toán A* = Best-First + f(u): Sắp toàn bộ L tăng dần theo f. Bước 2.3 kiểm tra: nếu u ∈ T (khi lấy u ở ĐẦU L ra, KHÔNG phải lúc vừa sinh v vào L!) → DỪNG NGAY và báo thành công.",
          "Thuật toán Nhánh–Cận = Leo đồi + f(u) + biến cost (khởi tạo +∞ hoặc độ dài 1 đường đi đầy đủ sẵn có): Bước 2.3 gặp u ∈ T mà g(u) ≤ cost → cập nhật cost := g(u) và quay lại 2.1 (CHƯA DỪNG); Bước 2.4 nếu f(u) > cost → cắt nhánh quay lại 2.1; Bước 2.5–2.7 sắp cục bộ L1 theo f rồi đẩy lên đầu L; chỉ dừng khi L RỖNG!"
        ],
        details: [
          {
            heading: "Số liệu đối chiếu Demo A* vs Nhánh–Cận trên đồ thị slide (A → B, G)",
            items: [
              "A*: Mở A(14) → D(f=13) → E(f=19) → K(f=17) sinh B(21), lúc này I(f=18) < 21 nằm đầu L nên mở tiếp I(18) sinh B(19), rồi mới lấy B(19) ra ở bước 2.3 ⇒ đường ngắn nhất 19.",
              "Nhánh–Cận: Lao thẳng nhánh D(13)→E(19)→K(17)→B(21) nên gán tạm cost = 21. Quay lại đầu L thấy I(18) ≤ 21 nên mở tiếp ra B(19), cập nhật cost = 19. Sau đó mọi đỉnh còn lại (K25, H25, E21, C24, F27) đều có f > 19 nên bị cắt tại bước 2.4!"
            ]
          }
        ],
        formulas: [
          { expr: "A*: g(v) = g(u) + k(u, v),  f(v) = g(v) + h(v)   [0 ≤ h(u) ≤ h*(u)]", note: "A* dừng ở bước 2.3 ngay khi LẤY được đỉnh đích ra khỏi đầu L (không dừng lúc mới thêm vào L)." },
          { expr: "Nhánh–Cận: 2.3: u∈T & g(u)≤cost ⇒ cost:=g(u)  |  2.4: f(u)>cost ⇒ cắt nhánh", note: "Biến cost ban đầu = +∞ (hoặc độ dài đường đầy đủ biết trước); chỉ dừng khi L rỗng." }
        ],
        tip: "Hai bẫy dễ sai nhất Ch.3: (1) A* gặp đích lúc ĐƯA vào L (f=21) vẫn CHƯA dừng, phải đợi lấy đỉnh đích ra ở ĐẦU L; (2) Nhánh–Cận cắt khi f(u) > cost (dấu > nghiêm ngặt)!"
      }
    ]
  },
  {
    id: "ch4",
    tier: 4,
    shortNav: "Ch.4 Lôgíc mệnh đề",
    title: "Chương 4: Lôgíc mệnh đề và Chứng minh tự động",
    subtitle: "Câu đơn/phức hợp, Literal, Bảng chân lý, Mô hình, Chuẩn hội/tuyển/Horn/Kowalski, 7 luật suy diễn, Wong.H & Robinson.",
    ornaments: [
      {
        id: "ch4-chuan",
        label: "Dạng chuẩn & Horn",
        color: "c-cyan",
        title: "Cú pháp, Ngữ nghĩa, Dạng chuẩn, Luật tương đương & Câu Horn",
        points: [
          "Ngôn ngữ biểu diễn tri thức = Cú pháp (ký hiệu: True/False [1/0], biến P,Q,R…, phép toán ∧,∨,¬,⇒,⇔, ngoặc & quy tắc ghép) + Ngữ nghĩa (xác định ý nghĩa/bảng chân lý) + Cơ chế suy diễn.",
          "Câu đơn (câu phân tử) là các ký hiệu mệnh đề; không phải câu đơn là câu phức hợp. Literal gồm literal dương (P) và literal âm (¬P). Mô hình (model): phép gán T/F làm công thức đúng; Hằng đúng (mọi mô hình), Thỏa được (≥1 mô hình), Không thỏa được (0 mô hình).",
          "Biến đổi về chuẩn Hội (CNF): (0) Thay A⇔B bởi (A⇒B)∧(B⇒A); (1) Bỏ ⇒ bằng A⇒B ≡ ¬A∨B; (2) Đưa ¬ vào sát biến bằng De Morgan & ¬(¬A)≡A; (3) Phân phối A∨(B∧C) ≡ (A∨B)∧(A∨C); (4) Bỏ tuyển chứa cả x và ¬x (≡1), bỏ literal lặp.",
          "Câu Kowalski (1971): ¬P₁∨…∨¬Pₘ∨Q₁∨…∨Qₙ ≡ P₁∧…∧Pₘ ⇒ Q₁∨…∨Qₙ (Pᵢ, Qⱼ là literal dương). Trở thành Câu Horn (Alfred Horn, 1951) khi n ≤ 1 (nhiều nhất 1 literal dương): (1) m>0,n=1: luật if-then P₁∧…∧Pₘ⇒Q; (2) m=0,n=1: câu đơn Q; (3) m>0,n=0: ¬(P₁∧…∧Pₘ)."
        ],
        details: [
          {
            heading: "Đầy đủ 8 tính chất cơ bản & 7 luật suy diễn (Slide 15–19 Ch.4)",
            items: [
              "Tính chất 0, 1 & tách kéo theo: A∧1≡A, A∨1≡1, A∨0≡A, A∧0≡0; A∨¬A≡1, A∧¬A≡0; tách vế phải A⇒(B∧C) ≡ (A⇒B)∧(A⇒C); tách vế trái (A∨B)⇒C ≡ (A⇒C)∧(B⇒C).",
              "7 luật suy diễn: Modus Ponens (α⇒β, α ≡ β); Modus Tollens (α⇒β, ¬β ≡ ¬α); Bắc cầu (α⇒β, β⇒γ ≡ α⇒γ); Loại hội; Đưa hội; Đưa tuyển; Phân giải (α∨β, ¬β∨γ ≡ α∨γ) — trên Horn: P₁∧…∧Pₘ∧S⇒Q và R₁∧…∧Rₙ⇒S ≡ P₁∧…∧Pₘ∧R₁∧…∧Rₙ⇒Q."
            ]
          }
        ],
        formulas: [
          { expr: "A ⇒ (B ∧ C) ≡ (A ⇒ B) ∧ (A ⇒ C)   |   (A ∨ B) ⇒ C ≡ (A ⇒ C) ∧ (B ⇒ C)", note: "Bảng chân lý: P ⇒ Q chỉ SAI duy nhất khi P = True và Q = False." },
          { expr: "Câu Horn: P₁ ∧ … ∧ Pₘ ⇒ Q (n=1)  |  Q (m=0,n=1)  |  ¬(P₁ ∧ … ∧ Pₘ) (n=0)", note: "Trong Wong.H & Robinson, 'dạng chuẩn HOẶC' nghĩa là biểu thức chỉ chứa ¬ và ∨." }
        ],
        tip: "Đề rất hay hỏi: 'Khi nào câu Kowalski là câu Horn?' → Nhiều nhất 1 literal dương (n ≤ 1), gồm 3 dạng: luật if-then, câu đơn, và phủ định hội!"
      },
      {
        id: "ch4-wongh",
        label: "Wong.H (Vương Hạo)",
        color: "c-red",
        title: "Thuật toán Tách – Chuyển vế Wong.H (TRANS, CHUYEN, TACH)",
        points: [
          "Dạng chuẩn bị bài toán: GT₁,…,GTₙ → KL₁,…,KLₘ (tương đương GT₁∧…∧GTₙ → KL₁∨…∨KLₘ; dấu '→' chỉ là vạch ngăn vế trái VT và vế phải VP).",
          "B1 (`TRANS(BT)`): Đưa từng GTᵢ và KLⱼ về CHUẨN HOẶC (chỉ gồm ¬ và ∨). Nếu GT có ∧ giữa các nhân tử thì tách bằng dấu phẩy ở VT.",
          "B2 (`CHUYEN(VT, VP)`): Chuyển MỌI literal phủ định ¬x đứng riêng ở VT sang khẳng định x ở cuối VP, và chuyển ¬x đứng riêng ở VP sang khẳng định x ở cuối VT. Kiểm tra VT ∩ VP ≠ ∅ (so nguyên phần tử, chưa tính biến kẹt trong câu tuyển).",
          "B3–B5 (`TACH(VT, VP)`): Nếu GTᵢ ở VT có ∨ (tách câu tuyển ĐẦU TIÊN từ trái) → sinh 2 dòng con; nếu KLⱼ ở VP có ∧ → sinh 2 dòng con. Duyệt sâu hết nhánh 1 trước nhánh 2. Thành công khi TẤT CẢ các dòng lá đều có VT ∩ VP ≠ ∅."
        ],
        details: [
          {
            heading: "Trình tự trong `While P ≠ ∅` & Độ phức tạp (Slide 21, 24–25)",
            items: [
              "Lấy (VT, VP) ← get(P). Nếu VT ∩ VP = ∅ mới gọi CHUYEN(VT, VP). Kiểm tra lại: nếu vẫn VT ∩ VP = ∅ thì gọi TACH(VT, VP); nếu TACH trả False (hết ∧, ∨ mà 2 vế không giao nhau) → Exit('Không thành công!').",
              "Độ phức tạp: Cả Wong.H và Robinson đều dừng sau hữu hạn bước, nhưng chi phí có thể tăng mũ — chứng minh lôgíc mệnh đề là bài toán co-NP-đầy đủ."
            ]
          }
        ],
        formulas: [
          { expr: "VT ∩ VP ≠ ∅  ⟹  Dòng được chứng minh (đóng nhánh)", note: "Chỉ cần 1 dòng lá hết ∧, ∨ mà VT ∩ VP = ∅ là bài toán 'Không thành công!'." },
          { expr: "¬p ∨ q, Γ → Δ  ⟹  Nhánh 1: ¬p, Γ → Δ  &  Nhánh 2: q, Γ → Δ", note: "Chỉ bỏ qua bước CHUYEN khi không có literal âm đứng riêng ở cả hai vế." }
        ],
        tip: "Khi làm bài tập Wong.H: nhớ chuyển CẢ ¬KL ở vế phải sang khẳng định ở vế trái, và không được tính giao VT ∩ VP khi biến còn kẹt trong `¬a ∨ b`!"
      },
      {
        id: "ch4-robinson",
        label: "Hợp giải Robinson",
        color: "c-purple",
        title: "Thuật toán Hợp giải Robinson (`mauthuan`, `hopgiai` & Phản chứng)",
        points: [
          "Ý tưởng phản chứng: Đưa toàn bộ GT₁,…,GTₙ (chuẩn HOẶC) và PHỦ ĐỊNH của kết luận ¬KL₁,…,¬KLₘ vào tập P. (Đưa về chuẩn hội nếu xuất hiện ∧ như p→(q∧t) ≡ (¬p∨q)∧(¬p∨t)).",
          "Thủ tục `mauthuan(P)`: Trả True nếu trong P tồn tại 2 mệnh đề p₁, p₂ thỏa p₁ = ¬p₂ hoặc ¬p₁ = p₂ (p₁ ≠ p₂). Kiểm tra ngay trước vòng lặp.",
          "Thủ tục `hopgiai(P)`: Hai mệnh đề hợp giải được khi có ĐÚNG MỘT cặp literal đối nhau: từ p₁ = ¬a ∨ b và p₂ = a ∨ c suy ra p₃ = b ∨ c (literal lặp chỉ viết 1 lần) rồi thêm vào P.",
          "Điều kiện dừng: Lặp với P₁ := P; hopgiai(P) cho tới khi `mauthuan(P)` ('Thành công!') hoặc `P = P₁` (không sinh thêm mệnh đề mới → 'Không thành công!')."
        ],
        details: [
          {
            heading: "Quy ước chọn cặp duy nhất trong Bài tập luyện tập (Ch.4 Bài 9–10)",
            items: [
              "Viết `hopgiai(i, x, j)` với chỉ số i < j theo biến hợp giải x.",
              "Để bài giải duy nhất: chỉ xét các cặp có ít nhất một mệnh đề đơn (1 literal), duyệt j = 2, 3,… tăng dần và i = 1..j−1; chọn cặp đầu tiên sinh ra mệnh đề CHƯA CÓ trong P rồi xét lại từ đầu."
            ]
          }
        ],
        formulas: [
          { expr: "P = { GT₁, …, GTₙ, ¬KL₁, …, ¬KLₘ }", note: "Kiểm tra `mauthuan(P)` ngay lúc khởi tạo; lặp `While P ≠ P1 and ¬mauthuan(P)`." },
          { expr: "(¬a ∨ b) ∧ (a ∨ c)  ⊢  (b ∨ c)   |   Đích dừng: { c, ¬c }", note: "Mỗi bước chỉ khử ĐÚNG 1 cặp literal đối nhau (khử đồng thời 2 cặp sẽ cho kết quả sai)." }
        ],
        tip: "Bẫy hay sai ở Robinson: Nếu 2 câu có ĐỒNG THỜI 2 cặp đối nhau (a∨b và ¬a∨¬b), triệt tiêu cùng lúc cả 2 cặp là SAI; mỗi bước chỉ khử đúng 1 cặp!"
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
        title: "Phân loại Tri thức, 5 phương pháp biểu diễn & Độ chắc chắn CF",
        points: [
          "Tiến hóa từ Dữ liệu → Tri thức (Slide 5): Dữ liệu định lượng (bit, số, mảng…) ⇒ Ký hiệu tượng trưng (xâu, danh sách…) ⇒ Dữ liệu phù hợp (hướng đối tượng, đa danh sách…) ⇒ Tri thức (định tính).",
          "3 công thức phân biệt hệ thống: Chương trình = CTDL + Giải thuật; Chương trình heuristic = Ký hiệu tượng trưng + Giải thuật heuristic; Hệ dựa trên tri thức = Tri thức + Suy diễn.",
          "4 loại tri thức (Slide 6): Định lượng (gắn chất lượng hàm đánh giá); Định tính gồm 3 loại: Thủ tục (cấu trúc, ghép nối, suy diễn như If…Then…), Mô tả (thông tin sự kiện KHÔNG nêu cấu trúc trong, KHÔNG phụ thuộc không gian & thời gian), Điều khiển (phối hợp và xử lý cạnh tranh).",
          "5 phương pháp biểu diễn (Lôgíc hình thức & Luật sản xuất phổ biến nhất): (1) Lôgíc hình thức + CF; (2) Luật sản xuất (luật Horn: hội sự kiện → 1 sự kiện; vế phải có B∧C phải tách 2 luật); (3) Bộ 3 O–A–V [Thuộc_tính(Đối_tượng, Giá_trị), vd Tuổi(An, 32)]; (4) Khung (Frame = tập hợp các bộ 3 O–A–V); (5) Mạng ngữ nghĩa."
        ],
        details: [
          {
            heading: "Chi tiết Mạng ngữ nghĩa & Độ chắc chắn CF (Slide 8, 12–13 & Bài tập)",
            items: [
              "Mạng ngữ nghĩa (Semantic Network): Gồm các nút (sự kiện của đối tượng; mỗi đối tượng/giá trị là 1 nút, không trùng tên) nối bằng cung có hướng mang nhãn quan hệ. Mô hình GẦN VỚI BỘ NÃO CON NGƯỜI NHẤT; duyệt mạng suy ra tri thức mới.",
              "Độ chắc chắn CF(h, e) = MB(h, e) − MD(h, e) ∈ [−1; 1], với MB ∈ [0; 1] (độ tin tưởng) và MD ∈ [0; 1] (độ nghi ngờ). Cùng 1 giả thuyết h và chứng cớ e thì MB và MD được phép ĐỒNG THỜI > 0."
            ]
          }
        ],
        formulas: [
          { expr: "CF(h, e) = MB(h, e) − MD(h, e)   ∈ [−1; 1]   (MB, MD ∈ [0; 1])", note: "Mạng ngữ nghĩa mô phỏng gần nhất cách biểu diễn trong bộ não con người." }
        ],
        tip: "Chi tiết nhỏ dễ bị hỏi: 'Tri thức mô tả' KHÔNG đưa ra cấu trúc bên trong và KHÔNG phụ thuộc vào không gian – thời gian; Khung tri thức (Frame) = tập hợp các bộ 3 O–A–V!"
      },
      {
        id: "ch5-tien",
        label: "Suy diễn tiến",
        color: "c-blue",
        title: "Suy diễn tiến (`SUY_DIEN_TIEN`, `loc(R,T)`) & Ưu nhược điểm",
        points: [
          "Khái niệm (Slide 16): Là chu trình đối sánh – thực thi (match–execute). Kiểm tra các sự kiện vế trái luật; nếu mọi sự kiện vế trái đều có trong tập T thì luật khả hợp, thực thi thêm vế phải vào T.",
          "Ký hiệu & Thuật toán (Slide 18–19): Khởi tạo T := F, S := loc(R, T). Lặp `While G ⊈ T and S ≠ ∅`: (1) r := get(S) [chọn chỉ số nhỏ nhất]; (2) T := T + right(r); (3) R := R \\ {r} [loại r khỏi R KỂ CẢ KHI right(r) đã có sẵn trong T]; (4) S := loc(R, T).",
          "Điều kiện kết thúc: Nếu G ⊆ T → 'thành công'; khi S rỗng mà G chưa thuộc T → 'không thành công'.",
          "Ưu & nhược điểm (Slide 28–29): Mạnh khi thu thập thông tin ban đầu rồi suy ra khối lượng lớn tri thức mới → hợp LẬP KẾ HOẠCH, ĐIỀU HÀNH, ĐIỀU KHIỂN, DIỄN DỊCH. Nhược: dễ hỏi câu lan man ngoài chủ đề."
        ],
        formulas: [
          { expr: "T := F;  S := loc(R, T);   [left(rᵢ) ⊆ T] ⇒ T += right(rᵢ),  R := R \\ {rᵢ}", note: "Khi lập bảng tay Suy diễn tiến ghi đủ 4 cột: (r chọn | T | S = loc(R,T) | R còn lại)." }
        ],
        tip: "Chi tiết nhỏ ở Suy diễn tiến: Ngay cả khi kết luận right(r) ĐÃ nằm trong T, sau khi chọn r vẫn loại r khỏi tập R (`R := R \\ {r}`) rồi tính lại S!"
      },
      {
        id: "ch5-lui",
        label: "Suy diễn lùi",
        color: "c-pink",
        title: "Suy diễn lùi (`SUY_DIEN_LUI`) & 4 Lỗi Phải Sửa Ở Slide 26",
        points: [
          "Khái niệm: Xuất phát từ kết luận T = G cần chứng minh, lấy p ∈ T tìm tập luật sinh ra nó S(p) = {rᵢ ∈ R | right(rᵢ) = p}, thay p bằng left(rᵢ) cho tới khi mọi phần tử đều nằm trong giả thiết ban đầu (T ⊆ F).",
          "4 LỖI PHẢI HIỆU CHỈNH Ở THỦ TỤC SLIDE 25–26 (Cực hay hỏi thi): (1) Thiếu quay lui: không lưu lại T trước mỗi nhánh rᵢ ∈ S(p) nên nhánh hỏng không khôi phục được trạng thái cũ.",
          "(2) Thiếu đánh dấu đang xét: Khi có luật phụ thuộc vòng (vd ACH → B và BH → A) nếu không lưu tập 'đang xét' để cắt nhánh sẽ lặp vô hạn.",
          "(3) Tham số 'luat' vô dụng & ghi đè T := G: Phần tử của T\\F là SỰ KIỆN cần chứng minh chứ không phải luật; hàm không dùng `luat`, lại gán T := G ngay đầu hàm nên đệ quy bị reset. (4) Phải kiểm tra p ∈ F trước khi kiểm tra S(p) = ∅ (tránh báo sai 'không chứng minh được!' cho sự kiện đã có trong F)."
        ],
        details: [
          {
            heading: "Ưu – Nhược điểm Suy diễn lùi (Slide 30)",
            items: [
              "Ưu điểm: Hợp bài toán kiểm chứng giả thuyết, tập trung thẳng vào đích, chỉ hỏi câu liên quan và chỉ duyệt phần CSTT thích đáng → chuyên dùng cho CHẨN ĐOÁN, DỰ ĐOÁN, TÌM LỖI.",
              "Nhược điểm: Thường đi tiếp theo dòng suy diễn đang theo thay vì dừng đúng lúc để chuyển sang nhánh khác tốt hơn."
            ]
          }
        ],
        formulas: [
          { expr: "S(p) = { rᵢ ∈ R | right(rᵢ) = p };   T := (T \\ right(rᵢ)) ∪ left(rᵢ)", note: "4 sửa đổi bắt buộc ở Slide 26: (1) Lưu T quay lui, (2) Đánh dấu đang xét, (3) Sửa tham số & bỏ T:=G, (4) Check p ∈ F trước khi báo thất bại." }
        ],
        tip: "Đọc kỹ 4 điểm sửa Slide 26 Ch.5: đề hay hỏi 'Vì sao thủ tục SUY_DIEN_LUI trong giáo trình có thể không dừng hoặc báo sai khi p đã nằm trong F?'"
      }
    ]
  },
  {
    id: "ch6",
    tier: 6,
    shortNav: "Ch.6 Học máy",
    title: "Chương 6: Học máy, Mạng Nơ-ron & Lôgíc mờ",
    subtitle: "Quy nạp/Suy diễn, (T,P,E), No-Free-Lunch, Validation/Test, Overfitting/Underfitting, k-fold, Confusion Matrix, HopField, Perceptron, MLP & Đại số Tập mờ.",
    ornaments: [
      {
        id: "ch6-ml",
        label: "ML & Precision/Recall",
        color: "c-blue",
        title: "Tổng quan ML, No-Free-Lunch, Overfitting & Confusion Matrix",
        points: [
          "2 hướng học (Slide 5): Quy nạp (rút từ dữ liệu) vs Suy diễn (tận dụng luật/tri thức chuyên ngành). Lập trình truyền thống = Dữ liệu + Luật → Kết quả; Học máy = Dữ liệu + Kết quả → Luật. 3 ngành nền: Thống kê, Các phương pháp tính, Khoa học máy tính.",
          "Bộ ba (T, P, E). 4 nhóm giải thuật: (1) Có giám sát (rời rạc = Phân loại; liên tục = Hồi quy); (2) Không giám sát (Phân cụm; Luật kết hợp P(A|B)); (3) Bán giám sát (chỉ một phần có nhãn); (4) Học tăng cường (reward). Biểu diễn tương ứng: Đa thức ↔ Hồi quy, Luật ↔ Quy nạp luật, Cây ↔ ID3/C4.5, Mạng nơ-ron ↔ Lan truyền ngược.",
          "Định lý No-free-lunch (Wolpert & Macready, 1997): Không có thuật toán nào tốt nhất trên mọi miền ứng dụng. Chia dữ liệu 3 tập: Huấn luyện (Training) / Kiểm tra–tối ưu tham số (Validation) / Đánh giá–thử nghiệm (Test).",
          "Overfitting vs Underfitting: Hàm h quá khớp khi tồn tại h' KÉM hơn h trên tập học nhưng TỐT hơn h trên TOÀN BỘ tập dữ liệu. 3 nguyên nhân: nhiễu tập học, mẫu quá ít không đại diện, mô hình quá phức tạp. 3 cách chống: thêm dữ liệu (tốt nhất nhưng đắt nhất), giảm độ phức tạp (tỉa cây, bớt nơ-ron/thuộc tính), dừng sớm (lỗi validation tăng thì dừng) + k-fold (k = 5 hoặc 10). Underfitting = quá đơn giản (high bias)."
        ],
        details: [
          {
            heading: "Confusion Matrix & Bẫy mất cân bằng lớp (Slide 25 & Bài tập)",
            items: [
              "TP (đoán đúng dương), TN (đoán đúng âm), FP (sai dương — bắt oan), FN (sai âm — bỏ lọt).",
              "Cảnh báo mất cân bằng dữ liệu: Nếu 99% âm và 1% dương, đoán tất cả âm vẫn đạt Accuracy = 99% nhưng Recall = 0%!"
            ]
          }
        ],
        formulas: [
          { expr: "Accuracy = (TP + TN) / Tổng   |   Precision = TP / (TP + FP)   |   Recall = TP / (TP + FN)", note: "Chú ý tên tiếng Việt trên slide: 'Tập kiểm tra' = Validation set; 'Tập đánh giá' = Test set." }
        ],
        tip: "Đề hay gài bẫy: (1) Định nghĩa Overfitting phải nhắc h' kém hơn trên tập học nhưng tốt hơn trên toàn bộ tập dữ liệu; (2) Cross-validation chuẩn thường chọn k = 5 hoặc 10!"
      },
      {
        id: "ch6-hopfield",
        label: "HopField & Perceptron",
        color: "c-gold",
        title: "Nơ-ron nhân tạo, Mạng HopField (1982) & Perceptron (1960)",
        points: [
          "5 chức năng não mô phỏng trên ANN: (1) Bộ nhớ bó thông tin & truy nhập theo nội dung; (2) Tổng quát hóa; (3) Dung thứ lỗi; (4) Xuống cấp và thay thế dần dần; (5) Khả năng học. Trọng số là bộ nhớ dài hạn; mạng hồi quy lưu trạng thái ở ngưỡng kích hoạt. Học không giám sát trên MNR gọi là mạng tự tổ chức.",
          "Gộp ngưỡng & 3 cổng chuẩn (Slide 39–40): S' = (s₁,…,sₙ, θ), W' = (w₁,…,wₙ, −1) ⇒ Net = ∑ wᵢsᵢ − θ (hoặc s₀=1, w₀=−θ). Hàm step: Cổng VÀ (θ=1,5; w₁=w₂=1); Cổng HOẶC (θ=0,5; w₁=w₂=1); Cổng KHÔNG (θ=−0,5; w=−1).",
          "Mạng HopField (1982): MNR 1 lớp liên kết đầy đủ tự kết hợp (auto-association), tín hiệu LƯỠNG CỰC {−1, +1}, hàm kích hoạt sign (sign(0)=1). Ma trận đối xứng w_ji = ∑_{s=1..p} x_sj·x_si (i≠j), w_ii = 0 (KHÔNG chia cho p!). Cập nhật đồng thời tới khi Y(t) = X(t) (tính cả vòng kiểm tra cuối).",
          "Mạng Perceptron (Rosenblatt, 1958/1960): Khởi tạo W ∈ [−0,5; 0,5]; out = 1 nếu ∑ w_j·s_j ≥ 0, ngược lại 0. Sau MỖI mẫu tính Err = Y_s − out_s và cập nhật ngay W_j = W_j + α·X_sj·Err. Dừng sau vòng đầu không sai mẫu nào. Chỉ tách tuyến tính — KHÔNG học được XOR (Minsky & Papert 1969)!"
        ],
        formulas: [
          { expr: "HopField: Net = ∑ k_s·X_s − pX   [w_ji = ∑ x_sj·x_si (i≠j), w_ii = 0]", note: "k_s = X^(s)·X; KHÔNG chia cho số mẫu p. Hàm sign(x) = 1 nếu x ≥ 0, −1 nếu x < 0." },
          { expr: "Perceptron: W_j ← W_j + α · X_sj · (Y_s − out_s),  W_khởi_tạo ∈ [−0,5; 0,5]", note: "3 cổng chuẩn hàm bước: VÀ (θ=1,5), HOẶC (θ=0,5), KHÔNG (θ=−0,5, w=−1)." }
        ],
        tip: "Hai bẫy tính tay HopField & Perceptron: (1) HopField KHÔNG chia cho số mẫu p và bước kết thúc tính cả vòng Y(t) = X(t); (2) Perceptron cập nhật W ngay sau TỪNG mẫu có Err ≠ 0!"
      },
      {
        id: "ch6-mlp",
        label: "MLP & Sai số δ",
        color: "c-red",
        title: "Mạng Nơ-ron Nhiều Lớp (MLP), Học cấu trúc & Lan truyền ngược",
        points: [
          "Học tham số vs Học cấu trúc: Học tham số tìm ma trận trọng số W(k×l); Học cấu trúc tìm P = (L, n₁,…,n_l, θ₁,…,θ_k) với k = ∑ n_j (truyền thẳng tìm L, n_j; hồi quy thêm ngưỡng θ). Truyền thẳng là đồ thị DAG (không nối cùng lớp, không ngược, không nhảy qua lớp).",
          "Khả năng xấp xỉ MLP (Slide 65): 1 lớp ẩn xấp xỉ được HÀM LIÊN TỤC BẤT KỲ; 2 lớp ẩn xấp xỉ được HÀM BẤT KỲ (số nơ-ron tăng mũ theo số đầu vào).",
          "3 bước mỗi mẫu học: (1) Lan truyền tiến Net_j = ∑ w_jk·a_k, a_j = g(Net_j) tới out_s; (2) Tính Err_s = Y_s − out_s; (3) Lan truyền ngược lần lượt từ lớp ra xuống lớp ẩn.",
          "Hàm Sigmoid: Tổng quát 1/(1 + exp(−α(x+θ))); chuẩn α=1, θ=0 là g(x) = 1/(1+e⁻ˣ) có g'(x) = g(x)·(1 − g(x)) = out·(1 − out) (cực đại 0,25 tại x = 0)."
        ],
        formulas: [
          { expr: "Lớp ra: δ_i = Err_i · g′(Net_i)   ⟹   w_ij ← w_ij + α · a_j · δ_i", note: "Cập nhật trực tiếp trọng số nối từ nút ẩn j tới nút ra i." },
          { expr: "Lớp ẩn: δ_j = g′(Net_j) · ∑_i (w_ij^CŨ · δ_i)   ⟹   w_jk ← w_jk + α · a_k · δ_j", note: "Lớp ẩn đầu nhận a_k = I_k. LUÔN dùng w_ij CŨ trước cập nhật để tính δ_j!" }
        ],
        tip: "Điểm mất điểm phổ biến nhất trong bài tính tay MLP (BTVD 5): Lấy nhầm w_ij MỚI vừa cập nhật ở lớp ra để nhân tính δ_j cho lớp ẩn — phải dùng w_ij CŨ!"
      },
      {
        id: "ch6-fuzzy",
        label: "Lôgíc mờ & Mức α",
        color: "c-purple",
        title: "Tập mờ, Chỉ số mờ, Tập mức α, Giá, Đại số mờ & Điều khiển mờ",
        points: [
          "Cho tập mờ A ⊆ U nghĩa là cho hàm thuộc μ_A: U → [0; 1]. Tập đếm được A = ∑ μ_A(xᵢ)/xᵢ ('+' là hợp rời rạc, không phải cộng số); không đếm được ∫_U μ_A(x)/x. Tập con A ⊆ B ⇔ μ_A(x) ≤ μ_B(x); biên ∅ ⊆ A ⊆ U; họ tập con rõ P(U) có 2^|U| phần tử.",
          "Phép toán: Hợp max; Giao min; Phần bù 1−μ_A(x); Hội tuyển A⊕B = (A∩B̄)∪(Ā∩B); Tích Đề các A₁×…×Aₙ lấy min_{1≤i≤n} μ_Ai(xᵢ).",
          "Khoảng cách & Chỉ số mờ: Hamming d(A,B) = ∑|μᵢ−μ'ᵢ| ∈ [0; m], δ = d/m ∈ [0;1]; Ơclít e(A,B) = √∑(μᵢ−μ'ᵢ)², ε = e/√m ∈ [0;1]. Tập rõ gần nhất Ȧ lấy 1 nếu μ_A(x) ≥ 0,5 (0 nếu < 0,5). Chỉ số mờ ν(A) = (2/n)d(A,Ȧ) = 2δ và η(A) = (2/√n)e(A,Ȧ) = 2ε ∈ [0; 1]; mờ nhất khi mọi μ = 0,5 (ν = η = 1).",
          "Tập mức α & Giá: A_α = {x ∈ U | μ_A(x) ≥ α} (chặt A°_α lấy '> α') ĐỀU LÀ TẬP RÕ; α tăng thì A_α thu hẹp hoặc giữ nguyên. Giá (support) của tập mờ A là A°₀ = {x ∈ U | μ_A(x) > 0}. Phân tích A = ⋃ αᵢ·A_αi."
        ],
        details: [
          {
            heading: "Tính chất đại số (Giữ vs Mất), Tổng/Tích đại số & Điều khiển mờ",
            items: [
              "6 nhóm GIỮ NGUYÊN: Giao hoán, Kết hợp, Lũy đẳng, Phân phối, Hấp thụ/nuốt (A∩(A∪B)=A; A∪(A∩B)=A; với ∅, U) & De Morgan (bù của bù = chính nó). 2 TÍNH CHẤT BỊ MẤT: A ∪ Ā ≠ U và A ∩ Ā ≠ ∅.",
              "Tổng đại số (A+B): μ = μ_A + μ_B − μ_A·μ_B; Tích đại số (A∘B): μ = μ_A·μ_B. Đối ngẫu: bù(A+B) = Ā∘B̄; bù(A∘B) = Ā+B̄. Bất đẳng thức: μ_(A∘B) ≤ μ_(A∩B) ≤ μ_(A∪B) ≤ μ_(A+B).",
              "Điều khiển mờ 3 khối: Đầu vào rõ → Mờ hóa → Hệ luật mờ (NẾU…THÌ… xử lý độ thuộc) → Giải mờ → Đầu ra rõ. Ví dụ kinh điển: máy giặt, điều hòa, lấy nét máy ảnh, phanh tàu điện ngầm Sendai (1987)."
            ]
          }
        ],
        formulas: [
          { expr: "A_α = { x ∈ U | μ_A(x) ≥ α }   |   Giá A°₀ = { x ∈ U | μ_A(x) > 0 }", note: "Hai tính chất tập rõ BỊ MẤT ở tập mờ: A ∪ Ā ≠ U và A ∩ Ā ≠ ∅." },
          { expr: "μ_(A∘B) ≤ μ_(A∩B) ≤ μ_(A∪B) ≤ μ_(A+B)   |   bù(A+B) = Ā ∘ B̄", note: "Tổng đại số μ_(A+B) = μ_A + μ_B − μ_A·μ_B; Tích đại số μ_(A∘B) = μ_A·μ_B." },
          { expr: "ν(A) = (2/n)·d(A, Ȧ) = 2δ   |   η(A) = (2/√n)·e(A, Ȧ) = 2ε", note: "Mờ nhất (= 1) khi mọi μ_A(x) = 0,5; tập rõ có chỉ số mờ bằng 0." }
        ],
        tip: "Đề rất hay hỏi chi tiết nhỏ Ch.6 mờ: Giá của tập mờ là A°₀ (> 0); bất đẳng thức Tích đại số ≤ Giao ≤ Hợp ≤ Tổng đại số; phanh tàu Sendai (1987)!"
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
  { ch: "Chương 6", q: "Tập mức α (A_α) là gì? Hai tính chất nào của tập rõ bị MẤT khi sang tập mờ?", a: "A_α = {x ∈ U | μ_A(x) ≥ α} (là TẬP RÕ). Hai tính chất bị mất ở tập mờ: A ∪ Ā ≠ U và A ∩ Ā ≠ ∅." },
  { ch: "Chương 1", q: "Nguyên nhân bế tắc TTNT (1970–1971) là gì? Deep Blue (1997) và AlphaGo (2016) thuộc loại nào?", a: "Bế tắc 1970–1971 do hạn chế BỘ NHỚ & TỐC ĐỘ TÍNH TOÁN. Deep Blue (1997) vẫn thuộc TTNT biểu tượng; AlphaGo là Narrow AI (AI hẹp)." },
  { ch: "Chương 1", q: "Ngôn ngữ LISP ra đời năm nào, ở đâu? Luật TTNT Việt Nam số 134/2025/QH15 chia mấy mức rủi ro?", a: "LISP ra đời năm 1960 tại ĐH MIT. Luật 134/2025/QH15 (hiệu lực 01/3/2026) chia 3 mức rủi ro: Cao (đánh giá hợp chuẩn), Trung bình (gắn nhãn), Thấp." },
  { ch: "Chương 2", q: "Môi trường của 'Trợ lý lập trình' và 'Tác tử điều khiển máy tính' trong Slide 14 Ch.2 có đặc điểm biên nào?", a: "Trợ lý lập trình: Gần như xác định & Bán động. Điều khiển máy tính: Thao tác rời rạc nhưng ảnh màn hình liên tục, Quan sát bộ phận, Động." },
  { ch: "Chương 2", q: "4 bộ phận của Tác tử có khả năng học và ý nghĩa 'hành động nội tại' trong ReAct?", a: "4 bộ phận: Phê bình (Critic), Học (Learning), Thực thi (Performance), Sinh vấn đề (Problem generator). 'Suy nghĩ' trong ReAct là hành động nội tại (chưa có trong Ch.2 Russell & Norvig)." },
  { ch: "Chương 3", q: "Trong GQVĐ, điều kiện biên nào KHÔNG được coi là GQVĐ? 8-puzzle kiểm tra giải được bằng gì?", a: "Phản xạ tức thời & thao tác đơn thuần KHÔNG là GQVĐ. 8-puzzle kiểm tra giải được qua TÍNH CHẴN LẺ SỐ NGHỊCH THẾ (S₀=11, Sđ=7 ⇒ cùng lẻ nên giải được)." },
  { ch: "Chương 3", q: "Trong mã giả Solvable(u) (đồ thị VÀ/HOẶC), lệnh `exit` khác gì `stop`?", a: "`exit` thoát vòng lặp FOR trong (cắt sớm khi gặp 1 con KGĐ để thử toán tử R khác); `stop` dừng lời gọi đệ quy hiện tại và trả về kết quả." },
  { ch: "Chương 4", q: "Phân biệt 'Câu đơn' vs 'Câu phức hợp', và 2 luật tách phép kéo theo trong Slide 15 Ch.4?", a: "Câu đơn chỉ gồm ký hiệu mệnh đề; còn lại là câu phức hợp. A ⇒ (B ∧ C) ≡ (A⇒B)∧(A⇒C); (A ∨ B) ⇒ C ≡ (A⇒C)∧(B⇒C)." },
  { ch: "Chương 4", q: "Trong Hợp giải Robinson, khi nào 2 mệnh đề hợp giải được với nhau và dừng khi nào?", a: "Hợp giải khi có ĐÚNG 1 cặp literal đối nhau. Dừng khi `mauthuan(P)` (có p và ¬p → Thành công) hoặc `P = P₁` (không sinh thêm mệnh đề → Thất bại)." },
  { ch: "Chương 5", q: "'Tri thức mô tả' khác 'Tri thức thủ tục' thế nào? Mạng ngữ nghĩa có quy tắc nút gì?", a: "Tri thức mô tả KHÔNG nêu cấu trúc bên trong và KHÔNG phụ thuộc không gian–thời gian; Tri thức thủ tục dạng If..Then. Mạng ngữ nghĩa: mỗi đối tượng/giá trị là 1 nút không trùng tên, gần não người nhất." },
  { ch: "Chương 5", q: "Trong Suy diễn tiến, nếu right(r) ĐÃ có trong T thì có loại r khỏi tập luật R không?", a: "CÓ — vẫn thực hiện R := R \\ {r} rồi tính lại tập luật khả hợp S = loc(R, T)." },
  { ch: "Chương 6", q: "Trong Slide Ch.6, tên gọi tiếng Việt 'Tập kiểm tra' & 'Tập đánh giá' ứng với tập nào? Khả năng xấp xỉ của MLP 1 lớp ẩn vs 2 lớp ẩn?", a: "Tập kiểm tra = Validation set (tối ưu tham số); Tập đánh giá = Test set. MLP 1 lớp ẩn xấp xỉ hàm LIÊN TỤC bất kỳ; 2 lớp ẩn xấp xỉ hàm BẤT KỲ (nơ-ron tăng mũ)." },
  { ch: "Chương 6", q: "Giá (support) của tập mờ là gì? Nêu bất đẳng thức giữa Tích đại số, Giao, Hợp, Tổng đại số?", a: "Giá của tập mờ A là tập mức 0 chặt A°₀ = {x ∈ U | μ_A(x) > 0}. Bất đẳng thức: μ_(A∘B) ≤ μ_(A∩B) ≤ μ_(A∪B) ≤ μ_(A+B)." }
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
  },

  // --- BỔ SUNG 24 CÂU HỎI CHI TIẾT NHỎ TỪ SLIDE CHƯƠNG 1 → 6 & ĐỀ MẪU ---
  {
    id: "q41", ch: "ch1",
    q: "Ngôn ngữ lập trình nào ra đời năm 1960 tại ĐH MIT và là ngôn ngữ đầu tiên dùng cho TTNT?",
    options: ["Prolog", "LISP", "Python", "Fortran"],
    ans: 1,
    explain: "Slide 5 Ch.1: Năm 1960 tại MIT ra đời ngôn ngữ LISP; Prolog phát triển ở giai đoạn 1972–1980."
  },
  {
    id: "q42", ch: "ch1",
    q: "Nguyên nhân trực tiếp khiến TTNT rơi vào giai đoạn bế tắc đầu những năm 1970 (1970–1971) là gì?",
    options: ["Chưa có ngôn ngữ LISP", "Hạn chế về bộ nhớ và tốc độ tính toán của máy tính thời đó", "Chưa có Phép thử Turing", "Không có ứng dụng công nghiệp"],
    ans: 1,
    explain: "Slide 5 Ch.1: Đầu thập kỷ 1970 TTNT bế tắc do hạn chế bộ nhớ và tốc độ tính toán (kỳ vọng vượt năng lực phần cứng)."
  },
  {
    id: "q43", ch: "ch1",
    q: "Trong lịch sử TTNT, hệ thống Deep Blue (1997) và AlphaGo (2016) được phân loại chính xác thế nào?",
    options: ["Deep Blue thuộc Học sâu; AlphaGo thuộc Super AI", "Deep Blue vẫn thuộc dòng TTNT biểu tượng; AlphaGo là AI hẹp (Narrow AI)", "Cả hai đều thuộc TTNT tạo sinh", "Deep Blue là General AI; AlphaGo là TTNT biểu tượng"],
    ans: 1,
    explain: "Slide 4 & Đề mẫu NEU: Deep Blue (1997) thuộc dòng biểu tượng; AlphaGo thắng cờ vây xuất sắc nhưng không làm việc khác được nên là Narrow AI."
  },
  {
    id: "q44", ch: "ch1",
    q: "Theo Luật TTNT Việt Nam số 134/2025/QH15 (hiệu lực 01/3/2026), hệ thống TTNT 'rủi ro trung bình' (dễ gây hiểu nhầm) bắt buộc thực hiện yêu cầu nào?",
    options: ["Cấm lưu hành hoàn toàn", "Phải minh bạch và gắn nhãn nội dung do TTNT tạo ra", "Chỉ cần khuyến khích thực hành tốt", "Bắt buộc đánh giá hợp chuẩn như mức rủi ro cao"],
    ans: 1,
    explain: "Slide 31 Ch.1: Rủi ro cao → đánh giá hợp chuẩn; Rủi ro trung bình → minh bạch, gắn nhãn nội dung AI; Rủi ro thấp → khuyến khích thực hành tốt."
  },
  {
    id: "q45", ch: "ch2",
    q: "Nhược điểm chí mạng của chương trình tác tử dựa trên bảng (TABLE-DRIVEN-AGENT) là gì?",
    options: ["Không cần cảm biến", "Sự bùng nổ kích thước bảng tra theo độ dài chuỗi cảm nhận P*", "Chỉ chạy được trong môi trường tĩnh", "Không thể thực hiện hành động NoOp"],
    ans: 1,
    explain: "Slide 6 Ch.2: Lưu mọi chuỗi cảm nhận trong quá khứ vào bảng làm kích thước bảng tăng hàm mũ theo thời gian."
  },
  {
    id: "q46", ch: "ch2",
    q: "Theo bảng phân loại môi trường hiện đại (Slide 14 Ch.2), môi trường của 'Trợ lý lập trình' và 'Tác tử điều khiển máy tính' có đặc điểm tinh tế nào?",
    options: ["Cả hai đều quan sát đầy đủ và tĩnh", "Trợ lý lập trình là Bán động & Gần như xác định; Điều khiển máy tính có thao tác rời rạc nhưng ảnh màn hình liên tục", "Cả hai đều tất định hoàn toàn", "Điều khiển máy tính luôn là đa tác tử"],
    ans: 1,
    explain: "Slide 14 Ch.2: Kho mã đổi khi người khác push (Bán động), biên dịch giống nhau (Gần như xác định); điều khiển máy tính click rời rạc nhưng màn hình là dòng ảnh liên tục."
  },
  {
    id: "q47", ch: "ch2",
    q: "Trong Tác tử có khả năng học, bộ phận nào chịu trách nhiệm đề xuất các hành động thăm dò để thu thập kinh nghiệm mới?",
    options: ["Bộ phận phê bình (Critic)", "Bộ phận học (Learning element)", "Bộ phận thực thi (Performance element)", "Bộ sinh vấn đề (Problem generator)"],
    ans: 3,
    explain: "Slide 19 & 21 Ch.2: Problem generator (Bộ sinh vấn đề) đề xuất hành động thăm dò (tương ứng thăm dò ε trong Q-Learning) để không kẹt ở giải pháp tạm."
  },
  {
    id: "q48", ch: "ch2",
    q: "Khái niệm 'hành động nội tại' ở bước Suy nghĩ trong vòng lặp ReAct của tác tử LLM khác gì với lý thuyết Chương 2 sách Russell & Norvig?",
    options: ["Giống hoàn toàn sách Russell & Norvig", "Không có trong Chương 2 sách Russell & Norvig (vì sách giả định mọi hành động đều hướng ra môi trường)", "Là cảm biến vật lý bên ngoài", "Không sử dụng bộ nhớ trong"],
    ans: 1,
    explain: "Slide 22 Ch.2: Bước 'Suy nghĩ' trong ReAct tác động vào bộ nhớ trong nên gọi là hành động nội tại — điểm mở rộng ngoài giả định gốc của sách Russell & Norvig."
  },
  {
    id: "q49", ch: "ch3",
    q: "Hoạt động nào sau đây KHÔNG được coi là Giải quyết vấn đề (GQVĐ) theo slide Chương 3.1?",
    options: ["Chẩn đoán bệnh ở hệ chuyên gia", "Các phản xạ tức thời và thao tác đơn thuần", "Tìm đường đi trong không gian trạng thái", "Giải bài toán tháp Hà Nội"],
    ans: 1,
    explain: "Slide 10 Ch.3.1: Các phản xạ tức thời, các thao tác đơn thuần không được coi là giải quyết vấn đề."
  },
  {
    id: "q50", ch: "ch3",
    q: "Để kiểm tra một trạng thái đầu S₀ của bài toán sắp số 8-puzzle có thể biến đổi về trạng thái đích Sđ hay không, ta dựa vào tiêu chuẩn nào?",
    options: ["So sánh tổng số ô trống", "Kiểm tra số nghịch thế của S₀ và Sđ có cùng tính chẵn lẻ hay không", "Chạy BFS tối đa 10 bước", "Kiểm tra góc trên trái bằng 1"],
    ans: 1,
    explain: "Slide 8 Ch.3.2: S₀=(2,8,3,1,6,4,7,0,5) có 11 nghịch thế; Sđ=(1,2,3,8,0,4,7,6,5) có 7 nghịch thế → cùng lẻ nên giải được."
  },
  {
    id: "q51", ch: "ch3",
    q: "Khi bổ sung 'tập đã thăm' vào thuật toán DFS, phát biểu nào sau đây ĐÚNG?",
    options: ["DFS chắc chắn tìm được đường đi ngắn nhất theo số cung", "DFS hết lặp vô hạn trên đồ thị có chu trình nhưng VẪN KHÔNG đảm bảo tìm đường ngắn nhất", "DFS trở thành thuật toán A*", "DFS tốn bộ nhớ O(b^d) giống hệt BFS"],
    ans: 1,
    explain: "Slide 24–25 Ch.3.2: Có tập đã thăm giúp DFS không lặp >200.000 vòng trên 8-puzzle, nhưng trên đồ thị mẫu vẫn ra 3 cung (hay 3.437 bước) thay vì đường ngắn nhất."
  },
  {
    id: "q52", ch: "ch3",
    q: "Trong mã giả `Solvable(u)` trên đồ thị VÀ/HOẶC (Slide 37 Ch.3.2), hai từ khóa `exit` và `stop` khác nhau thế nào?",
    options: ["Cả hai đều tắt chương trình ngay lập tức", "`exit` thoát vòng `for` trong (cắt sớm toán tử R đang xét); `stop` kết thúc lời gọi đệ quy hiện tại và trả về kết quả", "`stop` chỉ thoát vòng lặp trong; `exit` dừng toàn bộ đệ quy", "Không có điểm khác nhau"],
    ans: 1,
    explain: "Slide 37 Ch.3.2: Khi gặp 1 con v có Solvable(v)=false, `exit` thoát vòng lặp của R hiện tại để thử toán tử R khác; `stop` kết thúc thủ tục khi đã định xong Solvable(u)."
  },
  {
    id: "q53", ch: "ch4",
    q: "Trong lôgíc mệnh đề (Slide 9 Ch.4), phép kéo theo P ⇒ Q nhận giá trị SAI khi nào?",
    options: ["Khi P = False và Q = True", "Chỉ khi P = True và Q = False", "Khi cả P và Q đều False", "Khi P = False và Q = False"],
    ans: 1,
    explain: "Bảng chân lý Slide 9 Ch.4: P ⇒ Q chỉ False khi tiền đề P đúng (True) nhưng kết luận Q sai (False)."
  },
  {
    id: "q54", ch: "ch4",
    q: "Biểu thức nào tương đương đúng với `(A ∨ B) ⇒ C` theo tính chất cơ bản ở Slide 15 Chương 4?",
    options: ["(A ⇒ C) ∨ (B ⇒ C)", "(A ⇒ C) ∧ (B ⇒ C)", "A ⇒ (B ∧ C)", "¬A ∨ ¬B ∨ C"],
    ans: 1,
    explain: "Slide 15 Ch.4: Tách vế trái phép kéo theo cho `(A ∨ B) ⇒ C ≡ (A ⇒ C) và (B ⇒ C)` (vì ¬(A∨B)∨C ≡ (¬A∧¬B)∨C ≡ (¬A∨C)∧(¬B∨C))."
  },
  {
    id: "q55", ch: "ch4",
    q: "Trong thuật toán Wong.H, giả sử ở một dòng có biểu thức `¬a ∨ b` ở vế trái (VT) và biến `a` đứng riêng ở vế phải (VP). Ta có được kết luận dòng đó chứng minh xong (VT ∩ VP ≠ ∅) ngay không?",
    options: ["Có, vì thấy chữ cái `a` ở cả hai vế", "Không! Chỉ so nguyên phần tử, phải TÁCH `¬a ∨ b` thành 2 dòng rồi CHUYỂN VẾ `¬a` trước mới kiểm tra giao", "Có, nếu chuyển ngay b sang vế phải", "Không, vì phải chuyển `a` thành `¬a` ở cả hai vế"],
    ans: 1,
    explain: "Slide 24–25 & Bài tập Ch.4: Khi `¬a` còn nằm trong câu tuyển `¬a ∨ b` thì VT ∩ VP vẫn là rỗng; tách ra `¬a` đứng riêng ở VT rồi chuyển vế sang VP thành `a` mới đóng được nhánh `a`!"
  },
  {
    id: "q56", ch: "ch4",
    q: "Bài toán chứng minh tự động trong lôgíc mệnh đề (dùng Wong.H hoặc Robinson) thuộc lớp độ phức tạp nào theo Slide 21 Chương 4?",
    options: ["Tuyến tính O(n)", "co-NP-đầy đủ (dừng sau hữu hạn bước nhưng chi phí có thể tăng hàm mũ)", "Không dừng được (undecidable)", "Đa thức O(n²)"],
    ans: 1,
    explain: "Slide 21 Ch.4: Cả hai thuật toán đều dừng sau hữu hạn bước nhưng chi phí có thể tăng theo hàm mũ — là bài toán co-NP-đầy đủ."
  },
  {
    id: "q57", ch: "ch5",
    q: "Loại tri thức nào là 'những thông tin về sự kiện, hiện tượng mà không đưa ra cấu trúc bên trong và không phụ thuộc vào không gian và thời gian'?",
    options: ["Tri thức thủ tục", "Tri thức mô tả", "Tri thức điều khiển", "Tri thức định lượng"],
    ans: 1,
    explain: "Slide 6 Ch.5: Tri thức mô tả đưa thông tin sự kiện/hiện tượng không nêu cấu trúc sử dụng bên trong và không phụ thuộc không gian – thời gian."
  },
  {
    id: "q58", ch: "ch5",
    q: "Với độ chắc chắn CF(h, e) = MB(h, e) − MD(h, e) của Chương 5, phát biểu nào sau đây đúng?",
    options: ["CF luôn nằm trong [0; 1]", "CF nằm trong [−1; 1], và MB, MD của cùng 1 giả thuyết được phép đồng thời > 0", "Nếu MB > 0 thì bắt buộc MD = 0", "CF luôn bằng 1 − MB"],
    ans: 1,
    explain: "Slide 8 & Bài tập Ch.5: MB, MD ∈ [0; 1] độc lập nên cùng một giả thuyết h có thể có cả bằng chứng ủng hộ (MB>0) và phản bác (MD>0), cho CF ∈ [−1; 1]."
  },
  {
    id: "q59", ch: "ch5",
    q: "Trong thuật toán Suy diễn tiến (`SUY_DIEN_TIEN`), nếu chọn được luật `r` mà sự kiện vế phải `right(r)` ĐÃ có sẵn trong tập `T`, bước tiếp theo phải làm gì?",
    options: ["Giữ nguyên `r` trong `R` để dùng lại sau", "Vẫn loại bỏ `r` khỏi `R` (`R := R \\ {r}`) rồi tính lại tập luật khả hợp `S`", "Báo lỗi không thành công", "Chuyển sang Suy diễn lùi ngay"],
    ans: 1,
    explain: "Slide 19 & Bài tập Ch.5: Mỗi luật `r` sau khi chọn ở `r := get(S)` đều bị loại khỏi `R` (`R := R \\ {r}`) bất kể `right(r)` đã có trong `T` hay chưa."
  },
  {
    id: "q60", ch: "ch5",
    q: "Nếu áp dụng nguyên xi thủ tục `SUY_DIEN_LUI` ở Slide 25 Ch.5 khi có luật phụ thuộc vòng (vd `A∧C∧H→B` và `B∧H→A`), điều gì xảy ra?",
    options: ["Tự động dừng sau 2 bước", "Bị lặp vô hạn do thiếu danh sách đánh dấu các sự kiện đang xét", "Tự động chuyển sang Suy diễn tiến", "Trả về cây nghiệm ngắn nhất"],
    ans: 1,
    explain: "Slide 26 Ch.5: Điểm sửa thứ 2 trong 4 lỗi thủ tục đệ quy giáo trình là phải lưu đánh dấu 'đang xét' để cắt vòng lặp khi luật phụ thuộc vòng."
  },
  {
    id: "q61", ch: "ch6",
    q: "Trong phân hoạch 3 tập dữ liệu ở Slide 24 Ch.6, 'Tập kiểm tra' (Validation set) và `k-fold cross-validation` thường dùng thế nào?",
    options: ["Tập kiểm tra dùng đánh giá cuối cùng; k thường bằng 1", "Tập kiểm tra (Validation) dùng tối ưu hóa các tham số mô hình; k-fold thường chọn k = 5 hoặc 10", "k-fold chỉ dùng cho học không giám sát", "Tập đánh giá (Test) dùng để huấn luyện trọng số"],
    ans: 1,
    explain: "Slide 24 & 31 Ch.6: Training → huấn luyện; Validation ('Tập kiểm tra') → tối ưu tham số; Test ('Tập đánh giá') → thử nghiệm; k-fold thường k = 5 hoặc 10."
  },
  {
    id: "q62", ch: "ch6",
    q: "Trong 3 cổng lôgíc mô phỏng bằng hàm bước (Slide 40 Ch.6), bộ trọng số và ngưỡng nào tương ứng đúng với cổng VÀ, HOẶC, KHÔNG?",
    options: ["VÀ: θ=0,5; HOẶC: θ=1,5; KHÔNG: θ=0,5, w=1", "VÀ: θ=1,5 (w₁=w₂=1); HOẶC: θ=0,5 (w₁=w₂=1); KHÔNG: θ=−0,5 (w=−1)", "Cả ba cổng đều có θ = 0", "Perceptron không mô phỏng được cổng VÀ và HOẶC"],
    ans: 1,
    explain: "Slide 40 Ch.6: Cổng VÀ cần s₁+s₂ ≥ 1,5; cổng HOẶC cần s₁+s₂ ≥ 0,5; cổng KHÔNG cần −s ≥ −0,5 (tức s ≤ 0,5)."
  },
  {
    id: "q63", ch: "ch6",
    q: "Về khả năng biểu diễn của Mạng nơ-ron nhiều lớp (MLP) ở Slide 65 Ch.6, khẳng định nào chính xác nhất?",
    options: ["1 lớp ẩn chỉ giải được hàm tuyến tính", "1 lớp ẩn xấp xỉ được hàm liên tục bất kỳ; 2 lớp ẩn xấp xỉ được hàm bất kỳ nhưng số nơ-ron tăng mũ theo đầu vào", "Phải có ít nhất 3 lớp ẩn mới giải được XOR", "2 lớp ẩn luôn giảm số nơ-ron xuống tuyến tính"],
    ans: 1,
    explain: "Slide 65 Ch.6: MLP 1 lớp ẩn xấp xỉ mọi hàm liên tục; 2 lớp ẩn xấp xỉ mọi hàm bất kỳ với chi phí số nơ-ron ẩn tăng theo hàm mũ theo số đầu vào."
  },
  {
    id: "q64", ch: "ch6",
    q: "Tại mọi phần tử x ∈ U, thứ tự bất đẳng thức nào LUÔN ĐÚNG giữa Tích đại số (A∘B), Giao (A∩B), Hợp (A∪B) và Tổng đại số (A+B)?",
    options: ["μ_(A+B) ≤ μ_(A∪B) ≤ μ_(A∩B) ≤ μ_(A∘B)", "μ_(A∘B) ≤ μ_(A∩B) ≤ μ_(A∪B) ≤ μ_(A+B)", "μ_(A∩B) ≤ μ_(A∘B) ≤ μ_(A+B) ≤ μ_(A∪B)", "μ_(A∪B) ≤ μ_(A+B) ≤ μ_(A∘B) ≤ μ_(A∩B)"],
    ans: 1,
    explain: "Bài tập Ch.6 Bài 8: Do μ_A, μ_B ∈ [0; 1] nên tích μ_A·μ_B ≤ min(μ_A, μ_B) ≤ max(μ_A, μ_B) ≤ μ_A + μ_B − μ_A·μ_B."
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
