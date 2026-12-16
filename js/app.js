/* ============================================================================
 * ĐIỀU PHỐI ỨNG DỤNG CHÍNH: TÌM KIẾM, THẺ KIẾN THỨC, MIND MAP, NHẠC & TUYẾT RƠI
 * ============================================================================ */

const state = {
  selectedChapterId: "ch1",
  selectedOrnamentId: "ch1-lichsu",
  selectedGiftId: null,
  searchQuery: "",
  lightsOn: true,
  fcIndex: 0,
  fcVisited: new Set([0])
};

const chapterNavEl = document.getElementById("chapterNav");
const panelEl = document.getElementById("knowledgePanel");
const searchInputEl = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const searchStatusEl = document.getElementById("searchStatus");
const toggleLightsBtn = document.getElementById("toggleLightsBtn");

/* --------------------------------------------------------------------------
 * 1. THANH CHUYỂN NHANH 6 CHƯƠNG & CHỌN NỘI DUNG
 * -------------------------------------------------------------------------- */
function buildChapterNav() {
  chapterNavEl.innerHTML = TREE_CHAPTERS.map(ch => `
    <button class="nav-pill" data-ch="${ch.id}" type="button">
      Tầng ${ch.tier} • ${ch.shortNav}
    </button>
  `).join("");

  chapterNavEl.querySelectorAll(".nav-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      const ch = TREE_CHAPTERS.find(c => c.id === btn.dataset.ch);
      if (ch) selectOrnament(ch.id, ch.ornaments[0].id);
    });
  });
}

function ensureKnowledgeTopVisible() {
  if (!panelEl) return;
  panelEl.scrollTop = 0;
  const header = document.querySelector(".top-header");
  const headerBottom = header ? header.getBoundingClientRect().bottom : 0;
  const panelRect = panelEl.getBoundingClientRect();
  if (panelRect.top < headerBottom + 4 || (window.innerWidth <= 980 && panelRect.top > window.innerHeight * 0.72)) {
    scrollToKnowledgeContent();
  }
}

function selectOrnament(chId, ornId, opts = {}) {
  state.selectedGiftId = null;
  state.selectedChapterId = chId;
  state.selectedOrnamentId = ornId;
  updateActiveHighlights();
  renderPinnedSelection();
  if (opts.scroll !== false) ensureKnowledgeTopVisible();
  else if (panelEl) panelEl.scrollTop = 0;
}

function selectGift(giftId) {
  state.selectedGiftId = giftId;
  updateActiveHighlights();
  renderPinnedSelection();
  ensureKnowledgeTopVisible();
}

function renderPinnedSelection() {
  if (state.selectedGiftId) {
    const gift = GIFT_TRAPS.find(g => g.id === state.selectedGiftId);
    if (gift) {
      renderGiftCard(gift);
      return;
    }
  }
  const ch = TREE_CHAPTERS.find(c => c.id === state.selectedChapterId) || TREE_CHAPTERS[0];
  const orn = ch.ornaments.find(o => o.id === state.selectedOrnamentId) || ch.ornaments[0];
  renderKnowledgeCard(ch, orn, false);
}

/* --------------------------------------------------------------------------
 * 2. HIỂN THỊ BẢNG THẺ KIẾN THỨC & HỘP QUÀ BẪY THI
 * -------------------------------------------------------------------------- */
function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function highlightText(text) {
  const q = state.searchQuery.trim();
  if (!q) return text;
  const re = new RegExp(`(${escapeRegex(q)})`, "gi");
  return text.replace(re, '<mark class="hl">$1</mark>');
}

function formatPointHtml(text) {
  const colonIdx = text.indexOf(":");
  if (colonIdx > 0 && colonIdx <= 46) {
    const head = text.slice(0, colonIdx + 1);
    const body = text.slice(colonIdx + 1).trim();
    return `<strong class="kp-lead">${highlightText(head)}</strong> ${highlightText(body)}`;
  }
  return highlightText(text);
}

