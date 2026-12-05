import { JAPAN_COMPANIES } from "./data-japan.js";
import { GLOBAL_COMPANIES } from "./data-global.js";
import { QUIZ_QUESTIONS, RELATED_APPS } from "./data-quiz.js";
import { buildArchivePlateSvg, buildEraSpanSvg } from "./artworks.js";
import { getCompanyLogoSources } from "./logos.js";

const CURRENT_YEAR = 2026;
const SAVED_STORAGE_KEY = "company-history.saved.v1";

// Visitor counter (same Abacus API & daily-once pattern as trivia.hisator-notebook.com)
const VISITOR_API = "https://abacus.jasoncameron.dev";
const VISITOR_COUNTER = "company-history-hisator-notebook/visitors";
const VISITOR_COUNT_OFFSET = 0;
const VISITOR_DAY_KEY = "company-history.visitor-day";

const ALL_COMPANIES = [...JAPAN_COMPANIES, ...GLOBAL_COMPANIES];
const COMPANY_MAP = new Map(ALL_COMPANIES.map((c) => [c.id, c]));

const CATEGORIES = [
  { id: "all", label: "すべて" },
  { id: "heritage", label: "伝統・総合" },
  { id: "mobility", label: "自動車・モビリティ" },
  { id: "electronics", label: "電機・ゲーム・エンタメ" },
  { id: "tech", label: "IT・半導体・AI" },
  { id: "food", label: "食品・飲料・健康" },
  { id: "lifestyle", label: "ファッション・小売・物流" }
];

const ERA_BUCKETS = [
  { id: "ancient", range: "578 — 1850", title: "飛鳥〜江戸時代：千年の技と近代商業の芽生え", min: 0, max: 1850 },
  { id: "meiji", range: "1851 — 1910", title: "産業革命・明治期：近代化と世界ブランドの誕生", min: 1851, max: 1910 },
  { id: "prewar", range: "1911 — 1945", title: "大正〜戦前：大量生産・家電・娯楽の大衆化", min: 1911, max: 1945 },
  { id: "postwar", range: "1946 — 1974", title: "戦後復興〜高度成長：ものづくり革新と消費文化", min: 1946, max: 1974 },
  { id: "digital", range: "1975 — 2026", title: "デジタル・半導体・AI革命：情報文明の時代", min: 1975, max: 2100 }
];

const state = {
  view: "catalog", // "catalog" | "timeline" | "quiz"
  search: "",
  region: "all",
  category: "all",
  sort: "oldest",
  savedOnly: false,
  savedIds: loadSavedIds(),
  timelineMode: "founding", // "founding" | "milestones"
  activeCompanyId: null,
  filteredList: [...ALL_COMPANIES],
  quiz: {
    mode: "all",
    questions: [],
    index: 0,
    score: 0,
    answered: false,
    selectedIndex: null,
    finished: false
  }
};

// DOM References
const dom = {
  viewTabs: Array.from(document.querySelectorAll(".view-tab")),
  viewPanels: {
    catalog: document.getElementById("view-catalog"),
    timeline: document.getElementById("view-timeline"),
    quiz: document.getElementById("view-quiz")
  },
  brandHomeLink: document.getElementById("brand-home-link"),
  savedFilterBtn: document.getElementById("saved-filter-btn"),
  savedCountBadge: document.getElementById("saved-count-badge"),
  statTotal: document.getElementById("stat-total-companies"),
  statRegionSplit: document.getElementById("stat-region-split"),
  statVideos: document.getElementById("stat-official-videos"),
  statQuiz: document.getElementById("stat-quiz-count"),

  searchInput: document.getElementById("main-search-input"),
  clearSearchBtn: document.getElementById("clear-search-btn"),
  sortSelect: document.getElementById("sort-select"),
  regionFilters: document.getElementById("region-filters"),
  categoryFilters: document.getElementById("category-filters"),
  resultCount: document.getElementById("catalog-result-count"),
  companiesGrid: document.getElementById("companies-grid"),

  tlModeBtns: Array.from(document.querySelectorAll("[data-tl-mode]")),
  tlModeFounding: document.getElementById("tl-mode-founding"),
  timelineContainer: document.getElementById("timeline-container"),

  quizModeBtns: Array.from(document.querySelectorAll("[data-quiz-mode]")),
  quizProgressText: document.getElementById("quiz-progress-text"),
  quizProgressFill: document.getElementById("quiz-progress-fill"),
  quizBody: document.getElementById("quiz-body"),

  readerBackdrop: document.getElementById("reader-backdrop"),
  readerBreadcrumb: document.getElementById("reader-breadcrumb"),
  readerSaveBtn: document.getElementById("reader-save-btn"),
  readerCopyLink: document.getElementById("reader-copy-link"),
  readerCloseBtn: document.getElementById("reader-close-btn"),
  readerBody: document.getElementById("reader-body"),
  readerFooterNav: document.getElementById("reader-footer-nav"),

  creatorAppsGrid: document.getElementById("creator-apps-grid"),
  inlineHisatorBanner: document.getElementById("inline-hisator-banner"),
  headerAdBtn: document.getElementById("header-ad-btn"),
  footerLicenseBtn: document.getElementById("footer-license-btn"),
  footerVisitors: document.getElementById("footer-visitors"),
  footerVisitorsCount: document.getElementById("footer-visitors-count"),
  adDialog: document.getElementById("dialog-ad-popup"),
  adPopupLicenseBtn: document.getElementById("ad-popup-license-btn"),
  adPopupDismissBtn: document.getElementById("ad-popup-dismiss-btn"),
  adFreeDialog: document.getElementById("dialog-adfree"),
  adFreeDialogBody: document.getElementById("adfree-dialog-body"),

  toast: document.getElementById("toast")
};

// ==========================================================================
// Utilities
// ==========================================================================

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function loadSavedIds() {
  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    if (!Array.isArray(arr)) return new Set();
    return new Set(arr.filter((id) => COMPANY_MAP.has(id)));
  } catch (_) {
    return new Set();
  }
}

function persistSavedIds() {
  try {
    window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify([...state.savedIds]));
  } catch (_) {
    // ignore storage failures
  }
}

let toastTimer = null;
function showToast(message) {
  if (!dom.toast) return;
  dom.toast.textContent = message;
  dom.toast.classList.add("is-visible");
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    dom.toast.classList.remove("is-visible");
  }, 2400);
}

function formatDateTime(ms) {
  if (!ms) return "";
  try {
    return new Intl.DateTimeFormat("ja-JP", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }).format(new Date(ms));
  } catch (_) {
    return new Date(ms).toLocaleString();
  }
}

