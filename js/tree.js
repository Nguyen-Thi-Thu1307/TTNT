/* ============================================================================
 * CÂY THÔNG NOEL SVG 6 TẦNG + HỘP QUÀ BẪY THI + CHẾ ĐỘ TRÌNH CHIẾU
 * ============================================================================ */

const SVG_NS = "http://www.w3.org/2000/svg";

function createSvgNode(tag, attrs = {}, text = null) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  if (text !== null) el.textContent = text;
  return el;
}

const ORN_PALETTE = {
  "c-gold":   { light: "#fef08a", dark: "#d97706", text: "#1e1500" },
  "c-red":    { light: "#fda4af", dark: "#be123c", text: "#ffffff" },
  "c-blue":   { light: "#93c5fd", dark: "#1d4ed8", text: "#ffffff" },
  "c-cyan":   { light: "#67e8f9", dark: "#0e7490", text: "#ffffff" },
  "c-purple": { light: "#d8b4fe", dark: "#7e22ce", text: "#ffffff" },
  "c-pink":   { light: "#f9a8d4", dark: "#be185d", text: "#ffffff" }
};

// Hình học 6 tầng tán lá trên viewBox 640 x 735
const TIER_GEOM = [
  { tier: 1, topW: 0,   botW: 176, yTop: 102, yBot: 196 },
  { tier: 2, topW: 126, botW: 266, yTop: 180, yBot: 274 },
  { tier: 3, topW: 204, botW: 344, yTop: 258, yBot: 354 },
  { tier: 4, topW: 278, botW: 418, yTop: 338, yBot: 436 },
  { tier: 5, topW: 348, botW: 492, yTop: 420, yBot: 520 },
  { tier: 6, topW: 420, botW: 566, yTop: 504, yBot: 608 }
];

