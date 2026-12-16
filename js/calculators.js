/* ============================================================================
 * MÁY TÍNH THUẬT TOÁN BỎ TÚI (HOPFIELD, SUY DIỄN TIẾN/LÙI, ĐÁNH GIÁ & TẬP MỜ)
 * Bám sát quy ước và bài tập ví dụ trong Slide Chương 5 & Chương 6
 * ============================================================================ */

const calcState = {
  activeTab: "hopfield", // "hopfield" | "chaining" | "metrics"
  hopfield: {
    patternsText: "1, 1, -1, -1",
    inputText: "1, -1, -1, -1",
    W: [],
    patterns: [],
    steps: [],
    currentX: null,
    done: false,
    note: ""
  },
  chaining: {
    mode: "forward", // "forward" | "backward"
    rulesText: "a -> c\nb -> d\nc -> e\na & d -> e\nb & c -> f\ne & f -> g",
    gtText: "a, b",
    klText: "g",
    steps: [],
    cursor: 0,
    status: ""
  },
  metrics: {
    tp: 80, fn: 20, fp: 10, tn: 890,
    fuzzyText: "0.3, 0.9, 0.7, 0.4",
    alpha: 0.7
  }
};

function openCalcModal(tabName = null) {
  const modal = document.getElementById("calcModal");
  if (!modal) return;
  if (tabName) calcState.activeTab = tabName;
  initHopfieldState();
  initChainingState();
  renderCalcModal();
  modal.classList.add("open");
}

function closeCalcModal() {
  const modal = document.getElementById("calcModal");
  if (modal) modal.classList.remove("open");
}

/* --------------------------------------------------------------------------
 * 1. BỘ GIẢI HOPFIELD (Net = ∑ k_s·X_s - pX, w_ii = 0, sign(x >= 0) = 1)
 * -------------------------------------------------------------------------- */
function parseBipolarVec(str) {
  return str
    .trim()
    .split(/[\s,;]+/)
    .filter(Boolean)
    .map(v => (Number(v) >= 0 ? 1 : -1));
}

function initHopfieldState() {
  const lines = calcState.hopfield.patternsText
    .split(/\n+/)
    .map(l => parseBipolarVec(l))
    .filter(v => v.length > 0);
  const x0 = parseBipolarVec(calcState.hopfield.inputText);

  if (lines.length === 0 || x0.length === 0) {
    calcState.hopfield.note = "Vui lòng nhập ít nhất 1 mẫu học và véc-tơ đầu vào hợp lệ.";
    calcState.hopfield.W = [];
    calcState.hopfield.steps = [];
    return;
  }

  const m = x0.length;
  if (lines.some(p => p.length !== m)) {
    calcState.hopfield.note = `Lỗi kích thước: Véc-tơ vào có ${m} phần tử, nhưng có mẫu học không khớp ${m} phần tử.`;
    calcState.hopfield.W = [];
    calcState.hopfield.steps = [];
    return;
  }

  // Ma trận trọng số W: w_ji = ∑_s (x_sj * x_si) với i != j, w_ii = 0
  const W = Array.from({ length: m }, () => Array(m).fill(0));
  for (let j = 0; j < m; j++) {
    for (let i = 0; i < m; i++) {
      if (i === j) {
        W[j][i] = 0;
      } else {
        let sum = 0;
        for (const pat of lines) {
          sum += pat[j] * pat[i];
        }
        W[j][i] = sum;
      }
    }
  }

  calcState.hopfield.patterns = lines;
  calcState.hopfield.W = W;
  calcState.hopfield.currentX = [...x0];
  calcState.hopfield.steps = [];
  calcState.hopfield.done = false;
  calcState.hopfield.note = "";
}