function shuffleArray(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function getYoutubeThumbUrl(videoId) {
  return `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`;
}

function getYoutubeWatchUrl(videoId) {
  return `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
}

function getYoutubeEmbedUrl(videoId) {
  return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
}

// ==========================================================================
// View Switching & Hash Routing
// ==========================================================================

function switchView(nextView, options = {}) {
  if (!dom.viewPanels[nextView]) return;
  state.view = nextView;

  dom.viewTabs.forEach((btn) => {
    const active = btn.dataset.view === nextView;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", active ? "true" : "false");
  });

  Object.entries(dom.viewPanels).forEach(([key, panel]) => {
    if (!panel) return;
    panel.hidden = key !== nextView;
  });

  if (nextView === "timeline") {
    renderTimeline();
  } else if (nextView === "quiz" && state.quiz.questions.length === 0) {
    startQuiz(state.quiz.mode);
  }

  if (!options.skipHash && !state.activeCompanyId) {
    const targetHash = `#${nextView}`;
    if (window.location.hash !== targetHash) {
      history.replaceState(null, "", targetHash);
    }
  }
}

function syncFromHash() {
  const hash = window.location.hash || "";
  if (hash.startsWith("#company/")) {
    const id = decodeURIComponent(hash.slice("#company/".length));
    if (COMPANY_MAP.has(id)) {
      openCompanyReader(id, { fromHash: true });
      return;
    }
  }
  if (state.activeCompanyId) {
    closeCompanyReader({ skipHash: true });
  }
  if (hash === "#timeline") {
    switchView("timeline", { skipHash: true });
  } else if (hash === "#quiz") {
    switchView("quiz", { skipHash: true });
  } else {
    switchView("catalog", { skipHash: true });
  }
}

// ==========================================================================
// Catalog Filtering, Sorting & Rendering
// ==========================================================================

function renderCategoryChips() {
  if (!dom.categoryFilters) return;
  dom.categoryFilters.innerHTML = CATEGORIES.map((cat) => {
    const count =
      cat.id === "all"
        ? ALL_COMPANIES.length
        : ALL_COMPANIES.filter((c) => c.category === cat.id).length;
    return `
      <button
        type="button"
        class="filter-chip${state.category === cat.id ? " is-active" : ""}"
        data-category="${escapeHtml(cat.id)}"
        id="filter-cat-${escapeHtml(cat.id)}"
      >
        ${escapeHtml(cat.label)} (${count})
      </button>
    `;
  }).join("");
}

function computeFilteredCompanies() {
  const query = state.search.trim().toLowerCase();

  let list = ALL_COMPANIES.filter((company) => {
    if (state.savedOnly && !state.savedIds.has(company.id)) return false;
    if (state.region !== "all" && company.region !== state.region) return false;
    if (state.category !== "all" && company.category !== state.category) return false;
    if (!query) return true;

    const haystack = [
      company.name,
      company.englishName,
      company.country,
      company.originCity,
      String(company.foundedYear),
      company.founder,
      company.categoryLabel,
      company.tagline,
      company.summary,
      company.nameOrigin,
      ...(company.keywords || [])
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(query);
  });

  if (state.sort === "oldest") {
    list = list.sort((a, b) => a.foundedYear - b.foundedYear || a.name.localeCompare(b.name, "ja"));
  } else if (state.sort === "newest") {
    list = list.sort((a, b) => b.foundedYear - a.foundedYear || a.name.localeCompare(b.name, "ja"));
  } else if (state.sort === "name") {
    list = list.sort((a, b) => a.name.localeCompare(b.name, "ja"));
  }
  // "featured" preserves the curated Japan + Global order

  state.filteredList = list;
  return list;
}

function attachLogoFallbacks(root) {
  if (!root) return;
  root.querySelectorAll("img[data-logo-urls]").forEach((img) => {
    img.addEventListener("error", () => {
      let urls = [];
      try {
        urls = JSON.parse(img.dataset.logoUrls || "[]");
      } catch (_) {
        urls = [];
      }
      const nextIdx = Number(img.dataset.logoIdx || "0") + 1;
      if (nextIdx < urls.length && urls[nextIdx]) {
        img.dataset.logoIdx = String(nextIdx);
        img.src = urls[nextIdx];
        if (urls[nextIdx].includes("google.com/s2/favicons")) {
          img.classList.add("is-favicon-fallback");
        }
        return;
      }

      const company = COMPANY_MAP.get(img.dataset.fallbackCompany);
      if (!company) return;
      if (img.dataset.fallbackMode === "reader") {
        const badge = document.createElement("span");
        badge.className = "reader-logo-monogram";
        badge.textContent = company.name.slice(0, 2);
        img.replaceWith(badge);
        return;
      }
      const stage = img.closest(".card-logo-stage");
      const wrapper = document.createElement("div");
      wrapper.innerHTML = buildArchivePlateSvg(company);
      const svg = wrapper.firstElementChild;
      if (svg && stage) stage.replaceWith(svg);
      else if (svg) img.replaceWith(svg);
    });
  });
}

function buildCompanyCardHtml(company) {
  const age = Math.max(1, CURRENT_YEAR - company.foundedYear);
  const hasVideo = Boolean(company.officialVideo && company.officialVideo.videoId);
  const isSaved = state.savedIds.has(company.id);
  const logo = getCompanyLogoSources(company);

  const logoVisual =
    logo.urls.length > 0
      ? `
        <div class="card-logo-stage">
          <img
            class="card-logo-img"
            src="${escapeHtml(logo.urls[0])}"
            alt="${escapeHtml(company.name)} 公式ロゴ"
            loading="lazy"
            decoding="async"
            referrerpolicy="no-referrer"
            data-logo-urls="${escapeHtml(JSON.stringify(logo.urls))}"
            data-logo-idx="0"
            data-fallback-company="${escapeHtml(company.id)}"
          />
        </div>
      `
      : buildArchivePlateSvg(company);

  return `
    <button
      type="button"
      class="company-card"
      style="--company-brand: ${escapeHtml(logo.brandHex)};"
      data-company-id="${escapeHtml(company.id)}"
      id="company-card-${escapeHtml(company.id)}"
      aria-label="${escapeHtml(company.name)}（${company.foundedYear}年創業）の歴史を読む"
    >
      <div class="card-media card-media--logo">
        <span class="card-brand-accent" aria-hidden="true"></span>
        <div class="card-media-top">
          <span class="card-year-tag">EST. ${escapeHtml(company.foundedYear)}</span>
          <div class="card-media-badges">
            ${
              hasVideo
                ? `<span class="card-video-badge">▶ 公式映像</span>`
                : `<span class="card-official-badge">公式沿革</span>`
            }
            ${isSaved ? `<span class="card-saved-badge">★ 保存済</span>` : ""}
          </div>
        </div>
        ${logoVisual}
        <div class="card-media-foot">
          <span class="card-origin-chip">${escapeHtml(company.country)} · ${escapeHtml(company.categoryLabel)}</span>
          <span class="card-logo-source">${escapeHtml(logo.source)}</span>
        </div>
      </div>

      <div class="card-body">
        <div class="card-head-row">
          <h2 class="card-title">${escapeHtml(company.name)}</h2>
          <span class="card-age">創業${age}年</span>
        </div>
        <p class="card-english">${escapeHtml(company.englishName)}</p>
        <p class="card-tagline">${escapeHtml(company.tagline)}</p>
        <div class="card-footer">
          <span class="card-founder">創業者：${escapeHtml(company.founder)}</span>
          <span class="card-cta">歴史を読む →</span>
        </div>
      </div>
    </button>
  `;
}

function renderCatalog() {
  const list = computeFilteredCompanies();
  if (dom.resultCount) {
    const suffix = state.savedOnly ? "（保存済みのみ）" : "";
    dom.resultCount.innerHTML = `全 <strong>${list.length}</strong> 社を表示中${suffix}`;
  }

  if (!dom.companiesGrid) return;
  if (list.length === 0) {
    dom.companiesGrid.innerHTML = `
      <div class="empty-state">
        <h3>該当する企業が見つかりませんでした</h3>
        <p>検索キーワードや地域・業種フィルタの条件を変更してお試しください。</p>
        <button type="button" class="reset-filters-btn" id="empty-reset-btn">絞り込みをすべて解除</button>
      </div>
    `;
    const resetBtn = document.getElementById("empty-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", resetFilters);
    }
    return;
  }

  dom.companiesGrid.innerHTML = list.map(buildCompanyCardHtml).join("");
  attachLogoFallbacks(dom.companiesGrid);
}

