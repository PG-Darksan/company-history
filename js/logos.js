// 全64社のロゴの参照先
// ロゴ・商標は各社に帰属。画像は複製せず Wikimedia Commons / Simple Icons から参照表示。作者・ライセンスは logo-credits.js
import { LOGO_CREDITS } from "./logo-credits.js";

const SIMPLE_ICONS_LICENSE = { license: "CC0 1.0", short: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" };

export const COMPANY_LOGOS = {
  // === 日本企業 32社 ===
  kongogumi: {
    url: "https://upload.wikimedia.org/wikipedia/commons/9/9e/Kong%C5%8D_Gumi_logo.png",
    domain: "kongogumi.co.jp",
    brandHex: "8C4A27",
    source: "Wikimedia Commons"
  },
  toraya: {
    url: "https://upload.wikimedia.org/wikipedia/commons/6/6b/Toraya_company_logo.svg",
    domain: "toraya-group.co.jp",
    brandHex: "1E1B18",
    source: "Wikimedia Commons"
  },
  sumitomo: {
    url: "https://upload.wikimedia.org/wikipedia/commons/1/16/Sumitomo_Group_logo.svg",
    domain: "sumitomo.gr.jp",
    brandHex: "003893",
    source: "Wikimedia Commons"
  },
  kikkoman: {
    url: "https://upload.wikimedia.org/wikipedia/commons/3/38/Kikkoman-Logo.svg",
    domain: "kikkoman.com",
    brandHex: "9A3412",
    source: "Wikimedia Commons"
  },
  mitsui: {
    url: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Mitsui_Group_logo.svg",
    domain: "mitsuipr.com",
    brandHex: "1E4D3B",
    source: "Wikimedia Commons"
  },
  mitsubishi: {
    url: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Mitsubishi_logo.svg",
    simpleIcon: "mitsubishi",
    domain: "mitsubishi.com",
    brandHex: "E60012",
    source: "Wikimedia Commons"
  },
  shiseido: {
    url: "https://upload.wikimedia.org/wikipedia/commons/7/7f/Shiseido_logo.svg",
    domain: "corp.shiseido.com",
    brandHex: "B91C1C",
    source: "Wikimedia Commons"
  },
  toshiba: {
    url: "https://upload.wikimedia.org/wikipedia/commons/0/01/Toshiba_logo.svg",
    simpleIcon: "toshiba",
    domain: "global.toshiba",
    brandHex: "FF0000",
    source: "Wikimedia Commons"
  },
  seiko: {
    url: "https://upload.wikimedia.org/wikipedia/commons/2/2c/Seiko_logo.svg",
    domain: "seiko.co.jp",
    brandHex: "002D72",
    source: "Wikimedia Commons"
  },
  yamaha: {
    url: "https://upload.wikimedia.org/wikipedia/commons/9/9d/Yamaha_logo.svg",
    simpleIcon: "yamahacorporation",
    domain: "yamaha.com",
    brandHex: "4B1E78",
    source: "Wikimedia Commons"
  },
  nintendo: {
    url: "https://upload.wikimedia.org/wikipedia/commons/0/0d/Nintendo.svg",
    domain: "nintendo.co.jp",
    brandHex: "E60012",
    source: "Wikimedia Commons"
  },
  suntory: {
    url: "https://upload.wikimedia.org/wikipedia/commons/3/34/SUNTORY_logo.svg",
    domain: "suntory.co.jp",
    brandHex: "0071BC",
    source: "Wikimedia Commons"
  },
  ajinomoto: {
    url: "https://upload.wikimedia.org/wikipedia/commons/7/72/Ajinomoto_global_logo.svg",
    domain: "ajinomoto.co.jp",
    brandHex: "E60012",
    source: "Wikimedia Commons"
  },
  hitachi: {
    url: "https://upload.wikimedia.org/wikipedia/commons/8/85/Hitachi_2025_logo.svg",
    simpleIcon: "hitachi",
    domain: "hitachi.co.jp",
    brandHex: "E60027",
    source: "Wikimedia Commons"
  },
  sharp: {
    url: "https://upload.wikimedia.org/wikipedia/commons/c/c8/Logo_of_the_Sharp_Corporation.svg",
    simpleIcon: "sharp",
    domain: "jp.sharp",
    brandHex: "E60012",
    source: "Wikimedia Commons"
  },
  toto: {
    url: "https://upload.wikimedia.org/wikipedia/commons/f/f5/TOTO_logo.svg",
    domain: "jp.toto.com",
    brandHex: "005BAC",
    source: "Wikimedia Commons"
  },
  panasonic: {
    url: "https://upload.wikimedia.org/wikipedia/commons/5/54/Panasonic_Group_logo.svg",
    simpleIcon: "panasonic",
    domain: "holdings.panasonic",
    brandHex: "0041C2",
    source: "Wikimedia Commons"
  },
  yamato: {
    url: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Yamato_logo_2021.png",
    domain: "yamato-hd.co.jp",
    brandHex: "008250",
    source: "Wikimedia Commons"
  },
  mazda: {
    url: "https://upload.wikimedia.org/wikipedia/commons/4/43/Mazda_logo_2024_%28vertical%29.svg",
    simpleIcon: "mazda",
    domain: "mazda.com",
    brandHex: "101010",
    source: "Wikimedia Commons"
  },
  bridgestone: {
    url: "https://upload.wikimedia.org/wikipedia/commons/6/6d/Bridgestone_logo.svg",
    domain: "bridgestone.co.jp",
    brandHex: "E60012",
    source: "Wikimedia Commons"
  },
  fujifilm: {
    url: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Fujifilm_logo.svg",
    simpleIcon: "fujifilm",
    domain: "fujifilm.com",
    brandHex: "009944",
    source: "Wikimedia Commons"
  },
  yakult: {
    url: "https://upload.wikimedia.org/wikipedia/commons/2/28/Yakult-logo.svg",
    domain: "yakult.co.jp",
    brandHex: "D92B2B",
    source: "Wikimedia Commons"
  },
  toyota: {
    url: "https://upload.wikimedia.org/wikipedia/commons/e/ee/Toyota_logo_%28Red%29.svg",
    simpleIcon: "toyota",
    domain: "global.toyota",
    brandHex: "EB0A1E",
    source: "Wikimedia Commons"
  },
  canon: {
    url: "https://upload.wikimedia.org/wikipedia/commons/0/0a/Canon_wordmark.svg",
    domain: "global.canon",
    brandHex: "BC0024",
    source: "Wikimedia Commons"
  },
  sony: {
    url: "https://upload.wikimedia.org/wikipedia/commons/3/33/Sony_Group_logo.svg",
    simpleIcon: "sony",
    domain: "sony.com",
    brandHex: "111111",
    source: "Wikimedia Commons"
  },
  honda: {
    url: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Honda_Logo.svg",
    simpleIcon: "honda",
    domain: "global.honda",
    brandHex: "CC0000",
    source: "Wikimedia Commons"
  },
  nissin: {
    url: "https://upload.wikimedia.org/wikipedia/commons/7/74/Nissin_Logo.svg",
    domain: "nissin.com",
    brandHex: "D92B2B",
    source: "Wikimedia Commons"
  },
  fastretailing: {
    url: "https://upload.wikimedia.org/wikipedia/commons/7/7e/Uniqlo_logo_Japanese.svg",
    simpleIcon: "uniqlo",
    domain: "uniqlo.com",
    brandHex: "E60012",
    source: "Wikimedia Commons"
  },
  asics: {
    url: "https://upload.wikimedia.org/wikipedia/commons/b/b1/Asics_Logo.svg",
    domain: "corp.asics.com",
    brandHex: "001E62",
    source: "Wikimedia Commons"
  },
  kyocera: {
    url: "https://upload.wikimedia.org/wikipedia/commons/d/d4/Kyocera_logo.svg",
    simpleIcon: "kyocera",
    domain: "kyocera.co.jp",
    brandHex: "DF0522",
    source: "Wikimedia Commons"
  },
  seveneleven: {
    url: "https://upload.wikimedia.org/wikipedia/commons/4/40/7-eleven_logo.svg",
    domain: "sej.co.jp",
    brandHex: "008163",
    source: "Wikimedia Commons"
  },
  softbank: {
    url: "https://upload.wikimedia.org/wikipedia/commons/a/a7/SoftBank_Group_logo.svg",
    domain: "group.softbank",
    brandHex: "525A66",
    source: "Wikimedia Commons"
  },

  // === 海外企業 32社 ===
  siemens: {
    url: "https://upload.wikimedia.org/wikipedia/commons/3/3c/Siemens_AG_logo.svg",
    simpleIcon: "siemens",
    domain: "siemens.com",
    brandHex: "009999",
    source: "Wikimedia Commons"
  },
  levis: {
    url: "https://upload.wikimedia.org/wikipedia/commons/7/75/Levi%27s_logo.svg",
    domain: "levistrauss.com",
    brandHex: "C41230",
    source: "Wikimedia Commons"
  },
  louisvuitton: {
    url: "https://upload.wikimedia.org/wikipedia/commons/7/76/Louis_Vuitton_logo_and_wordmark.svg",
    domain: "louisvuitton.com",
    brandHex: "5C3A21",
    source: "Wikimedia Commons"
  },
  nokia: {
    url: "https://upload.wikimedia.org/wikipedia/commons/c/ca/Nokia_2023.svg",
    simpleIcon: "nokia",
    domain: "nokia.com",
    brandHex: "005AFF",
    source: "Wikimedia Commons"
  },
  nestle: {
    url: "https://upload.wikimedia.org/wikipedia/commons/b/bf/Nestl%C3%A9_textlogo.svg",
    domain: "nestle.com",
    brandHex: "1E40AF",
    source: "Wikimedia Commons"
  },
  mercedes: {
    url: "https://upload.wikimedia.org/wikipedia/commons/9/9e/Mercedes-Benz_Logo_2010.svg",
    domain: "mercedes-benz.com",
    brandHex: "1F2937",
    source: "Wikimedia Commons"
  },
  cocacola: {
    url: "https://upload.wikimedia.org/wikipedia/commons/c/ce/Coca-Cola_logo.svg",
    simpleIcon: "cocacola",
    domain: "coca-colacompany.com",
    brandHex: "F40009",
    source: "Wikimedia Commons"
  },
  ge: {
    url: "https://upload.wikimedia.org/wikipedia/commons/f/ff/General_Electric_logo.svg",
    simpleIcon: "generalelectric",
    domain: "ge.com",
    brandHex: "0870D8",
    source: "Wikimedia Commons"
  },
  ford: {
    url: "https://upload.wikimedia.org/wikipedia/commons/3/3e/Ford_logo_flat.svg",
    simpleIcon: "ford",
    domain: "ford.com",
    brandHex: "003478",
    source: "Wikimedia Commons"
  },
  rolex: {
    url: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Logo_da_Rolex.png",
    domain: "rolex.com",
    brandHex: "006039",
    source: "Wikimedia Commons"
  },
  ibm: {
    url: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
    domain: "ibm.com",
    brandHex: "054ADA",
    source: "Wikimedia Commons"
  },
  bmw: {
    url: "https://upload.wikimedia.org/wikipedia/commons/4/44/BMW.svg",
    simpleIcon: "bmw",
    domain: "bmw.com",
    brandHex: "1C69D4",
    source: "Wikimedia Commons"
  },
  boeing: {
    url: "https://upload.wikimedia.org/wikipedia/commons/4/4f/Boeing_full_logo.svg",
    simpleIcon: "boeing",
    domain: "boeing.com",
    brandHex: "0039A6",
    source: "Wikimedia Commons"
  },
  disney: {
    url: "https://upload.wikimedia.org/wikipedia/commons/4/44/The_Walt_Disney_Company_Logo.svg",
    domain: "thewaltdisneycompany.com",
    brandHex: "113CCF",
    source: "Wikimedia Commons"
  },
  lego: {
    url: "https://upload.wikimedia.org/wikipedia/commons/2/24/LEGO_logo.svg",
    domain: "lego.com",
    brandHex: "D01012",
    source: "Wikimedia Commons"
  },
  samsung: {
    url: "https://upload.wikimedia.org/wikipedia/commons/b/b4/Samsung_wordmark.svg",
    simpleIcon: "samsung",
    domain: "samsung.com",
    brandHex: "1428A0",
    source: "Wikimedia Commons"
  },
  ferrari: {
    url: "https://upload.wikimedia.org/wikipedia/commons/9/9b/Ferrari_wordmark.svg",
    simpleIcon: "ferrari",
    domain: "ferrari.com",
    brandHex: "D40000",
    source: "Wikimedia Commons"
  },
  mcdonalds: {
    url: "https://upload.wikimedia.org/wikipedia/commons/3/36/McDonald%27s_Golden_Arches.svg",
    simpleIcon: "mcdonalds",
    domain: "corporate.mcdonalds.com",
    brandHex: "DA291C",
    source: "Wikimedia Commons"
  },
  ikea: {
    url: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Ikea_logo.svg",
    simpleIcon: "ikea",
    domain: "ikea.com",
    brandHex: "0058A3",
    source: "Wikimedia Commons"
  },
  adidas: {
    url: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Adidas_2022_logo.svg",
    simpleIcon: "adidas",
    domain: "adidas-group.com",
    brandHex: "111111",
    source: "Wikimedia Commons"
  },
  nike: {
    url: "https://upload.wikimedia.org/wikipedia/commons/a/a6/Logo_NIKE.svg",
    simpleIcon: "nike",
    domain: "nike.com",
    brandHex: "111111",
    source: "Wikimedia Commons"
  },
  intel: {
    url: "https://upload.wikimedia.org/wikipedia/commons/8/85/Intel_logo_2023.svg",
    simpleIcon: "intel",
    domain: "intel.com",
    brandHex: "0071C5",
    source: "Wikimedia Commons"
  },
  starbucks: {
    url: "https://cdn.simpleicons.org/starbucks/00704A",
    simpleIcon: "starbucks",
    domain: "starbucks.com",
    brandHex: "00704A",
    source: "Simple Icons"
  },
  microsoft: {
    url: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
    domain: "microsoft.com",
    brandHex: "0078D4",
    source: "Wikimedia Commons"
  },
  apple: {
    url: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    simpleIcon: "apple",
    domain: "apple.com",
    brandHex: "111111",
    source: "Wikimedia Commons"
  },
  asml: {
    url: "https://upload.wikimedia.org/wikipedia/commons/e/e3/ASML_Logo.svg",
    domain: "asml.com",
    brandHex: "0F238C",
    source: "Wikimedia Commons"
  },
  tsmc: {
    url: "https://upload.wikimedia.org/wikipedia/commons/d/df/TSMC_wordmark.svg",
    domain: "tsmc.com",
    brandHex: "B91C1C",
    source: "Wikimedia Commons"
  },
  nvidia: {
    url: "https://upload.wikimedia.org/wikipedia/commons/a/a4/NVIDIA_logo.svg",
    simpleIcon: "nvidia",
    domain: "nvidia.com",
    brandHex: "76B900",
    source: "Wikimedia Commons"
  },
  amazon: {
    url: "https://upload.wikimedia.org/wikipedia/commons/0/06/Amazon_2024.svg",
    domain: "aboutamazon.com",
    brandHex: "FF9900",
    source: "Wikimedia Commons"
  },
  netflix: {
    url: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    simpleIcon: "netflix",
    domain: "netflix.com",
    brandHex: "E50914",
    source: "Wikimedia Commons"
  },
  google: {
    url: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    simpleIcon: "google",
    domain: "about.google",
    brandHex: "4285F4",
    source: "Wikimedia Commons"
  },
  tesla: {
    url: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg",
    simpleIcon: "tesla",
    domain: "tesla.com",
    brandHex: "CC0000",
    source: "Wikimedia Commons"
  }
};

/**
 * 企業ロゴの参照先を読み込む順に返す (読めない時は次へ、全部だめなら自作の図版)
 * 1. Wikimedia Commons のロゴ (作者・ライセンスは logo-credits.js)
 * 2. Simple Icons (CC0 1.0、対応ブランドのみ)
 * 出所の分からない画像 (Google のファビコン配信など) は使わない
 */
export function getCompanyLogoSources(company) {
  const entry = COMPANY_LOGOS[company.id];
  const sources = [];
  const simpleIconSource = (url, slug) => ({
    url,
    site: "Simple Icons",
    author: "",
    page: `https://simpleicons.org/?q=${encodeURIComponent(slug)}`,
    ...SIMPLE_ICONS_LICENSE
  });
  if (entry?.url) {
    if (entry.url.includes("cdn.simpleicons.org")) {
      sources.push(simpleIconSource(entry.url, entry.simpleIcon || company.id));
    } else {
      const credit = LOGO_CREDITS[company.id] || {};
      sources.push({
        url: entry.url,
        site: entry.url.includes("upload.wikimedia.org") ? "Wikimedia Commons" : entry.source || "参照",
        author: credit.author || "",
        license: credit.license || "",
        short: credit.short || "",
        licenseUrl: credit.licenseUrl || "",
        page: credit.page || ""
      });
    }
  }
  if (entry?.simpleIcon) {
    const siUrl = `https://cdn.simpleicons.org/${entry.simpleIcon}/${entry.brandHex || "17325C"}`;
    if (!sources.some((src) => src.url === siUrl)) sources.push(simpleIconSource(siUrl, entry.simpleIcon));
  }
  return {
    urls: sources.map((src) => src.url),
    sources,
    brandHex: entry?.brandHex ? `#${entry.brandHex}` : company.accentColor || "#17325C",
    source: sources[0] ? logoSourceLabel(sources[0]) : "自作の図版"
  };
}

/** カードに出す短い出典 (例: Wikimedia Commons · PD) */
export function logoSourceLabel(src) {
  return src.short ? `${src.site} · ${src.short}` : src.site;
}

/** 出典の全文 (title 属性用、例: ロゴ: Wikimedia Commons / パブリックドメイン / 作者 Nintendo) */
export function logoCreditText(src) {
  return ["ロゴ: " + src.site, src.license, src.author ? "作者 " + src.author : ""].filter(Boolean).join(" / ");
}
