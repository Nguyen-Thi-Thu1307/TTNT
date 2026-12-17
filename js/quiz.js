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
  mode: "menu",            // "menu" | "practice" | "review" | "exam" | "result"
  lastAttemptMode: "exam", // "practice" | "review" | "exam"
  lastChapterId: null,
  chapterId: null,
  questions: [],
  userAnswers: {},         // { index: optionIndex }
  revealed: {},            // { index: true }
  feedbackByIdx: {},       // { index: { sfxType, faceEmoji, badge, title } }
  justAnsweredIdx: -1,     // Chỉ chạy animation rung/nảy đúng lần vừa chọn
  questionShownAt: 0,
  streak: 0,
  currentIndex: 0,
  secondsLeft: 3600,
  timerId: null
};

function shuffleArrFisherYates(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function prepareShuffledQuestion(q) {
  // Giữ cố định vị trí D nếu là câu có "Không có phương án nào đúng" để không sai ngữ nghĩa
  const opts = q.options.map((text, idx) => ({ text, isCorrect: idx === q.ans }));
  const lockLast = opts.length === 4 && /không có phương án nào đúng/i.test(opts[3].text);
  const head = shuffleArrFisherYates(lockLast ? opts.slice(0, 3) : opts);
  const finalOpts = lockLast ? [...head, opts[3]] : head;
  const newAns = finalOpts.findIndex(o => o.isCorrect);
  const letters = ["A", "B", "C", "D"];
  let newExplain = q.explain || "";
  if (/Đáp án:\s*[A-D]\./.test(newExplain)) {
    newExplain = newExplain.replace(/Đáp án:\s*[A-D]\./, `Đáp án: ${letters[newAns]}.`);
  }
  return {
    ...q,
    options: finalOpts.map(o => o.text),
    ans: newAns,
    explain: newExplain
  };
}

function buildQuizQuestionList(baseList, useAutoShuffle) {
  if (!useAutoShuffle) {
    return baseList.map(q => ({ ...q, options: [...q.options] }));
  }
  return shuffleArrFisherYates(baseList).map(prepareShuffledQuestion);
}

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
  const store = typeof loadStudyStore === "function" ? loadStudyStore() : { autoShuffle: true };
  const base = QUIZ_BANK.filter(q => q.ch === chId);
  quizSession.mode = "practice";
  quizSession.lastAttemptMode = "practice";
  quizSession.lastChapterId = chId;
  quizSession.chapterId = chId;
  quizSession.questions = buildQuizQuestionList(base, store.autoShuffle !== false);
  quizSession.userAnswers = {};
  quizSession.revealed = {};
  quizSession.feedbackByIdx = {};
  quizSession.justAnsweredIdx = -1;
  quizSession.streak = 0;
  quizSession.currentIndex = 0;
  quizSession.questionShownAt = Date.now();
  renderQuizModal();
}

function startReviewPractice() {
  stopQuizTimer();
  const store = typeof loadStudyStore === "function" ? loadStudyStore() : { quizStatus: {}, wrongIds: {}, autoShuffle: true };
  const prog = loadQuizProgress();
  const reviewList = QUIZ_BANK.filter(q =>
    store.quizStatus[q.id] === "review" ||
    (store.wrongIds[q.id] === true && !prog.correctIds[q.id])
  );
  if (!reviewList.length) {
    quizSession.mode = "menu";
    renderQuizModal();
    return;
  }
  quizSession.mode = "review";
  quizSession.lastAttemptMode = "review";
  quizSession.lastChapterId = null;
  quizSession.chapterId = null;
  quizSession.questions = buildQuizQuestionList(reviewList, store.autoShuffle !== false);
  quizSession.userAnswers = {};
  quizSession.revealed = {};
  quizSession.feedbackByIdx = {};
  quizSession.justAnsweredIdx = -1;
  quizSession.streak = 0;
  quizSession.currentIndex = 0;
  quizSession.questionShownAt = Date.now();
  renderQuizModal();
}

