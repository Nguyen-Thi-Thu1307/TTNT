/* ============================================================================
 * MODULE ÔN THI TRẮC NGHIỆM (THEO CHƯƠNG & ĐỀ 40 CÂU / 60 PHÚT) + LOCALSTORAGE
 * ============================================================================ */

const QUIZ_STORAGE_KEY = "ttnt_noel_progress_v1";

function loadQuizProgress() {
  try {
    const raw = localStorage.getItem(QUIZ_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        correctIds: parsed.correctIds || {},
        bestExam: parsed.bestExam || null
      };
    }
  } catch (_) {}
  return { correctIds: {}, bestExam: null };
}

function saveQuizProgress(data) {
  try {
    localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(data));
  } catch (_) {}
}

function getChapterProgressMap() {
  const prog = loadQuizProgress();
  const map = {};
  TREE_CHAPTERS.forEach(ch => {
    const qs = QUIZ_BANK.filter(q => q.ch === ch.id);
    const done = qs.filter(q => prog.correctIds[q.id] === true).length;
    const total = qs.length;
    map[ch.id] = {
      done,
      total,
      passed: total > 0 && done >= Math.ceil(total * 0.7)
    };
  });
  return map;
}

const quizSession = {
  mode: "menu",        // "menu" | "practice" | "exam" | "result"
  chapterId: null,
  questions: [],
  userAnswers: {},     // { index: optionIndex }
  revealed: {},        // { index: true } (cho chế độ luyện tập theo chương)
  currentIndex: 0,
  secondsLeft: 3600,
  timerId: null
};

