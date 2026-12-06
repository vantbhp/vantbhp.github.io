import { SITE_CONTENT } from "../data/site_content.js";

const SVG_NS = "http://www.w3.org/2000/svg";
const STORAGE_KEYS = {
  lang: "vme_lang",
  theme: "vme_theme"
};
const VALID_MODES = ["pass1", "pass2", "adaptive"];

const state = {
  lang: "en",
  theme: "light",
  archMode: "pass1",
  bench: {
    status: "loading",
    data: null,
    errorMessage: ""
  },
  copyResetTimer: null
};

/* ==========================================================================
   DOM & Formatting Helpers
   ========================================================================== */

function qs(selector) {
  return document.querySelector(selector);
}

function createEl(tag, attrs = {}, text = null) {
  const el = document.createElement(tag);
  for (const [key, val] of Object.entries(attrs)) {
    if (val === null || val === undefined) continue;
    if (key === "className") {
      el.className = val;
    } else if (key.startsWith("data-")) {
      el.setAttribute(key, String(val));
    } else {
      el.setAttribute(key, String(val));
    }
  }
  if (text !== null) {
    el.textContent = text;
  }
  return el;
}

function createSvgEl(tag, attrs = {}, text = null) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [key, val] of Object.entries(attrs)) {
    if (val === null || val === undefined) continue;
    el.setAttribute(key, String(val));
  }
  if (text !== null) {
    el.textContent = text;
  }
  return el;
}

function formatPct(val) {
  if (val === null || val === undefined || Number.isNaN(Number(val))) {
    return "—";
  }
  return `${Number(val).toFixed(1)}%`;
}

function formatAlpha(val) {
  if (val === null || val === undefined || Number.isNaN(Number(val))) {
    return "—";
  }
  const num = Number(val);
  return num === 0 ? "0.0" : num.toFixed(5);
}

function getSafeStorage(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val || fallback;
  } catch (_) {
    return fallback;
  }
}

function setSafeStorage(key, val) {
  try {
    localStorage.setItem(key, val);
  } catch (_) {
    /* Storage may be restricted in private contexts */
  }
}

/* ==========================================================================
   Theme & Language Persistence
   ========================================================================== */

function initPreferences() {
  const savedLang = getSafeStorage(STORAGE_KEYS.lang, "en");
  state.lang = Object.prototype.hasOwnProperty.call(SITE_CONTENT, savedLang) ? savedLang : "en";

  // Default to Editorial Archival Ivory Paper ("light") unless user explicitly saved "dark"
  const savedTheme = getSafeStorage(STORAGE_KEYS.theme, "light");
  state.theme = savedTheme === "dark" ? "dark" : "light";
}

function applyTheme(theme) {
  state.theme = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = state.theme;
  setSafeStorage(STORAGE_KEYS.theme, state.theme);
  updateThemeButton();
}

function updateThemeButton() {
  const btn = qs("#theme-toggle");
  if (!btn) return;
  const t = SITE_CONTENT[state.lang].controls;
  const isDark = state.theme === "dark";
  btn.setAttribute("aria-pressed", isDark ? "true" : "false");
  btn.textContent = isDark ? t.themeLight : t.themeDark;
}

