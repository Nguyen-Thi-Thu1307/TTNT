/* ============================================================================
 * MODULE ÂM THANH PHẢN HỒI, ĐÁNH DẤU ĐÃ NHỚ/CHƯA NHỚ, LỘ TRÌNH & THỜI GIAN BIỂU
 * ============================================================================ */

const STUDY_HUB_STORAGE_KEY = "ttnt_study_hub_v1";

function getDefaultExamDateStr(daysAhead = 7) {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getDefaultTimetable() {
  return [
    { id: "tt1", day: "Thứ 2", time: "20:00", topic: "Ch.1–2: Tổng quan TTNT, Tác tử & PEAS (30 phút)", done: false },
    { id: "tt2", day: "Thứ 3", time: "20:00", topic: "Ch.3: BFS, DFS, A*, Nhánh–Cận & VÀ/HOẶC (45 phút)", done: false },
    { id: "tt3", day: "Thứ 4", time: "20:00", topic: "Ch.4: Dạng chuẩn Horn, Wong.H & Robinson (45 phút)", done: false },
    { id: "tt4", day: "Thứ 5", time: "20:00", topic: "Ch.5: CF, O-A-V & Máy tính Suy diễn tiến/lùi (45 phút)", done: false },
    { id: "tt5", day: "Thứ 6", time: "20:00", topic: "Ch.6: HopField, MLP, Precision/Recall & Tập mờ (45 phút)", done: false },
    { id: "tt6", day: "Thứ 7", time: "09:00", topic: "Ôn lại tất cả Flashcard & câu hỏi 'Chưa nhớ'", done: false },
    { id: "tt7", day: "Chủ nhật", time: "20:00", topic: "Thi thử Đề 40 câu / 60 phút & xem lại 3 Bẫy thi", done: false }
  ];
}

function loadStudyStore() {
  const fallback = {
    fcStatus: {},       // { [fcId]: "mastered" | "review" }
    quizStatus: {},     // { [qId]: "mastered" | "review" }
    wrongIds: {},       // { [qId]: true }
    sfxEnabled: true,
    autoShuffle: true,
    planner: {
      configured: false,
      examCompleted: false,
      examDate: getDefaultExamDateStr(7),
      dailyMinutes: 45,
      reminderTime: "20:00",
      reminderEnabled: true,
      lastNotifiedDate: "",
      roadmapDone: {},
      timetable: getDefaultTimetable()
    }
  };
  try {
    const raw = localStorage.getItem(STUDY_HUB_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return {
      fcStatus: parsed.fcStatus || {},
      quizStatus: parsed.quizStatus || {},
      wrongIds: parsed.wrongIds || {},
      sfxEnabled: parsed.sfxEnabled !== undefined ? Boolean(parsed.sfxEnabled) : true,
      autoShuffle: parsed.autoShuffle !== undefined ? Boolean(parsed.autoShuffle) : true,
      planner: {
        configured: Boolean(parsed.planner?.configured),
        examCompleted: Boolean(parsed.planner?.examCompleted),
        examDate: parsed.planner?.examDate || fallback.planner.examDate,
        dailyMinutes: Number(parsed.planner?.dailyMinutes) || 45,
        reminderTime: parsed.planner?.reminderTime || "20:00",
        reminderEnabled: parsed.planner?.reminderEnabled !== undefined ? Boolean(parsed.planner.reminderEnabled) : true,
        lastNotifiedDate: parsed.planner?.lastNotifiedDate || "",
        roadmapDone: parsed.planner?.roadmapDone || {},
        timetable: Array.isArray(parsed.planner?.timetable) && parsed.planner.timetable.length
          ? parsed.planner.timetable
          : getDefaultTimetable()
      }
    };
  } catch (_) {
    return fallback;
  }
}

function saveStudyStore(store) {
  try {
    localStorage.setItem(STUDY_HUB_STORAGE_KEY, JSON.stringify(store));
  } catch (_) {}
}

/* --------------------------------------------------------------------------
 * 1. ÂM THANH PHẢN HỒI WEB AUDIO (CHÚC MỪNG / KHÍCH LỆ KHI ĐÚNG - SAI)
 * -------------------------------------------------------------------------- */
let feedbackAudioCtx = null;

function getFeedbackAudioCtx() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!feedbackAudioCtx) feedbackAudioCtx = new AudioCtx();
  if (feedbackAudioCtx.state === "suspended") {
    feedbackAudioCtx.resume().catch(() => {});
  }
  return feedbackAudioCtx;
}

function playFeedbackTone(ctx, freq, startOffset, duration, type = "triangle", gainPeak = 0.14) {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.03);
}