function resetFilters() {
  state.search = "";
  state.region = "all";
  state.category = "all";
  state.savedOnly = false;
  if (dom.searchInput) dom.searchInput.value = "";
  if (dom.clearSearchBtn) dom.clearSearchBtn.classList.remove("is-visible");
  updateFilterChipStates();
  updateSavedBadge();
  renderCatalog();
}

function updateFilterChipStates() {
  if (dom.regionFilters) {
    dom.regionFilters.querySelectorAll("[data-region]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.region === state.region);
    });
  }
  if (dom.categoryFilters) {
    dom.categoryFilters.querySelectorAll("[data-category]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.category === state.category);
    });
  }
}

function updateSavedBadge() {
  if (dom.savedCountBadge) {
    dom.savedCountBadge.textContent = String(state.savedIds.size);
  }
  if (dom.savedFilterBtn) {
    dom.savedFilterBtn.classList.toggle("is-active", state.savedOnly);
    dom.savedFilterBtn.setAttribute("aria-pressed", state.savedOnly ? "true" : "false");
  }
}

// ==========================================================================
// Company Detail Reader Modal & Official YouTube Lazy Embed
// ==========================================================================

function renderOfficialMediaSection(company) {
  const video = company.officialVideo;
  if (video && video.videoId) {
    return `
      <section class="reader-section" aria-label="企業公式チャンネル埋め込み映像">
        <h3 class="reader-section-title">公式チャンネル埋め込み映像</h3>
        <div class="official-media-box">
          <div class="video-embed-frame" id="reader-video-frame" data-video-id="${escapeHtml(video.videoId)}" data-video-title="${escapeHtml(video.title)}">
            <button type="button" class="video-facade-btn" id="reader-video-play-btn" aria-label="${escapeHtml(video.title)} を再生">
              <img
                class="video-facade-thumb"
                src="${getYoutubeThumbUrl(video.videoId)}"
                alt="${escapeHtml(video.title)} 公式サムネイル"
                decoding="async"
              />
              <span class="video-facade-overlay">
                <span class="video-play-circle" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                    <polygon points="8,5 20,12 8,19" />
                  </svg>
                </span>
                <span class="video-play-caption">クリックして公式YouTube映像を再生</span>
              </span>
            </button>
          </div>
          <div class="official-media-meta">
            <div class="official-media-info">
              <p class="official-media-title">${escapeHtml(video.title)}</p>
              <p class="official-media-channel">公式埋め込み元：${escapeHtml(video.channelName)}</p>
              <p class="official-media-desc">${escapeHtml(video.caption)}</p>
            </div>
            <div class="official-media-links">
              <a
                class="btn btn-ghost"
                href="${getYoutubeWatchUrl(video.videoId)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                YouTube公式で開く ↗
              </a>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  return `
    <section class="reader-section" aria-label="公式サイト歴史アーカイブ">
      <h3 class="reader-section-title">公式沿革・歴史アーカイブ</h3>
      <div class="official-archive-callout">
        <div>
          <strong>${escapeHtml(company.officialHistoryLabel)}</strong>
          <p>
            本企業については著作権保護のため非公式動画や画像の無断転載を行わず、公式サイトの一次資料・年表アーカイブをご案内しています。
          </p>
        </div>
        <a
          class="btn btn-primary"
          href="${escapeHtml(company.officialHistoryUrl)}"
          target="_blank"
          rel="noopener noreferrer"
        >
          公式サイトの沿革を開く ↗
        </a>
      </div>
    </section>
  `;
}

function openCompanyReader(companyId, options = {}) {
  const company = COMPANY_MAP.get(companyId);
  if (!company || !dom.readerBackdrop || !dom.readerBody) return;

  state.activeCompanyId = company.id;
  const age = Math.max(1, CURRENT_YEAR - company.foundedYear);
  const isSaved = state.savedIds.has(company.id);

  if (dom.readerBreadcrumb) {
    dom.readerBreadcrumb.textContent = `${company.country} / ${company.categoryLabel} / ${company.foundedLabel}`;
  }
  if (dom.readerSaveBtn) {
    dom.readerSaveBtn.textContent = isSaved ? "★ 保存済み" : "☆ 保存する";
  }

  const related = ALL_COMPANIES.filter(
    (other) => other.id !== company.id && (other.category === company.category || other.era === company.era)
  ).slice(0, 4);

  const logo = getCompanyLogoSources(company);

  dom.readerBody.innerHTML = `
    <div class="reader-hero" style="--company-brand: ${escapeHtml(logo.brandHex)};">
      <div class="reader-hero-side">
        <div class="reader-logo-frame">
          <img
            class="reader-logo-img"
            src="${escapeHtml(logo.urls[0] || "")}"
            alt="${escapeHtml(company.name)} 公式ロゴ"
            decoding="async"
            referrerpolicy="no-referrer"
            data-logo-urls="${escapeHtml(JSON.stringify(logo.urls))}"
            data-logo-idx="0"
            data-fallback-company="${escapeHtml(company.id)}"
            data-fallback-mode="reader"
          />
        </div>
        <div class="reader-year-monument">
          <small>FOUNDED</small>
          <strong>${escapeHtml(company.foundedYear)}</strong>
          <span>創業 ${age.toLocaleString("ja-JP")} 年</span>
        </div>
      </div>
      <div>
        <h2 class="reader-title" id="reader-title">${escapeHtml(company.name)}</h2>
        <p class="reader-en-name">${escapeHtml(company.englishName)}</p>
        <p class="reader-tagline">${escapeHtml(company.tagline)}</p>
      </div>
    </div>

    <dl class="reader-meta-grid">
      <div class="reader-meta-item">
        <dt>創業年</dt>
        <dd>${escapeHtml(company.foundedLabel)}</dd>
      </div>
      <div class="reader-meta-item">
        <dt>創業者</dt>
        <dd>${escapeHtml(company.founder)}</dd>
      </div>
      <div class="reader-meta-item">
        <dt>発祥地・拠点</dt>
        <dd>${escapeHtml(company.originCity)}</dd>
      </div>
    </dl>

    <section class="reader-section">
      <h3 class="reader-section-title">企業の概要</h3>
      <p class="reader-summary-text">${escapeHtml(company.summary)}</p>
      ${buildEraSpanSvg(company)}
    </section>

    ${renderOfficialMediaSection(company)}

    <section class="reader-section">
      <h3 class="reader-section-title">創業の背景と社名の由来</h3>
      <div class="story-grid">
        <div class="story-card">
          <h4>創業ストーリー</h4>
          <p>${escapeHtml(company.originStory)}</p>
        </div>
        <div class="story-card">
          <h4>社名・シンボルの由来</h4>
          <p>${escapeHtml(company.nameOrigin)}</p>
        </div>
      </div>
    </section>

    <section class="reader-section">
      <h3 class="reader-section-title">沿革・歴史的ターニングポイント</h3>
      <ol class="detail-timeline">
        ${company.timeline
          .map(
            (ev) => `
          <li class="detail-timeline-item${ev.milestone ? " is-milestone" : ""}">
            <div class="detail-timeline-head">
              <span class="detail-timeline-year">${escapeHtml(ev.label)}</span>
              <span class="detail-timeline-title">${escapeHtml(ev.title)}</span>
            </div>
            <p class="detail-timeline-desc">${escapeHtml(ev.detail)}</p>
          </li>
        `
          )
          .join("")}
      </ol>
    </section>

    <section class="reader-section">
      <h3 class="reader-section-title">時代を変えた3つの革新</h3>
      <div class="innovation-list">
        ${company.keyInnovations
          .map(
            (item, idx) => `
          <div class="innovation-item">
            <span class="innovation-num">INNOVATION 0${idx + 1}</span>
            <h4>${escapeHtml(item.title)}</h4>
            <p>${escapeHtml(item.detail)}</p>
          </div>
        `
          )
          .join("")}
      </div>
      <div class="trivia-callout">
        <strong>歴史トリビア・豆知識</strong>
        <p>${escapeHtml(company.trivia)}</p>
      </div>
    </section>

    <div class="official-source-bar">
      <span>一次資料・公式アーカイブ：${escapeHtml(company.officialHistoryLabel)}</span>
      <a
        class="btn btn-primary"
        href="${escapeHtml(company.officialHistoryUrl)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        公式サイトで詳しく見る ↗
      </a>
    </div>

    ${
      related.length > 0
        ? `
      <div class="related-companies-row">
        <span class="related-label">同時代・関連分野の企業：</span>
        ${related
          .map(
            (rel) => `
          <button type="button" class="related-pill-btn" data-open-company="${escapeHtml(rel.id)}">
            ${escapeHtml(rel.name)}（${rel.foundedYear}年）
          </button>
        `
          )
          .join("")}
      </div>
    `
        : ""
    }
  `;

  attachLogoFallbacks(dom.readerBody);

  // Bind lazy YouTube embed play button
  const playBtn = document.getElementById("reader-video-play-btn");
  const videoFrame = document.getElementById("reader-video-frame");
  if (playBtn && videoFrame) {
    playBtn.addEventListener("click", () => {
      const vid = videoFrame.dataset.videoId;
      const vtitle = videoFrame.dataset.videoTitle || company.name;
      if (!vid) return;
      videoFrame.innerHTML = `
        <iframe
          src="${getYoutubeEmbedUrl(vid)}"
          title="${escapeHtml(vtitle)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerpolicy="strict-origin-when-cross-origin"
          allowfullscreen
        ></iframe>
      `;
    });
  }

  // Bind related company pills
  dom.readerBody.querySelectorAll("[data-open-company]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openCompanyReader(btn.dataset.openCompany);
    });
  });

  // Footer Prev / Next Navigation
  const navList = state.filteredList.some((c) => c.id === company.id) ? state.filteredList : ALL_COMPANIES;
  const idx = navList.findIndex((c) => c.id === company.id);
  const prev = navList[(idx - 1 + navList.length) % navList.length];
  const next = navList[(idx + 1) % navList.length];

  if (dom.readerFooterNav) {
    dom.readerFooterNav.innerHTML = `
      <button type="button" class="btn btn-ghost" id="reader-prev-btn">← ${escapeHtml(prev.name)}</button>
      <button type="button" class="btn btn-ghost" id="reader-next-btn">${escapeHtml(next.name)} →</button>
    `;
    document.getElementById("reader-prev-btn")?.addEventListener("click", () => openCompanyReader(prev.id));
    document.getElementById("reader-next-btn")?.addEventListener("click", () => openCompanyReader(next.id));
  }

  dom.readerBody.scrollTop = 0;
  dom.readerBackdrop.classList.add("is-open");
  dom.readerBackdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  if (!options.fromHash) {
    const nextHash = `#company/${encodeURIComponent(company.id)}`;
    if (window.location.hash !== nextHash) {
      history.pushState(null, "", nextHash);
    }
  }
}