function stepHopfield() {
  const h = calcState.hopfield;
  if (h.done || !h.W.length || !h.currentX) return;

  const p = h.patterns.length;
  const X = h.currentX;
  const m = X.length;

  // Tính k_s = X^(s) · X (tích vô hướng với từng mẫu học)
  const ks = h.patterns.map(pat => pat.reduce((acc, v, idx) => acc + v * X[idx], 0));

  // Net_j = ∑_s k_s * X_sj - p * X_j (đồng nhất với W · X khi w_ii = 0)
  const Net = Array.from({ length: m }, (_, j) => {
    let sum = 0;
    for (let s = 0; s < p; s++) {
      sum += ks[s] * h.patterns[s][j];
    }
    return sum - p * X[j];
  });

  // Quy ước: sign(x) = 1 nếu x >= 0, -1 nếu x < 0
  const Y = Net.map(val => (val >= 0 ? 1 : -1));
  const isConverged = Y.every((val, idx) => val === X[idx]);

  h.steps.push({
    t: h.steps.length,
    X: [...X],
    ks,
    Net,
    Y: [...Y],
    converged: isConverged
  });

  if (isConverged) {
    h.done = true;
    h.note = `Hội tụ và dừng tại vòng t = ${h.steps.length - 1} vì Y(t) = X(t) = (${Y.join(", ")}).`;
  } else if (h.steps.length >= 12) {
    h.done = true;
    h.note = "Đã đạt giới hạn 12 vòng lặp (có thể rơi vào chu trình dao động 2 trạng thái).";
  } else {
    h.currentX = Y;
  }
}

/* --------------------------------------------------------------------------
 * 2. BỘ GIẢI SUY DIỄN TIẾN & SUY DIỄN LÙI (THEO SLIDE CHƯƠNG 5)
 * -------------------------------------------------------------------------- */
function parseRules(text) {
  const rules = [];
  const lines = text.split(/\n+/).map(l => l.trim()).filter(Boolean);
  lines.forEach((line, idx) => {
    const parts = line.split(/->|=>|→/);
    if (parts.length !== 2) return;
    // Bỏ tiền tố r1: nếu người dùng gõ
    const lhsRaw = parts[0].replace(/^r\d+\s*:\s*/i, "").trim();
    const rhsRaw = parts[1].trim();
    const lhs = lhsRaw.split(/[&∧,]+/).map(s => s.trim()).filter(Boolean);
    const rhs = rhsRaw.split(/[&∧,]+/).map(s => s.trim()).filter(Boolean);
    if (lhs.length > 0 && rhs.length > 0) {
      rules.push({ name: `r${idx + 1}`, lhs, rhs, raw: `${lhs.join(" ∧ ")} → ${rhs.join(" ∧ ")}` });
    }
  });
  return rules;
}

function parseFacts(text) {
  return text.split(/[\s,;]+/).map(s => s.trim()).filter(Boolean);
}

function computeForwardSteps(rules, initFacts, goals) {
  let T = [...new Set(initFacts)];
  let R = [...rules];
  const trace = [];

  const getApplicable = (rList, tList) =>
    rList.filter(r => r.lhs.every(x => tList.includes(x)));

  let S = getApplicable(R, T);
  trace.push({
    rName: "Khởi tạo",
    T: [...T],
    S: S.map(r => r.name),
    R: R.map(r => r.name),
    detail: "T := F; S := loc(R, T)"
  });

  const goalsMet = () => goals.every(g => T.includes(g));
  let guard = 0;

  while (!goalsMet() && S.length > 0 && guard < 40) {
    guard++;
    const r = S[0];
    T = [...new Set([...T, ...r.rhs])];
    R = R.filter(item => item.name !== r.name);
    S = getApplicable(R, T);
    trace.push({
      rName: `${r.name} (${r.raw})`,
      T: [...T],
      S: S.map(item => item.name),
      R: R.map(item => item.name),
      detail: `Áp dụng ${r.name}, thêm ${r.rhs.join(", ")} vào T`
    });
  }

  return {
    trace,
    success: goalsMet(),
    summary: goalsMet()
      ? `Thành công! Kết luận {${goals.join(", ")}} ⊆ T sau ${trace.length - 1} bước suy diễn.`
      : `Không chứng minh được {${goals.join(", ")}} vì tập luật khả hợp S đã rỗng.`
  };
}