function playFeedbackSfx(kind = "correct") {
  const store = loadStudyStore();
  if (!store.sfxEnabled) return;
  try {
    const ctx = getFeedbackAudioCtx();
    if (!ctx) return;

    if (kind === "fast") {
      // Nhạc chuông Vua tốc độ: lấp lánh nhanh
      [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) => {
        playFeedbackTone(ctx, f, i * 0.065, 0.22, "triangle", 0.15);
      });
    } else if (kind === "streak") {
      // Chuỗi thắng liên tiếp
      [392.0, 523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        playFeedbackTone(ctx, f, i * 0.08, 0.26, "triangle", 0.15);
      });
    } else if (kind === "correct") {
      // Chúc mừng đúng câu
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
        playFeedbackTone(ctx, f, i * 0.085, 0.24, "sine", 0.14);
      });
    } else if (kind === "wrong") {
      // Tiếng buồn nhẹ khích lệ (không chói tai)
      [349.23, 311.13, 261.63].forEach((f, i) => {
        playFeedbackTone(ctx, f, i * 0.13, 0.28, "sine", 0.12);
      });
    } else if (kind === "flip") {
      // Tiếng lật thẻ Flashcard gọn tai
      playFeedbackTone(ctx, 370.0, 0, 0.065, "triangle", 0.09);
      playFeedbackTone(ctx, 587.33, 0.038, 0.085, "sine", 0.11);
    } else if (kind === "finish_good") {
      [523.25, 659.25, 783.99, 659.25, 783.99, 1046.5].forEach((f, i) => {
        playFeedbackTone(ctx, f, i * 0.095, 0.3, "triangle", 0.16);
      });
    } else if (kind === "finish_try") {
      [293.66, 349.23, 440.0, 523.25].forEach((f, i) => {
        playFeedbackTone(ctx, f, i * 0.12, 0.3, "sine", 0.12);
      });
    }
  } catch (_) {}
}

let fireworkParticles = [];
let fireworkRafId = null;

function launchQuizFireworks(burstCount = 2) {
  const canvas = document.getElementById("quizFxCanvas");
  if (!canvas || typeof canvas.getContext !== "function") return;
  const ctx = canvas.getContext("2d");
  const w = (canvas.width = window.innerWidth);
  const h = (canvas.height = window.innerHeight);
  const palette = ["#ef4444", "#f59e0b", "#22c55e", "#38bdf8", "#a855f7", "#fde047", "#ec4899"];

  for (let b = 0; b < burstCount; b++) {
    const cx = w * (0.22 + Math.random() * 0.56);
    const cy = h * (0.18 + Math.random() * 0.34);
    const count = 34;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
      const speed = 2.4 + Math.random() * 4.8;
      fireworkParticles.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        r: 2.2 + Math.random() * 2.4,
        color: palette[(i + b) % palette.length],
        alpha: 1,
        decay: 0.014 + Math.random() * 0.012
      });
    }
  }

  if (fireworkRafId) return;
  function step() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    fireworkParticles = fireworkParticles.filter(p => p.alpha > 0.03);
    for (const p of fireworkParticles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.11;
      p.vx *= 0.985;
      p.alpha -= p.decay;
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.restore();
    }
    if (fireworkParticles.length > 0) {
      fireworkRafId = requestAnimationFrame(step);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      fireworkRafId = null;
    }
  }
  fireworkRafId = requestAnimationFrame(step);
}

function getMotivationalFeedback(isCorrect, elapsedSec = 8, streak = 1) {
  if (isCorrect) {
    if (elapsedSec > 0 && elapsedSec <= 4.5) {
      const fastMsgs = [
        "⚡ Vua tốc độ! Phản xạ cực nhanh và chuẩn xác!",
        "🚀 Thần tốc! Trả lời trong chớp mắt mà vẫn đúng!"
      ];
      return {
        sfxType: "fast",
        faceEmoji: "🤩",
        badge: "⚡ Vua tốc độ",
        title: fastMsgs[Math.floor(Math.random() * fastMsgs.length)]
      };
    }
    if (streak >= 3) {
      return {
        sfxType: "streak",
        faceEmoji: "🥳",
        badge: `🔥 Chuỗi ${streak} câu đúng`,
        title: `🔥 Làm tốt lắm! Chuỗi ${streak} câu đúng liên tiếp — giữ vững phong độ!`
      };
    }
    const okMsgs = [
      "🎉 Làm tốt lắm! Kiến thức rất chắc!",
      "👏 Chính xác tuyệt đối! Tiếp tục phát huy nhé!",
      "✨ Tuyệt vời! Bạn đã nắm vững phần này!"
    ];
    return {
      sfxType: "correct",
      faceEmoji: "😄",
      badge: "🎉 Chính xác",
      title: okMsgs[Math.floor(Math.random() * okMsgs.length)]
    };
  }

  const sadFaces = ["😢", "🥺", "😭", "😔"];
  const wrongMsgs = [
    "😢 Tiếc quá, cố gắng lên nhé! Xem giải thích ngay bên dưới.",
    "🥺 Sai một chút thôi, tiếp tục nào — bạn sắp nhớ rồi!",
    "😔 Đừng nản nhé, vấp câu này giúp tránh bẫy phòng thi!",
    "😭 Cố gắng nhé! Đánh dấu 'Chưa nhớ' để hệ thống nhắc ôn lại."
  ];
  const pick = Math.floor(Math.random() * wrongMsgs.length);
  return {
    sfxType: "wrong",
    faceEmoji: sadFaces[pick],
    badge: "💪 Cố gắng nhé",
    title: wrongMsgs[pick]
  };
}

/* --------------------------------------------------------------------------
 * 2. PHÂN TÍCH LỖ HỔNG KIẾN THỨC & GỢI Ý LỘ TRÌNH ÔN THI
 * -------------------------------------------------------------------------- */