function closeCompanyReader(options = {}) {
  if (!dom.readerBackdrop || !state.activeCompanyId) return;
  state.activeCompanyId = null;

  // Destroy any playing YouTube iframe cleanly
  const videoFrame = document.getElementById("reader-video-frame");
  if (videoFrame) videoFrame.innerHTML = "";

  dom.readerBackdrop.classList.remove("is-open");
  dom.readerBackdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";

  if (!options.skipHash) {
    const backHash = `#${state.view}`;
    if (window.location.hash !== backHash) {
      history.replaceState(null, "", backHash);
    }
  }

  showPendingAdIfAny();
}

// ==========================================================================
// View 2: Cross-Company Historical Timeline
// ==========================================================================

function renderTimeline() {
  if (!dom.timelineContainer) return;

  const entries = [];
  ALL_COMPANIES.forEach((company) => {
    entries.push({
      year: company.foundedYear,
      label: `${company.foundedYear}年`,
      companyId: company.id,
      companyName: company.name,
      country: company.country,
      isFounding: true,
      title: `創業：${company.tagline}`,
      detail: `創業者：${company.founder}（${company.originCity}）`
    });

    if (state.timelineMode === "milestones") {
      company.timeline
        .filter((ev) => ev.milestone && ev.year !== company.foundedYear)
        .forEach((ev) => {
          entries.push({
            year: ev.year,
            label: ev.label,
            companyId: company.id,
            companyName: company.name,
            country: company.country,
            isFounding: false,
            title: ev.title,
            detail: ev.detail
          });
        });
    }
  });

  entries.sort((a, b) => a.year - b.year || (a.isFounding === b.isFounding ? 0 : a.isFounding ? -1 : 1));

  dom.timelineContainer.innerHTML = ERA_BUCKETS.map((era) => {
    const items = entries.filter((e) => e.year >= era.min && e.year <= era.max);
    if (items.length === 0) return "";
    return `
      <section class="timeline-era-section">
        <div class="timeline-era-header">
          <span class="timeline-era-range">${escapeHtml(era.range)}</span>
          <h3 class="timeline-era-title">${escapeHtml(era.title)}</h3>
        </div>
        <div class="timeline-track">
          ${items
            .map(
              (item) => `
            <button
              type="button"
              class="timeline-node${item.isFounding ? " is-founding" : ""}"
              data-open-company="${escapeHtml(item.companyId)}"
            >
              <span class="timeline-year">${escapeHtml(item.label)}</span>
              <div>
                <div class="timeline-content-top">
                  <span class="timeline-company-name">${escapeHtml(item.companyName)}</span>
                  <span class="timeline-badge ${item.isFounding ? "is-founding" : "is-milestone"}">
                    ${item.isFounding ? "創業" : "転換点"} · ${escapeHtml(item.country)}
                  </span>
                </div>
                <p class="timeline-event-title">${escapeHtml(item.title)}</p>
                <p class="timeline-event-detail">${escapeHtml(item.detail)}</p>
              </div>
              <span class="timeline-open-cue">詳細 →</span>
            </button>
          `
            )
            .join("")}
        </div>
      </section>
    `;
  }).join("");

  dom.timelineContainer.querySelectorAll("[data-open-company]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openCompanyReader(btn.dataset.openCompany);
    });
  });
}

