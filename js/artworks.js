// 著作権に配慮し、企業ロゴの無断コピーを行わず、
// 公式動画のない企業カードや詳細ページの年表インフォグラフィック用に
// 上質なアーカイブプレートSVGを生成するモジュール。

function escapeXml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function getMotifPath(motif) {
  switch (motif) {
    case "temple":
      return `
        <path d="M210 92 L240 72 L270 92" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M198 112 L240 86 L282 112" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M188 134 L292 134" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M206 134 V178 M228 134 V178 M252 134 V178 M274 134 V178" stroke="currentColor" stroke-width="2"/>
        <path d="M182 178 H298" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
        <line x1="240" y1="54" x2="240" y2="72" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
      `;
    case "commerce":
      return `
        <rect x="196" y="78" width="88" height="96" rx="4" fill="none" stroke="currentColor" stroke-width="2.2"/>
        <line x1="196" y1="108" x2="284" y2="108" stroke="currentColor" stroke-width="1.8"/>
        <path d="M214 108 V146 M240 108 V146 M266 108 V146" stroke="currentColor" stroke-width="1.8" stroke-dasharray="3 3"/>
        <circle cx="240" cy="93" r="6" fill="none" stroke="currentColor" stroke-width="2"/>
        <path d="M186 174 H294" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>
      `;
    case "industry":
      return `
        <polygon points="240,68 260,104 240,124 220,104" fill="none" stroke="currentColor" stroke-width="2.2"/>
        <polygon points="212,126 236,126 220,160 196,160" fill="none" stroke="currentColor" stroke-width="2.2"/>
        <polygon points="268,126 244,126 260,160 284,160" fill="none" stroke="currentColor" stroke-width="2.2"/>
        <circle cx="240" cy="126" r="4" fill="currentColor"/>
      `;
    case "mobility":
      return `
        <circle cx="240" cy="124" r="46" fill="none" stroke="currentColor" stroke-width="2.2"/>
        <circle cx="240" cy="124" r="10" fill="none" stroke="currentColor" stroke-width="2"/>
        <path d="M240 78 V114 M200 147 L231 129 M280 147 L249 129" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
      `;
    case "chip":
      return `
        <rect x="206" y="90" width="68" height="68" rx="8" fill="none" stroke="currentColor" stroke-width="2.2"/>
        <rect x="220" y="104" width="40" height="40" rx="4" fill="none" stroke="currentColor" stroke-width="1.6"/>
        <path d="M222 76 V90 M240 76 V90 M258 76 V90 M222 158 V172 M240 158 V172 M258 158 V172 M192 106 H206 M192 124 H206 M192 142 H206 M274 106 H288 M274 124 H288 M274 142 H288" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      `;
    default:
      return `
        <circle cx="240" cy="124" r="44" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="240" cy="124" r="28" fill="none" stroke="currentColor" stroke-width="2"/>
        <path d="M224 124 H256 M240 108 V140" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
      `;
  }
}

/**
 * 公式動画を持たない企業カード用のアーカイブプレートSVGを生成
 */
export function buildArchivePlateSvg(company) {
  const year = escapeXml(company.foundedYear);
  const origin = escapeXml(company.originCity);
  const accent = escapeXml(company.accentColor || "#17325C");
  const motif = getMotifPath(company.motif);

  return `
    <svg class="archive-plate-svg" viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(company.name)} 歴史アーカイブプレート">
      <defs>
        <linearGradient id="plate-${escapeXml(company.id)}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1A2639"/>
          <stop offset="100%" stop-color="#0F1725"/>
        </linearGradient>
      </defs>
      <rect width="480" height="270" fill="url(#plate-${escapeXml(company.id)})"/>
      <rect x="14" y="14" width="452" height="242" rx="8" fill="none" stroke="#E4CFA3" stroke-opacity="0.28" stroke-width="1.2"/>
      <rect x="20" y="20" width="440" height="230" rx="5" fill="none" stroke="${accent}" stroke-opacity="0.45" stroke-width="1"/>
      <circle cx="240" cy="126" r="78" fill="${accent}" fill-opacity="0.14"/>
      <g color="#E7D2A5" opacity="0.92">${motif}</g>
      <text x="240" y="216" text-anchor="middle" fill="#F6F1E7" font-family="'Shippori Mincho', serif" font-size="22" font-weight="700" letter-spacing="2">EST. ${year}</text>
      <text x="240" y="236" text-anchor="middle" fill="#C9B99B" font-family="'Noto Sans JP', sans-serif" font-size="11" letter-spacing="1.2">${origin}</text>
    </svg>
  `;
}

/**
 * 企業詳細モーダル内：創業年から現在（2026年）までの歴史スケールSVGを生成
 */
export function buildEraSpanSvg(company) {
  const currentYear = 2026;
  const age = Math.max(1, currentYear - company.foundedYear);
  const events = company.timeline || [];
  const minYear = Math.min(company.foundedYear, ...events.map((e) => e.year));
  const span = Math.max(1, currentYear - minYear);
  const accent = escapeXml(company.accentColor || "#17325C");

  const dots = events
    .map((ev, idx) => {
      const ratio = (ev.year - minYear) / span;
      const x = Math.round(44 + ratio * 512);
      const isHighlight = Boolean(ev.milestone);
      const yOffset = idx % 2 === 0 ? -18 : 26;
      return `
        <g>
          <line x1="${x}" y1="48" x2="${x}" y2="${48 + (idx % 2 === 0 ? -8 : 10)}" stroke="${isHighlight ? accent : "#94A3B8"}" stroke-width="1.2"/>
          <circle cx="${x}" cy="48" r="${isHighlight ? 5.5 : 3.8}" fill="${isHighlight ? accent : "#FFFFFF"}" stroke="${isHighlight ? "#FAF7F2" : "#64748B"}" stroke-width="1.8"/>
          <text x="${x}" y="${48 + yOffset}" text-anchor="middle" fill="${isHighlight ? "#181A1F" : "#64748B"}" font-family="'JetBrains Mono', monospace" font-size="10.5" font-weight="${isHighlight ? "700" : "500"}">${ev.year}</text>
        </g>
      `;
    })
    .join("");

  return `
    <div class="era-span-box">
      <div class="era-span-header">
        <span class="era-span-label">歴史スケール（${minYear}年 〜 ${currentYear}年）</span>
        <strong class="era-span-age">創業から ${age.toLocaleString("ja-JP")} 年</strong>
      </div>
      <svg class="era-span-svg" viewBox="0 0 600 92" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${escapeXml(company.name)}の創業から現在までの歴史スケール">
        <line x1="44" y1="48" x2="556" y2="48" stroke="#D6CEBF" stroke-width="3" stroke-linecap="round"/>
        <line x1="44" y1="48" x2="556" y2="48" stroke="${accent}" stroke-width="3" stroke-linecap="round" stroke-opacity="0.35"/>
        ${dots}
        <circle cx="556" cy="48" r="4" fill="#17325C"/>
      </svg>
    </div>
  `;
}
