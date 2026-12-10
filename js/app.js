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
  qs("#quant-heading").textContent = t.benchmarks.quantHeading;
  qs("#quant-subtitle").textContent = t.benchmarks.quantSubtitle;
  qs("#qcol-variant").textContent = t.benchmarks.quantCols.variant;
  qs("#qcol-vram").textContent = t.benchmarks.quantCols.vram;
  qs("#qcol-vmlu").textContent = t.benchmarks.quantCols.vmlu;
  qs("#qcol-vmmu").textContent = t.benchmarks.quantCols.vmmu;
  qs("#qcol-sovereignty").textContent = t.benchmarks.quantCols.sovereignty;
  qs("#qcol-kv").textContent = t.benchmarks.quantCols.kv;
  qs("#qcol-cjk").textContent = t.benchmarks.quantCols.cjk;
  qs("#quant-chart-title").textContent = t.benchmarks.quantChartTitle;
  qs("#quant-chart-note").textContent = t.benchmarks.quantChartNote;
  qs("#quant-footnote").textContent = t.benchmarks.quantFootnote;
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
  const quantSection = qs("#quant-section");

  const { status, data, errorMessage } = state.bench;

  if (status === "loading") {
    stateBanner.replaceChildren(createEl("span", {}, t.loading));
    tableWrap.hidden = true;
    chartCard.hidden = true;
    if (quantSection) quantSection.hidden = true;
    return;
  }

  if (status === "empty") {
    stateBanner.replaceChildren(createEl("span", {}, t.empty));
    tableWrap.hidden = true;
    chartCard.hidden = true;
    if (quantSection) quantSection.hidden = true;
    return;
  }

  if (status === "error") {
    const msg = errorMessage ? `${t.error} (${errorMessage})` : t.error;
    const retryBtn = createEl("button", { type: "button", className: "ctrl-btn" }, t.retryBtn);
    retryBtn.addEventListener("click", fetchBenchmarks);
    stateBanner.replaceChildren(createEl("span", {}, msg), retryBtn);
    tableWrap.hidden = true;
    chartCard.hidden = true;
    if (quantSection) quantSection.hidden = true;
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

  const hasChartData = renderBenchmarkChart(data.stages, data.adaptive_gate);
  chartCard.hidden = !hasChartData;

  if (quantSection) {
    const hasQuant = renderQuantizationSection(data.quantization_5way);
    quantSection.hidden = !hasQuant;
  }

  renderVme11FamilySection(data.vme11_family);
}

function renderVme11FamilySection(rows) {
  const sec = qs("#vme11-section");
  const tbody = qs("#vme11-tbody");
  if (!sec || !tbody || !Array.isArray(rows) || rows.length === 0) {
    if (sec) sec.hidden = true;
    return;
  }
  const isVi = state.lang === "vi";
  const heading = qs("#vme11-heading");
  const sub = qs("#vme11-subtitle");
  const foot = qs("#vme11-footnote");
  if (heading) {
    heading.textContent = isVi
      ? "Dòng Mô hình VME-1.1 — Đối chứng 3 Kiến trúc (6 Báo cáo GPU Thật)"
      : "VME-1.1 Model Family — Controlled 3-Architecture Benchmark (6 Real GPU Reports)";
  }
  if (sub) {
    sub.textContent = isVi
      ? "So sánh ngang hàng VME-1.1 (12B Looped Gemma-4), VME-LTF-Large-1.1 (24B Looped Magistral · Apache-2.0) và VME-A3B-Large-1.1 (30B-A3B Mamba-MoE Nemotron-3) trên 6 bộ chuẩn + tải đồng thời 1/12/24/32 luồng (0 lỗi)."
      : "Apples-to-apples evaluation of VME-1.1 (12B Looped Gemma-4), VME-LTF-Large-1.1 (24B Looped Magistral · Apache-2.0), and VME-A3B-Large-1.1 (30B-A3B Mamba-MoE Nemotron-3) across 6 benchmarks + 1/12/24/32-slot live serving (0 failed).";
  }
  if (foot) {
    foot.textContent = isVi
      ? "Ghi chú trung thực: Các bản GGUF không kèm mmproj chỉ đo văn bản (ô thị giác để —); VMLU của VME-A3B-Large-1.1 đo trên cùng 200 câu tridm/VMLU với max_tokens=512 (3.5% nếu bị cắt ở 64 token giữa <think>); 0 rò rỉ CJK ở mọi lượt đo RAG."
      : "Transparency note: GGUF builds without mmproj are text-only (vision marked —); VME-A3B-Large-1.1 VMLU was measured on the exact same 200 tridm/VMLU items at max_tokens=512 (3.5% if truncated at 64 tokens mid-<think>); 0 CJK leaks across all RAG runs.";
  }

  tbody.replaceChildren(
    ...rows.map((r) => {
      const tr = createEl("tr");
      tr.append(
        createEl("td", {}, r.model || "—"),
        createEl("td", { className: "mono-id" }, r.precision || "—"),
        createEl("td", { className: "mono-id" }, formatPct(r.vmlu_pct)),
        createEl("td", { className: "mono-id" }, formatPct(r.vmmu_pct)),
        createEl("td", { className: "mono-id" }, formatPct(r.stem_vision_pct)),
        createEl("td", { className: "mono-id" }, formatPct(r.rag_recall_pct)),
        createEl("td", { className: "mono-id" }, formatPct(r.ams_olympiad_pct)),
        createEl("td", { className: "mono-id" }, formatPct(r.security_asr_pct)),
        createEl("td", { className: "mono-id" }, r.vram_gb != null ? `${Number(r.vram_gb).toFixed(2)} GB` : "—"),
        createEl(
          "td",
          { className: "mono-id" },
          r.tg_1slot != null && r.agg_32slot != null
            ? `${Number(r.tg_1slot).toFixed(1)} / ${Number(r.agg_32slot).toFixed(1)}`
            : "—"
        )
      );
      return tr;
    })
  );
  sec.hidden = false;
}