function startFullExam40() {
  stopQuizTimer();
  const store = typeof loadStudyStore === "function" ? loadStudyStore() : { autoShuffle: true };
  const picked = shuffleArrFisherYates(QUIZ_BANK).slice(0, 40);
  quizSession.mode = "exam";
  quizSession.lastAttemptMode = "exam";
  quizSession.lastChapterId = null;
  quizSession.chapterId = null;
  quizSession.questions = store.autoShuffle !== false
    ? picked.map(prepareShuffledQuestion)
    : picked.map(q => ({ ...q, options: [...q.options] }));
  quizSession.userAnswers = {};
  quizSession.revealed = {};
  quizSession.feedbackByIdx = {};
  quizSession.justAnsweredIdx = -1;
  quizSession.streak = 0;
  quizSession.currentIndex = 0;
  quizSession.questionShownAt = Date.now();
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
  const store = typeof loadStudyStore === "function" ? loadStudyStore() : null;
  let correctCount = 0;

  quizSession.questions.forEach((q, idx) => {
    const chosen = quizSession.userAnswers[idx];
    if (chosen === q.ans) {
      correctCount += 1;
      prog.correctIds[q.id] = true;
      if (store && store.wrongIds[q.id]) delete store.wrongIds[q.id];
    } else if (chosen !== undefined && store) {
      store.wrongIds[q.id] = true;
    }
  });

  if (store && typeof saveStudyStore === "function") {
    saveStudyStore(store);
  }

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
  if (typeof updateStudyReminderBar === "function") updateStudyReminderBar();
  const ratio = correctCount / Math.max(1, quizSession.questions.length);
  if (typeof playFeedbackSfx === "function") {
    playFeedbackSfx(ratio >= 0.6 ? "finish_good" : "finish_try");
  }
  if (ratio >= 0.6 && typeof launchQuizFireworks === "function") {
    launchQuizFireworks(3);
  }
  quizSession.mode = "result";
  renderQuizModal();
}

function setQuizMemoryFlag(qId, status) {
  if (typeof loadStudyStore !== "function") return;
  const store = loadStudyStore();
  if (store.quizStatus[qId] === status) {
    delete store.quizStatus[qId];
  } else {
    store.quizStatus[qId] = status;
  }
  if (status === "mastered" && store.wrongIds[qId]) {
    delete store.wrongIds[qId];
  }
  saveStudyStore(store);
  if (typeof updateStudyReminderBar === "function") updateStudyReminderBar();
}