function getDaysUntilExam(examDateStr) {
  if (!examDateStr) return 7;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const parts = examDateStr.split("-").map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return 7;
  const target = new Date(parts[0], parts[1] - 1, parts[2]);
  return Math.round((target - today) / (1000 * 60 * 60 * 24));
}

function analyzeChapterGaps() {
  const store = loadStudyStore();
  const quizProg = typeof loadQuizProgress === "function"
    ? loadQuizProgress()
    : { correctIds: {}, bestExam: null };

  return TREE_CHAPTERS.map(ch => {
    const chQuestions = QUIZ_BANK.filter(q => q.ch === ch.id);
    const chCards = FLASHCARDS.filter(c => c.tierCh === ch.id);

    const qCorrect = chQuestions.filter(q => quizProg.correctIds[q.id] === true).length;
    const qWrong = chQuestions.filter(q => store.wrongIds[q.id] === true && !quizProg.correctIds[q.id]).length;
    const qReview = chQuestions.filter(q => store.quizStatus[q.id] === "review").length;

    const fcMastered = chCards.filter(c => store.fcStatus[c.fcId] === "mastered").length;
    const fcReview = chCards.filter(c => store.fcStatus[c.fcId] === "review").length;

    const qPct = chQuestions.length ? (qCorrect / chQuestions.length) * 100 : 0;
    const fcPct = chCards.length ? (fcMastered / chCards.length) * 100 : 0;
    const masteryPct = Math.round(qPct * 0.65 + fcPct * 0.35);

    const needReviewCount = qWrong + qReview + fcReview;
    // Điểm ưu tiên cần bổ sung (càng cao càng cần học trước)
    const priorityScore = (100 - masteryPct) + needReviewCount * 8;

    let statusLabel = "Cần học bổ sung";
    let statusClass = "gap-high";
    if (masteryPct >= 75 && needReviewCount === 0) {
      statusLabel = "Đã vững";
      statusClass = "gap-ok";
    } else if (masteryPct >= 40) {
      statusLabel = "Cần củng cố";
      statusClass = "gap-mid";
    }

    const focusTopics = ch.ornaments.map(o => o.label).slice(0, 3);
    const calcHint = ch.id === "ch5"
      ? "Nên thực hành thêm bảng Suy diễn tiến & lùi trên Máy tính AI."
      : ch.id === "ch6"
        ? "Nên bấm chạy thử HopField, MLP (δ) và Tập mờ α trên Máy tính AI."
        : ch.id === "ch4"
          ? "Chú ý bảng biến đổi Vương Hạo (Wong.H) và hợp giải Robinson."
          : ch.id === "ch3"
            ? "Phân biệt rõ thứ tự Queue (BFS), Stack (DFS), A* và Nhánh–Cận."
            : ch.id === "ch2"
              ? "Nhớ đủ 4 thành phần PEAS và 5 loại tác tử từ đơn giản → học."
              : "Ôn kỹ mốc 1956 Dartmouth, 4 cách tiếp cận TTNT & RAG.";

    return {
      ch,
      qTotal: chQuestions.length,
      qCorrect,
      qWrong,
      qReview,
      fcTotal: chCards.length,
      fcMastered,
      fcReview,
      needReviewCount,
      masteryPct,
      priorityScore,
      statusLabel,
      statusClass,
      focusTopics,
      calcHint
    };
  });
}