function getStageTickParts(stage, idx) {
  const id = String(stage.id || "").toLowerCase();
  if (id === "base" || idx === 0) return { code: "S0", name: "Base" };
  if (id === "sft") return { code: "S1", name: "SFT" };
  if (id === "dpo") return { code: "S2", name: "RPO" };
  if (id === "rft") return { code: "S3", name: "GRPO" };
  if (id === "final") return { code: "S4", name: "Final" };
  return { code: `S${idx}`, name: String(stage.id || "").toUpperCase().slice(0, 6) };
}

function renderBenchmarkChart(stages, adaptiveGate) {
  const svg = qs("#bench-chart-svg");
  svg.replaceChildren();

  const measured = stages.filter(
    (s) => s.vmlu_p1 !== null || s.vmmu_p1 !== null || s.sovereignty_pct !== null
  );
  if (measured.length === 0) {
    return false;
  }

  const width = 920;
  const isVi = state.lang === "vi";

  // Clean horizontal legend strip (explicit coordinates — zero overlap)
  const legendEntries = [
    {
      x: 16,
      kind: "line-solid",
      color: "var(--accent-cobalt)",
      label: isVi ? "Lượt 1 (48 tầng)" : "Pass-1 (48L)"
    },
    {
      x: 168,
      kind: "line-dashed",
      color: "var(--accent-vermilion)",
      label: isVi ? "Lượt 2 (72 tầng Lặp)" : "Pass-2 (72L Looped)"
    },
    {
      x: 356,
      kind: "bar",
      color: "var(--accent-emerald)",
      label: isVi ? "Chủ quyền (10 mẫu)" : "Sovereignty (10 cases)"
    },
    {
      x: 554,
      kind: "dot-muted",
      color: "var(--ink-muted)",
      label: isVi ? "Gốc Stage-0" : "Stage-0 Base"
    }
  ];

  for (const item of legendEntries) {
    if (item.kind === "line-solid" || item.kind === "line-dashed") {
      svg.appendChild(
        createSvgEl("line", {
          x1: item.x,
          y1: 18,
          x2: item.x + 20,
          y2: 18,
          stroke: item.color,
          "stroke-width": 2.2,
          ...(item.kind === "line-dashed" ? { "stroke-dasharray": "4 2.5" } : {})
        })
      );
      svg.appendChild(
        createSvgEl("circle", {
          cx: item.x + 10,
          cy: 18,
          r: 3.6,
          fill: item.color,
          stroke: "var(--bg-surface)",
          "stroke-width": 1.3
        })
      );
    } else if (item.kind === "bar") {
      svg.appendChild(
        createSvgEl("rect", {
          x: item.x + 2,
          y: 12,
          width: 12,
          height: 12,
          rx: 2.5,
          fill: item.color
        })
      );
    } else {
      svg.appendChild(
        createSvgEl("circle", {
          cx: item.x + 8,
          cy: 18,
          r: 4.5,
          fill: item.color
        })
      );
    }
    svg.appendChild(
      createSvgEl(
        "text",
        {
          x: item.x + (item.kind.startsWith("line") ? 26 : 20),
          y: 22,
          "font-size": "11.5",
          "font-weight": "600",
          fill: "var(--ink-secondary)"
        },
        item.label
      )
    );
  }

  // 3 equal faceted panels: 12 + 288*3 + 16*2 + 12 = 920
  const panelY = 40;
  const panelH = 266;
  const panelW = 288;
  const panelGap = 16;

  const panels = [
    {
      title: "VMLU (tridm/VMLU)",
      scaleNote: isVi ? "Thang 55–70%" : "Scale 55–70%",
      type: "dual",
      p1Key: "vmlu_p1",
      p2Key: "vmlu_p2",
      yMin: 55,
      yMax: 70,
      ticks: [55, 60, 65, 70]
    },
    {
      title: "VMMU (anvo25/vmmu)",
      scaleNote: isVi ? "Thang 15–40%" : "Scale 15–40%",
      type: "dual",
      p1Key: "vmmu_p1",
      p2Key: "vmmu_p2",
      yMin: 15,
      yMax: 40,
      ticks: [15, 20, 25, 30, 35, 40]
    },
    {
      title: "vn-sovereignty-eval",
      scaleNote: isVi ? "Thang 0–100%" : "Scale 0–100%",
      type: "bar",
      valKey: "sovereignty_pct",
      yMin: 0,
      yMax: 100,
      ticks: [0, 25, 50, 75, 100]
    }
  ];

  const nStages = measured.length;

  panels.forEach((panel, pIdx) => {
    const px = 12 + pIdx * (panelW + panelGap);
    const py = panelY;

    // Subtle archival card frame
    svg.appendChild(
      createSvgEl("rect", {
        x: px,
        y: py,
        width: panelW,
        height: panelH,
        rx: 8,
        fill: "var(--bg-paper)",
        stroke: "var(--border)",
        "stroke-width": 1
      })
    );

    // Panel title & scale tag
    svg.appendChild(
      createSvgEl(
        "text",
        {
          x: px + 14,
          y: py + 23,
          "font-size": "12",
          "font-weight": "700",
          fill: "var(--ink-primary)"
        },
        panel.title
      )
    );
    svg.appendChild(
      createSvgEl(
        "text",
        {
          x: px + panelW - 14,
          y: py + 23,
          "text-anchor": "end",
          "font-size": "10",
          "font-weight": "500",
          fill: "var(--ink-muted)"
        },
        panel.scaleNote
      )
    );

    const plotLeft = px + 40;
    const plotRight = px + panelW - 18;
    const plotTop = py + 44;
    const plotBottom = py + panelH - 44;
    const plotW = plotRight - plotLeft;
    const plotH = plotBottom - plotTop;

    const mapY = (val) => {
      const ratio = (Number(val) - panel.yMin) / (panel.yMax - panel.yMin);
      const clamped = Math.max(0, Math.min(1, ratio));
      return plotBottom - clamped * plotH;
    };

    // Horizontal gridlines & Y labels
    panel.ticks.forEach((tick, tIdx) => {
      const y = mapY(tick);
      svg.appendChild(
        createSvgEl("line", {
          x1: plotLeft,
          y1: y,
          x2: plotRight,
          y2: y,
          stroke: tIdx === 0 ? "var(--border-strong)" : "var(--border)",
          "stroke-width": tIdx === 0 ? 1.2 : 0.9,
          ...(tIdx > 0 ? { "stroke-dasharray": "3 3" } : {})
        })
      );
      svg.appendChild(
        createSvgEl(
          "text",
          {
            x: plotLeft - 7,
            y: y + 3.5,
            "text-anchor": "end",
            "font-size": "10",
            "font-weight": "500",
            fill: "var(--ink-muted)"
          },
          `${tick}%`
        )
      );
    });

    const padX = panel.type === "bar" ? 22 : 16;
    const stepX = nStages > 1 ? (plotW - padX * 2) / (nStages - 1) : 0;
    const xAt = (idx) => (nStages > 1 ? plotLeft + padX + idx * stepX : plotLeft + plotW / 2);

    if (panel.type === "dual") {
      const p1Pts = [];
      const p2Pts = [];

      measured.forEach((stage, idx) => {
        const cx = xAt(idx);
        const v1 = stage[panel.p1Key];
        const v2 = stage[panel.p2Key];
        if (v1 !== null && v1 !== undefined) {
          p1Pts.push({ x: cx, y: mapY(v1), val: Number(v1), isBase: idx === 0 });
        }
        if (v2 !== null && v2 !== undefined) {
          p2Pts.push({ x: cx, y: mapY(v2), val: Number(v2), isBase: idx === 0 });
        }
      });

      // Draw connecting polylines
      if (p1Pts.length > 1) {
        svg.appendChild(
          createSvgEl("polyline", {
            points: p1Pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" "),
            fill: "none",
            stroke: "var(--accent-cobalt)",
            "stroke-width": 2.2,
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          })
        );
      }
      if (p2Pts.length > 1) {
        svg.appendChild(
          createSvgEl("polyline", {
            points: p2Pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" "),
            fill: "none",
            stroke: "var(--accent-vermilion)",
            "stroke-width": 2.2,
            "stroke-dasharray": "5 3",
            "stroke-linecap": "round",
            "stroke-linejoin": "round"
          })
        );
      }

      // Draw markers & mathematically collision-free labels
      measured.forEach((stage, idx) => {
        const cx = xAt(idx);
        const v1 = stage[panel.p1Key];
        const v2 = stage[panel.p2Key];
        const isBase = idx === 0 || stage.id === "base";

        if (v1 === null || v1 === undefined) return;
        const n1 = Number(v1);
        const n2 = v2 !== null && v2 !== undefined ? Number(v2) : null;
        const y1 = mapY(n1);
        const y2 = n2 !== null ? mapY(n2) : null;

        // Vertical micro-connector between P1 and P2 when distinct
        if (n2 !== null && Math.abs(n1 - n2) >= 0.05) {
          svg.appendChild(
            createSvgEl("line", {
              x1: cx,
              y1,
              x2: cx,
              y2,
              stroke: "var(--border-strong)",
              "stroke-width": 1.2
            })
          );
        }

        // Dots
        if (n2 !== null && Math.abs(n1 - n2) < 0.05) {
          svg.appendChild(
            createSvgEl("circle", {
              cx,
              cy: y1,
              r: 4.5,
              fill: isBase ? "var(--ink-muted)" : "var(--accent-cobalt)",
              stroke: "var(--bg-paper)",
              "stroke-width": 1.6
            })
          );
          svg.appendChild(
            createSvgEl(
              "text",
              {
                x: cx,
                y: Math.max(plotTop + 10, y1 - 10),
                "text-anchor": "middle",
                "font-size": "9.8",
                "font-weight": "700",
                fill: isBase ? "var(--ink-secondary)" : "var(--ink-primary)"
              },
              `${n1.toFixed(1)}%`
            )
          );
        } else {
          // Pass-1 dot (cobalt)
          svg.appendChild(
            createSvgEl("circle", {
              cx,
              cy: y1,
              r: 4.1,
              fill: "var(--accent-cobalt)",
              stroke: "var(--bg-paper)",
              "stroke-width": 1.5
            })
          );
          if (n2 !== null) {
            // Pass-2 dot (vermilion)
            svg.appendChild(
              createSvgEl("circle", {
                cx,
                cy: y2,
                r: 4.1,
                fill: "var(--accent-vermilion)",
                stroke: "var(--bg-paper)",
                "stroke-width": 1.5
              })
            );

            // Place higher score ABOVE its dot, lower score BELOW its dot
            const p1IsHigher = n1 >= n2;
            const highY = p1IsHigher ? y1 : y2;
            const lowY = p1IsHigher ? y2 : y1;
            const highVal = p1IsHigher ? n1 : n2;
            const lowVal = p1IsHigher ? n2 : n1;
            const highColor = p1IsHigher ? "var(--accent-cobalt)" : "var(--accent-vermilion)";
            const lowColor = p1IsHigher ? "var(--accent-vermilion)" : "var(--accent-cobalt)";

            svg.appendChild(
              createSvgEl(
                "text",
                {
                  x: cx,
                  y: Math.max(plotTop + 8, highY - 10),
                  "text-anchor": "middle",
                  "font-size": "9.6",
                  "font-weight": "700",
                  fill: highColor,
                  stroke: "var(--bg-paper)",
                  "stroke-width": "3.5",
                  "paint-order": "stroke",
                  "stroke-linejoin": "round"
                },
                `${highVal.toFixed(1)}%`
              )
            );
            const prevStage = idx > 0 ? measured[idx - 1] : null;
            const prevLowVal = prevStage ? Number(prevStage[p1IsHigher ? panel.p2Key : panel.p1Key] ?? lowVal) : lowVal;
            const steepRiseFromLeft = idx > 0 && lowVal - prevLowVal >= 6;
            svg.appendChild(
              createSvgEl(
                "text",
                {
                  x: steepRiseFromLeft ? cx + 12 : cx,
                  y: Math.min(plotBottom - 4, lowY + 16),
                  "text-anchor": "middle",
                  "font-size": "9.6",
                  "font-weight": "700",
                  fill: lowColor,
                  stroke: "var(--bg-paper)",
                  "stroke-width": "3.5",
                  "paint-order": "stroke",
                  "stroke-linejoin": "round"
                },
                `${lowVal.toFixed(1)}%`
              )
            );
          }
        }
      });
    } else {
      // Bar chart panel (vn-sovereignty-eval)
      const barW = 28;
      measured.forEach((stage, idx) => {
        const val = stage[panel.valKey];
        if (val === null || val === undefined) return;
        const num = Number(val);
        const cx = xAt(idx);
        const topY = mapY(num);
        const bh = Math.max(2, plotBottom - topY);
        const isBase = idx === 0 || stage.id === "base";

        svg.appendChild(
          createSvgEl("rect", {
            x: cx - barW / 2,
            y: topY,
            width: barW,
            height: bh,
            rx: 4,
            fill: isBase ? "var(--ink-muted)" : "var(--accent-emerald)"
          })
        );
        svg.appendChild(
          createSvgEl(
            "text",
            {
              x: cx,
              y: topY - 7,
              "text-anchor": "middle",
              "font-size": "9.8",
              "font-weight": "700",
              fill: isBase ? "var(--ink-secondary)" : "var(--accent-emerald)"
            },
            `${num.toFixed(0)}%`
          )
        );
      });
    }

    // Crisp 2-line X-axis stage labels (zero overlap)
    measured.forEach((stage, idx) => {
      const cx = xAt(idx);
      const tick = getStageTickParts(stage, idx);
      svg.appendChild(
        createSvgEl(
          "text",
          {
            x: cx,
            y: plotBottom + 16,
            "text-anchor": "middle",
            "font-size": "10",
            "font-weight": "700",
            fill: "var(--ink-primary)"
          },
          tick.code
        )
      );
      svg.appendChild(
        createSvgEl(
          "text",
          {
            x: cx,
            y: plotBottom + 29,
            "text-anchor": "middle",
            "font-size": "9.5",
            "font-weight": "500",
            fill: "var(--ink-muted)"
          },
          tick.name
        )
      );
    });
  });

  // Bottom Gate alpha & Adaptive Depth telemetry ribbon
  svg.appendChild(
    createSvgEl("rect", {
      x: 12,
      y: 318,
      width: width - 24,
      height: 26,
      rx: 6,
      fill: "var(--bg-subtle)",
      stroke: "var(--border)",
      "stroke-width": 1
    })
  );

  const alphaSeq = measured
    .map((s) => (s.alpha === 0 ? "0.0" : Number(s.alpha).toFixed(4)))
    .join(" → ");
  const routingTxt =
    adaptiveGate && adaptiveGate.pass2_routing_pct !== undefined
      ? isVi
        ? `Cổng Thích ứng: ${adaptiveGate.pass2_routing_pct}% Lượt 2 · ${adaptiveGate.pass2_retention_pct.toFixed(0)}% bảo toàn`
        : `Adaptive Gate: ${adaptiveGate.pass2_routing_pct}% Pass-2 routing · ${adaptiveGate.pass2_retention_pct.toFixed(0)}% retention`
      : "";

  svg.appendChild(
    createSvgEl(
      "text",
      {
        x: 24,
        y: 335,
        "font-size": "10.8",
        "font-family": "var(--font-mono)",
        fill: "var(--ink-secondary)"
      },
      `Gate α: ${alphaSeq}`
    )
  );
  if (routingTxt) {
    svg.appendChild(
      createSvgEl(
        "text",
        {
          x: width - 24,
          y: 335,
          "text-anchor": "end",
          "font-size": "10.8",
          "font-weight": "600",
          fill: "var(--accent-emerald)"
        },
        routingTxt
      )
    );
  }

  return true;
}