function computeBackwardSteps(rules, initFacts, goals) {
  const F = new Set(initFacts);
  const trace = [];

  function solveGoalList(goalList, visiting) {
    if (goalList.every(g => F.has(g))) {
      return true;
    }
    const p = goalList.find(g => !F.has(g));
    if (visiting.has(p)) {
      trace.push({ p, rule: "Cắt chu trình", T: [...goalList], sp: [], detail: `${p} đang xét → tránh lặp vô hạn` });
      return false;
    }

    const sp = rules.filter(r => r.rhs.includes(p));
    if (sp.length === 0) {
      trace.push({ p, rule: "—", T: [...goalList], sp: [], detail: `Không có luật sinh ${p} và ${p} ∉ GT` });
      return false;
    }

    const nextVisiting = new Set(visiting);
    nextVisiting.add(p);

    for (const r of sp) {
      const nextGoals = [...new Set([
        ...goalList.filter(g => !r.rhs.includes(g)),
        ...r.lhs
      ])];
      trace.push({
        p,
        rule: `${r.name} (${r.raw})`,
        T: nextGoals,
        sp: sp.map(x => x.name),
        detail: `Thay ${p} bằng vế trái {${r.lhs.join(", ")}}`
      });
      if (solveGoalList(nextGoals, nextVisiting)) {
        return true;
      }
      trace.push({
        p,
        rule: `Quay lui ${r.name}`,
        T: [...goalList],
        sp: sp.map(x => x.name),
        detail: `Nhánh ${r.name} không đạt, thử luật khác`
      });
    }
    return false;
  }

  trace.push({
    p: goals.join(", "),
    rule: "Khởi tạo",
    T: [...goals],
    sp: [],
    detail: "T := G (tập kết luận cần chứng minh)"
  });

  const ok = solveGoalList([...new Set(goals)], new Set());
  return {
    trace,
    success: ok,
    summary: ok
      ? `Thành công! Mọi đích phụ đều dẫn xuất được từ tập giả thiết GT = {${initFacts.join(", ")}}.`
      : `Không chứng minh được {${goals.join(", ")}} từ GT = {${initFacts.join(", ")}}.`
  };
}

function initChainingState() {
  const c = calcState.chaining;
  const rules = parseRules(c.rulesText);
  const gt = parseFacts(c.gtText);
  const kl = parseFacts(c.klText);

  if (!rules.length || !kl.length) {
    c.steps = [];
    c.cursor = 0;
    c.status = "Vui lòng nhập tập luật và kết luận hợp lệ.";
    return;
  }

  const res = c.mode === "forward"
    ? computeForwardSteps(rules, gt, kl)
    : computeBackwardSteps(rules, gt, kl);

  c.steps = res.trace;
  c.cursor = Math.min(1, res.trace.length);
  c.status = res.summary;
}

/* --------------------------------------------------------------------------
 * 3. RENDER GIAO DIỆN MÁY TÍNH THUẬT TOÁN BỎ TÚI
 * -------------------------------------------------------------------------- */