function formatCountdown(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function stopQuizTimer() {
  if (quizSession.timerId) {
    clearInterval(quizSession.timerId);
    quizSession.timerId = null;
  }
}

function openQuizModal(initialChapterId = null) {
  const modal = document.getElementById("quizModal");
  if (!modal) return;
  stopQuizTimer();
  if (initialChapterId) {
    startChapterPractice(initialChapterId);
  } else {
    quizSession.mode = "menu";
    renderQuizModal();
  }
  modal.classList.add("open");
}

function closeQuizModal() {
  stopQuizTimer();
  const modal = document.getElementById("quizModal");
  if (modal) modal.classList.remove("open");
}

function startChapterPractice(chId) {
  stopQuizTimer();
  quizSession.mode = "practice";
  quizSession.chapterId = chId;
  quizSession.questions = QUIZ_BANK.filter(q => q.ch === chId);
  quizSession.userAnswers = {};
  quizSession.revealed = {};
  quizSession.currentIndex = 0;
  renderQuizModal();
}

function startFullExam40() {
  stopQuizTimer();
  // Xáo trộn 40 câu từ QUIZ_BANK theo thuật toán Fisher-Yates
  const shuffled = [...QUIZ_BANK];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  quizSession.mode = "exam";
  quizSession.chapterId = null;
  quizSession.questions = shuffled.slice(0, 40);
  quizSession.userAnswers = {};
  quizSession.revealed = {};
  quizSession.currentIndex = 0;
  quizSession.secondsLeft = 60 * 60;

  quizSession.timerId = setInterval(() => {
    quizSession.secondsLeft -= 1;
    const timerEl = document.getElementById("quizTimerBadge");
    if (timerEl) {
      timerEl.textContent = `⏱️ ${formatCountdown(Math.max(0, quizSession.secondsLeft))}`;
      timerEl.classList.toggle("urgent", quizSession.secondsLeft <= 300);
    }
    if (quizSession.secondsLeft <= 0) {
      submitQuizExam();
    }
  }, 1000);

  renderQuizModal();
}

function submitQuizExam() {
  stopQuizTimer();
  const prog = loadQuizProgress();
  let correctCount = 0;

  quizSession.questions.forEach((q, idx) => {
    const chosen = quizSession.userAnswers[idx];
    if (chosen === q.ans) {
      correctCount += 1;
      prog.correctIds[q.id] = true;
    }
  });

  if (quizSession.mode === "exam") {
    const score10 = +((correctCount / quizSession.questions.length) * 10).toFixed(2);
    if (!prog.bestExam || correctCount >= prog.bestExam.correct) {
      prog.bestExam = {
        correct: correctCount,
        total: quizSession.questions.length,
        score10,
        date: new Date().toLocaleDateString("vi-VN")
      };
    }
  }

  saveQuizProgress(prog);
  if (typeof updateTreeProgressBadges === "function") updateTreeProgressBadges();
  quizSession.mode = "result";
  renderQuizModal();
}

function renderQuizModal() {
  const body = document.getElementById("quizModalBody");
  if (!body) return;

  if (quizSession.mode === "menu") {
    const progMap = getChapterProgressMap();
    const saved = loadQuizProgress();
    const totalDone = Object.values(progMap).reduce((s, p) => s + p.done, 0);
    const totalAll = Object.values(progMap).reduce((s, p) => s + p.total, 0);

    const chCards = TREE_CHAPTERS.map(ch => {
      const p = progMap[ch.id] || { done: 0, total: 0, passed: false };
      const pct = p.total > 0 ? Math.round((p.done / p.total) * 100) : 0;
      return `
        <div class="quiz-ch-card ${p.passed ? "passed" : ""}">
          <div class="quiz-ch-top">
            <span class="quiz-ch-tag">Tầng ${ch.tier}</span>
            <span class="quiz-ch-stat">${p.done}/${p.total} câu (${pct}%)</span>
          </div>
          <h4>${ch.shortNav}</h4>
          <div class="quiz-progress-bar"><div style="width:${pct}%"></div></div>
          <button class="btn btn-mindmap quiz-start-ch" data-ch="${ch.id}" type="button">
            ${p.done > 0 ? "Luyện lại chương" : "Bắt đầu luyện"}
          </button>
        </div>
      `;
    }).join("");

    const bestText = saved.bestExam
      ? `Kỷ lục gần nhất: <strong>${saved.bestExam.correct}/${saved.bestExam.total}</strong> (${saved.bestExam.score10}/10 điểm • ${saved.bestExam.date})`
      : "Chưa có lượt thi thử nào — hãy thử sức ngay!";

    body.innerHTML = `
      <div class="quiz-menu-banner">
        <div>
          <h3>⏱️ Đề Thi Thử Tổng Hợp (40 Câu / 60 Phút)</h3>
          <p>Bao phủ toàn bộ Chương 1 → Chương 6 theo slide bài giảng. Tự động chấm điểm và giải thích chi tiết từng bẫy thi.</p>
          <p class="quiz-best-note">${bestText}</p>
        </div>
        <button class="btn btn-play-music" id="startExam40Btn" type="button">🚀 Thi thử 40 câu (60 phút)</button>
      </div>

      <div class="quiz-section-bar">
        <span>📚 Luyện tập từng chương (Tiến độ chung: <strong>${totalDone}/${totalAll}</strong> câu đạt)</span>
        <button class="btn" id="resetQuizProgBtn" type="button" style="font-size:0.76rem; padding:5px 10px;">🗑️ Đặt lại tiến độ</button>
      </div>

      <div class="quiz-ch-grid">${chCards}</div>
    `;

    document.getElementById("startExam40Btn").addEventListener("click", startFullExam40);
    document.getElementById("resetQuizProgBtn").addEventListener("click", () => {
      saveQuizProgress({ correctIds: {}, bestExam: null });
      if (typeof updateTreeProgressBadges === "function") updateTreeProgressBadges();
      renderQuizModal();
    });
    body.querySelectorAll(".quiz-start-ch").forEach(btn => {
      btn.addEventListener("click", () => startChapterPractice(btn.dataset.ch));
    });
    return;
  }

  if (quizSession.mode === "practice" || quizSession.mode === "exam") {
    const isExam = quizSession.mode === "exam";
    const qs = quizSession.questions;
    const idx = quizSession.currentIndex;
    const q = qs[idx];
    const chosen = quizSession.userAnswers[idx];
    const isRevealed = !isExam && quizSession.revealed[idx];
    const answeredCount = Object.keys(quizSession.userAnswers).length;

    const chObj = TREE_CHAPTERS.find(c => c.id === q.ch);
    const navDots = qs.map((item, i) => {
      let cls = "q-dot";
      if (i === idx) cls += " current";
      if (quizSession.userAnswers[i] !== undefined) {
        if (!isExam && quizSession.revealed[i]) {
          cls += quizSession.userAnswers[i] === item.ans ? " right" : " wrong";
        } else {
          cls += " answered";
        }
      }
      return `<button class="${cls}" data-idx="${i}" type="button">${i + 1}</button>`;
    }).join("");

    const optsHtml = q.options.map((opt, oIdx) => {
      let cls = "quiz-opt";
      if (chosen === oIdx) cls += " selected";
      if (isRevealed) {
        if (oIdx === q.ans) cls += " correct";
        else if (chosen === oIdx) cls += " incorrect";
      }
      const letter = ["A", "B", "C", "D"][oIdx];
      return `
        <button class="${cls}" data-opt="${oIdx}" type="button">
          <span class="opt-letter">${letter}</span>
          <span>${opt}</span>
        </button>
      `;
    }).join("");

    const timerBadge = isExam
      ? `<span class="quiz-timer-badge ${quizSession.secondsLeft <= 300 ? "urgent" : ""}" id="quizTimerBadge">⏱️ ${formatCountdown(quizSession.secondsLeft)}</span>`
      : `<span class="quiz-timer-badge">📖 Luyện ${chObj ? chObj.shortNav : ""}</span>`;

    body.innerHTML = `
      <div class="quiz-topbar">
        <button class="btn" id="quizBackMenuBtn" type="button">← Chọn chế độ</button>
        <div class="quiz-topbar-right">
          <span>Đã trả lời: <strong>${answeredCount}/${qs.length}</strong></span>
          ${timerBadge}
          <button class="btn btn-play-music" id="submitQuizBtn" type="button">✅ Nộp bài</button>
        </div>
      </div>

      <div class="q-navigator">${navDots}</div>

      <div class="quiz-question-card">
        <div class="q-meta">Câu ${idx + 1} / ${qs.length} • ${chObj ? chObj.shortNav : ""}</div>
        <h3 class="q-text">${q.q}</h3>
        <div class="quiz-options">${optsHtml}</div>
        ${isRevealed ? `
          <div class="quiz-explain ${chosen === q.ans ? "ok" : "err"}">
            <strong>${chosen === q.ans ? "✔ Chính xác!" : "✘ Chưa chính xác."}</strong> ${q.explain}
          </div>
        ` : ""}
      </div>

      <div class="quiz-footer-nav">
        <button class="btn" id="qPrevBtn" type="button" ${idx === 0 ? "disabled" : ""}>← Câu trước</button>
        ${!isExam ? `<button class="btn btn-star" id="qCheckBtn" type="button" ${chosen === undefined ? "disabled" : ""}>💡 Xem đáp án &amp; giải thích</button>` : ""}
        <button class="btn btn-mindmap" id="qNextBtn" type="button" ${idx === qs.length - 1 ? "disabled" : ""}>Câu tiếp ➜</button>
      </div>
    `;

    document.getElementById("quizBackMenuBtn").addEventListener("click", () => {
      stopQuizTimer();
      quizSession.mode = "menu";
      renderQuizModal();
    });
    document.getElementById("submitQuizBtn").addEventListener("click", submitQuizExam);

    body.querySelectorAll(".q-dot").forEach(dot => {
      dot.addEventListener("click", () => {
        quizSession.currentIndex = Number(dot.dataset.idx);
        renderQuizModal();
      });
    });

    body.querySelectorAll(".quiz-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        if (isRevealed) return;
        const oIdx = Number(btn.dataset.opt);
        quizSession.userAnswers[idx] = oIdx;
        if (!isExam) {
          // Trong chế độ luyện theo chương, lưu tiến độ ngay khi trả lời đúng
          quizSession.revealed[idx] = true;
          if (oIdx === q.ans) {
            const prog = loadQuizProgress();
            prog.correctIds[q.id] = true;
            saveQuizProgress(prog);
            if (typeof updateTreeProgressBadges === "function") updateTreeProgressBadges();
          }
        }
        renderQuizModal();
      });
    });

    const checkBtn = document.getElementById("qCheckBtn");
    if (checkBtn) {
      checkBtn.addEventListener("click", () => {
        quizSession.revealed[idx] = true;
        renderQuizModal();
      });
    }
    document.getElementById("qPrevBtn").addEventListener("click", () => {
      if (quizSession.currentIndex > 0) {
        quizSession.currentIndex -= 1;
        renderQuizModal();
      }
    });
    document.getElementById("qNextBtn").addEventListener("click", () => {
      if (quizSession.currentIndex < qs.length - 1) {
        quizSession.currentIndex += 1;
        renderQuizModal();
      }
    });
    return;
  }

  // Màn hình kết quả + giải thích chi tiết từng câu
  if (quizSession.mode === "result") {
    const qs = quizSession.questions;
    const correctCount = qs.filter((q, i) => quizSession.userAnswers[i] === q.ans).length;
    const score10 = ((correctCount / qs.length) * 10).toFixed(2);

    const reviewHtml = qs.map((q, i) => {
      const chosen = quizSession.userAnswers[i];
      const isOk = chosen === q.ans;
      const letters = ["A", "B", "C", "D"];
      const chosenText = chosen !== undefined ? `${letters[chosen]}. ${q.options[chosen]}` : "Chưa chọn";
      const rightText = `${letters[q.ans]}. ${q.options[q.ans]}`;
      return `
        <div class="review-item ${isOk ? "ok" : "err"}">
          <div class="review-head">
            <span><strong>Câu ${i + 1}:</strong> ${q.q}</span>
            <span class="review-badge">${isOk ? "✔ Đúng" : "✘ Sai"}</span>
          </div>
          <div class="review-ans">
            <span>Bạn chọn: <strong>${chosenText}</strong></span>
            ${!isOk ? `<span> • Đáp án đúng: <strong style="color:#15803d;">${rightText}</strong></span>` : ""}
          </div>
          <div class="review-exp">💡 ${q.explain}</div>
        </div>
      `;
    }).join("");

    body.innerHTML = `
      <div class="quiz-result-summary">
        <div>
          <h3>🎉 Kết Quả Bài Làm</h3>
          <p>Đúng <strong>${correctCount} / ${qs.length}</strong> câu • Điểm quy đổi: <strong class="score-big">${score10} / 10</strong></p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn" id="resMenuBtn" type="button">← Về menu Ôn thi</button>
          <button class="btn btn-play-music" id="resRetryBtn" type="button">🔄 Làm lại đề 40 câu</button>
        </div>
      </div>
      <div class="review-list">${reviewHtml}</div>
    `;

    document.getElementById("resMenuBtn").addEventListener("click", () => {
      quizSession.mode = "menu";
      renderQuizModal();
    });
    document.getElementById("resRetryBtn").addEventListener("click", startFullExam40);
  }
}