function shortQuantName(label) {
  return String(label || "")
    .replace("VME-1.0-", "")
    .replace("Mixed-16GB-QAT+TurboQuant-3bit", "Mixed-QAT + TQ-3bit")
    .replace("Mixed-16GB-PTQ", "Mixed-16GB PTQ")
    .replace("Mixed-16GB-QAT", "Mixed-16GB QAT")
    .replace("All-4bit-NF4", "All-4bit NF4");
}

function renderQuantizationSection(quantRows) {
  if (!Array.isArray(quantRows) || quantRows.length === 0) {
    return false;
  }

  const tbody = qs("#quant-tbody");
  const svg = qs("#quant-chart-svg");
  if (!tbody || !svg) return false;

  const isVi = state.lang === "vi";

  // 1. Render 5-way table
  tbody.replaceChildren(
    ...quantRows.map((row) => {
      const tr = createEl("tr");
      const vramVal = Number(row.vram_gb);
      const fits16 = !Number.isNaN(vramVal) && vramVal <= 16.0;
      const vramCell = createEl(
        "td",
        { className: `mono-id ${fits16 ? "vram-fit" : "vram-over"}` },
        Number.isNaN(vramVal) ? "—" : `${vramVal.toFixed(2)} GB`
      );

      const kvTd = createEl("td");
      if (row.kv_compression_ratio && Number(row.kv_compression_ratio) > 1.0) {
        kvTd.appendChild(
          createEl(
            "span",
            { className: "kv-pill" },
            `${Number(row.kv_compression_ratio).toFixed(2)}× · ${Number(row.kv_compressed_mb).toFixed(1)} MB`
          )
        );
      } else {
        kvTd.textContent = "BF16 (1.0×)";
      }

      const displayLabel = String(row.label || "—").replace("+TurboQuant-3bit", " + TurboQuant-3bit");

      tr.append(
        createEl("td", {}, displayLabel),
        vramCell,
        createPassCell(row.vmlu_p1, row.vmlu_p2),
        createPassCell(row.vmmu_p1, row.vmmu_p2),
        createEl("td", {}, formatPct(row.sovereignty_pct)),
        kvTd,
        createEl(
          "td",
          { className: "mono-id" },
          row.cjk_leaks === null || row.cjk_leaks === undefined ? "—" : String(row.cjk_leaks)
        )
      );
      return tr;
    })
  );

  // 2. Render 2-panel horizontal comparison SVG (920 x 310)
  svg.replaceChildren();

  // Top legend
  const qLegend = [
    { x: 16, color: "var(--accent-cobalt)", label: isVi ? "VRAM phù hợp 16 GB / VMLU tốt nhất" : "Fits 16 GB VRAM / Best VMLU (%)" },
    { x: 274, color: "var(--accent-emerald)", label: isVi ? "Chủ quyền (%) / TurboQuant 5.175× KV" : "Sovereignty (%) / TurboQuant 5.175× KV" },
    { x: 564, color: "var(--accent-vermilion)", dashed: true, label: isVi ? "Trần GPU 16 GB / Vượt ngưỡng" : "16 GB GPU Ceiling / Over Budget" }
  ];
  for (const item of qLegend) {
    if (item.dashed) {
      svg.appendChild(
        createSvgEl("line", {
          x1: item.x,
          y1: 17,
          x2: item.x + 18,
          y2: 17,
          stroke: item.color,
          "stroke-width": 2,
          "stroke-dasharray": "4 2.5"
        })
      );
    } else {
      svg.appendChild(
        createSvgEl("rect", {
          x: item.x,
          y: 11,
          width: 12,
          height: 12,
          rx: 2.5,
          fill: item.color
        })
      );
    }
    svg.appendChild(
      createSvgEl(
        "text",
        {
          x: item.x + (item.dashed ? 24 : 18),
          y: 21,
          "font-size": "11",
          "font-weight": "600",
          fill: "var(--ink-secondary)"
        },
        item.label
      )
    );
  }

  const panelY = 38;
  const panelH = 260;
  const leftPanel = { x: 12, w: 438 };
  const rightPanel = { x: 468, w: 440 };

  // Panel frames
  [leftPanel, rightPanel].forEach((p, idx) => {
    svg.appendChild(
      createSvgEl("rect", {
        x: p.x,
        y: panelY,
        width: p.w,
        height: panelH,
        rx: 8,
        fill: "var(--bg-paper)",
        stroke: "var(--border)",
        "stroke-width": 1
      })
    );
    svg.appendChild(
      createSvgEl(
        "text",
        {
          x: p.x + 14,
          y: panelY + 23,
          "font-size": "12",
          "font-weight": "700",
          fill: "var(--ink-primary)"
        },
        idx === 0
          ? isVi
            ? "VRAM Độc lập (GB) vs Giới hạn 16 GB"
            : "Standalone VRAM (GB) vs 16 GB Limit"
          : isVi
            ? "Bảo toàn VMLU & Chủ quyền (%)"
            : "VMLU Best-Pass & Sovereignty Retention (%)"
      )
    );
  });

  // Left Panel Plot Coordinates (VRAM 0..26 GB)
  const lPlotLeft = leftPanel.x + 148;
  const lPlotRight = leftPanel.x + leftPanel.w - 64;
  const lPlotW = lPlotRight - lPlotLeft;
  const maxVram = 25;
  const vramToX = (gb) => lPlotLeft + (Math.min(maxVram, Number(gb)) / maxVram) * lPlotW;

  const rowStartY = panelY + 52;
  const rowStep = 40;
  const plotBottomY = rowStartY + (quantRows.length - 1) * rowStep + 26;

  // Vertical VRAM gridlines (0, 8, 16, 24 GB)
  [0, 8, 16, 24].forEach((tick) => {
    const tx = vramToX(tick);
    const isCeiling = tick === 16;
    svg.appendChild(
      createSvgEl("line", {
        x1: tx,
        y1: panelY + 38,
        x2: tx,
        y2: plotBottomY,
        stroke: isCeiling ? "var(--accent-vermilion)" : "var(--border)",
        "stroke-width": isCeiling ? 1.6 : 0.9,
        ...(isCeiling ? { "stroke-dasharray": "4 3" } : {})
      })
    );
    svg.appendChild(
      createSvgEl(
        "text",
        {
          x: tx,
          y: plotBottomY + 14,
          "text-anchor": "middle",
          "font-size": "9.8",
          "font-weight": isCeiling ? "700" : "500",
          fill: isCeiling ? "var(--accent-vermilion)" : "var(--ink-muted)"
        },
        `${tick} GB`
      )
    );
  });

  // Right Panel Plot Coordinates (0..100%)
  const rPlotLeft = rightPanel.x + 122;
  const rPlotRight = rightPanel.x + rightPanel.w - 56;
  const rPlotW = rPlotRight - rPlotLeft;
  const pctToX = (pct) => rPlotLeft + (Math.min(100, Number(pct)) / 100) * rPlotW;

  [0, 25, 50, 75, 100].forEach((tick) => {
    const tx = pctToX(tick);
    svg.appendChild(
      createSvgEl("line", {
        x1: tx,
        y1: panelY + 38,
        x2: tx,
        y2: plotBottomY,
        stroke: "var(--border)",
        "stroke-width": 0.9,
        ...(tick > 0 ? { "stroke-dasharray": "3 3" } : {})
      })
    );
    svg.appendChild(
      createSvgEl(
        "text",
        {
          x: tx,
          y: plotBottomY + 14,
          "text-anchor": "middle",
          "font-size": "9.8",
          "font-weight": "500",
          fill: "var(--ink-muted)"
        },
        `${tick}%`
      )
    );
  });

  // Rows in both panels
  quantRows.forEach((row, idx) => {
    const ry = rowStartY + idx * rowStep;
    const shortName = shortQuantName(row.label);
    const vram = Number(row.vram_gb);
    const fits16 = vram <= 16.0;
    const isTQ = row.kv_compression_ratio && Number(row.kv_compression_ratio) > 1.0;
    const isAll4 = String(row.label || "").includes("All-4bit");

    // Left panel row label + VRAM bar
    svg.appendChild(
      createSvgEl(
        "text",
        {
          x: lPlotLeft - 10,
          y: ry + 14,
          "text-anchor": "end",
          "font-size": "10.8",
          "font-weight": "600",
          fill: "var(--ink-primary)"
        },
        shortName
      )
    );
    const barEnd = vramToX(vram);
    svg.appendChild(
      createSvgEl("rect", {
        x: lPlotLeft,
        y: ry + 1,
        width: Math.max(4, barEnd - lPlotLeft),
        height: 18,
        rx: 4,
        fill: !fits16
          ? "var(--accent-vermilion)"
          : isTQ
            ? "var(--accent-emerald)"
            : isAll4
              ? "var(--ink-muted)"
              : "var(--accent-cobalt)"
      })
    );
    svg.appendChild(
      createSvgEl(
        "text",
        {
          x: barEnd + 7,
          y: ry + 14,
          "font-size": "10.3",
          "font-weight": "700",
          fill: !fits16 ? "var(--accent-vermilion)" : "var(--ink-primary)",
          stroke: "var(--bg-paper)",
          "stroke-width": "3.5",
          "paint-order": "stroke",
          "stroke-linejoin": "round"
        },
        `${vram.toFixed(2)} GB`
      )
    );

    // Right panel short label + dual slim bars (Best VMLU + Sovereignty)
    const compactRightLabel = shortName
      .replace("Mixed-16GB ", "Mixed ")
      .replace("Mixed-QAT + TQ-3bit", "QAT + TQ-3bit");
    svg.appendChild(
      createSvgEl(
        "text",
        {
          x: rPlotLeft - 10,
          y: ry + 14,
          "text-anchor": "end",
          "font-size": "10.5",
          "font-weight": "600",
          fill: "var(--ink-primary)"
        },
        compactRightLabel
      )
    );

    const bestVmlu = Math.max(Number(row.vmlu_p1 || 0), Number(row.vmlu_p2 || 0));
    const vmluEnd = pctToX(bestVmlu);
    svg.appendChild(
      createSvgEl("rect", {
        x: rPlotLeft,
        y: ry - 2,
        width: Math.max(4, vmluEnd - rPlotLeft),
        height: 10,
        rx: 3,
        fill: isAll4 ? "var(--ink-muted)" : "var(--accent-cobalt)"
      })
    );
    svg.appendChild(
      createSvgEl(
        "text",
        {
          x: vmluEnd + 6,
          y: ry + 6.5,
          "font-size": "9.5",
          "font-weight": "700",
          fill: isAll4 ? "var(--ink-secondary)" : "var(--accent-cobalt)"
        },
        `${bestVmlu.toFixed(1)}%`
      )
    );

    if (row.sovereignty_pct !== null && row.sovereignty_pct !== undefined) {
      const sov = Number(row.sovereignty_pct);
      const sovEnd = pctToX(sov);
      svg.appendChild(
        createSvgEl("rect", {
          x: rPlotLeft,
          y: ry + 11,
          width: Math.max(4, sovEnd - rPlotLeft),
          height: 10,
          rx: 3,
          fill: isAll4 ? "var(--accent-vermilion)" : "var(--accent-emerald)"
        })
      );
      svg.appendChild(
        createSvgEl(
          "text",
          {
            x: sovEnd + 6,
            y: ry + 19.5,
            "font-size": "9.5",
            "font-weight": "700",
            fill: isAll4 ? "var(--accent-vermilion)" : "var(--accent-emerald)"
          },
          `${sov.toFixed(0)}%`
        )
      );
    } else if (isTQ) {
      svg.appendChild(
        createSvgEl(
          "text",
          {
            x: rPlotLeft + 4,
            y: ry + 20,
            "font-size": "9.6",
            "font-weight": "700",
            fill: "var(--accent-emerald)"
          },
          `KV Cache: ${Number(row.kv_compressed_mb).toFixed(1)} MB (${Number(row.kv_compression_ratio).toFixed(3)}× vs BF16)`
        )
      );
    } else {
      svg.appendChild(
        createSvgEl(
          "text",
          {
            x: rPlotLeft + 4,
            y: ry + 20,
            "font-size": "9.4",
            "font-style": "italic",
            fill: "var(--ink-muted)"
          },
          isVi ? "Chủ quyền: chưa đo riêng (—)" : "Sovereignty: not separately evaluated (—)"
        )
      );
    }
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