function renderKnowledgeCard(chapter, ornament, isPreview) {
  const subTabsHtml = chapter.ornaments.map(o => `
    <button class="sub-tab ${o.id === ornament.id ? "active" : ""}"
            type="button"
            data-ch="${chapter.id}"
            data-orn="${o.id}">
      ● ${o.label}
    </button>
  `).join("");

  const pointsHtml = ornament.points.map(p => `<li>${formatPointHtml(p)}</li>`).join("");

  const timelineHtml = ornament.timeline && Array.isArray(ornament.timeline.items)
    ? `
      <div class="section-block">
        <div class="section-heading">${highlightText(ornament.timeline.heading)}</div>
        <div class="milestone-list">
          ${ornament.timeline.items.map(ms => `
            <div class="milestone-item">
              <span class="ms-icon" aria-hidden="true">${ms.icon || "📌"}</span>
              <div class="ms-body">
                ${ms.tag ? `<span class="ms-tag">${highlightText(ms.tag)}</span>` : ""}
                <span class="ms-text">${highlightText(ms.text)}</span>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `
    : "";

  const detailsHtml = Array.isArray(ornament.details) && ornament.details.length
    ? `
      <div class="section-block">
        <div class="section-heading">🔬 Chi tiết slide &amp; Ranh giới hay hỏi thi</div>
        <div class="detail-stack">
          ${ornament.details.map((sec, sIdx) => `
            <details class="detail-card" ${sIdx === 0 ? "open" : ""}>
              <summary>${highlightText(sec.heading)}</summary>
              <ul class="detail-sublist">
                ${sec.items.map(it => `<li>${formatPointHtml(it)}</li>`).join("")}
              </ul>
            </details>
          `).join("")}
        </div>
      </div>
    `
    : "";
  const formulasHtml = ornament.formulas.map(f => `
    <div class="formula-item">
      <div>${highlightText(f.expr)}</div>
      <span class="formula-note">${highlightText(f.note)}</span>
    </div>
  `).join("");

  // Gợi ý mở nhanh máy tính nếu đang ở Ch.5 hoặc Ch.6
  let calcQuickBtn = "";
  if (chapter.id === "ch5") {
    calcQuickBtn = `<button class="btn btn-mindmap" id="cardOpenCalcBtn" data-tab="chaining" type="button">🧮 Thử Suy diễn Tiến/Lùi</button>`;
  } else if (chapter.id === "ch6") {
    const tab = ornament.id === "ch6-hopfield" ? "hopfield" : "metrics";
    const lbl = ornament.id === "ch6-hopfield" ? "🧮 Thử máy tính HopField" : "🧮 Thử máy tính Tập mờ / Metrics";
    calcQuickBtn = `<button class="btn btn-mindmap" id="cardOpenCalcBtn" data-tab="${tab}" type="button">${lbl}</button>`;
  }

  panelEl.innerHTML = `
    <div class="panel-top">
      <span class="chapter-badge">🎄 Tầng ${chapter.tier} • ${highlightText(chapter.title)}</span>
      <span class="pin-indicator">${isPreview ? "👁️ Xem trước" : "📌 Đang ghim"}</span>
    </div>
    <h2 class="panel-title">${highlightText(ornament.title)}</h2>
    <p class="panel-subtitle">${highlightText(chapter.subtitle)}</p>

    <div class="sub-orn-tabs">${subTabsHtml}</div>

    <div class="section-block">
      <div class="section-heading">📚 Kiến thức trọng tâm</div>
      <ul class="key-points">${pointsHtml}</ul>
    </div>

    ${timelineHtml}

    ${detailsHtml}

    <div class="section-block">
      <div class="section-heading">📐 Công thức &amp; Ký hiệu cần nhớ</div>
      <div class="formula-box">${formulasHtml}</div>
    </div>

    <div class="tip-box">
      <strong>💡 Mẹo làm trắc nghiệm nhanh:</strong> ${highlightText(ornament.tip)}
    </div>

    <div class="panel-quick-actions">
      <button class="btn btn-play-music" id="cardPracticeChBtn" type="button">📝 Luyện trắc nghiệm ${chapter.shortNav}</button>
      ${calcQuickBtn}
    </div>
  `;

  panelEl.querySelectorAll(".sub-tab").forEach(tab => {
    tab.addEventListener("click", () => selectOrnament(tab.dataset.ch, tab.dataset.orn));
  });
  const practiceBtn = document.getElementById("cardPracticeChBtn");
  if (practiceBtn) {
    practiceBtn.addEventListener("click", () => openQuizModal(chapter.id));
  }
  const calcBtn = document.getElementById("cardOpenCalcBtn");
  if (calcBtn) {
    calcBtn.addEventListener("click", () => openCalcModal(calcBtn.dataset.tab));
  }
  panelEl.scrollTop = 0;
}

function renderGiftCard(gift) {
  const pointsHtml = gift.points.map(p => `<li>${highlightText(p)}</li>`).join("");
  const formulasHtml = gift.formulas.map(f => `
    <div class="formula-item">
      <div>${highlightText(f.expr)}</div>
      <span class="formula-note">${highlightText(f.note)}</span>
    </div>
  `).join("");

  panelEl.innerHTML = `
    <div class="panel-top">
      <span class="chapter-badge gift-badge">${gift.badge}</span>
      <span class="pin-indicator">📌 Hộp quà dưới gốc cây</span>
    </div>
    <h2 class="panel-title">${highlightText(gift.title)}</h2>
    <p class="panel-subtitle">${highlightText(gift.subtitle)}</p>

    <div class="section-block">
      <div class="section-heading">⚠️ Bẫy thi &amp; Phao nhẩm nhanh</div>
      <ul class="key-points">${pointsHtml}</ul>
    </div>

    <div class="section-block">
      <div class="section-heading">⚡ Công thức bỏ túi</div>
      <div class="formula-box">${formulasHtml}</div>
    </div>

    <div class="tip-box">
      <strong>🎯 Ghi nhớ nhanh:</strong> ${highlightText(gift.tip)}
    </div>

    <div class="panel-quick-actions">
      <button class="btn btn-play-music" id="giftOpenQuizBtn" type="button">⏱️ Làm đề 40 câu / 60 phút</button>
      <button class="btn btn-mindmap" id="giftOpenCalcBtn" type="button">🧮 Mở Máy tính thuật toán</button>
    </div>
  `;

  document.getElementById("giftOpenQuizBtn").addEventListener("click", () => openQuizModal());
  document.getElementById("giftOpenCalcBtn").addEventListener("click", () => openCalcModal());
  panelEl.scrollTop = 0;
}

/* --------------------------------------------------------------------------
 * 3. TÌM KIẾM TỪ KHÓA & LÀM SÁNG ĐÈN TRÊN CÂY SVG + MIND MAP
 * -------------------------------------------------------------------------- */
function ornamentSearchBlob(ch, orn) {
  const detailsTxt = Array.isArray(orn.details)
    ? orn.details.flatMap(d => [d.heading, ...(d.items || [])])
    : [];
  const timelineTxt = orn.timeline && Array.isArray(orn.timeline.items)
    ? [orn.timeline.heading, ...orn.timeline.items.flatMap(m => [m.tag || "", m.text || ""])]
    : [];
  return [
    ch.title, ch.subtitle, ch.shortNav,
    orn.label, orn.title,
    ...orn.points,
    ...timelineTxt,
    ...detailsTxt,
    ...orn.formulas.map(f => `${f.expr} ${f.note}`),
    orn.tip
  ].join(" ").toLowerCase();
}

function giftSearchBlob(gift) {
  return [
    gift.label, gift.title, gift.subtitle,
    ...gift.points,
    ...gift.formulas.map(f => `${f.expr} ${f.note}`),
    gift.tip
  ].join(" ").toLowerCase();
}

function updateActiveHighlights() {
  const q = state.searchQuery.trim().toLowerCase();
  const matchedOrnaments = [];
  const matchedChapters = new Set();
  const matchedGifts = [];

  if (q) {
    TREE_CHAPTERS.forEach(ch => {
      ch.ornaments.forEach(orn => {
        if (ornamentSearchBlob(ch, orn).includes(q)) {
          matchedOrnaments.push({ chId: ch.id, ornId: orn.id });
          matchedChapters.add(ch.id);
        }
      });
    });
    GIFT_TRAPS.forEach(g => {
      if (giftSearchBlob(g).includes(q)) matchedGifts.push(g.id);
    });
  }

  // Thanh Nav 6 chương
  chapterNavEl.querySelectorAll(".nav-pill").forEach(btn => {
    btn.classList.toggle("active", !state.selectedGiftId && btn.dataset.ch === state.selectedChapterId);
  });

  // Cây SVG: Tầng, Quả châu, Hộp quà
  const svg = document.getElementById("treeSvg");
  if (svg) {
    svg.querySelectorAll(".svg-tier").forEach(tierEl => {
      const chId = tierEl.dataset.ch;
      tierEl.classList.toggle("active-tier", !state.selectedGiftId && chId === state.selectedChapterId);
      tierEl.classList.toggle("dimmed", Boolean(q) && !matchedChapters.has(chId));
    });

    svg.querySelectorAll(".svg-ornament").forEach(ornEl => {
      const ornId = ornEl.dataset.orn;
      const isMatched = matchedOrnaments.some(m => m.ornId === ornId);
      ornEl.classList.toggle("selected-orn", !state.selectedGiftId && ornId === state.selectedOrnamentId);
      ornEl.classList.toggle("search-match", Boolean(q) && isMatched);
      ornEl.classList.toggle("dimmed", Boolean(q) && !isMatched);
    });

    svg.querySelectorAll(".svg-gift").forEach(gEl => {
      const gid = gEl.dataset.gift;
      const isHit = matchedGifts.includes(gid);
      gEl.classList.toggle("selected-gift", state.selectedGiftId === gid);
      gEl.classList.toggle("search-match", Boolean(q) && isHit);
      gEl.classList.toggle("dimmed", Boolean(q) && !isHit);
    });
  }

  if (typeof syncMindmapState === "function") {
    syncMindmapState(matchedOrnaments, matchedChapters);
  }

  if (q) {
    const totalHits = matchedOrnaments.length + matchedGifts.length;
    searchStatusEl.style.display = "block";
    if (totalHits > 0) {
      searchStatusEl.innerHTML = `✨ Tìm thấy <strong>${totalHits}</strong> cụm kiến thức khớp từ khóa "<mark class="hl">${state.searchQuery.trim()}</mark>" — các quả châu/hộp quà tương ứng đã phát sáng trên cây!`;
    } else {
      searchStatusEl.innerHTML = `❄️ Không tìm thấy từ khóa "<strong>${state.searchQuery.trim()}</strong>". Hãy thử: <em>PEAS, Nhánh cận, Wong.H, mờ, Precision, Hopfield</em>.`;
    }
  } else {
    searchStatusEl.style.display = "none";
  }

  return { matchedOrnaments, matchedGifts };
}

function applySearch(queryText) {
  state.searchQuery = queryText;
  clearSearchBtn.style.display = queryText ? "block" : "none";
  const { matchedOrnaments, matchedGifts } = updateActiveHighlights();

  if (queryText.trim()) {
    if (matchedOrnaments.length > 0) {
      state.selectedGiftId = null;
      state.selectedChapterId = matchedOrnaments[0].chId;
      state.selectedOrnamentId = matchedOrnaments[0].ornId;
      updateActiveHighlights();
      renderPinnedSelection();
    } else if (matchedGifts.length > 0) {
      state.selectedGiftId = matchedGifts[0];
      updateActiveHighlights();
      renderPinnedSelection();
    }
  } else {
    renderPinnedSelection();
  }
}

searchInputEl.addEventListener("input", (e) => applySearch(e.target.value));
clearSearchBtn.addEventListener("click", () => {
  searchInputEl.value = "";
  applySearch("");
  searchInputEl.focus();
});

document.querySelectorAll(".hint-chip").forEach(chip => {
  chip.addEventListener("click", () => {
    const q = chip.dataset.q;
    searchInputEl.value = q;
    applySearch(q);
  });
});

toggleLightsBtn.addEventListener("click", () => {
  state.lightsOn = !state.lightsOn;
  document.body.classList.toggle("lights-active", state.lightsOn);
  toggleLightsBtn.classList.toggle("on", state.lightsOn);
  toggleLightsBtn.textContent = state.lightsOn ? "💡 Đèn: Bật" : "💡 Đèn: Tắt";
});

/* --------------------------------------------------------------------------
 * 4. FLASHCARD NGÔI SAO (BỘ SLIDE + 71 CÂU FIT-NEU CNTT1140)
 * -------------------------------------------------------------------------- */
const flashcardModal = document.getElementById("flashcardModal");
const flashcardCard = document.getElementById("flashcardCard");
const fcCounter = document.getElementById("fcCounter");
const fcMastered = document.getElementById("fcMastered");
const fcChapterTag = document.getElementById("fcChapterTag");
const fcQuestion = document.getElementById("fcQuestion");
const fcAnswer = document.getElementById("fcAnswer");
const fcFilterSelect = document.getElementById("fcFilterSelect");
const fcStatusTag = document.getElementById("fcStatusTag");
const fcFeedbackMsg = document.getElementById("fcFeedbackMsg");
const fcMarkMasteredBtn = document.getElementById("fcMarkMasteredBtn");
const fcMarkReviewBtn = document.getElementById("fcMarkReviewBtn");

function getFilteredFlashcards() {
  const f = fcFilterSelect ? fcFilterSelect.value : "NEU_ALL";
  const store = typeof loadStudyStore === "function" ? loadStudyStore() : { fcStatus: {} };
  if (f === "ALL") return FLASHCARDS;
  if (f === "NEU_ALL") return FLASHCARDS.filter(c => c.ch.startsWith("NEU •"));
  if (f === "SLIDE") return FLASHCARDS.filter(c => !c.ch.startsWith("NEU •"));
  if (f === "NEED_REVIEW") return FLASHCARDS.filter(c => store.fcStatus[c.fcId] === "review");
  if (f === "MASTERED") return FLASHCARDS.filter(c => store.fcStatus[c.fcId] === "mastered");
  return FLASHCARDS.filter(c => c.ch === f);
}

function updateFlashcardFilterCounts() {
  if (!fcFilterSelect || typeof loadStudyStore !== "function") return;
  const store = loadStudyStore();
  const revCount = FLASHCARDS.filter(c => store.fcStatus[c.fcId] === "review").length;
  const okCount = FLASHCARDS.filter(c => store.fcStatus[c.fcId] === "mastered").length;
  const slideCount = FLASHCARDS.filter(c => !c.ch.startsWith("NEU •")).length;
  const neuCount = FLASHCARDS.filter(c => c.ch.startsWith("NEU •")).length;
  const allOpt = fcFilterSelect.querySelector('option[value="ALL"]');
  const slideOpt = fcFilterSelect.querySelector('option[value="SLIDE"]');
  const neuOpt = fcFilterSelect.querySelector('option[value="NEU_ALL"]');
  const revOpt = fcFilterSelect.querySelector('option[value="NEED_REVIEW"]');
  const okOpt = fcFilterSelect.querySelector('option[value="MASTERED"]');
  if (allOpt) allOpt.textContent = `Tất cả (${FLASHCARDS.length} thẻ)`;
  if (slideOpt) slideOpt.textContent = `Tóm tắt & Chi tiết Slide (${slideCount} thẻ)`;
  if (neuOpt) neuOpt.textContent = `FIT-NEU CNTT1140 (${neuCount} câu)`;
  if (revOpt) revOpt.textContent = `🔁 Thẻ chưa nhớ (${revCount})`;
  if (okOpt) okOpt.textContent = `✅ Thẻ đã nhớ (${okCount})`;
}

function renderFlashcard() {
  updateFlashcardFilterCounts();
  const list = getFilteredFlashcards();
  const store = typeof loadStudyStore === "function" ? loadStudyStore() : { fcStatus: {} };
  const totalOk = FLASHCARDS.filter(c => store.fcStatus[c.fcId] === "mastered").length;
  const totalRev = FLASHCARDS.filter(c => store.fcStatus[c.fcId] === "review").length;
  fcMastered.textContent = `Đã nhớ: ${totalOk} • Chưa nhớ: ${totalRev}`;

  if (!list.length) {
    flashcardCard.classList.remove("flipped");
    fcCounter.textContent = "0 / 0";
    fcChapterTag.textContent = "Danh sách trống";
    fcQuestion.textContent = "Tuyệt vời! Hiện chưa có thẻ nào trong mục lọc này. Bạn hãy chọn bộ thẻ khác ở menu phía trên nhé.";
    fcAnswer.textContent = "Chọn 'Tất cả (87 thẻ)' hoặc 'FIT-NEU CNTT1140' để tiếp tục ôn tập.";
    if (fcStatusTag) {
      fcStatusTag.textContent = "Không có thẻ";
      fcStatusTag.className = "fc-status-pill";
    }
    if (fcMarkMasteredBtn) fcMarkMasteredBtn.classList.remove("active");
    if (fcMarkReviewBtn) fcMarkReviewBtn.classList.remove("active");
    return;
  }

  if (state.fcIndex >= list.length) state.fcIndex = 0;
  const card = list[state.fcIndex];
  const globalIdx = FLASHCARDS.indexOf(card);
  state.fcVisited.add(globalIdx);

  const memState = store.fcStatus[card.fcId] || "";
  if (fcStatusTag) {
    fcStatusTag.className = "fc-status-pill " + (memState === "mastered" ? "ok" : memState === "review" ? "rev" : "");
    fcStatusTag.textContent = memState === "mastered"
      ? "✅ Đã nhớ"
      : memState === "review"
        ? "🔁 Chưa nhớ (cần xem lại)"
        : "🆕 Chưa đánh dấu";
  }
  if (fcMarkMasteredBtn) fcMarkMasteredBtn.classList.toggle("active", memState === "mastered");
  if (fcMarkReviewBtn) fcMarkReviewBtn.classList.toggle("active", memState === "review");

  flashcardCard.classList.remove("flipped");
  fcCounter.textContent = `Thẻ ${state.fcIndex + 1} / ${list.length}`;
  fcChapterTag.textContent = card.ch;
  fcQuestion.textContent = card.q;
  fcAnswer.textContent = card.a;
}

function setFlashcardStatus(status) {
  const list = getFilteredFlashcards();
  if (!list.length || typeof loadStudyStore !== "function") return;
  const card = list[state.fcIndex];
  const store = loadStudyStore();
  if (store.fcStatus[card.fcId] === status) {
    delete store.fcStatus[card.fcId];
    if (fcFeedbackMsg) fcFeedbackMsg.textContent = "Đã bỏ đánh dấu thẻ.";
  } else {
    store.fcStatus[card.fcId] = status;
    if (status === "mastered") {
      if (typeof playFeedbackSfx === "function") playFeedbackSfx("correct");
      if (fcFeedbackMsg) fcFeedbackMsg.textContent = "🎉 Làm tốt lắm! Đã đánh dấu Đã nhớ!";
    } else {
      if (typeof playFeedbackSfx === "function") playFeedbackSfx("wrong");
      if (fcFeedbackMsg) fcFeedbackMsg.textContent = "💪 Đã đánh dấu Chưa nhớ — cố gắng nhé!";
    }
  }
  saveStudyStore(store);
  if (typeof updateStudyReminderBar === "function") updateStudyReminderBar();
  renderFlashcard();
}

function openFlashcardRandom() {
  if (fcFeedbackMsg) fcFeedbackMsg.textContent = "";
  const list = getFilteredFlashcards();
  state.fcIndex = Math.floor(Math.random() * Math.max(1, list.length));
  renderFlashcard();
  flashcardModal.classList.add("open");
}

function openFlashcardByFilter(filterVal) {
  if (fcFilterSelect) fcFilterSelect.value = filterVal;
  if (fcFeedbackMsg) fcFeedbackMsg.textContent = "";
  state.fcIndex = 0;
  renderFlashcard();
  flashcardModal.classList.add("open");
}

if (fcFilterSelect) {
  fcFilterSelect.addEventListener("change", () => {
    if (fcFeedbackMsg) fcFeedbackMsg.textContent = "";
    state.fcIndex = 0;
    renderFlashcard();
  });
}

if (fcMarkMasteredBtn) fcMarkMasteredBtn.addEventListener("click", () => setFlashcardStatus("mastered"));
if (fcMarkReviewBtn) fcMarkReviewBtn.addEventListener("click", () => setFlashcardStatus("review"));

document.getElementById("openFlashcardBtn").addEventListener("click", openFlashcardRandom);
document.getElementById("closeFlashcardBtn").addEventListener("click", () => flashcardModal.classList.remove("open"));
flashcardModal.addEventListener("click", (e) => {
  if (e.target === flashcardModal) flashcardModal.classList.remove("open");
});
function toggleFlashcardFlip() {
  flashcardCard.classList.toggle("flipped");
  if (typeof playFeedbackSfx === "function") playFeedbackSfx("flip");
}

flashcardCard.addEventListener("click", toggleFlashcardFlip);
document.getElementById("fcFlipBtn").addEventListener("click", toggleFlashcardFlip);
document.getElementById("fcNextBtn").addEventListener("click", () => {
  if (fcFeedbackMsg) fcFeedbackMsg.textContent = "";
  const list = getFilteredFlashcards();
  if (!list.length) return;
  state.fcIndex = (state.fcIndex + 1) % list.length;
  renderFlashcard();
});
document.getElementById("fcRandomBtn").addEventListener("click", () => {
  if (fcFeedbackMsg) fcFeedbackMsg.textContent = "";
  const list = getFilteredFlashcards();
  if (!list.length) return;
  let next = state.fcIndex;
  while (next === state.fcIndex && list.length > 1) {
    next = Math.floor(Math.random() * list.length);
  }
  state.fcIndex = next;
  renderFlashcard();
});

/* --------------------------------------------------------------------------
 * 5. TUYẾT RƠI ĐA LỚP & SAO ĐÊM TRONG KHUNG CÂY THÔNG
 * -------------------------------------------------------------------------- */
function initSnow() {
  const canvas = document.getElementById("snowCanvas");
  const ctx = canvas.getContext("2d");
  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const flakes = Array.from({ length: 95 }, (_, idx) => {
    const layer = idx % 3;
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      r: layer === 0 ? 1.1 + Math.random() : (layer === 1 ? 1.8 + Math.random() * 1.4 : 2.8 + Math.random() * 1.6),
      vy: layer === 0 ? 0.35 + Math.random() * 0.45 : (layer === 1 ? 0.65 + Math.random() * 0.6 : 1.0 + Math.random() * 0.75),
      vx: (Math.random() - 0.5) * 0.45,
      alpha: layer === 0 ? 0.45 : (layer === 1 ? 0.7 : 0.92),
      phase: Math.random() * Math.PI * 2
    };
  });

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (const f of flakes) {
      f.y += f.vy;
      f.phase += 0.016;
      f.x += f.vx + Math.sin(f.phase) * 0.42;

      if (f.y > h + 8) { f.y = -8; f.x = Math.random() * w; }
      if (f.x > w + 8) f.x = -8;
      if (f.x < -8) f.x = w + 8;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
      ctx.strokeStyle = "rgba(96, 165, 250, 0.42)";
      ctx.lineWidth = 0.7;
      ctx.fill();
      ctx.stroke();
    }
    requestAnimationFrame(draw);
  }
  draw();
}

function initNightSkyCanvas() {
  const canvas = document.getElementById("nightSkyCanvas");
  const stage = document.getElementById("treeStage");
  if (!canvas || !stage) return;
  const ctx = canvas.getContext("2d");

  const resize = () => {
    canvas.width = stage.clientWidth;
    canvas.height = stage.clientHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  const stars = Array.from({ length: 65 }, () => ({
    x: Math.random(),
    y: Math.random() * 0.78,
    r: 0.7 + Math.random() * 1.4,
    phase: Math.random() * Math.PI * 2,
    speed: 0.018 + Math.random() * 0.025
  }));

  const stageSnow = Array.from({ length: 55 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1.0 + Math.random() * 2.0,
    vy: 0.0012 + Math.random() * 0.002,
    phase: Math.random() * Math.PI * 2
  }));

  function render() {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    for (const s of stars) {
      s.phase += s.speed;
      const a = 0.25 + 0.65 * (0.5 + 0.5 * Math.sin(s.phase));
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(254, 249, 195, ${a})`;
      ctx.fill();
    }

    for (const f of stageSnow) {
      f.y = (f.y + f.vy) % 1.0;
      f.phase += 0.02;
      const fx = ((f.x + 0.006 * Math.sin(f.phase)) + 1) % 1;
      ctx.beginPath();
      ctx.arc(fx * w, f.y * h, f.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
      ctx.fill();
    }

    requestAnimationFrame(render);
  }
  render();
}