// ==========================================================================
// View 3: Corporate History Quiz
// ==========================================================================

function prepareQuestion(raw) {
  const indexed = raw.choices.map((text, idx) => ({ text, isAnswer: idx === raw.answer }));
  const shuffled = shuffleArray(indexed);
  return {
    ...raw,
    shuffledChoices: shuffled.map((c) => c.text),
    correctIndex: shuffled.findIndex((c) => c.isAnswer)
  };
}

function startQuiz(mode) {
  state.quiz.mode = mode;
  dom.quizModeBtns.forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.quizMode === mode);
  });

  const pool =
    mode === "all"
      ? QUIZ_QUESTIONS
      : QUIZ_QUESTIONS.filter((q) => q.mode === mode);

  const selected = shuffleArray(pool).slice(0, mode === "all" ? 10 : pool.length).map(prepareQuestion);

  state.quiz.questions = selected;
  state.quiz.index = 0;
  state.quiz.score = 0;
  state.quiz.answered = false;
  state.quiz.selectedIndex = null;
  state.quiz.finished = false;

  renderQuiz();
}

function renderQuiz() {
  if (!dom.quizBody) return;
  const qState = state.quiz;
  const total = qState.questions.length;

  if (qState.finished) {
    if (dom.quizProgressText) dom.quizProgressText.textContent = `完了 (${qState.score} / ${total})`;
    if (dom.quizProgressFill) dom.quizProgressFill.style.width = "100%";

    const rate = total > 0 ? qState.score / total : 0;
    const rank =
      rate >= 0.9
        ? "企業歴史アーカイブ博士"
        : rate >= 0.7
        ? "社史・経営史マスター"
        : rate >= 0.4
        ? "企業史リサーチャー"
        : "企業史の旅のはじまり";

    dom.quizBody.innerHTML = `
      <div class="quiz-summary">
        <div class="quiz-score-big">${qState.score} / ${total}</div>
        <h3 class="quiz-rank-label">${escapeHtml(rank)}</h3>
        <p>お疲れさまでした！気になった企業の詳細ページで公式映像や年表をチェックしてみましょう。</p>
        <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="quiz-retry-btn">もう一度挑戦する</button>
          <button type="button" class="btn btn-secondary" id="quiz-to-catalog-btn">企業一覧を見る</button>
        </div>
      </div>
    `;
    document.getElementById("quiz-retry-btn")?.addEventListener("click", () => startQuiz(qState.mode));
    document.getElementById("quiz-to-catalog-btn")?.addEventListener("click", () => switchView("catalog"));
    return;
  }

  const current = qState.questions[qState.index];
  if (!current) return;

  if (dom.quizProgressText) dom.quizProgressText.textContent = `${qState.index + 1} / ${total}`;
  if (dom.quizProgressFill) {
    dom.quizProgressFill.style.width = `${Math.round(((qState.index + 1) / total) * 100)}%`;
  }

  const labels = ["A", "B", "C", "D"];
  const isCorrect = qState.answered && qState.selectedIndex === current.correctIndex;
  const relatedCompany = COMPANY_MAP.get(current.companyId);

  dom.quizBody.innerHTML = `
    <p class="quiz-question-num">QUESTION ${String(qState.index + 1).padStart(2, "0")}</p>
    <h3 class="quiz-question-text">${escapeHtml(current.question)}</h3>
    <div class="quiz-choices">
      ${current.shuffledChoices
        .map((choice, idx) => {
          let cls = "quiz-choice-btn";
          if (qState.answered) {
            if (idx === current.correctIndex) cls += " is-correct";
            else if (idx === qState.selectedIndex) cls += " is-wrong";
          }
          return `
            <button
              type="button"
              class="${cls}"
              data-choice-index="${idx}"
              id="quiz-choice-${idx}"
              ${qState.answered ? "disabled" : ""}
            >
              <span class="quiz-choice-index">${labels[idx]}</span>
              <span>${escapeHtml(choice)}</span>
            </button>
          `;
        })
        .join("")}
    </div>

    ${
      qState.answered
        ? `
      <div class="quiz-feedback" aria-live="polite">
        <p class="quiz-feedback-head ${isCorrect ? "is-correct" : "is-wrong"}">
          ${isCorrect ? "✓ 正解！" : "✕ 残念… 正解は「" + escapeHtml(current.shuffledChoices[current.correctIndex]) + "」"}
        </p>
        <p>${escapeHtml(current.explanation)}</p>
        <div class="quiz-feedback-actions">
          ${
            relatedCompany
              ? `<button type="button" class="btn btn-ghost" id="quiz-open-company-btn">${escapeHtml(relatedCompany.name)}の歴史を見る</button>`
              : `<span></span>`
          }
          <button type="button" class="btn btn-primary" id="quiz-next-btn">
            ${qState.index + 1 < total ? "次の問題へ →" : "結果を見る →"}
          </button>
        </div>
      </div>
    `
        : ""
    }
  `;

  if (!qState.answered) {
    dom.quizBody.querySelectorAll("[data-choice-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = Number(btn.dataset.choiceIndex);
        qState.answered = true;
        qState.selectedIndex = picked;
        if (picked === current.correctIndex) qState.score += 1;
        renderQuiz();
      });
    });
  } else {
    document.getElementById("quiz-open-company-btn")?.addEventListener("click", () => {
      if (relatedCompany) openCompanyReader(relatedCompany.id);
    });
    document.getElementById("quiz-next-btn")?.addEventListener("click", () => {
      if (qState.index + 1 < total) {
        qState.index += 1;
        qState.answered = false;
        qState.selectedIndex = null;
      } else {
        qState.finished = true;
      }
      renderQuiz();
    });
  }
}