function applyLanguage(lang) {
  state.lang = Object.prototype.hasOwnProperty.call(SITE_CONTENT, lang) ? lang : "en";
  document.documentElement.lang = state.lang;
  setSafeStorage(STORAGE_KEYS.lang, state.lang);

  const t = SITE_CONTENT[state.lang];

  // Header nav
  qs("#nav-research").textContent = t.nav.research;
  qs("#nav-architecture").textContent = t.nav.architecture;
  qs("#nav-benchmarks").textContent = t.nav.benchmarks;
  qs("#nav-artifacts").textContent = t.nav.artifacts;
  qs("#nav-cite").textContent = t.nav.cite;

  const langBtn = qs("#lang-toggle");
  langBtn.textContent = t.langLabel === "EN" ? "VI / EN" : "EN / VI";
  langBtn.setAttribute("aria-label", t.controls.langSwitch);
  langBtn.setAttribute("title", t.controls.langSwitch);
  updateThemeButton();

  // Hero
  qs("#hero-title").textContent = t.hero.title;
  qs("#hero-affiliation").textContent = t.hero.affiliation;
  qs("#hero-summary").textContent = t.hero.summary;

  const linksWrap = qs("#identity-links");
  linksWrap.replaceChildren(
    ...t.hero.links.map((link) =>
      createEl(
        "a",
        {
          className: "id-pill",
          href: link.url,
          target: "_blank",
          rel: "noopener noreferrer"
        },
        link.label
      )
    )
  );

  // Researcher Profile Meta Card
  qs("#meta-heading").textContent = t.metaCard.heading;
  const metaList = qs("#meta-list");
  metaList.replaceChildren(
    ...t.metaCard.items.map((item) => {
      const row = createEl("div");
      const dt = createEl("dt", {}, item.label);
      const dd = createEl("dd", item.mono ? { className: "mono-id" } : {}, item.value);
      row.append(dt, dd);
      return row;
    })
  );

  // Flagship Research & Proof Grid
  qs("#flagship-heading").textContent = t.flagship.heading;
  qs("#flagship-subtitle").textContent = t.flagship.subtitle;
  qs("#flagship-title").textContent = t.flagship.title;
  qs("#flagship-thesis").textContent = t.flagship.thesis;

  const proofGrid = qs("#proof-grid");
  proofGrid.replaceChildren(
    ...t.flagship.proofs.map((proof) => {
      const card = createEl("div", { className: "proof-item" });
      card.append(
        createEl("div", { className: "proof-value" }, proof.value),
        createEl("div", { className: "proof-label" }, proof.label),
        createEl("p", { className: "section-sub" }, proof.detail)
      );
      return card;
    })
  );

  // Architecture Section
  qs("#arch-heading").textContent = t.architecture.heading;
  qs("#arch-subtitle").textContent = t.architecture.subtitle;
  qs("#tab-pass1").textContent = t.architecture.modes.pass1.label;
  qs("#tab-pass2").textContent = t.architecture.modes.pass2.label;
  qs("#tab-adaptive").textContent = t.architecture.modes.adaptive.label;
  renderArchitecture(state.archMode);

  // Benchmarks Section Headers
  qs("#bench-heading").textContent = t.benchmarks.heading;
  qs("#bench-subtitle").textContent = t.benchmarks.subtitle;
  qs("#col-stage").textContent = t.benchmarks.cols.stage;
  qs("#col-model").textContent = t.benchmarks.cols.model;
  qs("#col-alpha").textContent = t.benchmarks.cols.alpha;
  qs("#col-vmlu").textContent = t.benchmarks.cols.vmlu;
  qs("#col-vmmu").textContent = t.benchmarks.cols.vmmu;
  qs("#col-sovereignty").textContent = t.benchmarks.cols.sovereignty;
  qs("#col-cjk").textContent = t.benchmarks.cols.cjk;
  qs("#col-status").textContent = t.benchmarks.cols.status;
  qs("#chart-title").textContent = t.benchmarks.chartTitle;
  qs("#chart-note").textContent = t.benchmarks.chartNote;
  qs("#bench-footnote").textContent = t.benchmarks.footnote;
  renderBenchmarks();

  // Artifacts Grid
  qs("#artifacts-heading").textContent = t.artifacts.heading;
  qs("#artifacts-subtitle").textContent = t.artifacts.subtitle;
  const artifactsGrid = qs("#artifacts-grid");
  artifactsGrid.replaceChildren(
    ...t.artifacts.items.map((item) => {
      const card = createEl("article", { className: "artifact-card" });
      const head = createEl("div", { className: "artifact-head" });
      head.append(
        createEl("h3", {}, item.name),
        createEl("span", { className: "artifact-license" }, item.license)
      );
      card.append(
        head,
        createEl("div", { className: "section-sub" }, item.category),
        createEl("p", { className: "artifact-desc" }, item.description),
        createEl(
          "a",
          {
            className: "artifact-link",
            href: item.url,
            target: "_blank",
            rel: "noopener noreferrer"
          },
          `${item.ctaLabel} ↗`
        )
      );
      return card;
    })
  );

  // Citation & Legal Notice
  qs("#cite-heading").textContent = t.cite.heading;
  qs("#cite-subtitle").textContent = t.cite.subtitle;
  qs("#cite-bibtex").textContent = t.cite.bibtex;
  qs("#cite-legal").textContent = t.cite.legalNote;

  const copyBtn = qs("#copy-bibtex-btn");
  if (copyBtn.dataset.copied === "true") {
    copyBtn.textContent = t.cite.copiedBtn;
  } else {
    copyBtn.textContent = t.cite.copyBtn;
  }

  // Footer
  qs("#footer-copyright").textContent = t.footer.copyright;
  qs("#footer-license").textContent = t.footer.licenseNote;
  qs("#footer-privacy").textContent = t.footer.privacyNote;
}

/* ==========================================================================
   Interactive 12-24-12 Looped Multimodal Transformer Diagram
   ========================================================================== */