function generateAdaptiveRoadmap(daysLeft, dailyMinutes, gaps) {
  const sortedWeak = [...gaps].sort((a, b) => b.priorityScore - a.priorityScore);
  const weakReviewTotal = gaps.reduce((s, g) => s + g.needReviewCount, 0);
  const steps = [];

  if (daysLeft <= 0) {
    steps.push({
      key: "rush_today",
      dayLabel: "Hôm nay (Sát giờ thi)",
      title: `Tổng rà soát ${weakReviewTotal > 0 ? weakReviewTotal + " mục chưa nhớ" : "3 Bẫy thi & câu trọng tâm"}`,
      detail: `Ưu tiên xem nhanh ${sortedWeak[0].ch.shortNav} và ${sortedWeak[1].ch.shortNav}, đọc 3 hộp quà Bẫy thi ở gốc cây và làm 1 lượt Flashcard nhanh (${dailyMinutes} phút).`,
      actionType: weakReviewTotal > 0 ? "review" : "quiz_ch",
      actionParam: sortedWeak[0].ch.id,
      actionLabel: weakReviewTotal > 0 ? "🔁 Ôn câu sai & chưa nhớ" : `📝 Ôn nhanh ${sortedWeak[0].ch.shortNav}`
    });
    return {
      phaseTitle: "⚡ Lộ trình Ngày Thi — Rà soát gọn & Giữ phong độ",
      summary: "Không nhồi nhét kiến thức mới quá nặng; tập trung vào câu 'Chưa nhớ', công thức cốt lõi và tránh các bẫy mất điểm.",
      steps
    };
  }

  if (daysLeft <= 2) {
    const top1 = sortedWeak[0], top2 = sortedWeak[1], top3 = sortedWeak[2];
    steps.push({
      key: "sprint_1",
      dayLabel: "Ngày 1 (Nước rút)",
      title: `Bù gấp 2 chương yếu nhất: ${top1.ch.shortNav} & ${top2.ch.shortNav}`,
      detail: `Dành ${dailyMinutes} phút luyện trắc nghiệm ${top1.ch.shortNav} (${top1.qCorrect}/${top1.qTotal} câu) và ${top2.ch.shortNav}. ${top1.calcHint}`,
      actionType: "quiz_ch",
      actionParam: top1.ch.id,
      actionLabel: `📝 Luyện ngay ${top1.ch.shortNav}`
    });
    steps.push({
      key: "sprint_2",
      dayLabel: daysLeft === 2 ? "Ngày 2 (Trước thi)" : "Buổi tối (Tổng duyệt)",
      title: `Chốt ${top3.ch.shortNav}, ôn thẻ Chưa nhớ & Đề 40 câu`,
      detail: `Làm 1 Đề thi thử 40 câu / 60 phút để làm quen áp lực thời gian, sau đó quét hết thẻ Flashcard 'Chưa nhớ'.`,
      actionType: "exam40",
      actionParam: "",
      actionLabel: "🚀 Thi thử 40 câu (60p)"
    });
    return {
      phaseTitle: `🔥 Lộ trình Nước Rút (${daysLeft} ngày còn lại • ${dailyMinutes} phút/ngày)`,
      summary: `Thời gian gấp! Tập trung tối đa vào ${top1.ch.shortNav} (${top1.masteryPct}%), ${top2.ch.shortNav} (${top2.masteryPct}%) và luyện đề bấm giờ.`,
      steps
    };
  }

  if (daysLeft <= 6) {
    const usableDays = daysLeft;
    // Phân bổ các chương yếu lên trước
    for (let d = 0; d < usableDays - 1; d++) {
      const g = sortedWeak[d % sortedWeak.length];
      steps.push({
        key: `mid_${d + 1}`,
        dayLabel: `Ngày ${d + 1}`,
        title: `Chuyên sâu ${g.ch.shortNav} (Hiện đạt ${g.masteryPct}%)`,
        detail: `Ôn ${g.focusTopics.join(", ")}. Làm trọn bộ ${g.qTotal} câu trắc nghiệm + lật ${g.fcTotal} Flashcard (${dailyMinutes} phút). ${g.calcHint}`,
        actionType: "quiz_ch",
        actionParam: g.ch.id,
        actionLabel: `📝 Luyện ${g.ch.shortNav}`
      });
    }
    steps.push({
      key: "mid_final",
      dayLabel: `Ngày ${usableDays} (Tổng hợp)`,
      title: "Thi thử 40 câu & Xử lý sạch câu Chưa nhớ",
      detail: `Bấm giờ làm Đề 40 câu / 60 phút, kiểm tra lại các câu sai/chưa nhớ và thực hành nhanh Máy tính HopField / Suy diễn.`,
      actionType: "exam40",
      actionParam: "",
      actionLabel: "🚀 Làm đề 40 câu"
    });
    return {
      phaseTitle: `🚀 Lộ trình Tăng Tốc (${daysLeft} ngày • ${dailyMinutes} phút/ngày)`,
      summary: `Ưu tiên xử lý 3 chương điểm thấp trước (${sortedWeak.slice(0, 3).map(g => g.ch.shortNav).join(", ")}), sau đó luyện đề tổng hợp.`,
      steps
    };
  }

  // >= 7 ngày: lộ trình chuẩn bài bản 7 bước
  sortedWeak.forEach((g, idx) => {
    steps.push({
      key: `std_${g.ch.id}`,
      dayLabel: `Ngày ${idx + 1}`,
      title: `Làm chủ ${g.ch.shortNav} (${g.qTotal} câu + ${g.fcTotal} thẻ)`,
      detail: `Trọng tâm: ${g.focusTopics.join(" • ")}. ${g.calcHint} Dành ${dailyMinutes} phút và đánh dấu 'Đã nhớ / Chưa nhớ'.`,
      actionType: g.ch.id === "ch5" || g.ch.id === "ch6" ? "calc" : "quiz_ch",
      actionParam: g.ch.id,
      actionLabel: g.ch.id === "ch5" || g.ch.id === "ch6" ? "🧮 Luyện Máy tính AI" : `📝 Luyện ${g.ch.shortNav}`
    });
  });
  steps.push({
    key: "std_review",
    dayLabel: `Ngày ${Math.min(daysLeft, 7)}+`,
    title: "Tổng ôn thẻ Chưa nhớ & Thi thử 40 câu / 60 phút",
    detail: `Duy trì ${dailyMinutes} phút/ngày quét hết Flashcard chưa nhớ, rà 3 Bẫy thi và chinh phục trên 8.5/10 ở Đề thi thử 40 câu.`,
    actionType: "exam40",
    actionParam: "",
    actionLabel: "🚀 Thi thử 40 câu"
  });

  return {
    phaseTitle: `🌿 Lộ trình Tiêu Chuẩn (${daysLeft} ngày • ${dailyMinutes} phút/ngày)`,
    summary: `Quỹ thời gian lý tưởng để học chắc cả lý thuyết lẫn tính tay! Bắt đầu từ chương còn yếu (${sortedWeak[0].ch.shortNav}) và xoay vòng ôn lại.`,
    steps
  };
}