/* --------------------------------------------------------------------------
 * 6. NHẠC GIÁNG SINH WEB AUDIO API KÈM LỜI CHẠY KARAOKE ĐỒNG BỘ
 * -------------------------------------------------------------------------- */
const NOTE_FREQ = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00
};

const CHRISTMAS_SONGS = {
  merry: {
    title: "We Wish You a Merry Christmas",
    beatMs: 360,
    lines: [
      {
        words: ["We", "wish", "you", "a", "Mer-ry", "Christ-mas,"],
        notes: [
          ["G4", 1, 0, "C4"], ["C5", 1, 1], ["C5", 0.5, 2], ["D5", 0.5, 3],
          ["C5", 0.5, 4], ["B4", 0.5, 4], ["A4", 1, 5, "F4"], ["A4", 1, 5]
        ]
      },
      {
        words: ["We", "wish", "you", "a", "Mer-ry", "Christ-mas,"],
        notes: [
          ["A4", 1, 0, "D4"], ["D5", 1, 1], ["D5", 0.5, 2], ["E5", 0.5, 3],
          ["D5", 0.5, 4], ["C5", 0.5, 4], ["B4", 1, 5, "G4"], ["G4", 1, 5]
        ]
      },
      {
        words: ["We", "wish", "you", "a", "Mer-ry", "Christ-mas,"],
        notes: [
          ["G4", 1, 0, "E4"], ["E5", 1, 1], ["E5", 0.5, 2], ["F5", 0.5, 3],
          ["E5", 0.5, 4], ["D5", 0.5, 4], ["C5", 1, 5, "A4"], ["A4", 1, 5]
        ]
      },
      {
        words: ["And", "a", "Hap-py", "New", "Year!"],
        notes: [
          ["G4", 0.5, 0, "G4"], ["G4", 0.5, 1], ["A4", 1, 2, "F4"],
          ["D5", 1, 2], ["B4", 1, 3, "G4"], ["C5", 2.2, 4, "C4"]
        ]
      },
      {
        words: ["Good", "ti-dings", "we", "bring,", "to", "you", "and", "your", "kin,"],
        notes: [
          ["G4", 1, 0, "C4"], ["C5", 1, 1], ["C5", 1, 2], ["C5", 1, 3], ["B4", 2, 3, "G4"],
          ["B4", 1, 4], ["C5", 1, 5], ["B4", 1, 6], ["A4", 1, 7, "D4"], ["G4", 2, 8, "G4"]
        ]
      },
      {
        words: ["Good", "ti-dings", "for", "Christ-mas,", "and", "a", "Hap-py", "New", "Year!"],
        notes: [
          ["D5", 1, 0, "G4"], ["E5", 1, 1], ["D5", 1, 2], ["C5", 1, 3, "C4"],
          ["G5", 1, 3], ["G4", 1, 3], ["G4", 0.5, 4], ["G4", 0.5, 5],
          ["A4", 1, 6, "F4"], ["D5", 1, 6], ["B4", 1, 7, "G4"], ["C5", 2.5, 8, "C4"]
        ]
      }
    ]
  },
  jingle: {
    title: "Jingle Bells",
    beatMs: 300,
    lines: [
      {
        words: ["Jin-gle", "bells,", "jin-gle", "bells,", "jin-gle", "all", "the", "way!"],
        notes: [
          ["E5", 1, 0, "C4"], ["E5", 1, 0], ["E5", 2, 1],
          ["E5", 1, 2, "C4"], ["E5", 1, 2], ["E5", 2, 3],
          ["E5", 1, 4, "C4"], ["G5", 1, 4], ["C5", 1.5, 5], ["D5", 0.5, 6], ["E5", 3.5, 7, "C4"]
        ]
      },
      {
        words: ["Oh", "what", "fun", "it", "is", "to", "ride", "in", "a", "one-horse", "o-pen", "sleigh!"],
        notes: [
          ["F5", 1, 0, "F4"], ["F5", 1, 1], ["F5", 1.5, 2], ["F5", 0.5, 3],
          ["F5", 1, 4], ["E5", 1, 5, "C4"], ["E5", 1, 6], ["E5", 0.5, 7], ["E5", 0.5, 8],
          ["E5", 1, 9, "G4"], ["D5", 1, 9], ["D5", 1, 10], ["E5", 1, 10], ["D5", 2, 10], ["G5", 2, 11, "G4"]
        ]
      }
    ]
  }
};