function drawBox(svg, { x, y, w, h, title, sub, fill, stroke, strokeWidth = 1.5, titleColor, subColor, rx = 8, opacity = 1, dashed = false }) {
  const g = createSvgEl("g", { opacity });
  const rect = createSvgEl("rect", {
    x,
    y,
    width: w,
    height: h,
    rx,
    fill,
    stroke,
    "stroke-width": strokeWidth,
    ...(dashed ? { "stroke-dasharray": "5 4" } : {})
  });
  g.appendChild(rect);

  const cx = x + w / 2;
  if (sub) {
    g.appendChild(
      createSvgEl(
        "text",
        {
          x: cx,
          y: y + h / 2 - 5,
          "text-anchor": "middle",
          "font-size": "13",
          "font-weight": "600",
          fill: titleColor || "var(--ink-primary)"
        },
        title
      )
    );
    g.appendChild(
      createSvgEl(
        "text",
        {
          x: cx,
          y: y + h / 2 + 13,
          "text-anchor": "middle",
          "font-size": "11",
          "font-weight": "500",
          fill: subColor || "var(--ink-secondary)"
        },
        sub
      )
    );
  } else {
    g.appendChild(
      createSvgEl(
        "text",
        {
          x: cx,
          y: y + h / 2 + 4,
          "text-anchor": "middle",
          "font-size": "12.5",
          "font-weight": "600",
          fill: titleColor || "var(--ink-primary)"
        },
        title
      )
    );
  }
  svg.appendChild(g);
  return g;
}

function drawConnector(svg, d, { stroke, strokeWidth = 1.8, markerEnd, dashed = false, opacity = 1 }) {
  const path = createSvgEl("path", {
    d,
    fill: "none",
    stroke,
    "stroke-width": strokeWidth,
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    opacity,
    ...(markerEnd ? { "marker-end": `url(#${markerEnd})` } : {}),
    ...(dashed ? { "stroke-dasharray": "5 4" } : {})
  });
  svg.appendChild(path);
  return path;
}