// ==========================================================================
// Creator Apps Promotion Grid
// ==========================================================================

function renderCreatorApps() {
  if (!dom.creatorAppsGrid) return;
  const secondaryApps = RELATED_APPS.filter((a) => !a.featured);
  dom.creatorAppsGrid.innerHTML = secondaryApps
    .map(
      (app) => `
    <a
      class="creator-app-card"
      id="creator-app-${escapeHtml(app.id)}"
      href="${escapeHtml(app.url)}"
      target="_blank"
      rel="noopener noreferrer"
    >
      <div class="creator-app-top">
        <h3 class="creator-app-name">${escapeHtml(app.name)}</h3>
        <span class="creator-app-badge">${escapeHtml(app.badge)}</span>
      </div>
      <p class="creator-app-cat">${escapeHtml(app.category)}</p>
      <p class="creator-app-desc">${escapeHtml(app.description)}</p>
    </a>
  `
    )
    .join("");
}

// ==========================================================================
// HisatorNotebook Ad Popup & Ad-Free License Integration
// (Fully compatible with PG-Darksan's Furusato / IT-lab / Trivia UID system)
// ==========================================================================

const licenseApi = window.hisatorLicense || null;
const OVERLAY_DIALOGS = {
  ad: dom.adDialog,
  adfree: dom.adFreeDialog
};
let activeOverlayName = null;
let overlayOpener = null;
let currentAdIsPreview = false;
let pendingAdPopup = false;

function getLicenseStatus() {
  if (licenseApi && typeof licenseApi.getStatus === "function") {
    return licenseApi.getStatus();
  }
  return { plan: "free", isAdFree: false, uid: null, verifiedAt: null, reason: null };
}

function applyLicenseUi() {
  const status = getLicenseStatus();
  const adFree = status.isAdFree === true;

  if (dom.headerAdBtn) dom.headerAdBtn.hidden = adFree;
  if (dom.inlineHisatorBanner) dom.inlineHisatorBanner.hidden = adFree;
  if (dom.footerLicenseBtn) {
    dom.footerLicenseBtn.textContent = adFree ? `広告非表示（${status.plan.toUpperCase()}）` : "広告非表示";
  }

  if (adFree && activeOverlayName === "ad") {
    pendingAdPopup = false;
    closeOverlayDialog({ restoreFocus: true });
  }
  if (activeOverlayName === "adfree") {
    renderAdFreeDialog();
  }
}

function renderAdFreeDialog() {
  const body = dom.adFreeDialogBody;
  if (!body) return;
  body.innerHTML = "";

  const lic = getLicenseStatus();
  const statusBox = document.createElement("div");
  statusBox.className = "license-status-card" + (lic.isAdFree ? " is-pro" : "");

  const head = document.createElement("div");
  head.className = "license-status-head";

  const planBadge = document.createElement("span");
  planBadge.className = "license-plan-badge";
  planBadge.id = "license-plan-badge";
  planBadge.textContent = lic.isAdFree
    ? `✓ HisatorNotebook ${lic.plan.toUpperCase()} で広告非表示中`
    : "広告あり";
  head.appendChild(planBadge);

  if (lic.uid) {
    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "ad-btn ad-btn-danger ad-btn-sm";
    clearBtn.id = "license-clear-btn";
    clearBtn.textContent = "登録を解除";
    clearBtn.addEventListener("click", () => {
      if (licenseApi) licenseApi.clearUid();
    });
    head.appendChild(clearBtn);
  }

  const desc = document.createElement("p");
  desc.className = "license-status-desc";
  if (lic.isAdFree) {
    desc.textContent = `HisatorNotebook ${lic.plan.toUpperCase()} の利用者 ID で広告を非表示にしています。ヘッダーの広告ボタン・バナー・画面中央の広告は表示されません。`;
  } else if (lic.reason === "lapsed") {
    desc.textContent =
      "登録した利用者 ID をログイン済みのアカウントとして確認できなくなったため、広告表示に戻りました。";
  } else if (lic.reason === "unverified") {
    desc.textContent = "オフライン猶予期間を超えたため再確認が必要です。インターネット接続後に再度登録してください。";
  } else {
    desc.textContent =
      "HisatorNotebook にログインしている方（Free プラン含む）は、利用者 ID (UID) を登録すると本サイトの広告がすべて非表示になります。";
  }

  statusBox.appendChild(head);
  statusBox.appendChild(desc);

  const metaList = document.createElement("ul");
  metaList.className = "license-meta-list";
  if (lic.uid) {
    const liUid = document.createElement("li");
    liUid.textContent = `登録中の利用者 ID：${lic.uid}`;
    metaList.appendChild(liUid);
  }
  if (lic.isAdFree && lic.verifiedAt) {
    const liChecked = document.createElement("li");
    liChecked.textContent = `最終確認：${formatDateTime(lic.verifiedAt)}`;
    metaList.appendChild(liChecked);
  }
  if (!lic.isAdFree && licenseApi) {
    const nextAt = licenseApi.getNextAdAt();
    if (nextAt) {
      const mins = Math.max(0, Math.ceil((nextAt - Date.now()) / 60000));
      const liNext = document.createElement("li");
      liNext.id = "license-next-ad-info";
      liNext.textContent =
        mins === 0
          ? "次回の広告：間もなく画面中央に表示されます（30分に1回）"
          : `次回の広告まで：約 ${mins} 分（30分に1回、画面中央に表示）`;
      metaList.appendChild(liNext);
    }
  }
  if (metaList.children.length > 0) statusBox.appendChild(metaList);

  if (!lic.isAdFree && licenseApi) {
    const previewWrap = document.createElement("div");
    previewWrap.className = "adfree-preview-wrap";
    const previewBtn = document.createElement("button");
    previewBtn.type = "button";
    previewBtn.className = "ad-btn ad-btn-secondary ad-btn-sm";
    previewBtn.id = "ad-preview-btn";
    previewBtn.textContent = "画面中央の広告をプレビュー";
    previewBtn.addEventListener("click", () => {
      licenseApi.triggerAdPreview();
    });
    previewWrap.appendChild(previewBtn);
    statusBox.appendChild(previewWrap);
  }

  body.appendChild(statusBox);

  const feedbackP = document.createElement("p");
  feedbackP.className = "adfree-message";
  feedbackP.setAttribute("role", "alert");
  feedbackP.hidden = true;

  function setMessage(kind, text) {
    feedbackP.className = "adfree-message " + (kind === "error" ? "is-error" : "is-success");
    feedbackP.textContent = text;
    feedbackP.hidden = false;
  }

  if (!lic.isAdFree) {
    const form = document.createElement("form");
    form.className = "adfree-form";
    form.noValidate = true;

    const uidField = document.createElement("div");
    uidField.className = "adfree-field";

    const uidLabel = document.createElement("label");
    uidLabel.className = "adfree-label";
    uidLabel.htmlFor = "adfree-uid-input";
    uidLabel.textContent = "HisatorNotebook の利用者 ID (UID)";

    const uidInput = document.createElement("input");
    uidInput.id = "adfree-uid-input";
    uidInput.className = "adfree-input";
    uidInput.type = "text";
    uidInput.maxLength = 160;
    uidInput.autocomplete = "off";
    uidInput.spellcheck = false;
    uidInput.setAttribute("autocapitalize", "off");
    uidInput.placeholder = "利用者 ID を貼り付け";
    if (lic.uid) uidInput.value = lic.uid;

    const uidHint = document.createElement("span");
    uidHint.className = "adfree-hint";
    uidHint.textContent =
      "HisatorNotebook の設定 →「Google アカウント」にある「利用者 ID (UID)」をコピーして貼り付けてください。";

    uidField.appendChild(uidLabel);
    uidField.appendChild(uidInput);
    uidField.appendChild(uidHint);

    const verifyBtn = document.createElement("button");
    verifyBtn.type = "submit";
    verifyBtn.className = "ad-btn ad-btn-primary";
    verifyBtn.id = "adfree-verify-btn";
    verifyBtn.textContent = "確認して広告を非表示にする";

    form.appendChild(uidField);
    form.appendChild(feedbackP);
    form.appendChild(verifyBtn);

    const errorMessages = {
      empty: "利用者 ID (UID) を入力してください。",
      format: "利用者 ID の形式が正しくありません。HisatorNotebook からコピーした ID をそのまま貼り付けてください。",
      "not-pro":
        "この利用者 ID はログイン済みのアカウントではありません。HisatorNotebook の設定 →「Google アカウント」でログインしてから、表示される利用者 ID を入力してください。",
      "rate-limit": "確認の回数が多すぎます。1分ほど待ってから再度お試しください。",
      storage: "ブラウザの保存領域が利用できないため、登録できません。",
      network: "確認できませんでした。インターネット接続を確認して、しばらくしてから再度お試しください。"
    };

    form.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      feedbackP.hidden = true;
      if (!licenseApi) {
        setMessage("error", errorMessages.network);
        return;
      }
      verifyBtn.disabled = true;
      verifyBtn.textContent = "確認中...";
      const res = await licenseApi.applyUid(uidInput.value);
      verifyBtn.disabled = false;
      verifyBtn.textContent = "確認して広告を非表示にする";
      if (!res.ok) {
        setMessage("error", errorMessages[res.reason] || errorMessages.network);
        return;
      }
      if (activeOverlayName === "adfree") {
        const successText = `HisatorNotebook ${res.status.plan.toUpperCase()} を確認しました！広告を非表示にしました。`;
        body.appendChild(feedbackP);
        setMessage("success", successText);
      }
    });

    body.appendChild(form);
  }
}