const musicPlayer = { ctx: null, isPlaying: false, songKey: "merry", lineIdx: 0, noteIdx: 0, timerId: null };
const musicCardEl = document.getElementById("musicCard");
const playMusicBtn = document.getElementById("playMusicBtn");
const headerMusicBtn = document.getElementById("headerMusicBtn");
const songSelectEl = document.getElementById("songSelect");
const lyricCurrentEl = document.getElementById("lyricCurrent");
const lyricNextEl = document.getElementById("lyricNext");
const musicSongLabelEl = document.getElementById("musicSongLabel");

function playBellTone(freq, durationSec, gainPeak = 0.14) {
  if (!musicPlayer.ctx || !freq) return;
  const now = musicPlayer.ctx.currentTime;
  const osc1 = musicPlayer.ctx.createOscillator();
  const osc2 = musicPlayer.ctx.createOscillator();
  const gain = musicPlayer.ctx.createGain();
  const harmGain = musicPlayer.ctx.createGain();

  osc1.type = "triangle";
  osc1.frequency.setValueAtTime(freq, now);
  osc2.type = "sine";
  osc2.frequency.setValueAtTime(freq * 2, now);
  harmGain.gain.setValueAtTime(0.22, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0008, now + Math.max(0.18, durationSec * 1.15));

  osc1.connect(gain);
  osc2.connect(harmGain);
  harmGain.connect(gain);
  gain.connect(musicPlayer.ctx.destination);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + durationSec * 1.25);
  osc2.stop(now + durationSec * 1.25);
}