function buildSvgTree() {
  const svg = document.getElementById("treeSvg");
  if (!svg) return;
  svg.innerHTML = "";

  const cx = 320;

  // 1. Định nghĩa Gradient & Glow Filter
  const defs = createSvgNode("defs");
  defs.innerHTML = `
    <linearGradient id="pineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#22c55e" />
      <stop offset="55%" stop-color="#15803d" />
      <stop offset="100%" stop-color="#064e3b" />
    </linearGradient>
    <linearGradient id="pineActiveGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#4ade80" />
      <stop offset="55%" stop-color="#16a34a" />
      <stop offset="100%" stop-color="#065f46" />
    </linearGradient>
    <radialGradient id="starSvgGrad" cx="50%" cy="42%" r="55%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="40%" stop-color="#fef08a" />
      <stop offset="100%" stop-color="#f59e0b" />
    </radialGradient>
    <linearGradient id="trunkGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#451a03" />
      <stop offset="45%" stop-color="#92400e" />
      <stop offset="100%" stop-color="#451a03" />
    </linearGradient>
    ${Object.entries(ORN_PALETTE).map(([cls, c]) => `
      <radialGradient id="grad-${cls}" cx="32%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.85" />
        <stop offset="30%" stop-color="${c.light}" />
        <stop offset="100%" stop-color="${c.dark}" />
      </radialGradient>
    `).join("")}
  `;
  svg.appendChild(defs);

  // 2. Nền tuyết dưới gốc cây
  svg.appendChild(createSvgNode("ellipse", {
    cx, cy: 678, rx: 280, ry: 24,
    fill: "rgba(224, 242, 254, 0.9)"
  }));
  svg.appendChild(createSvgNode("ellipse", {
    cx, cy: 682, rx: 250, ry: 15,
    fill: "rgba(186, 230, 253, 0.55)"
  }));

  // 3. Thân cây gỗ
  svg.appendChild(createSvgNode("rect", {
    x: cx - 34, y: 604, width: 68, height: 74, rx: 8,
    fill: "url(#trunkGrad)", stroke: "rgba(251, 191, 36, 0.45)", "stroke-width": 1.5
  }));

  // 4. Ngôi sao đỉnh cây (click mở Flashcard)
  const starG = createSvgNode("g", {
    id: "starTrigger",
    class: "svg-star-group",
    role: "button",
    tabindex: "0"
  });
  starG.appendChild(createSvgNode("circle", {
    cx, cy: 62, r: 40, fill: "rgba(250, 204, 21, 0.22)", class: "star-halo"
  }));
  starG.appendChild(createSvgNode("polygon", {
    points: `${cx},22 ${cx+12},48 ${cx+40},51 ${cx+19},69 ${cx+25},97 ${cx},83 ${cx-25},97 ${cx-19},69 ${cx-40},51 ${cx-12},48`,
    fill: "url(#starSvgGrad)", stroke: "#fef08a", "stroke-width": 2.2, "stroke-linejoin": "round",
    class: "star-polygon"
  }));
  const starBadge = createSvgNode("rect", {
    x: cx - 64, y: 92, width: 128, height: 20, rx: 10,
    fill: "#fef3c7", stroke: "#f59e0b", "stroke-width": 1.2
  });
  const starText = createSvgNode("text", {
    x: cx, y: 106, "text-anchor": "middle", "font-size": 10.5, "font-weight": 700, fill: "#92400e"
  }, "★ Flashcard Ngẫu Nhiên");
  starG.appendChild(starBadge);
  starG.appendChild(starText);
  starG.addEventListener("click", openFlashcardRandom);
  svg.appendChild(starG);

  // 5. Vẽ 6 tầng tán lá (vẽ từ tầng 6 dưới lên tầng 1 trên để tầng trên đè tự nhiên)
  const chaptersByTier = [...TREE_CHAPTERS].sort((a, b) => b.tier - a.tier);
  const progressMap = typeof getChapterProgressMap === "function" ? getChapterProgressMap() : {};

  chaptersByTier.forEach(ch => {
    const gInfo = TIER_GEOM.find(t => t.tier === ch.tier);
    const tierG = createSvgNode("g", {
      class: "svg-tier",
      "data-tier": ch.tier,
      "data-ch": ch.id
    });

    const xTL = cx - gInfo.topW / 2;
    const xTR = cx + gInfo.topW / 2;
    const xBL = cx - gInfo.botW / 2;
    const xBR = cx + gInfo.botW / 2;
    const midY = gInfo.yBot + 9;

    // Thân tầng hình thang / tam giác cong đáy nhẹ
    const dPath = gInfo.topW === 0
      ? `M ${cx} ${gInfo.yTop} L ${xBR} ${gInfo.yBot} Q ${cx} ${midY} ${xBL} ${gInfo.yBot} Z`
      : `M ${xTL} ${gInfo.yTop} L ${xTR} ${gInfo.yTop} L ${xBR} ${gInfo.yBot} Q ${cx} ${midY} ${xBL} ${gInfo.yBot} Z`;

    tierG.appendChild(createSvgNode("path", {
      d: dPath,
      class: "tier-body",
      fill: "url(#pineGrad)",
      stroke: "rgba(167, 243, 208, 0.35)",
      "stroke-width": 1.8,
      "stroke-linejoin": "round"
    }));

    // Dây đèn Noel uốn cong ngang qua tầng
    const garY1 = gInfo.yTop + (gInfo.yBot - gInfo.yTop) * 0.42;
    const garX1 = cx - (gInfo.topW + gInfo.botW) * 0.21;
    const garX2 = cx + (gInfo.topW + gInfo.botW) * 0.21;
    tierG.appendChild(createSvgNode("path", {
      d: `M ${garX1} ${garY1} Q ${cx} ${garY1 + 16} ${garX2} ${garY1}`,
      fill: "none",
      stroke: "rgba(253, 224, 71, 0.45)",
      "stroke-width": 1.4
    }));

    // Bóng đèn led nhỏ dọc dây
    const bulbCount = 4 + ch.tier;
    const bulbColors = ["#fde047", "#38bdf8", "#fb7185", "#4ade80", "#f472b6"];
    for (let i = 0; i < bulbCount; i++) {
      const t = (i + 0.5) / bulbCount;
      const bx = (1 - t) * (1 - t) * garX1 + 2 * (1 - t) * t * cx + t * t * garX2;
      const by = (1 - t) * (1 - t) * garY1 + 2 * (1 - t) * t * (garY1 + 16) + t * t * garY1;
      tierG.appendChild(createSvgNode("circle", {
        cx: bx.toFixed(1),
        cy: by.toFixed(1),
        r: 3.3,
        fill: bulbColors[(i + ch.tier) % bulbColors.length],
        class: `garland-bulb ${i % 2 === 0 ? "bulb-a" : "bulb-b"}`
      }));
    }

    // Nhãn tên chương trên tầng
    const labelY = gInfo.tier === 1 ? gInfo.yTop + 34 : gInfo.yTop + 21;
    tierG.appendChild(createSvgNode("text", {
      x: cx,
      y: labelY,
      "text-anchor": "middle",
      "font-size": gInfo.tier === 1 ? 10.5 : 11.5,
      "font-weight": 700,
      fill: "#ecfdf5",
      class: "tier-title-svg"
    }, `Tầng ${ch.tier}: ${ch.shortNav}`));

    // Huy hiệu tiến độ ôn tập trên từng tầng (từ localStorage)
    const prog = progressMap[ch.id] || { done: 0, total: 0, passed: false };
    const badgeW = 54;
    const badgeX = gInfo.tier === 1 ? xBR + 8 : xBR - badgeW - 14;
    const badgeY = gInfo.yBot - 22;
    const badgeG = createSvgNode("g", { class: "tier-progress-badge", "data-ch": ch.id });
    badgeG.appendChild(createSvgNode("rect", {
      x: badgeX, y: badgeY, width: badgeW, height: 17, rx: 8.5,
      fill: prog.passed ? "#16a34a" : "rgba(15, 23, 42, 0.65)",
      stroke: prog.passed ? "#bbf7d0" : "rgba(255,255,255,0.4)",
      "stroke-width": 1
    }));
    badgeG.appendChild(createSvgNode("text", {
      x: badgeX + badgeW / 2, y: badgeY + 12,
      "text-anchor": "middle", "font-size": 9.5, "font-weight": 700, fill: "#ffffff"
    }, prog.total > 0 ? `${prog.done}/${prog.total}` : "Chưa ôn"));
    tierG.appendChild(badgeG);

    // Các quả châu treo đung đưa nhẹ chứa cụm kiến thức
    const count = ch.ornaments.length;
    const spanW = Math.min(gInfo.botW * 0.72, count * 116);
    const startX = cx - spanW / 2 + spanW / (count * 2);
    const stepX = spanW / count;
    const ornY = gInfo.yBot - 24;

    ch.ornaments.forEach((orn, idx) => {
      const ox = count === 2 && gInfo.tier === 1 ? cx + (idx === 0 ? -36 : 36) : startX + idx * stepX;
      const oy = gInfo.tier === 1 ? ornY - 4 : ornY;
      const pal = ORN_PALETTE[orn.color] || ORN_PALETTE["c-gold"];

      const ornG = createSvgNode("g", {
        class: `svg-ornament ${idx % 2 === 0 ? "sway-a" : "sway-b"}`,
        "data-ch": ch.id,
        "data-orn": orn.id,
        style: `transform-origin: ${ox}px ${oy - 14}px;`
      });

      // Dây treo quả châu
      ornG.appendChild(createSvgNode("line", {
        x1: ox, y1: oy - 16, x2: ox, y2: oy - 6,
        stroke: "#fde047", "stroke-width": 1.3
      }));
      ornG.appendChild(createSvgNode("rect", {
        x: ox - 4, y: oy - 10, width: 8, height: 5, rx: 1.5,
        fill: "#fbbf24"
      }));

      // Thân quả châu (hình viên ngọc tròn/oval ngang vừa vặn nhãn)
      const pillW = gInfo.tier === 1 ? 82 : 104;
      const pillH = 26;
      ornG.appendChild(createSvgNode("rect", {
        x: ox - pillW / 2,
        y: oy - 5,
        width: pillW,
        height: pillH,
        rx: 13,
        fill: `url(#grad-${orn.color})`,
        stroke: "rgba(255,255,255,0.8)",
        "stroke-width": 1.5,
        class: "orn-pill"
      }));
      ornG.appendChild(createSvgNode("text", {
        x: ox,
        y: oy + 12,
        "text-anchor": "middle",
        "font-size": gInfo.tier === 1 ? 9.5 : 10.2,
        "font-weight": 700,
        fill: pal.text,
        class: "orn-label"
      }, orn.label));

      ornG.addEventListener("click", (e) => {
        e.stopPropagation();
        selectOrnament(ch.id, orn.id);
      });
      ornG.addEventListener("mouseenter", () => {
        if (state.searchQuery.trim()) return;
        renderKnowledgeCard(ch, orn, true);
      });

      tierG.appendChild(ornG);
    });

    tierG.addEventListener("click", (e) => {
      if (e.target.closest(".svg-ornament")) return;
      selectOrnament(ch.id, ch.ornaments[0].id);
    });
    tierG.addEventListener("mouseenter", () => {
      if (state.searchQuery.trim()) return;
      if (state.selectedChapterId !== ch.id) {
        renderKnowledgeCard(ch, ch.ornaments[0], true);
      }
    });

    svg.appendChild(tierG);
  });

  // 6. Các hộp quà "Phao nhẩm nhanh & Bẫy thi" đặt dưới gốc cây
  const giftPositions = [
    { x: 142, y: 634, w: 86, h: 42 },
    { x: 222, y: 644, w: 86, h: 40 },
    { x: 422, y: 638, w: 88, h: 42 }
  ];

  GIFT_TRAPS.forEach((gift, idx) => {
    const gp = giftPositions[idx];
    const gEl = createSvgNode("g", {
      class: "svg-gift",
      "data-gift": gift.id,
      role: "button",
      tabindex: "0"
    });
    gEl.appendChild(createSvgNode("rect", {
      x: gp.x, y: gp.y, width: gp.w, height: gp.h, rx: 7,
      fill: gift.color, stroke: "#ffffff", "stroke-width": 1.5, class: "gift-box-rect"
    }));
    // Dây ruy băng chữ thập
    gEl.appendChild(createSvgNode("rect", {
      x: gp.x + gp.w / 2 - 4, y: gp.y, width: 8, height: gp.h, fill: gift.ribbon, opacity: 0.9
    }));
    gEl.appendChild(createSvgNode("rect", {
      x: gp.x, y: gp.y + 11, width: gp.w, height: 6, fill: gift.ribbon, opacity: 0.9
    }));
    // Nơ hộp quà
    gEl.appendChild(createSvgNode("circle", {
      cx: gp.x + gp.w / 2 - 5, cy: gp.y - 2, r: 4.5, fill: gift.ribbon
    }));
    gEl.appendChild(createSvgNode("circle", {
      cx: gp.x + gp.w / 2 + 5, cy: gp.y - 2, r: 4.5, fill: gift.ribbon
    }));
    // Nhãn hộp quà
    gEl.appendChild(createSvgNode("rect", {
      x: gp.x + 4, y: gp.y + gp.h - 19, width: gp.w - 8, height: 15, rx: 4,
      fill: "rgba(15, 23, 42, 0.78)"
    }));
    gEl.appendChild(createSvgNode("text", {
      x: gp.x + gp.w / 2, y: gp.y + gp.h - 8,
      "text-anchor": "middle", "font-size": 9.5, "font-weight": 700, fill: "#fef08a"
    }, gift.label));

    gEl.addEventListener("click", () => selectGift(gift.id));
    svg.appendChild(gEl);
  });

  svg.addEventListener("mouseleave", () => {
    renderPinnedSelection();
  });
}