function openOverlayDialog(name, openerEl) {
  const overlay = OVERLAY_DIALOGS[name];
  if (!overlay) return;

  let inheritedOpener = null;
  if (activeOverlayName && activeOverlayName !== name) {
    const prevName = activeOverlayName;
    const prevOverlay = OVERLAY_DIALOGS[prevName];
    if (prevOverlay) {
      if (openerEl && prevOverlay.contains(openerEl) && overlayOpener) {
        inheritedOpener = overlayOpener;
      }
      prevOverlay.hidden = true;
    }
    if (prevName === "ad") {
      const wasPreview = currentAdIsPreview;
      currentAdIsPreview = false;
      if (!wasPreview && licenseApi) licenseApi.recordAdDismissed();
    }
  }

  activeOverlayName = name;
  overlayOpener = inheritedOpener || openerEl || document.activeElement;

  if (name === "adfree") renderAdFreeDialog();
  overlay.hidden = false;
  const titleEl = overlay.querySelector(".modal-title");
  if (titleEl) titleEl.focus({ preventScroll: true });
}

function closeOverlayDialog(options = {}) {
  const restoreFocus = options.restoreFocus !== false;
  if (!activeOverlayName) return;

  const closingName = activeOverlayName;
  const overlay = OVERLAY_DIALOGS[closingName];
  if (overlay) overlay.hidden = true;

  const opener = overlayOpener;
  activeOverlayName = null;
  overlayOpener = null;

  if (closingName === "ad") {
    const wasPreview = currentAdIsPreview;
    currentAdIsPreview = false;
    if (!wasPreview && licenseApi) licenseApi.recordAdDismissed();
  }

  if (restoreFocus && opener && document.contains(opener) && opener.offsetParent !== null) {
    opener.focus({ preventScroll: true });
  }

  if (closingName !== "ad" && pendingAdPopup && !options.suppressPendingAd && !state.activeCompanyId) {
    pendingAdPopup = false;
    if (!getLicenseStatus().isAdFree) {
      showAdPopupDialog({ preview: false });
    }
  }
}

function showAdPopupDialog(options = {}) {
  const preview = Boolean(options.preview);
  const manual = Boolean(options.manual);
  if (!preview && !manual && getLicenseStatus().isAdFree) return;

  // Don't interrupt while the user is actively reading a company sheet or another dialog
  if (!preview && !manual && (state.activeCompanyId || activeOverlayName)) {
    pendingAdPopup = true;
    return;
  }

  currentAdIsPreview = preview;
  if (dom.adPopupDismissBtn) {
    dom.adPopupDismissBtn.textContent = preview ? "プレビューを閉じる" : "閉じる（次は30分後）";
  }

  openOverlayDialog("ad", options.openerEl || null);

  if (!preview && licenseApi) {
    licenseApi.recordAdShown();
  }
}

function showPendingAdIfAny() {
  if (!pendingAdPopup) return;
  if (state.activeCompanyId || activeOverlayName) return;
  pendingAdPopup = false;
  if (!getLicenseStatus().isAdFree) {
    showAdPopupDialog({ preview: false });
  }
}

// ==========================================================================
// Event Binding & Initialization
// ==========================================================================