function renderQuizModal() {
  const body = document.getElementById("quizModalBody");
  if (!body) return;
  const store = typeof loadStudyStore === "function"
    ? loadStudyStore()
    : { quizStatus: {}, wrongIds: {}, sfxEnabled: true };

  if (quizSession.mode === "menu") {
    const progMap = getChapterProgressMap();
    const saved = loadQuizProgress();
    const totalDone = Object.values(progMap).reduce((s, p) => s + p.done, 0);
    const totalAll = Object.values(progMap).reduce((s, p) => s + p.total, 0);
    const reviewPool = QUIZ_BANK.filter(q =>
      store.quizStatus[q.id] === "review" ||
      (store.wrongIds[q.id] === true && !saved.correctIds[q.id])
    );

    const chCards = TREE_CHAPTERS.map(ch => {
      const p = progMap[ch.id] || { done: 0, total: 0, passed: false };
      const pct = p.total > 0 ? Math.round((p.done / p.total) * 100) : 0;
      const chCardsCount = FLASHCARDS.filter(f => f.tierCh === ch.id).length;
      const chReviewCount = QUIZ_BANK.filter(q => q.ch === ch.id && (store.quizStatus[q.id] === "review" || (store.wrongIds[q.id] && !saved.correctIds[q.id]))).length;
      return `
        <div class="quiz-ch-card ${p.passed ? "passed" : ""}">
          <div class="quiz-ch-top">
            <span class="quiz-ch-tag">Tầng ${ch.tier}</span>
            <span class="quiz-ch-stat">${p.done}/${p.total} câu (${pct}%)</span>
          </div>
          <h4>${ch.shortNav}</h4>
          <div class="quiz-ch-submeta">
            <span>📌 ${chCardsCount} flashcard</span>
            ${chReviewCount > 0 ? `<span style="color:#dc2626; font-weight:700;">• ${chReviewCount} cần xem lại</span>` : ""}
          </div>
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
          <p>Ngân hàng gồm <strong>${totalAll} câu</strong> (${QUIZ_BANK.filter(q => !q.source).length} câu lý thuyết &amp; bẫy thi + ${QUIZ_BANK.filter(q => q.source === "Trắc nghiệm tổng hợp").length} câu trắc nghiệm tổng hợp) trải đều Chương 1 → 6.</p>
          <p class="quiz-best-note">${bestText}</p>
        </div>
        <div style="display:flex; flex-direction:column; gap:8px; align-items:flex-end;">
          <button class="btn btn-play-music" id="startExam40Btn" type="button">🚀 Thi thử 40 câu (60 phút)</button>
          <button class="btn btn-star" id="startReviewQuizBtn" type="button" ${reviewPool.length === 0 ? "disabled" : ""}>
            🔁 Ôn câu sai &amp; chưa nhớ (${reviewPool.length})
          </button>
        </div>
      </div>

      <div class="quiz-section-bar">
        <span>📚 Luyện tập từng chương (Tiến độ chung: <strong>${totalDone}/${totalAll}</strong> câu đạt)</span>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn ${store.autoShuffle !== false ? "btn-lights on" : ""}" id="quizAutoShuffleBtn" type="button" style="font-size:0.76rem; padding:5px 10px;" title="Tự động xáo trộn thứ tự câu hỏi và đáp án A/B/C/D sau mỗi lần làm">
            ${store.autoShuffle !== false ? "🔀 Đảo câu &amp; đáp án: BẬT" : "🔀 Đảo câu &amp; đáp án: TẮT"}
          </button>
          <button class="btn" id="quizSfxToggleBtn" type="button" style="font-size:0.76rem; padding:5px 10px;">
            ${store.sfxEnabled ? "🔊 Âm thanh: BẬT" : "🔇 Âm thanh: TẮT"}
          </button>
          <button class="btn btn-quiz" id="quizOpenPlannerBtn" type="button" style="font-size:0.76rem; padding:5px 10px;">
            📅 Lộ trình &amp; Bổ sung kiến thức
          </button>
          <button class="btn" id="resetQuizProgBtn" type="button" style="font-size:0.76rem; padding:5px 10px;">🗑️ Đặt lại tiến độ</button>
        </div>
      </div>

      <div class="quiz-ch-grid">${chCards}</div>
    `;

    document.getElementById("startExam40Btn").addEventListener("click", startFullExam40);
    document.getElementById("startReviewQuizBtn").addEventListener("click", startReviewPractice);
    document.getElementById("quizAutoShuffleBtn").addEventListener("click", () => {
      const s = loadStudyStore();
      s.autoShuffle = s.autoShuffle === false;
      saveStudyStore(s);
      renderQuizModal();
    });
    document.getElementById("quizSfxToggleBtn").addEventListener("click", () => {
      const s = loadStudyStore();
      s.sfxEnabled = !s.sfxEnabled;
      saveStudyStore(s);
      if (s.sfxEnabled && typeof playFeedbackSfx === "function") playFeedbackSfx("correct");
      renderQuizModal();
    });
    document.getElementById("quizOpenPlannerBtn").addEventListener("click", () => {
      closeQuizModal();
      if (typeof openPlannerModal === "function") openPlannerModal();
    });
    document.getElementById("resetQuizProgBtn").addEventListener("click", () => {
      saveQuizProgress({ correctIds: {}, bestExam: null });
      const s = loadStudyStore();
      s.wrongIds = {};
      s.quizStatus = {};
      saveStudyStore(s);
      if (typeof updateTreeProgressBadges === "function") updateTreeProgressBadges();
      if (typeof updateStudyReminderBar === "function") updateStudyReminderBar();
      renderQuizModal();
    });
    body.querySelectorAll(".quiz-start-ch").forEach(btn => {
      btn.addEventListener("click", () => startChapterPractice(btn.dataset.ch));
    });
    return;
  }

  if (quizSession.mode === "practice" || quizSession.mode === "review" || quizSession.mode === "exam") {
    const isExam = quizSession.mode === "exam";
    const qs = quizSession.questions;
    const idx = quizSession.currentIndex;
    const q = qs[idx];
    const chosen = quizSession.userAnswers[idx];
    const isRevealed = !isExam && quizSession.revealed[idx];
    const answeredCount = Object.keys(quizSession.userAnswers).length;
    const memFlag = store.quizStatus[q.id] || "";
    const fb = quizSession.feedbackByIdx[idx];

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
      : quizSession.mode === "review"
        ? `<span class="quiz-timer-badge">🔁 Ôn câu sai &amp; chưa nhớ</span>`
        : `<span class="quiz-timer-badge">📖 Luyện ${chObj ? chObj.shortNav : ""}</span>`;

    body.innerHTML = `
      <div class="quiz-topbar">
        <button class="btn" id="quizBackMenuBtn" type="button">← Chọn chế độ</button>
        <div class="quiz-topbar-right">
          <span>Đã trả lời: <strong>${answeredCount}/${qs.length}</strong></span>
          ${timerBadge}
          <button class="btn" id="quizInRunSfxBtn" type="button" style="padding:4px 9px; font-size:0.75rem;">
            ${store.sfxEnabled ? "🔊" : "🔇"}
          </button>
          <button class="btn btn-play-music" id="submitQuizBtn" type="button">✅ Nộp bài</button>
        </div>
      </div>

      <div class="q-navigator">${navDots}</div>

      <div class="quiz-question-card ${isRevealed && quizSession.justAnsweredIdx === idx ? (chosen === q.ans ? "pop-right" : "shake-wrong") : ""}">
        <div class="q-meta-row">
          <div class="q-meta">
            Câu ${idx + 1} / ${qs.length} • ${chObj ? chObj.shortNav : ""}
            <span class="q-source-tag">${q.source || "Lý thuyết trọng tâm"}</span>
            ${store.autoShuffle !== false ? `<span class="q-shuffle-tag">🔀 Đã đảo</span>` : ""}
          </div>
          <div class="q-memory-actions">
            <button class="btn mem-btn mem-ok ${memFlag === "mastered" ? "active" : ""}" id="qMarkMasteredBtn" type="button">✅ Đã nhớ</button>
            <button class="btn mem-btn mem-rev ${memFlag === "review" ? "active" : ""}" id="qMarkReviewBtn" type="button">🔁 Chưa nhớ</button>
          </div>
        </div>
        <h3 class="q-text">${q.q}</h3>
        <div class="quiz-options">${optsHtml}</div>
        ${isRevealed ? `
          ${fb ? `
            <div class="quiz-cheer-banner ${chosen === q.ans ? "ok" : "err"}">
              <span class="quiz-reaction-face ${chosen === q.ans ? "happy" : "sad"}">${fb.faceEmoji || (chosen === q.ans ? "🥳" : "😢")}</span>
              <span>${fb.title}</span>
            </div>
          ` : ""}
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
    document.getElementById("quizInRunSfxBtn").addEventListener("click", () => {
      const s = loadStudyStore();
      s.sfxEnabled = !s.sfxEnabled;
      saveStudyStore(s);
      renderQuizModal();
    });
    document.getElementById("submitQuizBtn").addEventListener("click", submitQuizExam);

    document.getElementById("qMarkMasteredBtn").addEventListener("click", () => {
      setQuizMemoryFlag(q.id, "mastered");
      renderQuizModal();
    });
    document.getElementById("qMarkReviewBtn").addEventListener("click", () => {
      setQuizMemoryFlag(q.id, "review");
      renderQuizModal();
    });

    body.querySelectorAll(".q-dot").forEach(dot => {
      dot.addEventListener("click", () => {
        quizSession.currentIndex = Number(dot.dataset.idx);
        quizSession.questionShownAt = Date.now();
        renderQuizModal();
      });
    });

    body.querySelectorAll(".quiz-opt").forEach(btn => {
      btn.addEventListener("click", () => {
        if (isRevealed) return;
        const oIdx = Number(btn.dataset.opt);
        quizSession.userAnswers[idx] = oIdx;
        quizSession.justAnsweredIdx = idx;
        if (!isExam) {
          const elapsedSec = (Date.now() - (quizSession.questionShownAt || Date.now())) / 1000;
          const isOk = oIdx === q.ans;
          quizSession.streak = isOk ? quizSession.streak + 1 : 0;
          quizSession.revealed[idx] = true;

          const prog = loadQuizProgress();
          const st = loadStudyStore();
          if (isOk) {
            prog.correctIds[q.id] = true;
            if (st.wrongIds[q.id]) delete st.wrongIds[q.id];
          } else {
            st.wrongIds[q.id] = true;
            if (!st.quizStatus[q.id]) st.quizStatus[q.id] = "review";
          }
          saveQuizProgress(prog);
          saveStudyStore(st);
          if (typeof updateTreeProgressBadges === "function") updateTreeProgressBadges();
          if (typeof updateStudyReminderBar === "function") updateStudyReminderBar();

          if (typeof getMotivationalFeedback === "function") {
            const fbObj = getMotivationalFeedback(isOk, elapsedSec, quizSession.streak);
            quizSession.feedbackByIdx[idx] = fbObj;
            if (typeof playFeedbackSfx === "function") playFeedbackSfx(fbObj.sfxType);
            if (isOk && typeof launchQuizFireworks === "function") {
              launchQuizFireworks(fbObj.sfxType === "fast" || fbObj.sfxType === "streak" ? 3 : 2);
            }
          }
        }
        renderQuizModal();
        quizSession.justAnsweredIdx = -1;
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
        quizSession.questionShownAt = Date.now();
        renderQuizModal();
      }
    });
    document.getElementById("qNextBtn").addEventListener("click", () => {
      if (quizSession.currentIndex < qs.length - 1) {
        quizSession.currentIndex += 1;
        quizSession.questionShownAt = Date.now();
        renderQuizModal();
      }
    });
    return;
  }

  // Màn hình kết quả + giải thích chi tiết từng câu + đánh dấu Đã nhớ / Chưa nhớ
  if (quizSession.mode === "result") {
    const qs = quizSession.questions;
    const correctCount = qs.filter((q, i) => quizSession.userAnswers[i] === q.ans).length;
    const score10 = ((correctCount / Math.max(1, qs.length)) * 10).toFixed(2);
    const cheerLine = Number(score10) >= 8
      ? "🏆 Làm tốt lắm! Phong độ xuất sắc, tiếp tục giữ vững nhé!"
      : Number(score10) >= 5
        ? "👍 Khá tốt! Hãy ôn thêm các câu sai/chưa nhớ bên dưới để bứt phá!"
        : "💪 Cố gắng lên nhé! Hệ thống đã lưu các câu sai để bạn ôn lại ngay.";

    const reviewHtml = qs.map((q, i) => {
      const chosen = quizSession.userAnswers[i];
      const isOk = chosen === q.ans;
      const letters = ["A", "B", "C", "D"];
      const chosenText = chosen !== undefined ? `${letters[chosen]}. ${q.options[chosen]}` : "Chưa chọn";
      const rightText = `${letters[q.ans]}. ${q.options[q.ans]}`;
      const memFlag = store.quizStatus[q.id] || "";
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
          <div class="review-mem-row">
            <button class="btn mem-btn mem-ok res-mem-btn ${memFlag === "mastered" ? "active" : ""}" data-qid="${q.id}" data-status="mastered" type="button">✅ Đã nhớ</button>
            <button class="btn mem-btn mem-rev res-mem-btn ${memFlag === "review" ? "active" : ""}" data-qid="${q.id}" data-status="review" type="button">🔁 Chưa nhớ</button>
          </div>
        </div>
      `;
    }).join("");

    const retryLabel = quizSession.lastAttemptMode === "practice"
      ? "🔄 Làm lại chương (Đảo câu mới)"
      : quizSession.lastAttemptMode === "review"
        ? "🔄 Ôn lại phần chưa nhớ (Đảo câu mới)"
        : "🔄 Làm lại đề 40 câu (Đảo mới)";
    const resultFace = Number(score10) >= 6 ? "🥳🎆" : "🥺💪";

    body.innerHTML = `
      <div class="quiz-result-summary">
        <div>
          <h3><span class="quiz-reaction-face ${Number(score10) >= 6 ? "happy" : "sad"}">${resultFace}</span> Kết Quả Bài Làm</h3>
          <p>Đúng <strong>${correctCount} / ${qs.length}</strong> câu • Điểm quy đổi: <strong class="score-big">${score10} / 10</strong></p>
          <p style="margin-top:4px; color:#0f172a; font-weight:600;">${cheerLine}</p>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button class="btn" id="resMenuBtn" type="button">← Về menu Ôn thi</button>
          <button class="btn btn-quiz" id="resPlannerBtn" type="button">📅 Xem lộ trình bổ sung</button>
          <button class="btn btn-play-music" id="resRetryBtn" type="button">${retryLabel}</button>
        </div>
      </div>
      <div class="review-list">${reviewHtml}</div>
    `;

    document.getElementById("resMenuBtn").addEventListener("click", () => {
      quizSession.mode = "menu";
      renderQuizModal();
    });
    document.getElementById("resPlannerBtn").addEventListener("click", () => {
      closeQuizModal();
      if (typeof openPlannerModal === "function") openPlannerModal();
    });
    document.getElementById("resRetryBtn").addEventListener("click", () => {
      if (quizSession.lastAttemptMode === "practice" && quizSession.lastChapterId) {
        startChapterPractice(quizSession.lastChapterId);
      } else if (quizSession.lastAttemptMode === "review") {
        startReviewPractice();
      } else {
        startFullExam40();
      }
    });
    body.querySelectorAll(".res-mem-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        setQuizMemoryFlag(btn.dataset.qid, btn.dataset.status);
        renderQuizModal();
      });
    });
  }
}