function renderArchitecture(mode) {
  const activeMode = VALID_MODES.includes(mode) ? mode : "pass1";
  state.archMode = activeMode;

  const t = SITE_CONTENT[state.lang].architecture;
  const modeInfo = t.modes[activeMode];

  // Update tabs & ARIA state
  document.querySelectorAll(".arch-tab").forEach((tab) => {
    const isMatch = tab.dataset.mode === activeMode;
    tab.classList.toggle("is-active", isMatch);
    tab.setAttribute("aria-selected", isMatch ? "true" : "false");
  });
  const stageEl = qs("#arch-stage");
  if (stageEl) {
    stageEl.setAttribute("aria-labelledby", `tab-${activeMode}`);
  }

  // Render SVG
  const svg = qs("#arch-svg");
  svg.replaceChildren();
  svg.setAttribute("aria-label", `${t.heading} — ${modeInfo.label}`);

  // Marker definitions
  const defs = createSvgEl("defs");
  const markers = [
    { id: "arrow-muted", color: "var(--ink-muted)" },
    { id: "arrow-cobalt", color: "var(--accent-cobalt)" },
    { id: "arrow-vermilion", color: "var(--accent-vermilion)" },
    { id: "arrow-emerald", color: "var(--accent-emerald)" }
  ];
  for (const m of markers) {
    const marker = createSvgEl("marker", {
      id: m.id,
      viewBox: "0 0 10 10",
      refX: "8.5",
      refY: "5",
      markerWidth: "6",
      markerHeight: "6",
      orient: "auto-start-reverse"
    });
    marker.appendChild(createSvgEl("path", { d: "M 0 1.5 L 8.5 5 L 0 8.5 z", fill: m.color }));
    defs.appendChild(marker);
  }
  svg.appendChild(defs);

  // Top formula / mode banner
  svg.appendChild(
    createSvgEl(
      "text",
      {
        x: "24",
        y: "26",
        "font-size": "11.5",
        "font-weight": "600",
        fill: "var(--ink-muted)"
      },
      `${modeInfo.label} · ${modeInfo.depth}`
    )
  );
  svg.appendChild(
    createSvgEl(
      "text",
      {
        x: "896",
        y: "26",
        "text-anchor": "end",
        "font-size": "11.5",
        "font-family": "var(--font-mono)",
        fill: activeMode === "pass1" ? "var(--ink-muted)" : "var(--accent-vermilion)"
      },
      t.formula
    )
  );

  // Main horizontal nodes
  const mainY = 62;
  const mainH = 66;

  drawBox(svg, {
    x: 24,
    y: mainY,
    w: 132,
    h: mainH,
    title: "Input",
    sub: "Text + Vision",
    fill: "var(--bg-subtle)",
    stroke: "var(--border-strong)"
  });

  drawBox(svg, {
    x: 186,
    y: mainY,
    w: 138,
    h: mainH,
    title: "Prelude",
    sub: "12 Layers [0..11]",
    fill: "var(--bg-surface)",
    stroke: "var(--accent-cobalt)",
    strokeWidth: 1.6
  });

  const isLoopActive = activeMode === "pass2" || activeMode === "adaptive";
  drawBox(svg, {
    x: 354,
    y: mainY,
    w: 168,
    h: mainH,
    title: "Core (Pass 1)",
    sub: "24 Layers [12..35]",
    fill: isLoopActive ? "var(--accent-vermilion-soft)" : "var(--accent-cobalt-soft)",
    stroke: isLoopActive ? "var(--accent-vermilion)" : "var(--accent-cobalt)",
    strokeWidth: 2
  });

  // Adaptive Depth Gate Router or direct pass node
  if (activeMode === "adaptive") {
    drawBox(svg, {
      x: 536,
      y: mainY + 5,
      w: 88,
      h: mainH - 10,
      title: "Depth Gate",
      sub: "Stage-4 Router",
      fill: "var(--accent-amber-soft)",
      stroke: "var(--accent-amber)",
      strokeWidth: 1.8,
      rx: 14
    });
  }

  drawBox(svg, {
    x: activeMode === "adaptive" ? 682 : 624,
    y: mainY,
    w: 118,
    h: mainH,
    title: "Coda",
    sub: "12 Layers [36..47]",
    fill: "var(--bg-surface)",
    stroke: "var(--accent-cobalt)",
    strokeWidth: 1.6
  });

  drawBox(svg, {
    x: activeMode === "adaptive" ? 824 : 784,
    y: mainY,
    w: 80,
    h: mainH,
    title: "LM Head",
    sub: "Logits",
    fill: "var(--bg-subtle)",
    stroke: "var(--border-strong)"
  });

  // Main forward arrows
  const midY = mainY + mainH / 2;
  drawConnector(svg, `M 156 ${midY} L 181 ${midY}`, {
    stroke: "var(--ink-secondary)",
    markerEnd: "arrow-muted"
  });
  drawConnector(svg, `M 324 ${midY} L 349 ${midY}`, {
    stroke: "var(--accent-cobalt)",
    markerEnd: "arrow-cobalt"
  });

  if (activeMode === "adaptive") {
    drawConnector(svg, `M 522 ${midY} L 531 ${midY}`, {
      stroke: "var(--accent-amber)",
      markerEnd: "arrow-cobalt"
    });
    // Fast Pass-1 path (clean 58px gap so label never overlaps box borders)
    drawConnector(svg, `M 624 ${midY - 8} L 677 ${midY - 8}`, {
      stroke: "var(--accent-emerald)",
      strokeWidth: 2,
      markerEnd: "arrow-emerald"
    });
    svg.appendChild(
      createSvgEl(
        "text",
        {
          x: "651",
          y: String(midY - 17),
          "text-anchor": "middle",
          "font-size": "10",
          "font-weight": "600",
          fill: "var(--accent-emerald)"
        },
        "Pass-1"
      )
    );
    drawConnector(svg, `M 800 ${midY} L 819 ${midY}`, {
      stroke: "var(--ink-secondary)",
      markerEnd: "arrow-muted"
    });
  } else {
    drawConnector(svg, `M 522 ${midY} L 619 ${midY}`, {
      stroke: activeMode === "pass1" ? "var(--accent-cobalt)" : "var(--ink-muted)",
      strokeWidth: activeMode === "pass1" ? 2.2 : 1.4,
      dashed: activeMode === "pass2",
      markerEnd: activeMode === "pass1" ? "arrow-cobalt" : "arrow-muted"
    });
    svg.appendChild(
      createSvgEl(
        "text",
        {
          x: "572",
          y: String(midY - 9),
          "text-anchor": "middle",
          "font-size": "10.5",
          "font-weight": "600",
          fill: activeMode === "pass1" ? "var(--accent-cobalt)" : "var(--ink-muted)"
        },
        activeMode === "pass1" ? "h_pass1 (α = 0)" : "h_pass1 residual"
      )
    );
    drawConnector(svg, `M 752 ${midY} L 779 ${midY}`, {
      stroke: "var(--ink-secondary)",
      markerEnd: "arrow-muted"
    });
  }

  // Loop-back feedback row (RMSNorm -> Core Pass 2 -> tanh(alpha) Residual Gate)
  const loopY = 188;
  const loopH = 58;
  const loopOpacity = activeMode === "pass1" ? 0.42 : 1;
  const loopStroke = activeMode === "pass1" ? "var(--ink-muted)" : "var(--accent-vermilion)";
  const loopDashed = activeMode === "pass1";

  drawBox(svg, {
    x: 244,
    y: loopY,
    w: 132,
    h: loopH,
    title: "RMSNorm",
    sub: "RMSNorm(h_pass1)",
    fill: activeMode === "pass1" ? "var(--bg-subtle)" : "var(--bg-surface)",
    stroke: loopStroke,
    opacity: loopOpacity,
    dashed: loopDashed
  });

  drawBox(svg, {
    x: 404,
    y: loopY,
    w: 152,
    h: loopH,
    title: "Core (Pass 2)",
    sub: "Shared 24L Weights",
    fill: activeMode === "pass1" ? "var(--bg-subtle)" : "var(--accent-vermilion-soft)",
    stroke: loopStroke,
    strokeWidth: activeMode === "pass1" ? 1.4 : 2,
    opacity: loopOpacity,
    dashed: loopDashed
  });

  drawBox(svg, {
    x: 584,
    y: loopY,
    w: 162,
    h: loopH,
    title: "tanh(α) Gate",
    sub: activeMode === "pass1" ? "α = 0 ⇒ Bypassed" : "Residual Update",
    fill: activeMode === "pass1" ? "var(--bg-subtle)" : "var(--accent-cobalt-soft)",
    stroke: activeMode === "pass1" ? "var(--ink-muted)" : "var(--accent-cobalt)",
    strokeWidth: activeMode === "pass1" ? 1.4 : 1.8,
    opacity: loopOpacity,
    dashed: loopDashed
  });

  // Down arrow from Core Pass 1 / Depth Gate into RMSNorm
  const branchStartX = activeMode === "adaptive" ? 594 : 504;
  drawConnector(
    svg,
    `M ${branchStartX} ${mainY + mainH} L ${branchStartX} 158 L 310 158 L 310 ${loopY - 4}`,
    {
      stroke: activeMode === "adaptive" ? "var(--accent-amber)" : loopStroke,
      strokeWidth: activeMode === "pass1" ? 1.4 : 2,
      dashed: loopDashed,
      opacity: loopOpacity,
      markerEnd: activeMode === "pass1" ? "arrow-muted" : "arrow-vermilion"
    }
  );

  if (activeMode === "adaptive") {
    svg.appendChild(
      createSvgEl(
        "text",
        {
          x: "450",
          y: "152",
          "text-anchor": "middle",
          "font-size": "10",
          "font-weight": "600",
          fill: "var(--accent-amber)"
        },
        "Hard STEM tokens → Route to Pass-2"
      )
    );
  }

  // Loop row internal connectors
  const loopMidY = loopY + loopH / 2;
  drawConnector(svg, `M 376 ${loopMidY} L 399 ${loopMidY}`, {
    stroke: loopStroke,
    dashed: loopDashed,
    opacity: loopOpacity,
    markerEnd: activeMode === "pass1" ? "arrow-muted" : "arrow-vermilion"
  });
  drawConnector(svg, `M 556 ${loopMidY} L 579 ${loopMidY}`, {
    stroke: loopStroke,
    dashed: loopDashed,
    opacity: loopOpacity,
    markerEnd: activeMode === "pass1" ? "arrow-muted" : "arrow-cobalt"
  });

  // Return arrow from tanh(alpha) Gate up into Coda
  const codaCenterX = activeMode === "adaptive" ? 732 : 688;
  drawConnector(
    svg,
    `M 746 ${loopMidY} L 768 ${loopMidY} L 768 156 L ${codaCenterX} 156 L ${codaCenterX} ${mainY + mainH + 5}`,
    {
      stroke: activeMode === "pass1" ? "var(--ink-muted)" : "var(--accent-cobalt)",
      strokeWidth: activeMode === "pass1" ? 1.4 : 2,
      dashed: loopDashed,
      opacity: loopOpacity,
      markerEnd: activeMode === "pass1" ? "arrow-muted" : "arrow-cobalt"
    }
  );

  // Isolated KV Cache Footer Strip inside SVG
  svg.appendChild(
    createSvgEl("rect", {
      x: "24",
      y: "272",
      width: "872",
      height: "42",
      rx: "8",
      fill: "var(--bg-subtle)",
      stroke: "var(--border)"
    })
  );
  svg.appendChild(
    createSvgEl(
      "text",
      {
        x: "40",
        y: "297",
        "font-size": "12",
        "font-weight": "600",
        fill: activeMode === "pass1" ? "var(--ink-secondary)" : "var(--accent-emerald)"
      },
      `KV Cache: ${modeInfo.kvNote}`
    )
  );
  svg.appendChild(
    createSvgEl(
      "text",
      {
        x: "880",
        y: "297",
        "text-anchor": "end",
        "font-size": "11.5",
        "font-family": "var(--font-mono)",
        fill: "var(--ink-muted)"
      },
      "12-24-12 Shared-KV-Safe Partition"
    )
  );

  // Update caption cleanly
  const caption = qs("#arch-caption");
  caption.replaceChildren(
    createEl("strong", {}, `${modeInfo.label} (${modeInfo.depth}): `),
    document.createTextNode(`${modeInfo.summary} `),
    createEl("code", {}, t.formula),
    document.createTextNode(` · ${modeInfo.kvNote}.`)
  );
}