function updateTreeProgressBadges() {
  const svg = document.getElementById("treeSvg");
  if (!svg || typeof getChapterProgressMap !== "function") return;
  const progressMap = getChapterProgressMap();
  svg.querySelectorAll(".tier-progress-badge").forEach(badge => {
    const chId = badge.dataset.ch;
    const prog = progressMap[chId] || { done: 0, total: 0, passed: false };
    const rect = badge.querySelector("rect");
    const txt = badge.querySelector("text");
    if (rect) {
      rect.setAttribute("fill", prog.passed ? "#16a34a" : "rgba(15, 23, 42, 0.55)");
      rect.setAttribute("stroke", prog.passed ? "#bbf7d0" : "rgba(255,255,255,0.35)");
    }
    if (txt) {
      txt.textContent = prog.total > 0 ? `${prog.done}/${prog.total}` : "Chưa ôn";
    }
  });
}

/* ============================================================================
 * CHẾ ĐỘ TRÌNH CHIẾU (PHÍM 1–6, MŨI TÊN CHUYỂN TẦNG & QUẢ CHÂU)
 * ============================================================================ */
function togglePresentationMode(forceState = null) {
  const active = forceState !== null ? forceState : !document.body.classList.contains("presentation-mode");
  document.body.classList.toggle("presentation-mode", active);
  const btn = document.getElementById("presentationBtn");
  if (btn) {
    btn.classList.toggle("on", active);
    btn.textContent = active ? "⏹️ Thoát trình chiếu" : "📽️ Trình chiếu";
  }
}