function renderLyricsDisplay(activeWordIdx) {
  const song = CHRISTMAS_SONGS[musicPlayer.songKey];
  const currLine = song.lines[musicPlayer.lineIdx];
  const nextLine = song.lines[(musicPlayer.lineIdx + 1) % song.lines.length];

  lyricCurrentEl.innerHTML = currLine.words.map((w, idx) => {
    let cls = "lyric-word";
    if (idx < activeWordIdx) cls += " sung";
    else if (idx === activeWordIdx) cls += " active";
    return `<span class="${cls}">${w}</span>`;
  }).join(" ");
  lyricNextEl.textContent = `Tiếp theo: ${nextLine.words.join(" ")}`;
}

function scheduleNextNote() {
  if (!musicPlayer.isPlaying) return;
  const song = CHRISTMAS_SONGS[musicPlayer.songKey];
  const currLine = song.lines[musicPlayer.lineIdx];
  const [noteName, beats, wordIdx, bassNote] = currLine.notes[musicPlayer.noteIdx];
  const durMs = beats * song.beatMs;

  playBellTone(NOTE_FREQ[noteName], durMs / 1000, 0.14);
  if (bassNote && NOTE_FREQ[bassNote]) {
    playBellTone(NOTE_FREQ[bassNote] / 2, (durMs / 1000) * 1.6, 0.06);
  }
  renderLyricsDisplay(wordIdx);

  musicPlayer.noteIdx += 1;
  if (musicPlayer.noteIdx >= currLine.notes.length) {
    musicPlayer.noteIdx = 0;
    musicPlayer.lineIdx = (musicPlayer.lineIdx + 1) % song.lines.length;
  }
  musicPlayer.timerId = setTimeout(scheduleNextNote, durMs);
}

function syncMusicButtons() {
  const playing = musicPlayer.isPlaying;
  musicCardEl.classList.toggle("playing", playing);
  playMusicBtn.classList.toggle("playing", playing);
  headerMusicBtn.classList.toggle("playing", playing);
  playMusicBtn.textContent = playing ? "⏸ Tạm dừng" : "▶ Phát nhạc";
  headerMusicBtn.textContent = playing ? "⏸ Dừng" : "🎵 Nhạc";
  musicSongLabelEl.textContent = playing
    ? `🎶 Đang phát: ${CHRISTMAS_SONGS[musicPlayer.songKey].title}`
    : "🎵 Nhạc Giáng Sinh Kèm Lời";
}

function toggleMusic() {
  if (!musicPlayer.ctx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    musicPlayer.ctx = new AudioCtx();
  }
  if (musicPlayer.ctx.state === "suspended") musicPlayer.ctx.resume();

  musicPlayer.isPlaying = !musicPlayer.isPlaying;
  clearTimeout(musicPlayer.timerId);
  syncMusicButtons();
  if (musicPlayer.isPlaying) scheduleNextNote();
}

playMusicBtn.addEventListener("click", toggleMusic);
headerMusicBtn.addEventListener("click", toggleMusic);
songSelectEl.addEventListener("change", (e) => {
  musicPlayer.songKey = e.target.value;
  musicPlayer.lineIdx = 0;
  musicPlayer.noteIdx = 0;
  clearTimeout(musicPlayer.timerId);
  syncMusicButtons();
  renderLyricsDisplay(-1);
  if (musicPlayer.isPlaying) scheduleNextNote();
});

/* --------------------------------------------------------------------------
 * 7. SƠ ĐỒ TƯ DUY (MIND MAP) TƯƠNG TÁC ĐỒNG BỘ 6 CHƯƠNG
 * -------------------------------------------------------------------------- */
const MM_COLORS = {
  ch1: { stroke: "#d97706", fill: "#fef3c7", text: "#92400e", leafFill: "#fffbeb" },
  ch2: { stroke: "#2563eb", fill: "#dbeafe", text: "#1e40af", leafFill: "#eff6ff" },
  ch3: { stroke: "#0d9488", fill: "#ccfbf1", text: "#115e59", leafFill: "#f0fdfa" },
  ch4: { stroke: "#e11d48", fill: "#ffe4e6", text: "#9f1239", leafFill: "#fff1f2" },
  ch5: { stroke: "#7c3aed", fill: "#ede9fe", text: "#5b21b6", leafFill: "#f5f3ff" },
  ch6: { stroke: "#16a34a", fill: "#dcfce7", text: "#166534", leafFill: "#f0fdf4" }
};

const mindmapState = {
  collapsed: new Set(),
  collapsedOrns: new Set(),
  focusChapter: "all",
  zoom: 1.0
};
const mindmapSvg = document.getElementById("mindmapSvg");
const mindmapCanvasWrap = document.getElementById("mindmapCanvasWrap");
const mmPreviewBar = document.getElementById("mmPreviewBar");
const mmChapterFilterEl = document.getElementById("mmChapterFilter");