/* ==========================================================================
   Benchmarks Async Fetch & All 4 UI States
   ========================================================================== */

async function fetchBenchmarks() {
  state.bench = { status: "loading", data: null, errorMessage: "" };
  renderBenchmarks();

  try {
    const response = await fetch("./data/benchmarks.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ${response.statusText}`.trim());
    }
    const data = await response.json();
    if (!data || !Array.isArray(data.stages) || data.stages.length === 0) {
      state.bench = { status: "empty", data: null, errorMessage: "" };
    } else {
      state.bench = { status: "populated", data, errorMessage: "" };
    }
  } catch (err) {
    state.bench = {
      status: "error",
      data: null,
      errorMessage: err instanceof Error ? err.message : String(err)
    };
  }

  renderBenchmarks();
}

function createPassCell(p1, p2) {
  const td = createEl("td");
  if (p1 === null && p2 === null) {
    td.textContent = "—";
    return td;
  }
  const textSpan = createEl("span", {}, `${formatPct(p1)} / ${formatPct(p2)}`);
  td.appendChild(textSpan);

  if (p1 !== null && p2 !== null && Number(p2) > Number(p1)) {
    const delta = Number(p2) - Number(p1);
    td.appendChild(
      createEl("span", { className: "delta-pos" }, ` (+${delta.toFixed(1)}%)`)
    );
  }
  return td;
}