function renderCalcModal() {
  const body = document.getElementById("calcModalBody");
  if (!body) return;

  const tabsHtml = `
    <div class="calc-tabs">
      <button class="calc-tab ${calcState.activeTab === "hopfield" ? "active" : ""}" data-tab="hopfield" type="button">🧠 Mạng HopField</button>
      <button class="calc-tab ${calcState.activeTab === "chaining" ? "active" : ""}" data-tab="chaining" type="button">🔁 Suy diễn Tiến &amp; Lùi</button>
      <button class="calc-tab ${calcState.activeTab === "metrics" ? "active" : ""}" data-tab="metrics" type="button">📊 Đánh giá &amp; Tập mờ</button>
    </div>
  `;

  if (calcState.activeTab === "hopfield") {
    const h = calcState.hopfield;
    const matrixHtml = h.W.length ? `
      <div class="calc-subcard">
        <h4>Ma trận trọng số đối xứng W (w_ii = 0)</h4>
        <div class="matrix-scroll">
          <table class="calc-table">
            <thead>
              <tr><th>j \\ i</th>${h.W[0].map((_, i) => `<th>i=${i + 1}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${h.W.map((row, j) => `
                <tr><th>j=${j + 1}</th>${row.map((v, i) => `<td class="${i === j ? "diag" : ""}">${v}</td>`).join("")}</tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    ` : "";

    const stepsHtml = h.steps.length ? `
      <div class="calc-subcard">
        <h4>Quá trình lặp hồi quy (Net = ∑ k_s·X_s − pX, sign(x ≥ 0) = 1)</h4>
        <div class="matrix-scroll">
          <table class="calc-table">
            <thead>
              <tr><th>Vòng t</th><th>X(t)</th><th>k_s = X^(s)·X(t)</th><th>Net</th><th>Y(t) = sign(Net)</th><th>Trạng thái</th></tr>
            </thead>
            <tbody>
              ${h.steps.map(st => `
                <tr class="${st.converged ? "row-done" : ""}">
                  <td><strong>t = ${st.t}</strong></td>
                  <td>(${st.X.join(", ")})</td>
                  <td>[${st.ks.join(", ")}]</td>
                  <td>(${st.Net.join(", ")})</td>
                  <td><strong>(${st.Y.join(", ")})</strong></td>
                  <td>${st.converged ? "✔ DỪNG (Y=X)" : "↻ Lặp tiếp"}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    ` : `<p class="calc-muted">Bấm <strong>"Bước tiếp theo"</strong> hoặc <strong>"Chạy tới khi dừng"</strong> để xem từng vòng tính Net và Y(t).</p>`;

    body.innerHTML = `
      ${tabsHtml}
      <div class="calc-grid-2">
        <div class="calc-field">
          <label>Các mẫu học lưỡng cực {−1, 1} (mỗi dòng 1 mẫu):</label>
          <textarea id="hfPatternsInput" rows="3">${h.patternsText}</textarea>
        </div>
        <div class="calc-field">
          <label>Véc-tơ đầu vào X(0) (cách nhau bởi dấu phẩy):</label>
          <input id="hfInputVec" type="text" value="${h.inputText}" />
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:8px;">
            <button class="btn" id="hfPreset1Btn" type="button" style="font-size:0.76rem; padding:4px 9px;">Nạp BTVD 3 (1 mẫu)</button>
            <button class="btn" id="hfPreset2Btn" type="button" style="font-size:0.76rem; padding:4px 9px;">Nạp mẫu 2 vector</button>
          </div>
        </div>
      </div>

      <div class="calc-actions-row">
        <button class="btn btn-mindmap" id="hfStepBtn" type="button">▶ Bước tiếp theo</button>
        <button class="btn btn-play-music" id="hfRunAllBtn" type="button">⏩ Chạy tới khi dừng</button>
        <button class="btn" id="hfResetBtn" type="button">↺ Đặt lại</button>
      </div>

      ${h.note ? `<div class="calc-status-banner ${h.done ? "ok" : ""}">${h.note}</div>` : ""}
      ${matrixHtml}
      ${stepsHtml}
    `;

    document.getElementById("hfPatternsInput").addEventListener("change", (e) => {
      calcState.hopfield.patternsText = e.target.value;
      initHopfieldState();
      renderCalcModal();
    });
    document.getElementById("hfInputVec").addEventListener("change", (e) => {
      calcState.hopfield.inputText = e.target.value;
      initHopfieldState();
      renderCalcModal();
    });
    document.getElementById("hfPreset1Btn").addEventListener("click", () => {
      calcState.hopfield.patternsText = "1, 1, -1, -1";
      calcState.hopfield.inputText = "1, -1, -1, -1";
      initHopfieldState();
      renderCalcModal();
    });
    document.getElementById("hfPreset2Btn").addEventListener("click", () => {
      calcState.hopfield.patternsText = "1, 1, -1, -1, 1\n-1, 1, 1, -1, -1";
      calcState.hopfield.inputText = "1, 1, -1, 1, 1";
      initHopfieldState();
      renderCalcModal();
    });
    document.getElementById("hfStepBtn").addEventListener("click", () => {
      calcState.hopfield.patternsText = document.getElementById("hfPatternsInput").value;
      calcState.hopfield.inputText = document.getElementById("hfInputVec").value;
      if (!calcState.hopfield.W.length && !calcState.hopfield.done) initHopfieldState();
      stepHopfield();
      renderCalcModal();
    });
    document.getElementById("hfRunAllBtn").addEventListener("click", () => {
      calcState.hopfield.patternsText = document.getElementById("hfPatternsInput").value;
      calcState.hopfield.inputText = document.getElementById("hfInputVec").value;
      initHopfieldState();
      while (!calcState.hopfield.done && calcState.hopfield.W.length) {
        stepHopfield();
      }
      renderCalcModal();
    });
    document.getElementById("hfResetBtn").addEventListener("click", () => {
      calcState.hopfield.patternsText = document.getElementById("hfPatternsInput").value;
      calcState.hopfield.inputText = document.getElementById("hfInputVec").value;
      initHopfieldState();
      renderCalcModal();
    });
  } else if (calcState.activeTab === "chaining") {
    const c = calcState.chaining;
    const shownSteps = c.steps.slice(0, c.cursor);
    const isFinished = c.cursor >= c.steps.length;

    const tableHtml = c.mode === "forward" ? `
      <table class="calc-table">
        <thead>
          <tr><th>Bước</th><th>Luật r chọn</th><th>Tập sự kiện T</th><th>S = loc(R, T)</th><th>R còn lại</th></tr>
        </thead>
        <tbody>
          ${shownSteps.map((st, idx) => `
            <tr class="${idx === shownSteps.length - 1 ? "row-active" : ""}">
              <td>${idx}</td>
              <td><strong>${st.rName}</strong></td>
              <td>{${st.T.join(", ")}}</td>
              <td>{${st.S.join(", ")}}</td>
              <td>{${st.R.join(", ")}}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    ` : `
      <table class="calc-table">
        <thead>
          <tr><th>Bước</th><th>Đích p</th><th>Luật áp dụng</th><th>Tập đích T mới</th><th>S(p)</th><th>Ghi chú</th></tr>
        </thead>
        <tbody>
          ${shownSteps.map((st, idx) => `
            <tr class="${idx === shownSteps.length - 1 ? "row-active" : ""}">
              <td>${idx}</td>
              <td><strong>${st.p}</strong></td>
              <td>${st.rule}</td>
              <td>{${st.T.join(", ")}}</td>
              <td>{${st.sp.join(", ")}}</td>
              <td>${st.detail}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;

    body.innerHTML = `
      ${tabsHtml}
      <div class="calc-mode-pills">
        <button class="btn ${c.mode === "forward" ? "btn-mindmap" : ""}" id="chModeFwd" type="button">➡ Suy diễn tiến (T, S, R)</button>
        <button class="btn ${c.mode === "backward" ? "btn-mindmap" : ""}" id="chModeBwd" type="button">⬅ Suy diễn lùi S(p)</button>
        <button class="btn" id="chPreset1" type="button" style="font-size:0.76rem;">Nạp BTVD 1 (Ch.5)</button>
        <button class="btn" id="chPreset2" type="button" style="font-size:0.76rem;">Nạp BTVD 2 (Ch.5)</button>
      </div>

      <div class="calc-grid-2">
        <div class="calc-field">
          <label>Tập luật R (mỗi dòng 1 luật, vd: a &amp; d -> e):</label>
          <textarea id="chRulesInput" rows="4">${c.rulesText}</textarea>
        </div>
        <div class="calc-field">
          <label>Tập giả thiết GT (F):</label>
          <input id="chGtInput" type="text" value="${c.gtText}" />
          <label style="margin-top:8px;">Tập kết luận KL (G):</label>
          <input id="chKlInput" type="text" value="${c.klText}" />
        </div>
      </div>

      <div class="calc-actions-row">
        <button class="btn btn-mindmap" id="chStepBtn" type="button" ${isFinished ? "disabled" : ""}>▶ Bước tiếp theo (${c.cursor}/${c.steps.length})</button>
        <button class="btn btn-play-music" id="chRunAllBtn" type="button">⏩ Chạy hết</button>
        <button class="btn" id="chResetBtn" type="button">↺ Đặt lại</button>
      </div>

      ${isFinished && c.status ? `<div class="calc-status-banner ok">${c.status}</div>` : ""}
      <div class="calc-subcard"><div class="matrix-scroll">${tableHtml}</div></div>
    `;

    const syncInputs = () => {
      calcState.chaining.rulesText = document.getElementById("chRulesInput").value;
      calcState.chaining.gtText = document.getElementById("chGtInput").value;
      calcState.chaining.klText = document.getElementById("chKlInput").value;
      initChainingState();
    };

    document.getElementById("chModeFwd").addEventListener("click", () => {
      syncInputs();
      calcState.chaining.mode = "forward";
      initChainingState();
      renderCalcModal();
    });
    document.getElementById("chModeBwd").addEventListener("click", () => {
      syncInputs();
      calcState.chaining.mode = "backward";
      initChainingState();
      renderCalcModal();
    });
    document.getElementById("chPreset1").addEventListener("click", () => {
      calcState.chaining.rulesText = "a -> c\nb -> d\nc -> e\na & d -> e\nb & c -> f\ne & f -> g";
      calcState.chaining.gtText = "a, b";
      calcState.chaining.klText = "g";
      initChainingState();
      renderCalcModal();
    });
    document.getElementById("chPreset2").addEventListener("click", () => {
      calcState.chaining.mode = "backward";
      calcState.chaining.rulesText = "t -> q\nq & r -> s";
      calcState.chaining.gtText = "t, r";
      calcState.chaining.klText = "s";
      initChainingState();
      renderCalcModal();
    });
    document.getElementById("chStepBtn").addEventListener("click", () => {
      if (calcState.chaining.cursor < calcState.chaining.steps.length) {
        calcState.chaining.cursor += 1;
        renderCalcModal();
      }
    });
    document.getElementById("chRunAllBtn").addEventListener("click", () => {
      syncInputs();
      calcState.chaining.cursor = calcState.chaining.steps.length;
      renderCalcModal();
    });
    document.getElementById("chResetBtn").addEventListener("click", () => {
      syncInputs();
      renderCalcModal();
    });
  } else {
    // TAB 3: ĐÁNH GIÁ MÔ HÌNH & TẬP MỜ
    const m = calcState.metrics;
    const total = m.tp + m.tn + m.fp + m.fn;
    const acc = total > 0 ? ((m.tp + m.tn) / total) * 100 : 0;
    const prec = (m.tp + m.fp) > 0 ? (m.tp / (m.tp + m.fp)) * 100 : 0;
    const rec = (m.tp + m.fn) > 0 ? (m.tp / (m.tp + m.fn)) * 100 : 0;
    const f1 = (prec + rec) > 0 ? (2 * prec * rec) / (prec + rec) : 0;

    const mus = m.fuzzyText
      .split(/[\s,;]+/)
      .filter(Boolean)
      .map(v => Math.min(1, Math.max(0, Number(v) || 0)));
    const n = mus.length;
    const nearestCrisp = mus.map(v => (v >= 0.5 ? 1 : 0));
    const alphaSet = mus.map((v, i) => (v >= m.alpha ? `x${i + 1}` : null)).filter(Boolean);
    const alphaStrict = mus.map((v, i) => (v > m.alpha ? `x${i + 1}` : null)).filter(Boolean);
    const hammingD = mus.reduce((s, v, i) => s + Math.abs(v - nearestCrisp[i]), 0);
    const nuA = n > 0 ? (2 / n) * hammingD : 0;
    const euclidE = Math.sqrt(mus.reduce((s, v, i) => s + (v - nearestCrisp[i]) ** 2, 0));
    const etaA = n > 0 ? (2 / Math.sqrt(n)) * euclidE : 0;

    body.innerHTML = `
      ${tabsHtml}
      <div class="calc-grid-2">
        <div class="calc-subcard">
          <h4>📊 Ma trận nhầm lẫn (TP, TN, FP, FN)</h4>
          <div class="slider-list">
            <label>TP (Đoán đúng Dương): <strong id="valTP">${m.tp}</strong>
              <input id="slTP" type="range" min="0" max="500" value="${m.tp}" />
            </label>
            <label>FN (Bỏ sót Dương): <strong id="valFN">${m.fn}</strong>
              <input id="slFN" type="range" min="0" max="500" value="${m.fn}" />
            </label>
            <label>FP (Báo nhầm Dương): <strong id="valFP">${m.fp}</strong>
              <input id="slFP" type="range" min="0" max="500" value="${m.fp}" />
            </label>
            <label>TN (Đoán đúng Âm): <strong id="valTN">${m.tn}</strong>
              <input id="slTN" type="range" min="0" max="1000" value="${m.tn}" />
            </label>
          </div>
          <div class="metric-boxes">
            <div class="metric-pill"><span>Accuracy</span><strong id="outAcc">${acc.toFixed(1)}%</strong></div>
            <div class="metric-pill"><span>Precision</span><strong id="outPrec">${prec.toFixed(1)}%</strong></div>
            <div class="metric-pill"><span>Recall</span><strong id="outRec">${rec.toFixed(1)}%</strong></div>
            <div class="metric-pill"><span>F1-Score</span><strong id="outF1">${f1.toFixed(1)}%</strong></div>
          </div>
        </div>

        <div class="calc-subcard">
          <h4>🌫️ Tập mờ, Tập mức α &amp; Chỉ số mờ</h4>
          <div class="calc-field">
            <label>Độ thuộc μ(xᵢ) ∈ [0, 1] (cách nhau bởi dấu phẩy):</label>
            <input id="fzInput" type="text" value="${m.fuzzyText}" />
            <div style="display:flex; gap:6px; margin-top:6px;">
              <button class="btn" id="fzPreset1" type="button" style="font-size:0.75rem; padding:4px 8px;">BTVD 1 (Ch.6)</button>
              <button class="btn" id="fzPreset2" type="button" style="font-size:0.75rem; padding:4px 8px;">BTVD 2 (Ch.6)</button>
            </div>
          </div>
          <label style="display:block; margin-top:10px; font-size:0.84rem;">
            Ngưỡng cắt α = <strong id="valAlpha">${m.alpha.toFixed(2)}</strong>
            <input id="slAlpha" type="range" min="0" max="1" step="0.05" value="${m.alpha}" style="width:100%;" />
          </label>
          <div class="fuzzy-results" id="fuzzyOutBox">
            <div><strong>Tập mức A_${m.alpha.toFixed(2)}:</strong> {${alphaSet.join(", ") || "∅"}} <em>(Tập rõ)</em></div>
            <div><strong>Tập mức chặt A°_${m.alpha.toFixed(2)}:</strong> {${alphaStrict.join(", ") || "∅"}}</div>
            <div><strong>Tập rõ gần nhất Ȧ (≥0,5):</strong> [${nearestCrisp.join(", ")}]</div>
            <div><strong>Hamming d(A, Ȧ):</strong> ${hammingD.toFixed(3)} • <strong>Chỉ số ν(A):</strong> ${nuA.toFixed(3)}</div>
            <div><strong>Ơclít e(A, Ȧ):</strong> ${euclidE.toFixed(3)} • <strong>Chỉ số η(A):</strong> ${etaA.toFixed(3)}</div>
          </div>
        </div>
      </div>
    `;

    const updateMetricsLive = () => {
      m.tp = Number(document.getElementById("slTP").value);
      m.fn = Number(document.getElementById("slFN").value);
      m.fp = Number(document.getElementById("slFP").value);
      m.tn = Number(document.getElementById("slTN").value);
      document.getElementById("valTP").textContent = m.tp;
      document.getElementById("valFN").textContent = m.fn;
      document.getElementById("valFP").textContent = m.fp;
      document.getElementById("valTN").textContent = m.tn;
      const tot = m.tp + m.tn + m.fp + m.fn;
      const a = tot > 0 ? ((m.tp + m.tn) / tot) * 100 : 0;
      const p = (m.tp + m.fp) > 0 ? (m.tp / (m.tp + m.fp)) * 100 : 0;
      const r = (m.tp + m.fn) > 0 ? (m.tp / (m.tp + m.fn)) * 100 : 0;
      const f = (p + r) > 0 ? (2 * p * r) / (p + r) : 0;
      document.getElementById("outAcc").textContent = `${a.toFixed(1)}%`;
      document.getElementById("outPrec").textContent = `${p.toFixed(1)}%`;
      document.getElementById("outRec").textContent = `${r.toFixed(1)}%`;
      document.getElementById("outF1").textContent = `${f.toFixed(1)}%`;
    };

    ["slTP", "slFN", "slFP", "slTN"].forEach(id => {
      document.getElementById(id).addEventListener("input", updateMetricsLive);
    });

    const updateFuzzyLive = () => {
      m.fuzzyText = document.getElementById("fzInput").value;
      m.alpha = Number(document.getElementById("slAlpha").value);
      renderCalcModal();
    };
    document.getElementById("fzInput").addEventListener("change", updateFuzzyLive);
    document.getElementById("slAlpha").addEventListener("input", () => {
      m.alpha = Number(document.getElementById("slAlpha").value);
      document.getElementById("valAlpha").textContent = m.alpha.toFixed(2);
      const ms = m.fuzzyText.split(/[\s,;]+/).filter(Boolean).map(v => Math.min(1, Math.max(0, Number(v) || 0)));
      const nn = ms.length;
      const nc = ms.map(v => (v >= 0.5 ? 1 : 0));
      const as = ms.map((v, i) => (v >= m.alpha ? `x${i + 1}` : null)).filter(Boolean);
      const ast = ms.map((v, i) => (v > m.alpha ? `x${i + 1}` : null)).filter(Boolean);
      const hd = ms.reduce((s, v, i) => s + Math.abs(v - nc[i]), 0);
      const nu = nn > 0 ? (2 / nn) * hd : 0;
      const ee = Math.sqrt(ms.reduce((s, v, i) => s + (v - nc[i]) ** 2, 0));
      const et = nn > 0 ? (2 / Math.sqrt(nn)) * ee : 0;
      document.getElementById("fuzzyOutBox").innerHTML = `
        <div><strong>Tập mức A_${m.alpha.toFixed(2)}:</strong> {${as.join(", ") || "∅"}} <em>(Tập rõ)</em></div>
        <div><strong>Tập mức chặt A°_${m.alpha.toFixed(2)}:</strong> {${ast.join(", ") || "∅"}}</div>
        <div><strong>Tập rõ gần nhất Ȧ (≥0,5):</strong> [${nc.join(", ")}]</div>
        <div><strong>Hamming d(A, Ȧ):</strong> ${hd.toFixed(3)} • <strong>Chỉ số ν(A):</strong> ${nu.toFixed(3)}</div>
        <div><strong>Ơclít e(A, Ȧ):</strong> ${ee.toFixed(3)} • <strong>Chỉ số η(A):</strong> ${et.toFixed(3)}</div>
      `;
    });
    document.getElementById("fzPreset1").addEventListener("click", () => {
      calcState.metrics.fuzzyText = "0.3, 0.9, 0.7, 0.4";
      calcState.metrics.alpha = 0.7;
      renderCalcModal();
    });
    document.getElementById("fzPreset2").addEventListener("click", () => {
      calcState.metrics.fuzzyText = "0.1, 0.0, 0.7, 0.6, 0.9, 1.0, 0.5";
      calcState.metrics.alpha = 0.5;
      renderCalcModal();
    });
  }

  // Chuyển tab máy tính
  body.querySelectorAll(".calc-tab").forEach(btn => {
    btn.addEventListener("click", () => {
      calcState.activeTab = btn.dataset.tab;
      renderCalcModal();
    });
  });
}