document.addEventListener("keydown", (e) => {
  const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
  if (tag === "input" || tag === "textarea" || tag === "select") return;
  // Bỏ qua phím tắt chuyển tầng nếu đang mở modal quiz/calculator/flashcard
  if (document.querySelector(".modal-backdrop.open")) {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop.open").forEach(m => m.classList.remove("open"));
    }
    return;
  }

  if (e.key >= "1" && e.key <= "6") {
    const ch = TREE_CHAPTERS[Number(e.key) - 1];
    if (ch) selectOrnament(ch.id, ch.ornaments[0].id);
  } else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
    e.preventDefault();
    const curIdx = TREE_CHAPTERS.findIndex(c => c.id === state.selectedChapterId);
    const delta = e.key === "ArrowUp" ? -1 : 1;
    const nextIdx = (curIdx + delta + TREE_CHAPTERS.length) % TREE_CHAPTERS.length;
    const nextCh = TREE_CHAPTERS[nextIdx];
    selectOrnament(nextCh.id, nextCh.ornaments[0].id);
  } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    const ch = TREE_CHAPTERS.find(c => c.id === state.selectedChapterId);
    if (!ch) return;
    const oIdx = ch.ornaments.findIndex(o => o.id === state.selectedOrnamentId);
    const delta = e.key === "ArrowLeft" ? -1 : 1;
    const nextO = (oIdx + delta + ch.ornaments.length) % ch.ornaments.length;
    selectOrnament(ch.id, ch.ornaments[nextO].id);
  } else if (e.key === "Escape" && document.body.classList.contains("presentation-mode")) {
    togglePresentationMode(false);
  }
});