function renderBenchmarks() {
  const t = SITE_CONTENT[state.lang].benchmarks;
  const stateBanner = qs("#bench-state");
  const tableWrap = qs("#bench-table-wrap");
  const tbody = qs("#bench-tbody");
  const chartCard = qs("#chart-card");

  const { status, data, errorMessage } = state.bench;

  if (status === "loading") {
    stateBanner.replaceChildren(createEl("span", {}, t.loading));
    tableWrap.hidden = true;
    chartCard.hidden = true;
    return;
  }

  if (status === "empty") {
    stateBanner.replaceChildren(createEl("span", {}, t.empty));
    tableWrap.hidden = true;
    chartCard.hidden = true;
    return;
  }

  if (status === "error") {
    const msg = errorMessage ? `${t.error} (${errorMessage})` : t.error;
    const retryBtn = createEl("button", { type: "button", className: "ctrl-btn" }, t.retryBtn);
    retryBtn.addEventListener("click", fetchBenchmarks);
    stateBanner.replaceChildren(createEl("span", {}, msg), retryBtn);
    tableWrap.hidden = true;
    chartCard.hidden = true;
    return;
  }

  // Populated state
  const s0 = data.stage0_identity || {};
  const council = data.council_dataset || {};
  const isVi = state.lang === "vi";
  const summaryParts = [
    data.hardware,
    data.updated_at ? (isVi ? `Cập nhật ${data.updated_at}` : `Updated ${data.updated_at}`) : null,
    s0.abs_loss_diff !== undefined ? `Stage-0 abs_loss_diff = ${s0.abs_loss_diff}` : null,
    council.total_verified_traces
      ? isVi
        ? `${council.total_verified_traces.toLocaleString()} mẫu kiểm chứng`
        : `${council.total_verified_traces.toLocaleString()} verified traces`
      : null
  ].filter(Boolean);

  stateBanner.replaceChildren(
    createEl("span", {}, summaryParts.join(" · "))
  );

  // Render table rows
  const allowedStatuses = new Set(["verified", "evaluating", "pending"]);
  tbody.replaceChildren(
    ...data.stages.map((stage) => {
      const tr = createEl("tr");
      const safeStatus = allowedStatuses.has(stage.status) ? stage.status : "pending";
      const statusLabel = t.statusLabels[safeStatus] || safeStatus;

      tr.append(
        createEl("td", { className: "mono-id" }, String(stage.id || "").toUpperCase()),
        createEl("td", {}, stage.label || "—"),
        createEl("td", { className: "mono-id" }, formatAlpha(stage.alpha)),
        createPassCell(stage.vmlu_p1, stage.vmlu_p2),
        createPassCell(stage.vmmu_p1, stage.vmmu_p2),
        createEl("td", {}, formatPct(stage.sovereignty_pct)),
        createEl(
          "td",
          { className: "mono-id" },
          stage.cjk_leaks === null || stage.cjk_leaks === undefined ? "—" : String(stage.cjk_leaks)
        )
      );

      const statusTd = createEl("td");
      statusTd.appendChild(
        createEl("span", { className: `status-pill status-pill--${safeStatus}` }, statusLabel)
      );
      tr.appendChild(statusTd);

      return tr;
    })
  );

  tableWrap.hidden = false;

  const hasChartData = renderBenchmarkChart(data.stages);
  chartCard.hidden = !hasChartData;
}