function bindEvents() {
  // View tabs
  dom.viewTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      switchView(btn.dataset.view);
    });
  });

  dom.brandHomeLink?.addEventListener("click", (ev) => {
    ev.preventDefault();
    if (state.activeCompanyId) closeCompanyReader();
    switchView("catalog");
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Saved toggle button
  dom.savedFilterBtn?.addEventListener("click", () => {
    state.savedOnly = !state.savedOnly;
    updateSavedBadge();
    if (state.view !== "catalog") switchView("catalog");
    renderCatalog();
  });

  // Search input
  dom.searchInput?.addEventListener("input", () => {
    state.search = dom.searchInput.value;
    dom.clearSearchBtn?.classList.toggle("is-visible", state.search.length > 0);
    renderCatalog();
  });

  dom.clearSearchBtn?.addEventListener("click", () => {
    state.search = "";
    if (dom.searchInput) {
      dom.searchInput.value = "";
      dom.searchInput.focus();
    }
    dom.clearSearchBtn.classList.remove("is-visible");
    renderCatalog();
  });

  dom.sortSelect?.addEventListener("change", () => {
    state.sort = dom.sortSelect.value;
    renderCatalog();
  });

  // Region & Category filters
  dom.regionFilters?.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-region]");
    if (!btn) return;
    state.region = btn.dataset.region;
    updateFilterChipStates();
    renderCatalog();
  });

  dom.categoryFilters?.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-category]");
    if (!btn) return;
    state.category = btn.dataset.category;
    updateFilterChipStates();
    renderCatalog();
  });

  // Company card grid delegation
  dom.companiesGrid?.addEventListener("click", (ev) => {
    const card = ev.target.closest("[data-company-id]");
    if (!card) return;
    openCompanyReader(card.dataset.companyId);
  });

  // Timeline mode toggle
  dom.tlModeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.timelineMode = btn.dataset.tlMode;
      dom.tlModeBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderTimeline();
    });
  });

  // Quiz mode tabs
  dom.quizModeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      startQuiz(btn.dataset.quizMode);
    });
  });

  // Reader modal controls
  dom.readerCloseBtn?.addEventListener("click", () => closeCompanyReader());
  dom.readerBackdrop?.addEventListener("click", (ev) => {
    if (ev.target === dom.readerBackdrop) closeCompanyReader();
  });

  dom.readerSaveBtn?.addEventListener("click", () => {
    if (!state.activeCompanyId) return;
    if (state.savedIds.has(state.activeCompanyId)) {
      state.savedIds.delete(state.activeCompanyId);
      dom.readerSaveBtn.textContent = "☆ 保存する";
      showToast("保存リストから解除しました");
    } else {
      state.savedIds.add(state.activeCompanyId);
      dom.readerSaveBtn.textContent = "★ 保存済み";
      showToast("保存リストに追加しました");
    }
    persistSavedIds();
    updateSavedBadge();
    renderCatalog();
  });

  dom.readerCopyLink?.addEventListener("click", async () => {
    if (!state.activeCompanyId) return;
    const shareUrl = `${window.location.origin}${window.location.pathname}#company/${encodeURIComponent(state.activeCompanyId)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast("この企業のリンクをコピーしました");
    } catch (_) {
      showToast("URLバーからリンクをコピーできます");
    }
  });

  // HisatorNotebook Ad & License UI controls
  dom.headerAdBtn?.addEventListener("click", () => {
    showAdPopupDialog({ manual: true, openerEl: dom.headerAdBtn });
  });

  document.querySelectorAll("[data-open-license]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openOverlayDialog("adfree", btn);
    });
  });

  dom.adPopupLicenseBtn?.addEventListener("click", () => {
    openOverlayDialog("adfree", dom.adPopupLicenseBtn);
  });

  Object.values(OVERLAY_DIALOGS).forEach((overlay) => {
    if (!overlay) return;
    overlay.addEventListener("click", (ev) => {
      if (ev.target === overlay || ev.target.closest("[data-dialog-close]")) {
        closeOverlayDialog();
      }
    });
  });

  // Global keyboard shortcuts: "/" focuses search, "Escape" closes modals
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") {
      if (activeOverlayName) {
        closeOverlayDialog();
      } else if (state.activeCompanyId) {
        closeCompanyReader();
      }
      return;
    }

    if (
      ev.key === "/" &&
      !ev.metaKey &&
      !ev.ctrlKey &&
      !ev.altKey &&
      !state.activeCompanyId &&
      !activeOverlayName &&
      document.activeElement?.tagName !== "INPUT" &&
      document.activeElement?.tagName !== "TEXTAREA"
    ) {
      ev.preventDefault();
      if (state.view !== "catalog") switchView("catalog");
      dom.searchInput?.focus();
    }
  });

  window.addEventListener("hashchange", syncFromHash);
}

// ==========================================================================
// Visitor Counter (Footer — same Abacus API pattern as Trivia)
// ==========================================================================

let visitorCount = null;

function renderVisitorCount() {
  if (!dom.footerVisitors || !dom.footerVisitorsCount) return;
  if (visitorCount === null) {
    dom.footerVisitors.hidden = true;
    return;
  }
  let text;
  try {
    text = visitorCount.toLocaleString("ja-JP");
  } catch (_) {
    text = String(visitorCount);
  }
  dom.footerVisitorsCount.textContent = text;
  dom.footerVisitors.hidden = false;
}

// Counts this browser once per day (later visits that day only read the total).
// If the counter can't be reached (offline, file://, blocked) it simply stays hidden.
function loadVisitorCount() {
  if (!dom.footerVisitors || typeof window.fetch !== "function") return;
  if (!/^https?:$/.test(window.location.protocol)) return;

  const now = new Date();
  const today = `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
  let lastDay = null;
  try {
    lastDay = window.localStorage.getItem(VISITOR_DAY_KEY);
  } catch (_) {
    lastDay = null;
  }

  const alreadyCounted = lastDay === today;
  const url = `${VISITOR_API}${alreadyCounted ? "/get/" : "/hit/"}${VISITOR_COUNTER}`;
  const controller = typeof AbortController === "function" ? new AbortController() : null;
  const timer = controller ? window.setTimeout(() => controller.abort(), 8000) : 0;

  window
    .fetch(url, { cache: "no-store", credentials: "omit", signal: controller ? controller.signal : undefined })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      const raw = data ? (data.value !== undefined ? data.value : data.count) : undefined;
      const n = Number(raw);
      if (raw === undefined || raw === null || !Number.isFinite(n) || n < 0) return;
      if (!alreadyCounted) {
        try {
          window.localStorage.setItem(VISITOR_DAY_KEY, today);
        } catch (_) {
          // ignore (private mode etc.)
        }
      }
      visitorCount = Math.floor(n) + VISITOR_COUNT_OFFSET;
      renderVisitorCount();
    })
    .catch(() => {})
    .then(() => {
      if (timer) window.clearTimeout(timer);
    });
}

function init() {
  // Update dynamic stats
  const videoCount = ALL_COMPANIES.filter((c) => c.officialVideo && c.officialVideo.videoId).length;
  if (dom.statTotal) dom.statTotal.textContent = `${ALL_COMPANIES.length}社`;
  if (dom.statRegionSplit) {
    dom.statRegionSplit.textContent = `日本${JAPAN_COMPANIES.length}社・世界${GLOBAL_COMPANIES.length}社`;
  }
  if (dom.statVideos) dom.statVideos.textContent = `${videoCount}本`;
  if (dom.statQuiz) dom.statQuiz.textContent = `${QUIZ_QUESTIONS.length}問`;
  if (dom.tlModeFounding) {
    dom.tlModeFounding.textContent = `創業年のみ（${ALL_COMPANIES.length}社）`;
  }

  renderCategoryChips();
  updateFilterChipStates();
  updateSavedBadge();
  renderCatalog();
  renderCreatorApps();
  bindEvents();

  // Hook up HisatorNotebook ad schedule & license state
  applyLicenseUi();
  if (licenseApi) {
    licenseApi.onChange(() => applyLicenseUi());
    licenseApi.setAdTriggerHandler(({ preview }) => {
      showAdPopupDialog({ preview: Boolean(preview) });
    });
  }

  loadVisitorCount();
  syncFromHash();
}

init();