function bezierPath(x1, y1, x2, y2) {
  const mx = (x1 + x2) / 2;
  return `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
}

function wrapMindmapText(text, maxChars) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [""];
  const lines = [];
  let current = "";
  for (const w of words) {
    const candidate = current ? `${current} ${w}` : w;
    if (candidate.length <= maxChars || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = w;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function appendWrappedSvgText(parent, x, centerY, lines, opts = {}) {
  const fontSize = opts.fontSize || 12.5;
  const lineHeight = opts.lineHeight || Math.round(fontSize * 1.24);
  const totalSpan = (lines.length - 1) * lineHeight;
  const firstBaselineY = centerY - totalSpan / 2 + fontSize * 0.35;

  const textEl = createSvgNode("text", {
    x,
    y: firstBaselineY,
    "text-anchor": opts.align === "left" ? "start" : "middle",
    "font-size": fontSize,
    "font-weight": opts.fontWeight || 600,
    fill: opts.fill || "#0f172a"
  });

  lines.forEach((line, idx) => {
    const tspan = createSvgNode("tspan", {
      x,
      dy: idx === 0 ? 0 : lineHeight
    }, line);
    textEl.appendChild(tspan);
  });

  parent.appendChild(textEl);
}

function getOrnamentDetailNodes(orn) {
  const items = [];
  (orn.points || []).forEach(pt => {
    items.push({ kind: "point", text: `📌 ${pt}` });
  });
  if (orn.timeline && Array.isArray(orn.timeline.items)) {
    orn.timeline.items.forEach(it => {
      items.push({ kind: "timeline", text: `${it.icon} ${it.tag}: ${it.text}` });
    });
  }
  if (Array.isArray(orn.formulas)) {
    orn.formulas.forEach(f => {
      items.push({ kind: "formula", text: `📐 ${f.expr}${f.note ? ` — ${f.note}` : ""}` });
    });
  }
  if (orn.tip) {
    items.push({ kind: "tip", text: `💡 Mẹo thi: ${orn.tip}` });
  }
  return items;
}

function scrollToKnowledgeContent() {
  const header = document.querySelector(".top-header");
  const headerH = header ? header.getBoundingClientRect().height : 0;
  const targetEl = window.innerWidth <= 980
    ? document.getElementById("knowledgePanel")
    : document.querySelector(".main-grid");
  if (!targetEl) return;
  const y = Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - headerH - 12);
  window.scrollTo({ top: y, behavior: "smooth" });
}

function renderSingleChapterMindmap(ch) {
  const pal = MM_COLORS[ch.id] || MM_COLORS.ch1;
  const rootX = 128, rootW = 216;
  const ornX = 398, ornW = 216;
  const subX = 890, subW = 680;
  const subLeft = subX - subW / 2;
  const padTop = 26, ornGap = 20, subGap = 8;

  let cursorY = padTop;
  let totalDetailCount = 0;

  const branchLayouts = ch.ornaments.map(orn => {
    const isCollapsed = mindmapState.collapsedOrns.has(orn.id);
    const rawDetails = getOrnamentDetailNodes(orn);
    totalDetailCount += rawDetails.length;
    const details = isCollapsed ? [] : rawDetails;

    const ornLines = wrapMindmapText(orn.label, 18);
    const ornH = Math.max(48, ornLines.length * 16 + 20);

    const subBoxes = details.map(d => {
      const lines = wrapMindmapText(d.text, 84);
      const h = Math.max(32, lines.length * 16 + 12);
      return { ...d, lines, h };
    });

    const subsTotalH = subBoxes.length
      ? subBoxes.reduce((acc, b) => acc + b.h, 0) + (subBoxes.length - 1) * subGap
      : 0;
    const blockH = Math.max(ornH, subsTotalH);
    const blockTop = cursorY;
    const ornY = blockTop + blockH / 2;

    let subCursor = blockTop + (blockH - subsTotalH) / 2;
    const positionedSubs = subBoxes.map(b => {
      const cy = subCursor + b.h / 2;
      subCursor += b.h + subGap;
      return { ...b, cy };
    });

    cursorY += blockH + ornGap;
    return { orn, isCollapsed, ornLines, ornH, ornY, positionedSubs, totalCount: rawDetails.length };
  });

  const totalHeight = Math.max(420, cursorY - ornGap + padTop);
  mindmapSvg.setAttribute("viewBox", `0 0 1260 ${totalHeight}`);

  const edgesGroup = createSvgNode("g");
  const nodesGroup = createSvgNode("g");
  mindmapSvg.appendChild(edgesGroup);
  mindmapSvg.appendChild(nodesGroup);

  const rootY = totalHeight / 2;
  const chTopic = ch.shortNav.replace(/^Ch\.\d+\s*/i, "");
  const rootLines = [`Chương ${ch.tier}`, ...wrapMindmapText(chTopic, 20), `${ch.ornaments.length} nhánh • ${totalDetailCount} ý`];
  const rootH = Math.max(78, rootLines.length * 18 + 20);

  branchLayouts.forEach(bl => {
    edgesGroup.appendChild(createSvgNode("path", {
      d: bezierPath(rootX + rootW / 2, rootY, ornX - ornW / 2, bl.ornY),
      class: "mm-edge", "data-ch": ch.id, stroke: pal.stroke, "stroke-width": 3, opacity: 0.85
    }));

    bl.positionedSubs.forEach(sub => {
      edgesGroup.appendChild(createSvgNode("path", {
        d: bezierPath(ornX + ornW / 2, bl.ornY, subLeft, sub.cy),
        class: "mm-edge mm-leaf-edge mm-sub-edge",
        "data-ch": ch.id,
        "data-orn": bl.orn.id,
        "data-text": sub.text.toLowerCase(),
        stroke: sub.kind === "formula" ? "#3b82f6" : sub.kind === "tip" ? "#d97706" : pal.stroke,
        "stroke-width": 1.8,
        opacity: 0.65
      }));

      let boxFill = pal.leafFill;
      let boxStroke = pal.stroke;
      let textFill = "#0f172a";
      if (sub.kind === "formula") {
        boxFill = "#eff6ff";
        boxStroke = "#3b82f6";
        textFill = "#1e3a8a";
      } else if (sub.kind === "tip") {
        boxFill = "#fffbeb";
        boxStroke = "#d97706";
        textFill = "#92400e";
      } else if (sub.kind === "timeline") {
        boxFill = "#ffffff";
        textFill = "#1e293b";
      }

      const subG = createSvgNode("g", {
        class: "mm-node mm-sub-node",
        "data-ch": ch.id,
        "data-orn": bl.orn.id,
        "data-text": sub.text.toLowerCase()
      });
      subG.appendChild(createSvgNode("rect", {
        x: subLeft, y: sub.cy - sub.h / 2, width: subW, height: sub.h, rx: 10,
        fill: boxFill, stroke: boxStroke, "stroke-width": 1.5
      }));
      appendWrappedSvgText(subG, subLeft + 14, sub.cy, sub.lines, {
        align: "left",
        fontSize: 12.2,
        lineHeight: 16,
        fontWeight: sub.kind === "formula" || sub.kind === "tip" ? 600 : 500,
        fill: textFill
      });
      subG.addEventListener("click", () => {
        selectOrnament(ch.id, bl.orn.id);
        scrollToKnowledgeContent();
      });
      nodesGroup.appendChild(subG);
    });

    const ornG = createSvgNode("g", { class: "mm-node mm-leaf-node", "data-ch": ch.id, "data-orn": bl.orn.id });
    ornG.appendChild(createSvgNode("rect", {
      x: ornX - ornW / 2, y: bl.ornY - bl.ornH / 2, width: ornW, height: bl.ornH, rx: 13,
      fill: pal.fill, stroke: pal.stroke, "stroke-width": 2.2
    }));
    appendWrappedSvgText(ornG, ornX - 12, bl.ornY, bl.ornLines, {
      fontSize: 12.8,
      lineHeight: 16,
      fontWeight: 700,
      fill: pal.text
    });

    const toggleX = ornX + ornW / 2 - 16;
    const toggleG = createSvgNode("g", { style: "cursor:pointer;" });
    toggleG.appendChild(createSvgNode("circle", { cx: toggleX, cy: bl.ornY, r: 10, fill: "#ffffff", stroke: pal.stroke, "stroke-width": 1.5 }));
    toggleG.appendChild(createSvgNode("text", { x: toggleX, y: bl.ornY + 4, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: pal.text }, bl.isCollapsed ? "+" : "−"));
    toggleG.addEventListener("click", (e) => {
      e.stopPropagation();
      if (mindmapState.collapsedOrns.has(bl.orn.id)) mindmapState.collapsedOrns.delete(bl.orn.id);
      else mindmapState.collapsedOrns.add(bl.orn.id);
      renderMindmap();
      updateActiveHighlights();
    });
    ornG.addEventListener("click", () => {
      selectOrnament(ch.id, bl.orn.id);
      scrollToKnowledgeContent();
    });
    ornG.appendChild(toggleG);
    nodesGroup.appendChild(ornG);
  });

  const rootG = createSvgNode("g", { class: "mm-node mm-chapter-node", "data-ch": ch.id });
  rootG.appendChild(createSvgNode("rect", {
    x: rootX - rootW / 2, y: rootY - rootH / 2, width: rootW, height: rootH, rx: 16,
    fill: pal.fill, stroke: pal.stroke, "stroke-width": 3
  }));
  appendWrappedSvgText(rootG, rootX, rootY, rootLines, {
    fontSize: 13.2,
    lineHeight: 18,
    fontWeight: 700,
    fill: pal.text
  });
  rootG.addEventListener("click", () => {
    ch.ornaments.forEach(o => mindmapState.collapsedOrns.delete(o.id));
    renderMindmap();
    updateActiveHighlights();
  });
  nodesGroup.appendChild(rootG);
  renderMindmapPreview();
}

function renderMindmap() {
  if (!mindmapSvg) return;
  mindmapSvg.innerHTML = "";
  if (mmChapterFilterEl && mmChapterFilterEl.value !== mindmapState.focusChapter) {
    mmChapterFilterEl.value = mindmapState.focusChapter;
  }

  if (mindmapState.focusChapter !== "all") {
    const targetCh = TREE_CHAPTERS.find(c => c.id === mindmapState.focusChapter);
    if (targetCh) {
      renderSingleChapterMindmap(targetCh);
      return;
    }
  }

  mindmapSvg.setAttribute("viewBox", "0 0 1260 740");
  const rootX = 630, rootY = 360, rootW = 208, rootH = 62;
  const layoutMap = {
    ch1: { side: "left",  cx: 392, cy: 120, leafYs: [58, 120, 182] },
    ch2: { side: "left",  cx: 392, cy: 350, leafYs: [288, 350, 412] },
    ch3: { side: "left",  cx: 392, cy: 590, leafYs: [528, 590, 652] },
    ch4: { side: "right", cx: 868, cy: 120, leafYs: [58, 120, 182] },
    ch5: { side: "right", cx: 868, cy: 350, leafYs: [288, 350, 412] },
    ch6: { side: "right", cx: 868, cy: 590, leafYs: [496, 558, 620, 682] }
  };
  const chW = 212, leafW = 228;
  const edgesGroup = createSvgNode("g");
  const nodesGroup = createSvgNode("g");
  mindmapSvg.appendChild(edgesGroup);
  mindmapSvg.appendChild(nodesGroup);

  TREE_CHAPTERS.forEach(ch => {
    const pos = layoutMap[ch.id];
    const pal = MM_COLORS[ch.id];
    const isLeft = pos.side === "left";
    const isCollapsed = mindmapState.collapsed.has(ch.id);
    const chTopic = ch.shortNav.replace(/^Ch\.\d+\s*/i, "");
    const chLines = [`Tầng ${ch.tier} • Ch.${ch.tier}`, ...wrapMindmapText(chTopic, 19)];
    const chH = chLines.length > 2 ? 62 : 52;

    edgesGroup.appendChild(createSvgNode("path", {
      d: bezierPath(isLeft ? rootX - rootW / 2 : rootX + rootW / 2, rootY, isLeft ? pos.cx + chW / 2 : pos.cx - chW / 2, pos.cy),
      class: "mm-edge", "data-ch": ch.id, stroke: pal.stroke, "stroke-width": 3, opacity: 0.85
    }));

    if (!isCollapsed) {
      const chEdgeToLeafX = isLeft ? pos.cx - chW / 2 : pos.cx + chW / 2;
      const leafX = isLeft ? 130 : 1130;
      const leafEdgeX = isLeft ? leafX + leafW / 2 : leafX - leafW / 2;

      ch.ornaments.forEach((orn, idx) => {
        const ly = pos.leafYs[idx] ?? pos.cy;
        const leafLines = wrapMindmapText(orn.label, 18);
        const leafH = leafLines.length > 1 ? 46 : 36;

        edgesGroup.appendChild(createSvgNode("path", {
          d: bezierPath(chEdgeToLeafX, pos.cy, leafEdgeX, ly),
          class: "mm-edge mm-leaf-edge", "data-ch": ch.id, "data-orn": orn.id,
          stroke: pal.stroke, "stroke-width": 2, opacity: 0.72
        }));

        const leafG = createSvgNode("g", { class: "mm-node mm-leaf-node", "data-ch": ch.id, "data-orn": orn.id });
        leafG.appendChild(createSvgNode("rect", {
          x: leafX - leafW / 2, y: ly - leafH / 2, width: leafW, height: leafH, rx: 10,
          fill: pal.leafFill, stroke: pal.stroke, "stroke-width": 1.6
        }));
        appendWrappedSvgText(leafG, leafX, ly, leafLines, {
          fontSize: leafLines.length > 1 ? 12 : 12.8,
          lineHeight: 15,
          fontWeight: 600,
          fill: "#0f172a"
        });
        leafG.addEventListener("click", () => {
          selectOrnament(ch.id, orn.id);
          scrollToKnowledgeContent();
        });
        nodesGroup.appendChild(leafG);
      });
    }

    const chG = createSvgNode("g", { class: "mm-node mm-chapter-node", "data-ch": ch.id });
    chG.appendChild(createSvgNode("rect", {
      x: pos.cx - chW / 2, y: pos.cy - chH / 2, width: chW, height: chH, rx: 13,
      fill: pal.fill, stroke: pal.stroke, "stroke-width": 2.2
    }));
    appendWrappedSvgText(chG, pos.cx - 12, pos.cy, chLines, {
      fontSize: 12.5,
      lineHeight: 16,
      fontWeight: 700,
      fill: pal.text
    });

    const toggleX = pos.cx + chW / 2 - 16;
    const toggleG = createSvgNode("g", { style: "cursor:pointer;" });
    toggleG.appendChild(createSvgNode("circle", { cx: toggleX, cy: pos.cy, r: 10, fill: "#ffffff", stroke: pal.stroke, "stroke-width": 1.5 }));
    toggleG.appendChild(createSvgNode("text", { x: toggleX, y: pos.cy + 4, "text-anchor": "middle", "font-size": 13, "font-weight": 700, fill: pal.text }, isCollapsed ? "+" : "−"));
    toggleG.addEventListener("click", (e) => {
      e.stopPropagation();
      if (mindmapState.collapsed.has(ch.id)) mindmapState.collapsed.delete(ch.id);
      else mindmapState.collapsed.add(ch.id);
      renderMindmap();
      updateActiveHighlights();
    });
    chG.addEventListener("click", () => {
      selectOrnament(ch.id, ch.ornaments[0].id);
      scrollToKnowledgeContent();
    });
    chG.appendChild(toggleG);
    nodesGroup.appendChild(chG);
  });

  const rootG = createSvgNode("g", { class: "mm-node" });
  rootG.appendChild(createSvgNode("rect", { x: rootX - rootW / 2, y: rootY - rootH / 2, width: rootW, height: rootH, rx: 18, fill: "#15803d", stroke: "#d97706", "stroke-width": 3 }));
  rootG.appendChild(createSvgNode("text", { x: rootX, y: rootY - 3, "text-anchor": "middle", "font-size": 15, "font-weight": 700, fill: "#ffffff" }, "TRÍ TUỆ NHÂN TẠO"));
  rootG.appendChild(createSvgNode("text", { x: rootX, y: rootY + 17, "text-anchor": "middle", "font-size": 12, "font-weight": 600, fill: "#fde68a" }, "Mind Map Chương 1 → 6"));
  rootG.addEventListener("click", () => {
    mindmapState.collapsed.clear();
    renderMindmap();
    updateActiveHighlights();
  });
  nodesGroup.appendChild(rootG);
  renderMindmapPreview();
}

function syncMindmapState(matchedOrnaments = [], matchedChapters = new Set()) {
  if (!mindmapSvg) return;
  const q = state.searchQuery.trim();
  const qLower = q.toLowerCase();
  mindmapSvg.querySelectorAll(".mm-chapter-node").forEach(el => {
    const chId = el.dataset.ch;
    el.classList.toggle("selected", !state.selectedGiftId && chId === state.selectedChapterId);
    el.classList.toggle("search-hit", Boolean(q) && matchedChapters.has(chId));
    el.classList.toggle("dimmed", Boolean(q) && !matchedChapters.has(chId));
  });
  mindmapSvg.querySelectorAll(".mm-leaf-node").forEach(el => {
    const ornId = el.dataset.orn;
    const isHit = matchedOrnaments.some(m => m.ornId === ornId);
    el.classList.toggle("selected", !state.selectedGiftId && ornId === state.selectedOrnamentId);
    el.classList.toggle("search-hit", Boolean(q) && isHit);
    el.classList.toggle("dimmed", Boolean(q) && !isHit);
  });
  mindmapSvg.querySelectorAll(".mm-sub-node").forEach(el => {
    const ornId = el.dataset.orn;
    const isOrnHit = matchedOrnaments.some(m => m.ornId === ornId);
    const txtHit = Boolean(qLower) && (el.dataset.text || "").includes(qLower);
    el.classList.toggle("search-hit", Boolean(q) && txtHit);
    el.classList.toggle("dimmed", Boolean(q) && !isOrnHit);
  });
  mindmapSvg.querySelectorAll(".mm-leaf-edge").forEach(el => {
    const ornId = el.dataset.orn;
    const isHit = matchedOrnaments.some(m => m.ornId === ornId);
    el.classList.toggle("dimmed", Boolean(q) && !isHit);
  });
  renderMindmapPreview();
}

function renderMindmapPreview() {
  if (!mmPreviewBar) return;
  const ch = TREE_CHAPTERS.find(c => c.id === state.selectedChapterId) || TREE_CHAPTERS[0];
  const orn = ch.ornaments.find(o => o.id === state.selectedOrnamentId) || ch.ornaments[0];
  const firstFormula = orn.formulas?.[0]?.expr || "";
  mmPreviewBar.innerHTML = `
    <div>
      <div><strong>📌 Đang chọn trên Mind Map:</strong> Tầng ${ch.tier} (${ch.shortNav}) → <strong>${orn.title}</strong></div>
      ${firstFormula ? `<div class="mm-preview-formula">📐 ${firstFormula}</div>` : ""}
    </div>
    <button class="btn btn-mindmap" type="button" onclick="scrollToKnowledgeContent()">
      ↑ Xem chi tiết trên Cây &amp; Thẻ học
    </button>
  `;
}

document.getElementById("scrollMindmapBtn").addEventListener("click", () => {
  document.getElementById("mindmapSection").scrollIntoView({ behavior: "smooth", block: "start" });
});
if (mmChapterFilterEl) {
  mmChapterFilterEl.addEventListener("change", (e) => {
    mindmapState.focusChapter = e.target.value || "all";
    if (mindmapState.focusChapter !== "all") {
      const targetCh = TREE_CHAPTERS.find(c => c.id === mindmapState.focusChapter);
      if (targetCh) {
        targetCh.ornaments.forEach(o => mindmapState.collapsedOrns.delete(o.id));
        if (state.selectedChapterId !== targetCh.id || state.selectedGiftId) {
          selectOrnament(targetCh.id, targetCh.ornaments[0].id, { scroll: false });
        }
      }
    }
    renderMindmap();
    updateActiveHighlights();
  });
}
document.getElementById("mmExpandAllBtn").addEventListener("click", () => {
  if (mindmapState.focusChapter === "all") {
    mindmapState.collapsed.clear();
  } else {
    const targetCh = TREE_CHAPTERS.find(c => c.id === mindmapState.focusChapter);
    if (targetCh) targetCh.ornaments.forEach(o => mindmapState.collapsedOrns.delete(o.id));
  }
  renderMindmap();
  updateActiveHighlights();
});
document.getElementById("mmCollapseAllBtn").addEventListener("click", () => {
  if (mindmapState.focusChapter === "all") {
    TREE_CHAPTERS.forEach(c => mindmapState.collapsed.add(c.id));
  } else {
    const targetCh = TREE_CHAPTERS.find(c => c.id === mindmapState.focusChapter);
    if (targetCh) targetCh.ornaments.forEach(o => mindmapState.collapsedOrns.add(o.id));
  }
  renderMindmap();
  updateActiveHighlights();
});
document.getElementById("mmZoomInBtn").addEventListener("click", () => {
  mindmapState.zoom = Math.min(1.45, +(mindmapState.zoom + 0.15).toFixed(2));
  mindmapCanvasWrap.style.transform = `scale(${mindmapState.zoom})`;
});
document.getElementById("mmZoomOutBtn").addEventListener("click", () => {
  mindmapState.zoom = Math.max(0.7, +(mindmapState.zoom - 0.15).toFixed(2));
  mindmapCanvasWrap.style.transform = `scale(${mindmapState.zoom})`;
});
document.getElementById("mmZoomResetBtn").addEventListener("click", () => {
  mindmapState.zoom = 1.0;
  mindmapCanvasWrap.style.transform = "scale(1)";
});

/* --------------------------------------------------------------------------
 * 8. GẮN SỰ KIỆN MỞ MODAL ÔN THI, MÁY TÍNH & CHẾ ĐỘ TRÌNH CHIẾU
 * -------------------------------------------------------------------------- */
document.getElementById("openQuizBtn").addEventListener("click", () => openQuizModal());
document.getElementById("closeQuizBtn").addEventListener("click", closeQuizModal);
document.getElementById("quizModal").addEventListener("click", (e) => {
  if (e.target.id === "quizModal") closeQuizModal();
});

document.getElementById("openCalcBtn").addEventListener("click", () => openCalcModal());
document.getElementById("closeCalcBtn").addEventListener("click", closeCalcModal);
document.getElementById("calcModal").addEventListener("click", (e) => {
  if (e.target.id === "calcModal") closeCalcModal();
});

const openPlannerBtn = document.getElementById("openPlannerBtn");
const closePlannerBtn = document.getElementById("closePlannerBtn");
const plannerModalEl = document.getElementById("plannerModal");
if (openPlannerBtn) openPlannerBtn.addEventListener("click", () => { if (typeof openPlannerModal === "function") openPlannerModal(); });
if (closePlannerBtn) closePlannerBtn.addEventListener("click", () => { if (typeof closePlannerModal === "function") closePlannerModal(); });
if (plannerModalEl) plannerModalEl.addEventListener("click", (e) => {
  if (e.target.id === "plannerModal" && typeof closePlannerModal === "function") closePlannerModal();
});

/* --------------------------------------------------------------------------
 * KHỞI CHẠY ỨNG DỤNG
 * -------------------------------------------------------------------------- */
buildChapterNav();
buildSvgTree();
renderMindmap();
updateActiveHighlights();
renderPinnedSelection();
initSnow();
initNightSkyCanvas();
if (typeof initStudyReminders === "function") initStudyReminders();