/* --------------------------------------------------------------------------
 * 3. GIAO DIỆN MODAL LỘ TRÌNH, THỜI GIAN BIỂU & THÔNG BÁO NHẮC ÔN
 * -------------------------------------------------------------------------- */
function openPlannerModal() {
  const modal = document.getElementById("plannerModal");
  if (!modal) return;
  renderPlannerModal();
  modal.classList.add("open");
}

function closePlannerModal() {
  const modal = document.getElementById("plannerModal");
  if (modal) modal.classList.remove("open");
}

function escapeHtmlSafe(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function runPlannerAction(actionType, actionParam) {
  closePlannerModal();
  if (actionType === "quiz_ch" && typeof openQuizModal === "function") {
    openQuizModal(actionParam);
  } else if (actionType === "exam40" && typeof openQuizModal === "function") {
    openQuizModal();
    setTimeout(() => {
      if (typeof startFullExam40 === "function") startFullExam40();
    }, 30);
  } else if (actionType === "review" && typeof startReviewPractice === "function") {
    if (typeof openQuizModal === "function") openQuizModal();
    setTimeout(() => startReviewPractice(), 30);
  } else if (actionType === "calc" && typeof openCalcModal === "function") {
    openCalcModal(actionParam === "ch5" ? "chaining" : "hopfield");
  } else if (actionType === "fc_review" && typeof openFlashcardByFilter === "function") {
    openFlashcardByFilter("NEED_REVIEW");
  }
}

function renderPlannerModal() {
  const body = document.getElementById("plannerModalBody");
  if (!body) return;

  const store = loadStudyStore();
  const p = store.planner;
  const daysLeft = getDaysUntilExam(p.examDate);
  const gaps = analyzeChapterGaps();
  const sortedWeak = [...gaps].sort((a, b) => b.priorityScore - a.priorityScore);
  const roadmap = generateAdaptiveRoadmap(daysLeft, p.dailyMinutes, gaps);

  const totalFcMastered = gaps.reduce((s, g) => s + g.fcMastered, 0);
  const totalFcReview = gaps.reduce((s, g) => s + g.fcReview, 0);
  const totalQCorrect = gaps.reduce((s, g) => s + g.qCorrect, 0);
  const totalQAll = gaps.reduce((s, g) => s + g.qTotal, 0);
  const totalReviewNeed = gaps.reduce((s, g) => s + g.needReviewCount, 0);

  const notifState = typeof Notification !== "undefined" ? Notification.permission : "unsupported";

  const gapCardsHtml = sortedWeak.map(g => `
    <div class="gap-card ${g.statusClass}">
      <div class="gap-card-head">
        <strong>Tầng ${g.ch.tier} • ${g.ch.shortNav}</strong>
        <span class="gap-pill ${g.statusClass}">${g.statusLabel} (${g.masteryPct}%)</span>
      </div>
      <div class="gap-stats">
        <span>📝 Quiz đúng: <b>${g.qCorrect}/${g.qTotal}</b></span>
        <span>⭐ Đã nhớ thẻ: <b>${g.fcMastered}/${g.fcTotal}</b></span>
        ${g.needReviewCount > 0 ? `<span class="gap-warn">🔁 Cần xem lại: <b>${g.needReviewCount}</b></span>` : ""}
      </div>
      <div class="gap-missing">
        <strong>Kiến thức cần bổ sung:</strong> ${g.focusTopics.join(" • ")}. <em>${g.calcHint}</em>
      </div>
      <div class="gap-actions">
        <button class="btn btn-mindmap planner-act-btn" data-type="quiz_ch" data-param="${g.ch.id}" type="button">📝 Luyện chương</button>
        ${g.ch.id === "ch5" || g.ch.id === "ch6"
          ? `<button class="btn btn-calc planner-act-btn" data-type="calc" data-param="${g.ch.id}" type="button">🧮 Thực hành tính</button>`
          : ""}
      </div>
    </div>
  `).join("");

  const roadmapHtml = roadmap.steps.map(step => {
    const isDone = Boolean(p.roadmapDone[step.key]);
    return `
      <div class="roadmap-step ${isDone ? "done" : ""}">
        <label class="roadmap-check">
          <input type="checkbox" class="rm-done-cb" data-key="${step.key}" ${isDone ? "checked" : ""} />
          <span>${step.dayLabel}</span>
        </label>
        <div class="roadmap-content">
          <h4>${step.title}</h4>
          <p>${step.detail}</p>
        </div>
        <button class="btn btn-star planner-act-btn" data-type="${step.actionType}" data-param="${step.actionParam}" type="button">
          ${step.actionLabel}
        </button>
      </div>
    `;
  }).join("");

  const timetableHtml = p.timetable.map(slot => `
    <div class="tt-row ${slot.done ? "done" : ""}">
      <label class="tt-check">
        <input type="checkbox" class="tt-done-cb" data-id="${slot.id}" ${slot.done ? "checked" : ""} />
        <span class="tt-day">${escapeHtmlSafe(slot.day)}</span>
        <span class="tt-time">⏰ ${escapeHtmlSafe(slot.time)}</span>
      </label>
      <span class="tt-topic">${escapeHtmlSafe(slot.topic)}</span>
      <button class="tt-del-btn" data-id="${slot.id}" type="button" title="Xóa lịch">✕</button>
    </div>
  `).join("");

  const isExamFinished = p.examCompleted || (p.configured && daysLeft < 0);

  const daysText = !p.configured
    ? "Chưa thiết lập (đang xem mẫu 7 ngày)"
    : isExamFinished
      ? `🎓 <strong>Đã thi xong</strong> (${p.examDate}) — Đã tắt nhắc lịch`
      : daysLeft > 0
        ? `Còn <strong>${daysLeft} ngày</strong> tới ngày thi (${p.examDate})`
        : "<strong>Hôm nay là ngày thi dự kiến!</strong>";

  const onboardingNoteHtml = !p.configured
    ? `<div class="planner-welcome-note">👋 Bạn chưa thiết lập kế hoạch cá nhân — hãy chọn <strong>Ngày thi dự kiến</strong>, <strong>Thời lượng học/ngày</strong> bên dưới rồi bấm <strong>Lưu &amp; Cập nhật lộ trình</strong> để bật nhắc nhở và đếm ngược chuẩn xác!</div>`
    : isExamFinished
      ? `<div class="planner-welcome-note">🎓 <strong>Chúc mừng bạn đã thi xong!</strong> Hệ thống đã tự động tắt toàn bộ thông báo nhắc lịch. Nếu bạn có kỳ thi mới, hãy chọn ngày thi mới bên dưới rồi bấm <strong>Lưu &amp; Cập nhật lộ trình</strong>.</div>`
      : "";

  body.innerHTML = `
    ${onboardingNoteHtml}
    <div class="planner-summary-grid">
      <div class="planner-stat-box">
        <span>⏳ Đếm ngược ngày thi</span>
        <div>${daysText}</div>
      </div>
      <div class="planner-stat-box">
        <span>📝 Ngân hàng ${totalQAll} câu</span>
        <div><strong>${totalQCorrect}/${totalQAll}</strong> câu đã chinh phục</div>
      </div>
      <div class="planner-stat-box">
        <span>⭐ Flashcard (${FLASHCARDS.length} thẻ)</span>
        <div><strong>${totalFcMastered}</strong> đã nhớ • <strong style="color:#dc2626;">${totalFcReview}</strong> chưa nhớ</div>
      </div>
      <div class="planner-stat-box">
        <span>🔁 Cần ôn lại ngay</span>
        <div><strong>${totalReviewNeed}</strong> mục (câu sai &amp; chưa nhớ)</div>
      </div>
    </div>

    <div class="planner-config-card">
      <h3>⚙️ Cài đặt Kế hoạch &amp; Nhắc nhở Ôn tập</h3>
      <div class="planner-form-grid">
        <label>
          Ngày thi dự kiến
          <input id="plExamDate" type="date" value="${escapeHtmlSafe(p.examDate)}" />
        </label>
        <label>
          Thời lượng học / ngày
          <select id="plDailyMinutes">
            <option value="30" ${p.dailyMinutes === 30 ? "selected" : ""}>30 phút / ngày</option>
            <option value="45" ${p.dailyMinutes === 45 ? "selected" : ""}>45 phút / ngày</option>
            <option value="60" ${p.dailyMinutes === 60 ? "selected" : ""}>60 phút / ngày</option>
            <option value="90" ${p.dailyMinutes === 90 ? "selected" : ""}>90 phút / ngày</option>
          </select>
        </label>
        <label>
          Giờ nhắc ôn tập
          <input id="plReminderTime" type="time" value="${escapeHtmlSafe(p.reminderTime)}" />
        </label>
        <label class="pl-toggle-wrap">
          <span>Nhắc ôn tập hàng ngày</span>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap; margin-top:4px;">
            <input id="plReminderEnabled" type="checkbox" ${p.reminderEnabled ? "checked" : ""} />
            <span style="font-weight:500;">Hiện banner nhắc trên web</span>
            ${notifState !== "unsupported" && notifState !== "granted"
              ? `<button class="btn" id="reqBrowserNotifBtn" type="button" style="padding:4px 9px; font-size:0.74rem;">🔔 Bật thông báo trình duyệt</button>`
              : notifState === "granted"
                ? `<span class="notif-ok-tag">✔ Đã cấp quyền thông báo</span>`
                : ""}
          </div>
        </label>
      </div>
      <div style="margin-top:10px; display:flex; gap:8px; flex-wrap:wrap;">
        <button class="btn btn-quiz" id="savePlannerCfgBtn" type="button">💾 Lưu &amp; Cập nhật lộ trình</button>
        ${p.configured && !isExamFinished
          ? `<button class="btn" id="markExamDoneBtn" type="button">🎓 Đã thi xong (Tắt nhắc)</button>`
          : ""}
        ${totalFcReview > 0
          ? `<button class="btn btn-star planner-act-btn" data-type="fc_review" data-param="" type="button">⭐ Ôn ${totalFcReview} Flashcard chưa nhớ</button>`
          : ""}
        ${totalReviewNeed > 0
          ? `<button class="btn btn-play-music planner-act-btn" data-type="review" data-param="" type="button">🔁 Luyện lại câu sai &amp; chưa nhớ</button>`
          : ""}
      </div>
    </div>

    <div class="planner-section">
      <h3>🧭 ${roadmap.phaseTitle}</h3>
      <p class="planner-sub">${roadmap.summary}</p>
      <div class="roadmap-list">${roadmapHtml}</div>
    </div>

    <div class="planner-section">
      <h3>🎯 Cần Bổ Sung Kiến Thức Gì? (Xếp từ yếu nhất → vững nhất)</h3>
      <p class="planner-sub">Hệ thống tự động phân tích điểm câu hỏi đã đúng, câu sai và số thẻ bạn đánh dấu "Chưa nhớ" theo từng chương.</p>
      <div class="gap-grid">${gapCardsHtml}</div>
    </div>

    <div class="planner-section">
      <div class="tt-header-row">
        <div>
          <h3>🗓️ Thời Gian Biểu Ôn Tập Cá Nhân</h3>
          <p class="planner-sub">Tick hoàn thành từng buổi học hoặc tự thêm khung giờ ôn phù hợp lịch học của bạn.</p>
        </div>
        <button class="btn" id="resetTimetableBtn" type="button" style="font-size:0.75rem;">↺ Khôi phục mẫu</button>
      </div>
      <div class="tt-add-bar">
        <select id="ttAddDay">
          <option>Thứ 2</option><option>Thứ 3</option><option>Thứ 4</option>
          <option>Thứ 5</option><option>Thứ 6</option><option>Thứ 7</option><option>Chủ nhật</option>
        </select>
        <input id="ttAddTime" type="time" value="20:00" />
        <input id="ttAddTopic" type="text" placeholder="Nội dung ôn tập (vd: Giải 3 bài HopField & Ch.4)..." />
        <button class="btn btn-mindmap" id="ttAddBtn" type="button">+ Thêm lịch</button>
      </div>
      <div class="tt-list">${timetableHtml}</div>
    </div>
  `;

  document.getElementById("savePlannerCfgBtn").addEventListener("click", () => {
    const s = loadStudyStore();
    const newDate = document.getElementById("plExamDate").value || getDefaultExamDateStr(7);
    s.planner.configured = true;
    s.planner.examDate = newDate;
    s.planner.examCompleted = getDaysUntilExam(newDate) < 0;
    s.planner.dailyMinutes = Number(document.getElementById("plDailyMinutes").value) || 45;
    s.planner.reminderTime = document.getElementById("plReminderTime").value || "20:00";
    s.planner.reminderEnabled = Boolean(document.getElementById("plReminderEnabled").checked);
    saveStudyStore(s);
    updateStudyReminderBar(true);
    renderPlannerModal();
  });

  const markDoneBtn = document.getElementById("markExamDoneBtn");
  if (markDoneBtn) {
    markDoneBtn.addEventListener("click", () => {
      const s = loadStudyStore();
      s.planner.configured = true;
      s.planner.examCompleted = true;
      saveStudyStore(s);
      updateStudyReminderBar();
      renderPlannerModal();
    });
  }

  const reqNotifBtn = document.getElementById("reqBrowserNotifBtn");
  if (reqNotifBtn) {
    reqNotifBtn.addEventListener("click", () => {
      if (typeof Notification !== "undefined" && Notification.requestPermission) {
        Notification.requestPermission().then(() => renderPlannerModal()).catch(() => {});
      }
    });
  }

  body.querySelectorAll(".rm-done-cb").forEach(cb => {
    cb.addEventListener("change", () => {
      const s = loadStudyStore();
      s.planner.roadmapDone[cb.dataset.key] = cb.checked;
      saveStudyStore(s);
      renderPlannerModal();
    });
  });

  body.querySelectorAll(".tt-done-cb").forEach(cb => {
    cb.addEventListener("change", () => {
      const s = loadStudyStore();
      const item = s.planner.timetable.find(t => t.id === cb.dataset.id);
      if (item) item.done = cb.checked;
      saveStudyStore(s);
      renderPlannerModal();
    });
  });

  body.querySelectorAll(".tt-del-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const s = loadStudyStore();
      s.planner.timetable = s.planner.timetable.filter(t => t.id !== btn.dataset.id);
      saveStudyStore(s);
      renderPlannerModal();
    });
  });

  document.getElementById("ttAddBtn").addEventListener("click", () => {
    const day = document.getElementById("ttAddDay").value;
    const time = document.getElementById("ttAddTime").value || "20:00";
    const topic = (document.getElementById("ttAddTopic").value || "").trim();
    if (!topic) return;
    const s = loadStudyStore();
    s.planner.timetable.push({
      id: "tt_" + Date.now(),
      day,
      time,
      topic,
      done: false
    });
    saveStudyStore(s);
    renderPlannerModal();
  });

  document.getElementById("resetTimetableBtn").addEventListener("click", () => {
    const s = loadStudyStore();
    s.planner.timetable = getDefaultTimetable();
    saveStudyStore(s);
    renderPlannerModal();
  });

  body.querySelectorAll(".planner-act-btn").forEach(btn => {
    btn.addEventListener("click", () => runPlannerAction(btn.dataset.type, btn.dataset.param));
  });
}