function renderBenchmarkChart(stages) {
  const svg = qs("#bench-chart-svg");
  svg.replaceChildren();

  const measured = stages.filter(
    (s) => s.vmlu_p1 !== null || s.vmmu_p1 !== null || s.sovereignty_pct !== null
  );
  if (measured.length === 0) {
    return false;
  }

  const width = 860;
  const height = 320;
  const margin = { top: 44, right: 24, bottom: 54, left: 48 };
  const plotW = width - margin.left - margin.right;
  const plotH = height - margin.top - margin.bottom;

  // Legend (localized cleanly for EN & VI)
  const isVi = state.lang === "vi";
  const legendItems = isVi
    ? [
        { label: "Base (Pass 1 / Pass 2)", color: "var(--ink-muted)" },
        { label: "VME-1.0 (Pass 1)", color: "var(--accent-cobalt)" },
        { label: "VME-1.0 (Pass 2)", color: "var(--accent-vermilion)" },
        { label: "Chủ quyền (Đo thật)", color: "var(--accent-emerald)" }
      ]
    : [
        { label: "Base (Pass-1 / Pass-2)", color: "var(--ink-muted)" },
        { label: "VME-1.0 (Pass-1)", color: "var(--accent-cobalt)" },
        { label: "VME-1.0 (Pass-2)", color: "var(--accent-vermilion)" },
        { label: "Sovereignty (Measured)", color: "var(--accent-emerald)" }
      ];
  let lx = margin.left;
  for (const item of legendItems) {
    svg.appendChild(
      createSvgEl("rect", { x: lx, y: 12, width: 11, height: 11, rx: 2, fill: item.color })
    );
    svg.appendChild(
      createSvgEl(
        "text",
        { x: lx + 16, y: 21.5, "font-size": "11.5", "font-weight": "500", fill: "var(--ink-secondary)" },
        item.label
      )
    );
    lx += item.label.length * 6.5 + 34;
  }

  // Horizontal gridlines (0..100%)
  const ticks = [0, 25, 50, 75, 100];
  for (const tick of ticks) {
    const y = margin.top + plotH - (tick / 100) * plotH;
    svg.appendChild(
      createSvgEl("line", {
        x1: margin.left,
        y1: y,
        x2: width - margin.right,
        y2: y,
        stroke: tick === 0 ? "var(--border-strong)" : "var(--border)",
        "stroke-width": tick === 0 ? 1.4 : 1
      })
    );
    svg.appendChild(
      createSvgEl(
        "text",
        {
          x: margin.left - 8,
          y: y + 4,
          "text-anchor": "end",
          "font-size": "11",
          fill: "var(--ink-muted)"
        },
        `${tick}%`
      )
    );
  }

  const metricGroups = [
    { key: "vmlu", label: "VMLU (tridm/VMLU)", type: "dual" },
    { key: "vmmu", label: "VMMU (anvo25/vmmu)", type: "dual" },
    { key: "sovereignty", label: "vn-sovereignty-eval", type: "single" }
  ];

  const groupW = plotW / metricGroups.length;

  metricGroups.forEach((group, gIdx) => {
    const groupCenterX = margin.left + groupW * gIdx + groupW / 2;

    // Build bars dynamically from measured stages
    const bars = [];
    measured.forEach((stage, sIdx) => {
      const isBase = stage.id === "base" || sIdx === 0;
      const shortName = isBase ? "Base" : stage.label.replace("VME-1.0-", "");

      if (group.type === "dual") {
        const p1Val = group.key === "vmlu" ? stage.vmlu_p1 : stage.vmmu_p1;
        const p2Val = group.key === "vmlu" ? stage.vmlu_p2 : stage.vmmu_p2;
        if (isBase && p1Val !== null && p2Val !== null && p1Val === p2Val) {
          bars.push({
            value: Number(p1Val),
            color: "var(--ink-muted)",
            subLabel: `${shortName} P1/P2`
          });
        } else {
          if (p1Val !== null) {
            bars.push({
              value: Number(p1Val),
              color: isBase ? "var(--ink-muted)" : "var(--accent-cobalt)",
              subLabel: `${shortName} P1`
            });
          }
          if (p2Val !== null) {
            bars.push({
              value: Number(p2Val),
              color: isBase ? "var(--ink-muted)" : "var(--accent-vermilion)",
              subLabel: `${shortName} P2`
            });
          }
        }
      } else if (stage.sovereignty_pct !== null) {
        bars.push({
          value: Number(stage.sovereignty_pct),
          color: isBase ? "var(--ink-muted)" : "var(--accent-emerald)",
          subLabel: shortName
        });
      }
    });

    const barW = Math.min(42, Math.floor((groupW - 64) / Math.max(1, bars.length)) - 12);
    const barGap = Math.max(14, Math.min(24, Math.floor((groupW - 48 - bars.length * barW) / Math.max(1, bars.length - 1))));
    const totalBarsW = bars.length * barW + (bars.length - 1) * barGap;
    const startX = groupCenterX - totalBarsW / 2;

    bars.forEach((bar, bIdx) => {
      const bx = startX + bIdx * (barW + barGap);
      const bh = Math.max(2, (bar.value / 100) * plotH);
      const by = margin.top + plotH - bh;

      svg.appendChild(
        createSvgEl("rect", {
          x: bx,
          y: by,
          width: barW,
          height: bh,
          rx: 4,
          fill: bar.color
        })
      );

      svg.appendChild(
        createSvgEl(
          "text",
          {
            x: bx + barW / 2,
            y: by - 6,
            "text-anchor": "middle",
            "font-size": "11",
            "font-weight": "600",
            fill: "var(--ink-primary)"
          },
          `${bar.value.toFixed(1)}%`
        )
      );

      svg.appendChild(
        createSvgEl(
          "text",
          {
            x: bx + barW / 2,
            y: margin.top + plotH + 16,
            "text-anchor": "middle",
            "font-size": "10.5",
            "font-weight": "500",
            fill: "var(--ink-secondary)"
          },
          bar.subLabel
        )
      );
    });

    svg.appendChild(
      createSvgEl(
        "text",
        {
          x: groupCenterX,
          y: margin.top + plotH + 38,
          "text-anchor": "middle",
          "font-size": "12",
          "font-weight": "600",
          fill: "var(--ink-primary)"
        },
        group.label
      )
    );
  });

  return true;
}