/* --------------------------------------------------------------------------
 * 4. BANNER NHẮC NHỞ ÔN TẬP TRỰC QUAN & THÔNG BÁO THEO GIỜ
 * -------------------------------------------------------------------------- */
let reminderDismissedSession = false;

function updateStudyReminderBar(forceShow = false) {
  const bar = document.getElementById("studyReminderBar");
  if (!bar) return;
  if (forceShow) reminderDismissedSession = false;

  const store = loadStudyStore();
  if (!store.planner.reminderEnabled || reminderDismissedSession) {
    bar.style.display = "none";
    return;
  }

  // Người mới chưa thiết lập kế hoạch cá nhân -> hiển thị lời mời lên lịch chuyên nghiệp
  if (!store.planner.configured) {
    bar.classList.add("onboarding");
    bar.style.display = "flex";
    bar.innerHTML = `
      <div class="reminder-msg">
        <span class="reminder-bell">✨</span>
        <span><strong>Lên lịch ôn thi hiệu quả:</strong> Chọn ngày thi và quỹ thời gian mỗi ngày để hệ thống gợi ý lộ trình cá nhân hóa và nhắc ôn tập thông minh.</span>
      </div>
      <div class="reminder-actions">
        <button class="btn btn-quiz" id="remOpenPlannerBtn" type="button">📅 Thiết lập lộ trình</button>
        <button class="btn btn-mindmap" id="remDiagnosticBtn" type="button">🚀 Thi thử 40 câu</button>
        <button class="rem-close-btn" id="remDismissBtn" type="button" title="Ẩn gợi ý">✕</button>
      </div>
    `;
    document.getElementById("remOpenPlannerBtn").addEventListener("click", openPlannerModal);
    document.getElementById("remDiagnosticBtn").addEventListener("click", () => runPlannerAction("exam40", ""));
    document.getElementById("remDismissBtn").addEventListener("click", () => {
      reminderDismissedSession = true;
      bar.style.display = "none";
    });
    return;
  }

  bar.classList.remove("onboarding");
  const daysLeft = getDaysUntilExam(store.planner.examDate);
  // Thi xong rồi (đã qua ngày thi hoặc người dùng đã đánh dấu thi xong) -> tắt hẳn nhắc lịch
  if (store.planner.examCompleted || daysLeft < 0) {
    bar.style.display = "none";
    return;
  }
  const gaps = analyzeChapterGaps();
  const weakest = [...gaps].sort((a, b) => b.priorityScore - a.priorityScore)[0];
  const reviewNeed = gaps.reduce((s, g) => s + g.needReviewCount, 0);

  const now = new Date();
  const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const todayStr = getDefaultExamDateStr(0);
  const isReminderHour = hhmm >= store.planner.reminderTime;

  if (isReminderHour && store.planner.lastNotifiedDate !== todayStr) {
    store.planner.lastNotifiedDate = todayStr;
    saveStudyStore(store);
    if (typeof Notification !== "undefined" && Notification.permission === "granted") {
      try {
        new Notification("🎄 Nhắc ôn thi Trí Tuệ Nhân Tạo", {
          body: `Còn ${Math.max(0, daysLeft)} ngày tới ngày thi • Gợi ý hôm nay: ${weakest.ch.shortNav} (${store.planner.dailyMinutes} phút).`
        });
      } catch (_) {}
    }
  }

  const countdownBadge = daysLeft >= 0
    ? `⏳ Còn <strong>${daysLeft} ngày</strong> đến ngày thi`
    : `📅 Đã quá ngày thi mẫu — cập nhật lịch thi`;

  const weakText = reviewNeed > 0
    ? `Có <strong>${reviewNeed}</strong> câu/thẻ cần xem lại • Chương ưu tiên: <strong>${weakest.ch.shortNav}</strong>`
    : `Gợi ý hôm nay (${store.planner.dailyMinutes}p): bổ sung <strong>${weakest.ch.shortNav}</strong> (${weakest.masteryPct}%)`;

  bar.style.display = "flex";
  bar.innerHTML = `
    <div class="reminder-msg">
      <span class="reminder-bell">🔔</span>
      <span><strong>Nhắc ôn tập (${store.planner.reminderTime}):</strong> ${countdownBadge} • ${weakText}</span>
    </div>
    <div class="reminder-actions">
      <button class="btn btn-quiz" id="remOpenPlannerBtn" type="button">📅 Xem lộ trình</button>
      ${reviewNeed > 0
        ? `<button class="btn btn-star" id="remReviewWeakBtn" type="button">🔁 Ôn phần chưa nhớ</button>`
        : `<button class="btn btn-mindmap" id="remPracticeWeakBtn" type="button">📝 Luyện ${weakest.ch.shortNav}</button>`}
      <button class="rem-close-btn" id="remDismissBtn" type="button" title="Ẩn nhắc nhở hôm nay">✕</button>
    </div>
  `;

  document.getElementById("remOpenPlannerBtn").addEventListener("click", openPlannerModal);
  const revBtn = document.getElementById("remReviewWeakBtn");
  if (revBtn) revBtn.addEventListener("click", () => runPlannerAction("review", ""));
  const pracBtn = document.getElementById("remPracticeWeakBtn");
  if (pracBtn) pracBtn.addEventListener("click", () => runPlannerAction("quiz_ch", weakest.ch.id));
  document.getElementById("remDismissBtn").addEventListener("click", () => {
    reminderDismissedSession = true;
    bar.style.display = "none";
  });
}

function initStudyReminders() {
  updateStudyReminderBar();
  setInterval(() => updateStudyReminderBar(), 30000);
}