/* ==========================================================================
   Clipboard Copy for BibTeX
   ========================================================================== */

async function copyBibtex() {
  const t = SITE_CONTENT[state.lang].cite;
  const btn = qs("#copy-bibtex-btn");
  const text = t.bibtex;

  let copied = false;
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch (_) {
      copied = false;
    }
  }

  if (!copied) {
    const textarea = createEl("textarea", {
      "aria-hidden": "true",
      style: "position:fixed;opacity:0;pointer-events:none;"
    });
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    try {
      copied = document.execCommand("copy");
    } catch (_) {
      copied = false;
    }
    document.body.removeChild(textarea);
  }

  if (copied) {
    btn.dataset.copied = "true";
    btn.textContent = t.copiedBtn;
    if (state.copyResetTimer) {
      window.clearTimeout(state.copyResetTimer);
    }
    state.copyResetTimer = window.setTimeout(() => {
      btn.dataset.copied = "false";
      btn.textContent = SITE_CONTENT[state.lang].cite.copyBtn;
      state.copyResetTimer = null;
    }, 2000);
  }
}

/* ==========================================================================
   Event Wiring & Initialization
   ========================================================================== */

function bindEvents() {
  qs("#lang-toggle").addEventListener("click", () => {
    applyLanguage(state.lang === "en" ? "vi" : "en");
  });

  qs("#theme-toggle").addEventListener("click", () => {
    applyTheme(state.theme === "dark" ? "light" : "dark");
  });

  const tabs = Array.from(document.querySelectorAll(".arch-tab"));
  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => {
      renderArchitecture(tab.dataset.mode);
    });
    tab.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        const dir = event.key === "ArrowRight" ? 1 : -1;
        const next = tabs[(idx + dir + tabs.length) % tabs.length];
        next.focus();
        renderArchitecture(next.dataset.mode);
      }
    });
  });

  qs("#copy-bibtex-btn").addEventListener("click", copyBibtex);
}

function init() {
  initPreferences();
  applyTheme(state.theme);
  applyLanguage(state.lang);
  bindEvents();
  fetchBenchmarks();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
