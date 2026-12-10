// 世界を代表する有名企業・歴史的企業 32社の歴史データ
// 動画はすべて各企業公式YouTubeチャンネルによる公式埋め込み（検証済みID）のみを使用。
import { GLOBAL_COMPANIES_MORE } from "./data-global-more.js";

const GLOBAL_COMPANIES_BASE = [
  {
    id: "louisvuitton",
    name: "ルイ・ヴィトン（LVMH）",
    englishName: "Louis Vuitton / LVMH",
    region: "global",
    country: "フランス",
    originCity: "フランス・パリ",
    foundedYear: 1854,
    foundedLabel: "1854年",
    era: "meiji",
    category: "lifestyle",
    categoryLabel: "ファッション・小売・物流",
    founder: "ルイ・ヴィトン",
    tagline: "蒸気機関車時代の革命的「平蓋トランク」から、世界最大のラグジュアリー帝国へ",
    summary:
      "16歳で徒歩でパリへ上京した荷造り職人ルイ・ヴィトンが1854年に旅行鞄専門店を創業。積み重ね可能な平らな防水トランクとモノグラム柄で「旅の芸術」を確立し、1987年の合併でLVMHの中核となった",
    originStory:
      "フランス東部の農村出身のルイ・ヴィトンは、14歳で故郷を出て2年かけて約400kmを歩きパリへ到達。名門トランク職人のもとで腕を磨き、皇后ウジェニー専属の荷造り職人となって、1854年にヴァンドーム広場近くに店を構えた。当時の主流は雨水を流す「丸蓋トランク」だったが、鉄道や蒸気船の時代を見越して積み重ねやすい「平蓋・軽量防水トランク（グリ・トリアノン）」を発明し、旅のスタイルを変えた。",
    nameOrigin:
      "ブランド名は創業者の氏名そのもの。1896年に息子ジョルジュが模倣品対策で考案したモノグラム柄は、父のイニシャル「L・V」と日本の家紋に影響を受けた花・星のモチーフの組み合わせとされる",
    keyInnovations: [
      {
        title: "鉄道・汽船時代を見据えた平蓋トランク（1858年）",
        detail: "革より軽く防水性の高いキャンバス素材と積み重ね可能な長方形構造で、近代旅行鞄の標準を作った"
      },
      {
        title: "模倣品対策から生まれたダミエ＆モノグラム柄",
        detail: "1888年のダミエと1896年のモノグラムは、偽造を防ぐ工夫から生まれた世界的アイコン"
      },
      {
        title: "LVMHの誕生とラグジュアリー複合経営（1987年）",
        detail: "モエ・ヘネシーとの合併でLVMHが発足。伝統職人の技（サヴォアフェール）を守りつつ、世界75以上のメゾンを擁する帝国へ成長した"
      }
    ],
    timeline: [
      { year: 1854, label: "1854年", title: "パリに旅行鞄専門店「ルイ・ヴィトン」創業", detail: "皇后ウジェニー専属の荷造り職人だったルイ・ヴィトンが独立", milestone: true },
      { year: 1858, label: "1858年", title: "革新的な平蓋防水トランク「グリ・トリアノン」発表", detail: "鉄道・汽船の旅に適した積み重ね可能なトランクが大ヒット" },
      { year: 1886, label: "1886年", title: "破られない「タンブラー錠前」を特許取得", detail: "息子ジョルジュが、奇術師フーディーニに挑戦状を出すほど堅牢なロック機構を開発" },
      { year: 1896, label: "1896年", title: "「モノグラム・キャンバス」誕生", detail: "父ルイへのオマージュと模倣品対策を兼ねて考案。日本の家紋やジャポニズムの影響が濃い意匠", milestone: true },
      { year: 1978, label: "1978年", title: "日本に初の直営店をオープン", detail: "東京・大阪に同時出店し、日本でラグジュアリーブランド人気を築く" },
      { year: 1987, label: "1987年", title: "モエ・ヘネシーと合併し「LVMH」誕生", detail: "以後ベルナール・アルノーのもとで世界最大のラグジュアリーコングロマリットへ", milestone: true }
    ],
    trivia:
      "1896年のモノグラム柄の星や花のモチーフは、19世紀後半にパリで流行した浮世絵や家紋（ジャポニズム）に着想を得たと言われる",
    keywords: ["パリ", "トランク", "モノグラム", "LVMH", "ラグジュアリー", "サヴォアフェール", "フランス"],
    accentColor: "#78350F",
    motif: "luxury",
    officialHistoryUrl: "https://eu.louisvuitton.com/eng-e1/magazine/articles/heritage",
    officialHistoryLabel: "Louis Vuitton 公式サイト「Heritage」",
    officialVideo: {
      videoId: "yrlSxJ5c2aU",
      title: "What is Savoir-Faire? | The Art of Craftsmanship | LOUIS VUITTON",
      channelName: "Louis Vuitton 公式 (@louisvuitton)",
      caption: "1854年創業のメゾンが守る職人技「サヴォアフェール」と160年超の歴史を紹介する公式映像"
    }
  },
  {
    id: "nestle",
    name: "ネスレ（Nestlé）",
    englishName: "Nestlé S.A.",
    region: "global",
    country: "スイス",
    originCity: "スイス・ヴヴェイ",
    foundedYear: 1866,
    foundedLabel: "1866年",
    era: "meiji",
    category: "food",
    categoryLabel: "食品・飲料・健康",
    founder: "アンリ・ネスレ（＆ページ兄弟）",
    tagline: "乳児の命を救ったミルクの発明から、世界最大の総合食品・飲料企業へ",
    summary:
      "1866年のアングロ・スイス練乳社と、1867年に薬剤師アンリ・ネスレが開発した乳児用ミルク「ファリーヌ・ラクテ」が合併して誕生。ネスカフェ、キットカット、ネスプレッソなど2,000以上のブランドを180カ国以上で展開",
    originStory:
      "19世紀半ばの欧州は乳児死亡率が高く、母乳を飲めない赤ちゃんの栄養不足が深刻だった。ドイツ出身でスイス・ヴヴェイに移住した薬剤師アンリ・ネスレは、牛乳・小麦粉・砂糖を科学的に配合した乳児用穀粉ミルク「ファリーヌ・ラクテ」を1867年に開発し、未熟児の命を救って評判を広めた。前年1866年に欧州初の練乳工場を開いたページ兄弟の「アングロ・スイス練乳会社」と競争の末、1905年に合併。科学と栄養を柱とする世界最大の食品グループへの道が開けた。",
    nameOrigin:
      "創業者アンリ・ネスレの姓に由来。南ドイツ方言で「ネスレ（Nestlé）」は「小さな鳥の巣」の意味で、母鳥がヒナに餌を与える「鳥の巣ロゴ」は創業家の家紋から生まれた、栄養と保護の象徴",
    keyInnovations: [
      {
        title: "世界初のインスタントコーヒー「ネスカフェ」（1938年）",
        detail: "ブラジル政府から余剰コーヒー豆の活用を相談されたネスレの研究陣が8年かけて開発。世界のコーヒー消費習慣を変えた"
      },
      {
        title: "ミルクチョコレートの産業化に貢献",
        detail: "スイスの隣人ダニエル・ピーターがアンリ・ネスレの練乳で世界初の固形ミルクチョコレートを発明し、スイスのチョコ産業が花開いた"
      },
      {
        title: "「ネスプレッソ」によるカプセル式コーヒー革命（1986年）",
        detail: "家庭で本格エスプレッソを淹れられる専用マシンとカプセルのビジネスモデルを確立し、飲料業界の常識を刷新"
      }
    ],
    timeline: [
      { year: 1866, label: "1866年", title: "アングロ・スイス練乳会社がスイスで設立", detail: "アメリカ人のページ兄弟が欧州初の練乳工場を開設（ネスレの公式創業年）", milestone: true },
      { year: 1867, label: "1867年", title: "アンリ・ネスレが乳児用ミルクを発明", detail: "「ファリーヌ・ラクテ」が乳児の命を救い、鳥の巣マークとともに欧州へ普及" },
      { year: 1905, label: "1905年", title: "ネスレ社とアングロ・スイス社が合併", detail: "競合2社が手を組み、乳製品とチョコレートで世界展開を加速" },
      { year: 1938, label: "1938年", title: "「ネスカフェ（NESCAFÉ）」発売", detail: "お湯を注ぐだけで本格コーヒーが飲める製品が世界中で大ヒット", milestone: true },
      { year: 1986, label: "1986年", title: "「ネスプレッソ」発売・1988年「キットカット」取得", detail: "英ロントリー社の買収でキットカットが傘下に。日本の独自フレーバー展開も世界的に有名" },
      { year: 2016, label: "2016年", title: "創業150周年・栄養とヘルスサイエンスへ深化", detail: "180カ国以上で事業を展開する世界最大の食品・飲料企業として進化を続ける", milestone: true }
    ],
    trivia:
      "日本でキットカットが大ヒットしたきっかけは、2000年代に九州の方言「きっと勝っとぉ！」と商品名が重なり、受験生の応援お守りとして自然発生的に広がったこと",
    keywords: ["アンリ・ネスレ", "鳥の巣", "ネスカフェ", "ネスプレッソ", "キットカット", "スイス", "食品"],
    accentColor: "#1E40AF",
    motif: "food",
    officialHistoryUrl: "https://www.nestle.com/about/history/nestle-company-history",
    officialHistoryLabel: "Nestlé 公式サイト「History Timeline」",
    officialVideo: {
      videoId: "XYippWU40_s",
      title: "Nestlé150 - History of Nestlé in 150 years",
      channelName: "Nestlé 公式 (@nestlechoosewellness)",
      caption: "1866年の創業から乳児栄養・ネスカフェまで150年の歴史を振り返るネスレ公式映像"
    }
  },
  {
    id: "mercedes",
    name: "メルセデス・ベンツ",
    englishName: "Mercedes-Benz Group AG",
    region: "global",
    country: "ドイツ",
    originCity: "ドイツ・マンハイム／シュトゥットガルト",
    foundedYear: 1886,
    foundedLabel: "1886年",
    era: "meiji",
    category: "mobility",
    categoryLabel: "自動車・モビリティ",
    founder: "カール・ベンツ／ゴットリープ・ダイムラー",
    tagline: "世界初のガソリン自動車を発明し、140年にわたり自動車史を先導",
    summary:
      "1886年1月、カール・ベンツが世界初のガソリン自動車「ベンツ・パテント・モトールヴァーゲン」の特許を取得。同年に四輪車を開発したダイムラー社と1926年に合併し、安全技術と高級車の頂点を築いた",
    originStory:
      "1886年1月29日、ドイツ・マンハイムの技術者カール・ベンツが「ガスエンジン駆動車両」の特許（第37435号）を出願。現代自動車の「出生証明書」とされる。同年、約100km離れたシュトゥットガルトでは、ダイムラーとマイバッハが馬車に高速ガソリンエンジンを載せた四輪車を完成させていた。1888年、「馬なし馬車」がまだ疑われる中、妻ベルタは2人の息子を連れて約106kmの無断長距離ドライブを敢行。薬局で燃料を買いながら走破し、実用性を証明した。",
    nameOrigin:
      "「メルセデス」は、ダイムラー社の大口販売代理商エミール・イェリネックの娘の名（スペイン語で「慈悲・恵み」）に由来。1926年の合併で「メルセデス・ベンツ」が誕生した。スリーポインテッド・スターは「陸・海・空」の制覇を象徴",
    keyInnovations: [
      {
        title: "世界初のガソリン自動車特許（1886年）",
        detail: "内燃機関と車体を一体設計した3輪車パテント・モトールヴァーゲンにより、移動手段が馬から自動車へ転換した"
      },
      {
        title: "自動車安全技術のパイオニア（クラッシャブルゾーン＆ABS）",
        detail: "1951年に衝撃吸収ボディ構造の特許を取得。ABS、エアバッグ、横滑り防止装置（ESP）なども世界に先駆けて実用化した"
      },
      {
        title: "世界初の量産ディーゼル乗用車＆Sクラスの技術標準",
        detail: "フラッグシップのSクラスに導入された先進安全・快適技術が、やがて世界中の自動車の標準装備となった"
      }
    ],
    timeline: [
      { year: 1886, label: "1886年", title: "カール・ベンツが世界初のガソリン自動車特許を取得", detail: "同年にダイムラーも四輪自動車を完成。自動車時代の幕開け", milestone: true },
      { year: 1888, label: "1888年", title: "妻ベルタ・ベンツが世界初の長距離ドライブに成功", detail: "マンハイムからフォルツハイムまで106kmを走破し、自動車の信頼性を証明" },
      { year: 1901, label: "1901年", title: "初の「メルセデス（35PS）」登場", detail: "低重心・長ホイールベース・ハニカムラジエーターを備えた近代自動車の原型が誕生" },
      { year: 1926, label: "1926年", title: "ダイムラー社とベンツ社が合併", detail: "「ダイムラー・ベンツ社」設立。ブランド名を「メルセデス・ベンツ」に統一", milestone: true },
      { year: 1954, label: "1954年", title: "ガルウイングの伝説的名車「300 SL」発表", detail: "戦後の復活とスポーツカー技術の粋を世界に示す。" },
      { year: 1978, label: "1978年", title: "世界初の電子制御ABSをSクラスに採用", detail: "安全技術の革新を続け、2026年に自動車発明140周年を迎えた", milestone: true }
    ],
    trivia:
      "1888年のベルタ・ベンツの長距離ドライブで、途中のヴィースロッホの薬局が洗浄用ベンジン（リグロイン）を販売。この薬局は「世界初のガソリンスタンド」とされる",
    keywords: ["カール・ベンツ", "ベルタ・ベンツ", "ダイムラー", "スリーポインテッドスター", "Sクラス", "ドイツ", "自動車"],
    accentColor: "#334155",
    motif: "mobility",
    officialHistoryUrl: "https://www.mercedes-benz.com/en/innovation/milestones/corporate-history/",
    officialHistoryLabel: "Mercedes-Benz 公式サイト「Corporate History」",
    officialVideo: {
      videoId: "93asxT09WAA",
      title: "From the Benz Patent Motor Car to the S-Class: 140 years forward",
      channelName: "Mercedes-Benz 公式 (@MercedesBenz)",
      caption: "1886年の世界初の特許自動車から現代のSクラスまで、140年の技術進化を解説する公式映像"
    }
  },
  {
    id: "cocacola",
    name: "コカ・コーラ",
    englishName: "The Coca-Cola Company",
    region: "global",
    country: "アメリカ",
    originCity: "アメリカ・ジョージア州アトランタ",
    foundedYear: 1886,
    foundedLabel: "1886年",
    era: "meiji",
    category: "food",
    categoryLabel: "食品・飲料・健康",
    founder: "ジョン・S・ペンバートン",
    tagline: "1日9杯の薬局ソーダから、ボトリングとブランディングで地球規模の象徴へ",
    summary:
      "1886年5月、アトランタの薬剤師ジョン・ペンバートンが調合したシロップを炭酸水で割った飲み物が誕生。フランチャイズ・ボトリング方式、コンツアーボトル、広告文化で、世界200以上の国・地域で飲まれるブランドを築いた",
    originStory:
      "1886年5月8日、アトランタの薬剤師ジョン・ペンバートンが裏庭の真鍮釜で調合したシロップを、近所のジェイコブス薬局のソーダファウンテンへ持ち込んだ。1杯5セントで、初年度は1日平均わずか9杯。のちに権利を買った実業家エイサ・キャンドラーがクーポン券やノベルティで全米へ普及させた。1899年に瓶詰め（ボトリング）権をわずか1ドルで外部へ許諾した決断が、原液を供給し各地のボトラーが製造・配送する世界最強のフランチャイズ網を生んだ。",
    nameOrigin:
      "経理担当者フランク・ロビンソンが、原料のコカの葉とコーラナッツにちなみ「Cが2つ並べば広告映えする」と提案し、流麗なスペンサー書体のロゴとともに「Coca-Cola」と命名",
    keyInnovations: [
      {
        title: "ボトラー・フランチャイズシステム（1899年）",
        detail: "本社は極秘の原液製造とマーケティングに集中し、瓶詰め・流通は各地のボトラーが担う分業モデル。わずかな自社資本で世界中に工場網を広げた"
      },
      {
        title: "暗闇でも触ってわかる「コンツアーボトル」（1915年）",
        detail: "多数の類似品に対抗し、「暗闇で触っても、落ちて割れてもコカ・コーラとわかる瓶」を公募して独特な曲線ボトルが誕生"
      },
      {
        title: "ポップカルチャーを創ったブランド広告",
        detail: "1931年から広告に起用した赤い服のサンタクロース像や、1971年の「I'd Like to Buy the World a Coke」など、世界の視覚文化に影響を与えた"
      }
    ],
    timeline: [
      { year: 1886, label: "1886年", title: "アトランタのジェイコブス薬局で初販売", detail: "ジョン・ペンバートンが発明。フランク・ロビンソンが命名と筆記体ロゴを考案", milestone: true },
      { year: 1899, label: "1899年", title: "ボトリング権を1ドルで許諾（フランチャイズの起点）", detail: "テネシー州の2人の弁護士に瓶詰め販売権を付与し、全米のボトラー網が急拡大", milestone: true },
      { year: 1915, label: "1915年", title: "象徴的な「コンツアーボトル」誕生", detail: "ルート・グラス社がカカオ豆の鞘（さや）のイラストから着想を得て曲線瓶を設計" },
      { year: 1941, label: "1941年", title: "戦時中の海外ボトリング工場建設で世界普及", detail: "米兵にどこでも5セントで届ける方針で世界に64のボトリング工場を建設。戦後の国際展開の礎に" },
      { year: 1957, label: "1957年", title: "日本コカ・コーラ設立（日本での本格展開）", detail: "全国のボトラー社と自動販売機網で日本の清涼飲料市場を牽引" },
      { year: 1985, label: "1985年", title: "「ニュー・コーク」騒動とオリジナル復活", detail: "味を変えると全米から猛抗議が殺到し、79日で復活。ブランドと顧客の絆の強さを示す経営史の教材に", milestone: true }
    ],
    trivia:
      "1915年のコンツアーボトル開発時、設計者が図書館で「コーラナッツ」の絵を探して誤って「カカオ豆」の図版を参考にし、その偶然のミスから名デザインが生まれたと伝わる",
    keywords: ["ペンバートン", "アトランタ", "コンツアーボトル", "ボトラー", "1ドル契約", "アメリカ", "飲料"],
    accentColor: "#DC2626",
    motif: "beverage",
    officialHistoryUrl: "https://www.coca-colacompany.com/about-us/history/collecting-coca-cola-bottles",
    officialHistoryLabel: "The Coca-Cola Company 公式サイト「History」",
    officialVideo: {
      videoId: "DFWhHl3huvw",
      title: "Stories From World of Coca-Cola | The $1 Deal That Changed Everything",
      channelName: "World of Coca-Cola 公式 (@worldofcocacola)",
      caption: "コカ・コーラの世界展開の転換点となった1899年の「1ドルのボトリング契約」を解説する公式ミュージアム映像"
    }
  },
  {
    id: "ibm",
    name: "IBM",
    englishName: "International Business Machines Corporation",
    region: "global",
    country: "アメリカ",
    originCity: "アメリカ・ニューヨーク州",
    foundedYear: 1911,
    foundedLabel: "1911年",
    era: "prewar",
    category: "tech",
    categoryLabel: "IT・半導体・AI",
    founder: "チャールズ・R・フリント（礎：トーマス・J・ワトソン）",
    tagline: "パンチカード集計機からメインフレーム、アポロ計画、量子コンピュータまで、計算機の世紀を牽引",
    summary:
      "1911年に集計機・タイムレコーダー・秤の3社が合併して「CTR社」として発足し、1924年にIBMへ改称。System/360メインフレーム、IBM PC、バーコード、ATM、量子計算まで、1世紀以上ITの歴史を作り続けている",
    originStory:
      "IBMのルーツは、1890年の米国国勢調査を高速化したハーマン・ホレリスのパンチカード集計機。1911年、投資家チャールズ・フリントがホレリスの会社を含む3社を統合して「Computing-Tabulating-Recording Company（CTR）」を設立した。1914年にゼネラルマネージャーとなったトーマス・J・ワトソンが「THINK（考えよ）」の標語と徹底した顧客営業文化を浸透させ、1924年に「International Business Machines（IBM）」へ改称。戦後は息子ワトソンJr.が電子コンピュータに巨額投資を断行し、「ビッグ・ブルー」の時代を築いた。",
    nameOrigin:
      "「International Business Machines（国際事務機械）」の頭文字。1924年の改称時はまだ売上が限られていたが、世界のビジネスを支える企業になるという構想を社名に先取りした",
    keyInnovations: [
      {
        title: "汎用メインフレーム「System/360」（1964年）",
        detail: "下位機種から上位機種まで同じソフトウェアが動く「アーキテクチャ互換性」の概念を確立し、銀行・航空・アポロ月面着陸計画を支えた"
      },
      {
        title: "ハードディスク、磁気ストライプ、関係データベース、ATM",
        detail: "ハードディスク（RAMAC）、クレジットカードの磁気帯、SQLの基礎（関係データモデル）、バーコード仕様など、社会インフラに欠かせない技術を生んだ"
      },
      {
        title: "PCのオープンアーキテクチャとAI・量子計算",
        detail: "1981年のIBM PCがPC産業の標準となった。1997年のチェスAI「Deep Blue」から近年の商用量子コンピュータ開発まで、最前線を開拓し続ける"
      }
    ],
    timeline: [
      { year: 1911, label: "1911年", title: "CTR社としてニューヨーク州に設立", detail: "ホレリスのパンチカード集計機会社など3社が合併。1914年にトーマス・ワトソンが入社", milestone: true },
      { year: 1924, label: "1924年", title: "社名を「IBM」に変更", detail: "「THINK」をモットーに、統計・会計業務の機械化で世界展開を進める" },
      { year: 1964, label: "1964年", title: "「IBM System/360」発表", detail: "当時の年間売上を超える50億ドルを投じた開発が大成功し、コンピュータ時代の標準を築く", milestone: true },
      { year: 1981, label: "1981年", title: "「IBM PC（5150）」発売", detail: "外部部品とMS-DOSを採用したオープン設計で、パーソナルコンピュータ市場を爆発させる" },
      { year: 1993, label: "1993年", title: "ルイス・ガースナーCEO就任とサービス企業への大転換", detail: "巨額赤字による存続危機から、企業解体案を退けて統合ITサービス＆コンサルティング企業へV字回復", milestone: true },
      { year: 2019, label: "2019年", title: "Red Hat買収・ハイブリッドクラウド＆量子計算へ", detail: "オープンソース・エンタープライズAI・誤り耐性量子コンピュータ（IBM Quantum）の研究を牽引" }
    ],
    trivia:
      "1993年にIBMが巨額赤字に陥った際、外部から招かれたCEOルイス・ガースナーは再建記を『巨象も踊る（Who Says Elephants Can't Dance?）』として出版し、大企業変革の古典となった",
    keywords: ["ビッグブルー", "THINK", "System/360", "メインフレーム", "IBM PC", "Deep Blue", "量子コンピュータ"],
    accentColor: "#1D4ED8",
    motif: "circuit",
    officialHistoryUrl: "https://www.ibm.com/history",
    officialHistoryLabel: "IBM 公式サイト「IBM Heritage」",
    officialVideo: {
      videoId: "0_2lFgTkWwk",
      title: "Inside IBM's Quantum Lab: Building a Fault-Tolerant Quantum Computer",
      channelName: "IBM / IBM Research 公式 (@IBM)",
      caption: "1世紀以上計算機の歴史を切り拓いてきたIBMの最新・量子コンピュータ研究施設を紹介する公式映像"
    }
  },
  {
    id: "disney",
    name: "ウォルト・ディズニー",
    englishName: "The Walt Disney Company",
    region: "global",
    country: "アメリカ",
    originCity: "アメリカ・カリフォルニア州ロサンゼルス",
    foundedYear: 1923,
    foundedLabel: "1923年",
    era: "prewar",
    category: "electronics",
    categoryLabel: "電機・ゲーム・エンタメ",
    founder: "ウォルト・ディズニー＆ロイ・O・ディズニー",
    tagline: "兄と2人の小さなアニメ工房から、映画・テーマパーク・物語の世界帝国へ",
    summary:
      "1923年、21歳のウォルトと兄ロイがハリウッドで設立したアニメスタジオが始まり。ミッキーマウスの誕生、世界初の長編カラーアニメ『白雪姫』、1955年のディズニーランド開園で、エンターテインメントの定義を変えた",
    originStory:
      "カンザスシティの最初のアニメ会社を破産させた21歳のウォルト・ディズニーは、わずかな所持金とスーツケース1つで1923年にカリフォルニアへ向かい、兄ロイと「ディズニー・ブラザーズ・カートゥーン・スタジオ」を設立。1928年、人気キャラ『オズワルド』の権利を配給会社に奪われる危機に直面したが、帰りの列車で新キャラ「ミッキーマウス」を発案した。同年の世界初トーキー（音声同期）アニメ『蒸気船ウィリー』が大ヒット。著作権を自社で保有し、映画・グッズ・音楽・テーマパークを連動させる物語帝国が始まった。",
    nameOrigin:
      "創業者ウォルト・ディズニー（Walter Elias Disney）の氏名に由来。創業時の「ディズニー・ブラザーズ」から1926年に兄ロイの勧めもあり「ウォルト・ディズニー・スタジオ」へ改称し、1986年に現在の社名となった",
    keyInnovations: [
      {
        title: "音声同期アニメ『蒸気船ウィリー』（1928年）と長編『白雪姫』（1937年）",
        detail: "「アニメは短編の添え物」という常識を覆し、マルチプレーン・カメラなど新技術で芸術性と興行性を両立"
      },
      {
        title: "「テーマパーク」という概念の発明（1955年）",
        detail: "「遊園地は汚い」という当時の常識を破り、映画の世界を歩く「ディズニーランド」を建設。独自の「イマジニアリング」文化を生んだ"
      },
      {
        title: "ピクサー・マーベル・ルーカスフィルムとの物語エコシステム",
        detail: "自社スタジオの革新に加え、世界有数の物語ブランドを統合し、劇場・テーマパーク・クルーズ・配信（Disney+）を横断する体験を構築"
      }
    ],
    timeline: [
      { year: 1923, label: "1923年", title: "ウォルト＆ロイ兄弟がスタジオを設立", detail: "ロサンゼルスの小さなオフィスで「ディズニー・ブラザーズ・カートゥーン・スタジオ」を創業", milestone: true },
      { year: 1928, label: "1928年", title: "『蒸気船ウィリー』公開、ミッキーマウス誕生", detail: "音と映像が完全に同期する短編アニメが大ヒット", milestone: true },
      { year: 1937, label: "1937年", title: "世界初の長編カラーアニメ映画『白雪姫』公開", detail: "「ウォルトの道楽」と揶揄されながら歴史的大成功を収める" },
      { year: 1955, label: "1955年", title: "カリフォルニアに「ディズニーランド」開園", detail: "家族全員が物語に入り込める世界初の本格テーマパークが誕生", milestone: true },
      { year: 1983, label: "1983年", title: "米国外初の「東京ディズニーランド」開園", detail: "日本のオリエンタルランドとの提携で、アジア・欧州へパーク文化が広がる" },
      { year: 2023, label: "2023年", title: "創立100周年（Disney100）", detail: "100年の歴史に登場した543キャラクターが共演する記念短編『ワンス・アポン・ア・スタジオ』を公開" }
    ],
    trivia:
      "ウォルト・ディズニーは1957年、映画を中心にテーマパーク・出版・音楽・商品化・テレビが価値を高め合う「シナジー・マップ」を手書きで描いた。現代のIPビジネス戦略の教科書とされる",
    keywords: ["ウォルト・ディズニー", "ミッキーマウス", "蒸気船ウィリー", "白雪姫", "ディズニーランド", "アニメーション"],
    accentColor: "#1E3A8A",
    motif: "media",
    officialHistoryUrl: "https://thewaltdisneycompany.com/disney-era-growth/",
    officialHistoryLabel: "The Walt Disney Company 公式サイト「Era of Growth & Milestones」",
    officialVideo: {
      videoId: "xPMbYHf3PD8",
      title: "Once Upon A Studio | Booth to Screen (Disney100)",
      channelName: "Walt Disney Animation Studios 公式 (@disneyanimation)",
      caption: "創立100周年を記念して歴代543キャラクターが集結した短編『ワンス・アポン・ア・スタジオ』の舞台裏を描く公式映像"
    }
  },
  {
    id: "lego",
    name: "レゴ（LEGO）",
    englishName: "The LEGO Group",
    region: "global",
    country: "デンマーク",
    originCity: "デンマーク・ビルン",
    foundedYear: 1932,
    foundedLabel: "1932年",
    era: "prewar",
    category: "electronics",
    categoryLabel: "電機・ゲーム・エンタメ",
    founder: "オーレ・キアク・クリスチャンセン",
    tagline: "大恐慌期の木工玩具工房から、60年以上互換し続けるプラスチックブロックへ",
    summary:
      "1932年、デンマークの小さな町ビルンで家具職人オーレ・キアク・クリスチャンセンが木製玩具作りを始めたのが創業。1958年に特許を取得した「スタッド＆チューブ結合」のプラスチックブロックで、世界中の子どもの創造力を育てている",
    originStory:
      "世界恐慌で建築・家具の仕事が激減した1932年、デンマーク・ビルンの木工職人オーレ・キアク・クリスチャンセンは、余った木材で引き車のアヒルやヨーヨーなどの木製玩具を作り始めた。工房は3度の火災に遭いながら「Only the best is good enough（最高のものだけが十分に良い）」の信念で再建。1947年にデンマークでいち早くプラスチック射出成形機を導入し、息子ゴッドフレッドと1958年に、裏側の筒（チューブ）と表の突起（スタッド）が摩擦力で噛み合う現在のレゴブロック構造を完成させた。",
    nameOrigin:
      "デンマーク語で「よく遊べ」を意味する「LEg GOdt（レグ・ゴット）」の頭文字を組み合わせた造語。創業数年後、ラテン語で「私は組み立てる・集める」の意味もあると判明した",
    keyInnovations: [
      {
        title: "60年以上変わらぬ互換性「スタッド＆チューブ構造」（1958年）",
        detail: "1958年製のレゴブロックと今日のブロックは、ミクロン単位の金型精度で今でも完璧に組み合わさる"
      },
      {
        title: "「システム・イン・プレイ」の哲学",
        detail: "単体の玩具でなく、全セットが共通規格でつながり無限に世界を拡張できる「遊びのシステム」という概念を発明"
      },
      {
        title: "倒産危機からの奇跡のV字回復（2004年〜）",
        detail: "デジタルゲームの台頭と過度な多角化で2003年に存続危機に陥ったが、中核の「ブロック遊び」とファン共創（LEGO Ideas）・IPコラボに回帰し、世界一の玩具メーカーへ復活"
      }
    ],
    timeline: [
      { year: 1932, label: "1932年", title: "デンマーク・ビルンで木製玩具の製作開始", detail: "オーレ・キアク・クリスチャンセンが創業。1934年に「LEGO」の名を採用", milestone: true },
      { year: 1949, label: "1949年", title: "プラスチック製ブロックの原型を発売", detail: "射出成形機を導入し、木製玩具からプラスチックブロックへ大転換を開始" },
      { year: 1958, label: "1958年", title: "現行レゴブロックの結合構造を特許出願", detail: "1月28日に出願。どの角度でも固定できる構造が完成し、世界的ヒットへ", milestone: true },
      { year: 1968, label: "1968年", title: "本社ビルンに初の「レゴランド」開園", detail: "初年度だけで60万人以上が訪れ、ブランド体験の拠点となる" },
      { year: 1978, label: "1978年", title: "「ミニフィギュア」誕生", detail: "黄色い笑顔と可動手足を持つミニフィグが登場し、物語づくりの幅が広がる" },
      { year: 2022, label: "2022年", title: "創業90周年・サステナブル素材への挑戦", detail: "一族経営を守りながら、植物由来プラスチックなど次世代ブロックの開発を推進", milestone: true }
    ],
    trivia:
      "同じ形の2×4のレゴブロック6個の組み合わせ方は9億1,510万3,765通り（デンマークの数学者が証明）",
    keywords: ["レグ・ゴット", "デンマーク", "ビルン", "木製アヒル", "ミニフィグ", "システムインプレイ", "玩具"],
    accentColor: "#CA8A04",
    motif: "craft",
    officialHistoryUrl: "https://www.lego.com/en-us/history",
    officialHistoryLabel: "LEGO 公式サイト「LEGO® History」",
    officialVideo: {
      videoId: "wqw9iBHH3v0",
      title: "Celebrating 90 Years of Play | LEGO® 90th Anniversary",
      channelName: "LEGO 公式 (@LEGO)",
      caption: "1932年の創業から90年、世代を超えて遊びと創造力を育んできたレゴの90周年記念公式映像"
    }
  },
  {
    id: "samsung",
    name: "サムスン電子",
    englishName: "Samsung Electronics Co., Ltd.",
    region: "global",
    country: "韓国",
    originCity: "韓国・大邱（サムスン商会）／水原",
    foundedYear: 1938,
    foundedLabel: "1938年三星商会（1969年電子設立）",
    era: "prewar",
    category: "tech",
    categoryLabel: "IT・半導体・AI",
    founder: "李秉喆（イ・ビョンチョル）",
    tagline: "干魚・麺の貿易商から、半導体メモリとスマホの世界的テック巨人へ",
    summary:
      "1938年に李秉喆が大邱で興した農産物貿易商「三星商会」がルーツ。1969年にサムスン電子を設立し、1980年代の半導体投資と1993年の「新経営宣言」による品質革命で、DRAM・有機EL・Galaxyスマホの世界的リーダーとなった",
    originStory:
      "1938年、李秉喆（イ・ビョンチョル）は現在の韓国・大邱で従業員約40名の「三星商会」を設立し、干魚・果物・自社製麺の輸出入から始めた。製糖・毛織物で韓国有数の企業グループとなった後、1969年に電子分野へ参入してサムスン電子を設立し、白黒テレビの製造からスタート。最大の転機は、1983年の「東京宣言」による半導体（DRAM）への巨額投資と、二代目・李健熙会長が1993年に掲げた「妻と子以外はすべて変えろ」の新経営宣言だった。徹底した品質改革で、安売りメーカーから世界最先端のテクノロジー企業へ変貌した。",
    nameOrigin:
      "漢字で「三星」。「三」は韓国で大きく豊かで強い数を表し、「星」は夜空で永遠に輝く姿の象徴。「大きく力強く、永遠に輝く企業に」という創業者・李秉喆の願いが込められている",
    keyInnovations: [
      {
        title: "DRAM半導体メモリでの世界首位奪取（1992年〜）",
        detail: "日米勢が圧倒的だった半導体市場に逆張りで巨額設備投資を続け、1992年に世界初の64M DRAMを開発。以降メモリ半導体で長年世界トップを維持"
      },
      {
        title: "「新経営宣言」（1993年）とデザイン・品質革命",
        detail: "不良品の携帯電話15万台を社員の前で焼却した「アニコール火刑式」を象徴に、量から質へ舵を切った"
      },
      {
        title: "Galaxyスマートフォンとディスプレイ技術の垂直統合",
        detail: "自社製の有機ELディスプレイ・メモリ・カメラセンサーを強みに、大画面スマホや折りたたみスマホ（Galaxy Z）の新ジャンルを開拓"
      }
    ],
    timeline: [
      { year: 1938, label: "1938年", title: "李秉喆が大邱で「三星商会」を創業", detail: "食品・農産物の貿易商として、サムスングループの歴史が始まる", milestone: true },
      { year: 1969, label: "1969年", title: "サムスン電子工業を設立", detail: "白黒テレビの生産から電機産業へ本格参入。" },
      { year: 1983, label: "1983年", title: "「東京宣言」でDRAM半導体事業へ本格進出", detail: "64K DRAMの独自開発に成功し、半導体大国の基盤を築く", milestone: true },
      { year: 1993, label: "1993年", title: "李健熙会長「フランクフルト新経営宣言」", detail: "「妻と子以外はすべて変えろ」と、品質最優先・グローバル化へ大転換" },
      { year: 2006, label: "2006年", title: "テレビ世界シェア首位を獲得", detail: "液晶・LEDテレビのデザインと技術で世界トップブランドへ" },
      { year: 2010, label: "2010年", title: "「Galaxy S」発売、世界トップクラスのスマホメーカーへ", detail: "Android陣営の旗手として躍進。近年はAIスマホ・最先端ファウンドリに注力", milestone: true }
    ],
    trivia:
      "サムスンは電子機器だけでなく、ドバイの「ブルジュ・ハリファ」建設をサムスン物産が主導したように、重工・建設・バイオまで手掛ける複合企業群（財閥）に発展した",
    keywords: ["李秉喆", "三星", "半導体", "DRAM", "Galaxy", "新経営宣言", "韓国"],
    accentColor: "#1428A0",
    motif: "circuit",
    officialHistoryUrl: "https://www.samsung.com/us/about-us/leadership-and-mission/heritage/",
    officialHistoryLabel: "Samsung 公式サイト「Brand Heritage」",
    officialVideo: {
      videoId: "wVI33LWFVqE",
      title: "Innovation for All | Brand Story | Samsung",
      channelName: "Samsung 公式 (@Samsung)",
      caption: "すべての人のためのイノベーションを掲げて進化するサムスンのブランドストーリー公式映像"
    }
  },
  {
    id: "ikea",
    name: "イケア（IKEA）",
    englishName: "IKEA",
    region: "global",
    country: "スウェーデン",
    originCity: "スウェーデン・スモーランド地方",
    foundedYear: 1943,
    foundedLabel: "1943年",
    era: "prewar",
    category: "lifestyle",
    categoryLabel: "ファッション・小売・物流",
    founder: "イングヴァル・カンプラード",
    tagline: "17歳の雑貨通販から「フラットパック家具」で世界の住まいを民主化",
    summary:
      "1943年、スウェーデンの農村で17歳のイングヴァル・カンプラードが万年筆や靴下の通信販売として創業。1950年代に「脚を外して平らな箱で運ぶ」フラットパック家具と組み立て式を発明し、デザイン家具を誰もが買えるものに変えた",
    originStory:
      "スウェーデン南部スモーランド地方の貧しい農村で育ったイングヴァル・カンプラードは、5歳でマッチを安く仕入れて近所に売るなど早くから商才を発揮。17歳の1943年、成績優秀の褒美に父からもらった金を元手に雑貨通販会社「IKEA」を設立した。1948年に地元職人の家具を扱い始めると、安さとデザインで好評に。競合家具メーカーのボイコットに遭うと、ポーランドなど海外工場と直接契約して大幅にコストを下げた。1956年、社員がテーブルの脚を外して車に積んだ発想から、代名詞「フラットパック（平積み梱包）」が生まれた。",
    nameOrigin:
      "創業者イングヴァル・カンプラード（Ingvar Kamprad）のイニシャル「I・K」に、育った農場「エルムタリッド（Elmtaryd）」の「E」と最寄りの村「アグナリッド（Agunnaryd）」の「A」を組み合わせた頭字語",
    keyInnovations: [
      {
        title: "フラットパック＆セルフ組み立て方式（1956年）",
        detail: "家具を平らに梱包して輸送時の「空気を運ぶムダ」と破損を大幅に減らし、顧客が持ち帰り組み立てることで低価格を実現"
      },
      {
        title: "「デモクラティック・デザイン」の5原則",
        detail: "「形・機能・品質・サステナビリティ・低価格」の5つを同時に満たす設計思想で、BILLY本棚などの名作を生んだ"
      },
      {
        title: "ショールーム＋倉庫＋レストランの体験型大型店舗",
        detail: "1958年にエルムフルトに第1号店を開店。実際の部屋を再現した展示と、空腹で買い物を中断させない北欧レストランを併設"
      }
    ],
    timeline: [
      { year: 1943, label: "1943年", title: "17歳のイングヴァル・カンプラードがIKEA創業", detail: "万年筆・財布・額縁・ナイロン靴下などの雑貨通販からスタート", milestone: true },
      { year: 1951, label: "1951年", title: "初の「IKEAカタログ」を発行", detail: "家具通販に特化。最盛期には聖書に次ぐ発行部数と言われた世界的カタログに成長" },
      { year: 1956, label: "1956年", title: "「フラットパック」家具が誕生", detail: "リーフ型テーブル「LÖVET」の脚を外して車に載せた発想から、現在のIKEAモデルが確立", milestone: true },
      { year: 1958, label: "1958年", title: "スウェーデン・エルムフルトに第1号店を開店", detail: "現在はIKEAミュージアムとなっている歴史的な1号店がオープン" },
      { year: 1979, label: "1979年", title: "名作本棚「BILLY」発売", detail: "世界で数秒に1台売れると言われるロングセラーに。1980年代に欧米・アジアへ拡大" },
      { year: 2016, label: "2016年", title: "1号店跡地に「IKEA Museum」開館", detail: "2023年に創業80周年。循環型家具・再エネ100%へ向けた改革を推進", milestone: true }
    ],
    trivia:
      "IKEAの商品名にスウェーデンの地名や人名が使われるのは、創業者カンプラードがディスレクシア（読字障害）で、数字の品番より言葉や地名の方が覚えやすかったのがきっかけと言われる",
    keywords: ["イングヴァル・カンプラード", "スウェーデン", "フラットパック", "BILLY", "家具", "北欧デザイン"],
    accentColor: "#0058A3",
    motif: "furniture",
    officialHistoryUrl: "https://ikeamuseum.com/en/",
    officialHistoryLabel: "IKEA Museum 公式サイト",
    officialVideo: {
      videoId: "l4z1g-CyKT4",
      title: "Celebrating 80 Years of IKEA",
      channelName: "IKEA 公式 (@ikeaindia)",
      caption: "創業80周年を記念し、暮らしのデザインとアイコニックな家具の歴史を振り返るIKEA公式映像"
    }
  },
  {
    id: "nike",
    name: "ナイキ（Nike）",
    englishName: "NIKE, Inc.",
    region: "global",
    country: "アメリカ",
    originCity: "アメリカ・オレゴン州",
    foundedYear: 1964,
    foundedLabel: "1964年",
    era: "postwar",
    category: "lifestyle",
    categoryLabel: "ファッション・小売・物流",
    founder: "フィル・ナイト＆ビル・バウワーマン",
    tagline: "日本製ランニングシューズの輸入から始まり、「ワッフルソール」とAirで世界を駆ける",
    summary:
      "1964年、オレゴン大学の陸上選手フィル・ナイトと名コーチのビル・バウワーマンが、日本のオニツカタイガー（現・アシックス）の輸入代理店「ブルーリボンスポーツ」として創業。自社ブランド「Nike」とスウッシュロゴ、エア・ジョーダンでスポーツ文化を再定義した",
    originStory:
      "スタンフォード大学MBA在学中、フィル・ナイトは「ドイツ製シューズが独占する米国市場に、安くて高品質な日本製ランニングシューズを輸入すれば勝てる」という論文を書いた。1962年に神戸の鬼塚株式会社（現・アシックス）へ飛び込み交渉して米国販売権を獲得し、1964年に恩師の陸上コーチ、ビル・バウワーマンと500ドルずつ出資して「ブルーリボンスポーツ」を創業。車のトランクからシューズを手売りする日々を経て、1971年に自社ブランド「ナイキ」を立ち上げた。バウワーマンが妻のワッフル焼き器にゴムを流し込んで発明した「ワッフルソール」が飛躍の起爆剤となった。",
    nameOrigin:
      "ギリシャ神話の勝利の女神「ニーケー（Nike）」に由来。1971年、社員ジェフ・ジョンソンの夢に女神が現れたことから採用された。「スウッシュ（Swoosh）」ロゴは女神の翼とスピードを表し、女子大生キャロリン・デビッドソンがわずか35ドルでデザインした（のちに株式と指輪が贈られた）",
    keyInnovations: [
      {
        title: "ワッフルソール（1971年）とNike Airテクノロジー（1979年）",
        detail: "台所のワッフルメーカーから生まれた高グリップのソールや、元NASA技術者の着想によるエアバッグ緩衝構造がランニング界を席巻"
      },
      {
        title: "「Air Jordan」（1984年）によるスニーカーカルチャーの創出",
        detail: "新人時代のマイケル・ジョーダンとの大胆な契約で、競技用シューズをストリートファッションと文化の象徴へ昇華"
      },
      {
        title: "「Just Do It.」（1988年）とアスリート中心主義",
        detail: "「体があれば誰もがアスリートだ」というバウワーマンの理念のもと、スポーツの枠を超えた世界的ブランドストーリーを確立"
      }
    ],
    timeline: [
      { year: 1964, label: "1964年", title: "「ブルーリボンスポーツ」創業", detail: "フィル・ナイトとビル・バウワーマンが計1,000ドルで設立し、日本製シューズの輸入販売を開始", milestone: true },
      { year: 1971, label: "1971年", title: "「Nike」ブランド＆スウッシュロゴ誕生", detail: "自社生産へ舵を切り、ワッフルソール採用のシューズが陸上界で注目される", milestone: true },
      { year: 1979, label: "1979年", title: "初のエア搭載シューズ「テイルウィンド」発売", detail: "1987年にエアを可視化した「エアマックス1」が登場し大ブームに" },
      { year: 1984, label: "1984年", title: "マイケル・ジョーダンと契約、「Air Jordan」誕生", detail: "スポーツマーケティングの歴史を塗り替える世界的シリーズへ発展", milestone: true },
      { year: 1988, label: "1988年", title: "スローガン「Just Do It.」キャンペーン開始", detail: "年齢や競技を問わず人々の挑戦心を刺激する象徴的メッセージが定着。" },
      { year: 2017, label: "2017年", title: "厚底カーボンシューズ「ヴェイパーフライ」発表", detail: "マラソン界の世界記録を次々と更新し、ランニング工学に再び革命を起こす。" }
    ],
    trivia:
      "ナイキのスウッシュを1971年に35ドルで描いたキャロリン・デビッドソンは、1983年にフィル・ナイトから感謝の証としてダイヤ入りスウッシュ指輪とナイキ株500株（分割後は莫大な価値）を贈られた",
    keywords: ["フィル・ナイト", "ビル・バウワーマン", "スウッシュ", "ワッフルソール", "エアジョーダン", "Just Do It"],
    accentColor: "#111827",
    motif: "sport",
    officialHistoryUrl: "https://about.nike.com/en/topics/history",
    officialHistoryLabel: "NIKE 公式サイト「History」",
    officialVideo: {
      videoId: "4IYVdpFt1pA",
      title: "Nike CruzrOne with Tinker Hatfield & Phil Knight",
      channelName: "Nike 公式 (@nike)",
      caption: "共同創業者フィル・ナイトと伝説のシューズデザイナー、ティンカー・ハットフィールドが革新の哲学を語るNike公式映像"
    }
  },
  {
    id: "microsoft",
    name: "マイクロソフト（Microsoft）",
    englishName: "Microsoft Corporation",
    region: "global",
    country: "アメリカ",
    originCity: "アメリカ・ニューメキシコ州アルバカーキ",
    foundedYear: 1975,
    foundedLabel: "1975年",
    era: "digital",
    category: "tech",
    categoryLabel: "IT・半導体・AI",
    founder: "ビル・ゲイツ＆ポール・アレン",
    tagline: "「すべての机と家庭にPCを」からWindows・クラウド・AIの50年史",
    summary:
      "1975年、19歳のビル・ゲイツと22歳のポール・アレンが、世界初の個人向けコンピュータ「Altair 8800」用BASIC言語を開発して創業。MS-DOS・Windows・OfficeでPC時代を築き、近年はAzureクラウドとAI（Copilot）で再躍進",
    originStory:
      "1975年1月、雑誌『ポピュラー・エレクトロニクス』の表紙を飾った組立式マイクロコンピュータ「Altair 8800」を見たポール・アレンとハーバード大学生ビル・ゲイツは、「ソフトウェア革命の幕が開いた」と直感。コードが1行もない段階でメーカーに「動くBASICがある」と電話し、数週間の徹夜でAltair BASICを書き上げた。1980年にはIBMから初代IBM PC用OS（MS-DOS）の開発を受注。IBM以外にもOSをライセンスできる契約を勝ち取ったことが、PC互換機市場の拡大とマイクロソフトの世界制覇につながった。",
    nameOrigin:
      "「Microcomputer」と「Software」を組み合わせた造語「Micro-Soft」をポール・アレンが考案。のちにハイフンが取れて「Microsoft」となった",
    keyInnovations: [
      {
        title: "ハードとソフトの分離＆OSプラットフォーム戦略",
        detail: "特定メーカーに縛られないOSライセンスモデルで、MS-DOSとWindowsが世界のPCの共通基盤となった"
      },
      {
        title: "Windows 95（1995年）とMicrosoft Office",
        detail: "直感的なGUIとインターネット時代への扉を開いたWindows 95と、Word・Excel・PowerPointが世界の働き方を標準化"
      },
      {
        title: "サティア・ナデラCEOによるクラウド（Azure）＆AIシフト",
        detail: "2014年就任のナデラCEOが「Windows中心主義」から「クラウド・オープンソース・AI」へ転換。GitHub買収やOpenAI提携で再び世界の頂点へ返り咲いた"
      }
    ],
    timeline: [
      { year: 1975, label: "1975年", title: "ニューメキシコ州でマイクロソフト創業", detail: "ビル・ゲイツとポール・アレンがAltair 8800向けBASICを開発して起業", milestone: true },
      { year: 1981, label: "1981年", title: "IBM PC向けOS「MS-DOS」を出荷", detail: "PC産業の標準OSとなり、1986年に株式上場。" },
      { year: 1985, label: "1985年", title: "初代「Windows 1.0」発売", detail: "1990年のWindows 3.0とOfficeスイートでビジネスPCの覇権を確立" },
      { year: 1995, label: "1995年", title: "「Windows 95」発売で世界的社会現象に", detail: "深夜販売に長蛇の列ができ、一般家庭へのPCとインターネット普及を決定づけた", milestone: true },
      { year: 2010, label: "2010年", title: "クラウドプラットフォーム「Azure」正式提供開始", detail: "2014年のサティア・ナデラCEO就任以降、クラウド・サブスク（Microsoft 365）へ本格移行" },
      { year: 2025, label: "2025年", title: "創立50周年・AI（Copilot）時代の基盤へ", detail: "生成AIをOS・Office・クラウド・開発ツール（GitHub）のすべてに統合", milestone: true }
    ],
    trivia:
      "1975年のAltair BASIC制作時、ゲイツとアレンは実機のAltair 8800を1台も持っていなかった。大学の大型コンピュータ上でCPUエミュレータを自作して開発し、現地デモで一発動作させたという伝説が残る",
    keywords: ["ビル・ゲイツ", "ポール・アレン", "Windows", "MS-DOS", "Office", "Azure", "Copilot"],
    accentColor: "#0067B8",
    motif: "software",
    officialHistoryUrl: "https://news.microsoft.com/facts-about-microsoft/",
    officialHistoryLabel: "Microsoft 公式サイト「Facts About Microsoft」",
    officialVideo: {
      videoId: "1aXrgLlqdbg",
      title: "50 Years of Microsoft | Our future is you",
      channelName: "Microsoft 公式 (@Microsoft)",
      caption: "1975年の創業から50年間のイノベーションと未来像を振り返るMicrosoft 50周年公式映像"
    }
  },
  {
    id: "apple",
    name: "アップル（Apple）",
    englishName: "Apple Inc.",
    region: "global",
    country: "アメリカ",
    originCity: "アメリカ・カリフォルニア州ロスアルトス",
    foundedYear: 1976,
    foundedLabel: "1976年",
    era: "digital",
    category: "tech",
    categoryLabel: "IT・半導体・AI",
    founder: "スティーブ・ジョブズ、スティーブ・ウォズニアック、ロナルド・ウェイン",
    tagline: "シリコンバレーのガレージからMac・iPod・iPhoneで、人類とテクノロジーの関係を再定義",
    summary:
      "1976年4月1日、スティーブ・ジョブズと天才技術者スティーブ・ウォズニアックらが創業。Apple IIとMacintoshでPCを個人の創造ツールに変え、ジョブズ復帰後のiPod・iPhone・Apple Siliconで世界最大の企業価値を築いた",
    originStory:
      "1976年、愛好家クラブ「ホームブリュー・コンピュータ・クラブ」でウォズニアックが自作した回路基板を見たジョブズは、商品として売ることを提案。ジョブズのフォルクスワーゲンとウォズニアックの関数電卓を売って資金を作り、「Apple Computer」を設立した。翌1977年の「Apple II」が成功し、1984年にはGUIとマウスを備えた「Macintosh」を発表。1985年に追放されたジョブズは、1997年に倒産寸前の同社へ復帰し、「Think Different」を掲げてiMac、iPod、2007年のiPhoneで現代のデジタル社会を形づくった。",
    nameOrigin:
      "スティーブ・ジョブズが果樹園（リンゴ農園）から帰った直後に提案した名前。「楽しくて威圧感がなく、電話帳で当時の大手Atariより前に載る」ことも決め手になったと語られる",
    keyInnovations: [
      {
        title: "Macintosh（1984年）によるGUIとデスクトップ出版革命",
        detail: "専門家のコマンド操作だったコンピュータにアイコン・マウス・美しいフォントをもたらし、クリエイター文化を開花させた"
      },
      {
        title: "iPhone（2007年）とApp Storeエコシステム",
        detail: "マルチタッチ画面・インターネット・音楽プレーヤーを融合したスマートフォンを確立し、世界のアプリ経済圏を生んだ"
      },
      {
        title: "ハード・OS・自社半導体（Apple Silicon）の垂直統合",
        detail: "iPhone向けAシリーズからMac向けMシリーズまで自社設計チップへ移行し、電力効率と体験の一貫性を高めた"
      }
    ],
    timeline: [
      { year: 1976, label: "1976年", title: "「Apple Computer」設立、Apple I発売", detail: "ジョブズ、ウォズニアック、ウェインの3名で創業。翌1977年のApple IIが歴史的ヒット", milestone: true },
      { year: 1984, label: "1984年", title: "初代「Macintosh」発表", detail: "リドリー・スコット監督の伝説的CM『1984』とともに登場し、GUI時代を告げる", milestone: true },
      { year: 1997, label: "1997年", title: "スティーブ・ジョブズ復帰＆「Think Different」", detail: "NeXT買収でジョブズが帰還。製品群を絞り込み、翌1998年にカラフルなiMacを発表" },
      { year: 2001, label: "2001年", title: "「iPod」とApple Store 1号店を展開", detail: "「ポケットに1,000曲を」で音楽産業をデジタル化。2003年にiTunes Store開始" },
      { year: 2007, label: "2007年", title: "初代「iPhone」発表（社名をApple Inc.へ）", detail: "「電話を再発明する」のプレゼンとともに登場し、コミュニケーションの様式を一変", milestone: true },
      { year: 2020, label: "2020年", title: "自社開発チップ「Apple Silicon（M1）」へ移行", detail: "ティム・クックCEOのもとでApple Watch・AirPods・Vision Proへ製品群を拡張" }
    ],
    trivia:
      "3人目の共同創業者ロナルド・ウェインは、創業12日後に「借金のリスクが怖い」として保有していたアップル株10%をわずか800ドルで手放した。持ち続けていれば現在は数千億ドル規模になっていた計算",
    keywords: ["スティーブ・ジョブズ", "ウォズニアック", "Macintosh", "iPod", "iPhone", "Think Different", "シリコンバレー"],
    accentColor: "#1F2937",
    motif: "device",
    officialHistoryUrl: "https://www.apple.com/",
    officialHistoryLabel: "Apple 公式サイト",
    officialVideo: {
      videoId: "eYJcUtVIB_g",
      title: "Apple Vision Pro: The Making of Submerged, an Immersive Film",
      channelName: "Apple 公式 (@Apple)",
      caption: "空間コンピュータ時代へ挑むAppleの最新クリエイティブ＆テクノロジーの舞台裏を紹介する公式映像"
    }
  },
  {
    id: "tsmc",
    name: "TSMC（台湾積体電路製造）",
    englishName: "Taiwan Semiconductor Manufacturing Company",
    region: "global",
    country: "台湾",
    originCity: "台湾・新竹市",
    foundedYear: 1987,
    foundedLabel: "1987年",
    era: "digital",
    category: "tech",
    categoryLabel: "IT・半導体・AI",
    founder: "張忠謀（モリス・チャン）",
    tagline: "「製造専業ファウンドリ」を発明し、世界のスマホとAIの心臓部を担う半導体王者",
    summary:
      "1987年、55歳のモリス・チャンが台湾政府とフィリップスの支援を受け、「設計を持たず製造に徹する」世界初の専業ファウンドリとして創業。顧客と競合しない信頼モデルで、Apple・NVIDIA・AMDらの最先端チップを一手に製造",
    originStory:
      "米テキサス・インスツルメンツ（TI）で25年間幹部を務めたモリス・チャンは、54歳で台湾政府に招かれ工業技術研究院の院長に就任。当時の半導体企業は設計から巨額の工場建設まで自社で行う垂直統合型（IDM）が常識だった。チャンは「工場を持たない設計専業（ファブレス）企業が増えれば、製造だけを受託する会社に莫大な需要が生まれる」と見抜き、1987年にTSMCを創業。自社ブランド製品を一切作らず「顧客の成功こそ自社の成功」と誓う事業モデルは、NVIDIAやQualcomm、Apple Siliconの台頭を可能にし、IT産業の構造を水平分業へ書き換えた。",
    nameOrigin:
      "「Taiwan Semiconductor Manufacturing Company（台湾積体電路製造股份有限公司）」の頭文字。台湾では経済と安全保障を支える存在として「護国神山（国を護る聖なる山）」とも呼ばれる",
    keyInnovations: [
      {
        title: "世界初の専業ファウンドリモデルの発明（1987年）",
        detail: "「顧客と絶対に競争しない」原則で、世界のチップ設計会社が最先端設計を安心して託せる信頼基盤を築いた"
      },
      {
        title: "「オープン・イノベーション・プラットフォーム（OIP）」",
        detail: "EDAツール・IP・設計ライブラリをパートナーと共有し、最先端の微細化プロセスへの移行コストと期間を大幅に短縮"
      },
      {
        title: "最先端微細化（3nm / 2nm）と先端パッケージング（CoWoS）",
        detail: "EUV露光装置を駆使したナノメートル級製造とチップレット集積技術で、最先端のAI・スマホ半導体の圧倒的シェアを握る"
      }
    ],
    timeline: [
      { year: 1987, label: "1987年", title: "台湾・新竹サイエンスパークにTSMC設立", detail: "モリス・チャンが世界初の半導体製造専業ファウンドリを創業", milestone: true },
      { year: 1994, label: "1994年", title: "台湾証券取引所に上場（1997年NYSE上場）", detail: "ファブレス半導体企業の急成長を追い風に、急拡大期へ突入" },
      { year: 2003, label: "2003年", title: "液浸露光技術の突破（林本堅の革新）", detail: "レンズとウェハーの間を水で満たす液浸リソグラフィ技術を実用化し、微細化競争でライバルを引き離す", milestone: true },
      { year: 2014, label: "2014年", title: "AppleのiPhone向けA8チップの量産を受注", detail: "最先端モバイルチップの独占的パートナーへ駆け上がる" },
      { year: 2020, label: "2020年", title: "5nm量産開始・海外拠点（米国・日本・欧州）展開へ", detail: "地政学リスクと世界需要に応え、熊本（JASM）やアリゾナに新工場を建設", milestone: true },
      { year: 2024, label: "2024年", title: "熊本第1工場（JASM）開所＆AI半導体需要の急拡大", detail: "世界のAIデータセンターを支える最先端チップと先端パッケージングの中枢を担う" }
    ],
    trivia:
      "創業者モリス・チャンがTSMCを起業したのは55歳のとき。「人生で最も大きな挑戦は50代後半から始まった」という事実は、起業家に勇気を与えるエピソードとして知られる",
    keywords: ["モリス・チャン", "張忠謀", "ファウンドリ", "半導体", "台湾", "新竹", "JASM", "熊本"],
    accentColor: "#B91C1C",
    motif: "chip",
    officialHistoryUrl: "https://www.tsmc.com/english",
    officialHistoryLabel: "TSMC 公式サイト",
    officialVideo: {
      videoId: "Xxp7UxMo07E",
      title: "An Innovative and World-Changing Business Model",
      channelName: "台積創新館 TSMC Museum of Innovation 公式",
      caption: "モリス・チャンが創案した専業ファウンドリモデルが半導体産業をどう変えたかを紹介するTSMC公式ミュージアム映像"
    }
  },
  {
    id: "nvidia",
    name: "NVIDIA（エヌビディア）",
    englishName: "NVIDIA Corporation",
    region: "global",
    country: "アメリカ",
    originCity: "アメリカ・カリフォルニア州サンノゼ",
    foundedYear: 1993,
    foundedLabel: "1993年",
    era: "digital",
    category: "tech",
    categoryLabel: "IT・半導体・AI",
    founder: "ジェンスン・フアン、クリス・マラコウスキー、カーティス・プリエム",
    tagline: "ファミレス「デニーズ」での起業から、3Dゲーム用GPUをAI文明のエンジンへ",
    summary:
      "1993年、シリコンバレーのデニーズで3人のエンジニアが3Dグラフィックス半導体会社を構想して創業。1999年に世界初の「GPU」GeForce 256を発表し、2006年の並列計算基盤「CUDA」への長期投資が実って生成AI時代の覇者となった",
    originStory:
      "1993年、ジェンスン・フアンら3人の半導体エンジニアは、フアンがかつて皿洗いをしたサンノゼのファミレス「デニーズ」のブース席で事業計画を練り、約4万ドルでNVIDIAを創業した。初製品NV1は商業的に失敗し、1996年には残り資金が30日分という倒産寸前に。救ったのは、セガの入交昭一郎氏による500万ドルの出資だった。RIVA 128と1999年の「GeForce 256」で成功した後、ゲーム用チップの並列処理能力を科学計算やAIへ開放する「CUDA」に10年以上投資し続け、ディープラーニング爆発の扉を開いた。",
    nameOrigin:
      "創業当初に仮のファイル名として付けた「NV（Next Version）」から連想し、ラテン語で「羨望」を意味する「invidia」をもじって「NVIDIA」と命名",
    keyInnovations: [
      {
        title: "世界初の「GPU」GeForce 256（1999年）",
        detail: "CPUから3D描画計算を解放する専用プロセッサ「GPU（Graphics Processing Unit）」という言葉と市場を定義"
      },
      {
        title: "汎用GPU並列計算プラットフォーム「CUDA」（2006年）",
        detail: "短期的な利益を圧迫するとウォール街に批判されながらも全GPUにCUDAを搭載し続けた先見性が、2012年のAlexNet以降のAI革命を決定づけた"
      },
      {
        title: "チップ単体から「AIファクトリー」フルスタック基盤へ",
        detail: "Hopper・Blackwell・Rubin世代のチップに加え、高速ネットワーク（NVLink / InfiniBand）とソフトウェア群を一体で提供するAIインフラを構築"
      }
    ],
    timeline: [
      { year: 1993, label: "1993年", title: "サンノゼの「デニーズ」での議論を経て創業", detail: "ジェンスン・フアンら3人が3Dグラフィックスの可能性に賭けて起業", milestone: true },
      { year: 1997, label: "1997年", title: "倒産寸前からの起死回生「RIVA 128」大ヒット", detail: "セガの支援で危機を脱し、Direct3D対応チップが4カ月で100万個売れる大成功" },
      { year: 1999, label: "1999年", title: "世界初のGPU「GeForce 256」発表・NASDAQ上場", detail: "PCゲーミングとリアルタイム3Dグラフィックスの時代を牽引", milestone: true },
      { year: 2006, label: "2006年", title: "並列計算アーキテクチャ「CUDA」発表", detail: "GPUをグラフィックス以外の科学計算・機械学習に使えるようにした歴史的決断", milestone: true },
      { year: 2012, label: "2012年", title: "画像認識AI「AlexNet」がNVIDIA GPUで圧勝", detail: "ディープラーニングの時代が幕を開け、フアンCEOが全社をAIコンピューティングへ集中" },
      { year: 2024, label: "2024年", title: "生成AIブームで時価総額世界首位クラスへ躍進", detail: "データセンター向けAIチップとロボティクス・フィジカルAI基盤で新時代をリード" }
    ],
    trivia:
      "創業の地サンノゼのデニーズ店舗には、NVIDIA創業30周年を記念して「ここで1兆ドル（当時）企業が生まれた」と刻まれたプレートが、3人が座ったブース席に掲げられている",
    keywords: ["ジェンスン・フアン", "GPU", "GeForce", "CUDA", "AI", "デニーズ", "半導体"],
    accentColor: "#4D7C0F",
    motif: "chip",
    officialHistoryUrl: "https://www.nvidia.com/en-us/about-nvidia/corporate-timeline/",
    officialHistoryLabel: "NVIDIA 公式サイト「Our History Timeline」",
    officialVideo: {
      videoId: "sxHFDKwJGGo",
      title: "I AM AI | NVIDIA GTC Official Keynote Intro",
      channelName: "NVIDIA 公式 (@NVIDIA)",
      caption: "GPUとディープラーニングが科学・医療・創造・ロボティクスをどう変革するかを描くNVIDIA公式映像"
    }
  },
  {
    id: "amazon",
    name: "アマゾン（Amazon）",
    englishName: "Amazon.com, Inc.",
    region: "global",
    country: "アメリカ",
    originCity: "アメリカ・ワシントン州シアトル郊外",
    foundedYear: 1994,
    foundedLabel: "1994年",
    era: "digital",
    category: "tech",
    categoryLabel: "IT・半導体・AI",
    founder: "ジェフ・ベゾス",
    tagline: "ガレージのオンライン書店から、世界の物流とクラウド（AWS）を動かす巨大基盤へ",
    summary:
      "1994年、ウォール街のヘッジファンド副社長だったジェフ・ベゾスが、インターネットの急成長に賭けてシアトル郊外の自宅ガレージで創業。「地球上で最もお客様を大切にする企業」を掲げ、EC・Prime・Kindle・AWSで世界の消費とIT基盤を塗り替えた",
    originStory:
      "1994年、30歳のジェフ・ベゾスは「インターネット利用者が年率2,300%で急増している」という統計に衝撃を受け、金融界のキャリアを捨てて妻と車でシアトルへ移住。移動中の助手席で事業計画を打ち込んだ。最初の商品は「品揃えの制約が店舗では大きく、壊れにくい」本。自宅ガレージにドア板の机を並べて1995年にオンライン書店を開店した。注文のたびに社内のベルが鳴る仕掛けだったが、数週間で鳴り止まなくなり外した。以後も「常にDay 1（創業初日）」の精神で、自社用インフラから生まれたAWSなど新産業を切り拓いている。",
    nameOrigin:
      "設立当初の社名は魔法の呪文「アブラカダブラ」由来の「Cadabra」だったが、弁護士に「Cadaver（死体）」と聞き間違えられて変更。辞書でAから始まる単語を探し、「世界最大の大河のように世界最大の書店に」という思いから「Amazon」と命名",
    keyInnovations: [
      {
        title: "顧客体験の徹底革新（1-Click注文・レビュー・Prime）",
        detail: "1997年の1-Click特許、顧客レビュー、2005年のAmazon Primeで「速く・安く・豊富な品揃え」の好循環（フライホイール）を完成"
      },
      {
        title: "クラウドコンピューティングの開拓「AWS」（2006年）",
        detail: "自社ECの巨大システムの運用ノウハウを外部へ貸し出すAmazon Web Servicesを開始し、世界のスタートアップと大企業のITインフラとなった"
      },
      {
        title: "フルフィルメント（FBA）とロボティクス物流網",
        detail: "中小出品者の在庫保管・発送を代行するFBAと、数十万台の自律移動ロボットが働く物流センター網で、現代の即時配送を実現"
      }
    ],
    timeline: [
      { year: 1994, label: "1994年", title: "ジェフ・ベゾスがワシントン州で創業", detail: "自宅ガレージでオンライン書店の準備を開始。翌1995年7月にAmazon.comを開店", milestone: true },
      { year: 1997, label: "1997年", title: "NASDAQ上場・伝説の「1997年株主書簡」発表", detail: "「It's all about the long term（すべては長期視点）」「常にDay 1」の経営哲学を宣言" },
      { year: 2000, label: "2000年", title: "日本サイト「Amazon.co.jp」開設＆マーケットプレイス開始", detail: "書籍からCD・家電・日用品まで「エブリシング・ストア」への拡大を加速" },
      { year: 2005, label: "2005年", title: "会員制プログラム「Amazon Prime」開始", detail: "お急ぎ便無料の定額制が、顧客ロイヤルティの常識を覆す" },
      { year: 2006, label: "2006年", title: "「AWS（Amazon Web Services）」提供開始", detail: "S3・EC2を皮切りにクラウド産業を創造。2007年には電子書籍リーダー「Kindle」も発売", milestone: true },
      { year: 2021, label: "2021年", title: "アンディ・ジャシー氏がCEO就任、AI・衛星通信へ拡大", detail: "物流自動化・生成AIインフラ・宇宙通信ネットワークへ挑戦を広げる", milestone: true }
    ],
    trivia:
      "Amazonのロゴの「a」から「z」へ伸びるオレンジ色の矢印には、「AからZまであらゆる商品が揃う」と「お客さまの笑顔（スマイル）」の2つの意味がある",
    keywords: ["ジェフ・ベゾス", "Day 1", "AWS", "Amazon Prime", "Kindle", "EC", "シアトル"],
    accentColor: "#D97706",
    motif: "logistics",
    officialHistoryUrl: "https://www.aboutamazon.com/about-us",
    officialHistoryLabel: "About Amazon 公式サイト",
    officialVideo: {
      videoId: "x-fyLCM_0Y4",
      title: "Amazon Fulfilment Center: Amazing Technology, Amazing People",
      channelName: "Amazon News 公式 (@AmazonNews)",
      caption: "世界へ迅速に商品を届けるAmazonフルフィルメントセンターの技術と人々を紹介する公式映像"
    }
  },
  {
    id: "google",
    name: "グーグル（Google）",
    englishName: "Google LLC (Alphabet Inc.)",
    region: "global",
    country: "アメリカ",
    originCity: "アメリカ・カリフォルニア州メンローパーク",
    foundedYear: 1998,
    foundedLabel: "1998年",
    era: "digital",
    category: "tech",
    categoryLabel: "IT・半導体・AI",
    founder: "ラリー・ペイジ＆セルゲイ・ブリン",
    tagline: "スタンフォードの寮とガレージから「世界中の情報を整理する」検索とAIの時代へ",
    summary:
      "1998年、スタンフォード大学大学院生のラリー・ペイジとセルゲイ・ブリンが「PageRank」アルゴリズムを武器に創業。検索エンジンを起点に、Gmail、Googleマップ、YouTube、Android、Chrome、Transformer、Gemini AIで現代インターネットの基盤を築いた",
    originStory:
      "1995年にスタンフォード大学で出会ったラリー・ペイジとセルゲイ・ブリンは、混沌とした黎明期のWebを整理するため、学術論文の引用のように「多くの良質なページからリンクされるページほど重要」と評価するアルゴリズム「PageRank」を考案。当初「BackRub」と呼ばれた研究プロジェクトは大学のサーバー帯域を圧迫するほど評判になり、1998年9月にメンローパークの友人（のちのYouTube CEO スーザン・ウォジスキ）のガレージを借りてGoogleを設立した。「世界中の情報を整理し、世界中の人がアクセスして使えるようにする」をミッションに、検索連動広告で巨大な成長エンジンを確立した。",
    nameOrigin:
      "「1のあとに0が100個並ぶ数（10の100乗）」を意味する数学用語「googol（グーゴル）」の綴りをアレンジした造語。膨大な情報を整理するという使命を表す",
    keyInnovations: [
      {
        title: "PageRankとシンプル極まりない検索UI（1998年）",
        detail: "ポータルサイトがバナー広告と情報で埋め尽くされていた時代に、白い画面に検索窓1つという明快さと検索精度で世界を魅了"
      },
      {
        title: "Gmail・Googleマップ・Android・ChromeによるオープンWeb基盤",
        detail: "大容量無料メール、世界の地図、モバイルOS（Android）、高速ブラウザ（Chrome）を次々展開し、デジタル生活のインフラを築いた"
      },
      {
        title: "Transformer論文（2017年）とDeepMind・Gemini AI",
        detail: "Googleの研究者が発表した深層学習アーキテクチャ「Transformer」は生成AIブームの直接の基盤となり、AlphaFoldやGeminiへ結実した"
      }
    ],
    timeline: [
      { year: 1998, label: "1998年", title: "カリフォルニア州のガレージでGoogle設立", detail: "ラリー・ペイジとセルゲイ・ブリンが9月4日に法人化。シンプルな検索エンジンが口コミで急拡大", milestone: true },
      { year: 2000, label: "2000年", title: "検索連動広告「AdWords」開始・多言語対応", detail: "日本語を含む多言語版を公開し、持続可能な収益モデルを確立" },
      { year: 2004, label: "2004年", title: "「Gmail」発表＆NASDAQ上場", detail: "当時破格の1GB無料メール容量で業界に衝撃。翌2005年にGoogleマップ公開" },
      { year: 2006, label: "2006年", title: "YouTube買収・2008年「Chrome」「Android」登場", detail: "動画・ブラウザ・スマートフォンOSへエコシステムを拡大", milestone: true },
      { year: 2015, label: "2015年", title: "親会社「Alphabet」設立、スンダー・ピチャイ氏がGoogle CEOに", detail: "中核のGoogleと、自動運転（Waymo）などのムーンショット事業を分離" },
      { year: 2017, label: "2017年", title: "AI論文「Transformer」発表・2023年「Gemini」時代へ", detail: "生成AI革命の礎を築き、創業25周年を経てAIファースト企業へ進化", milestone: true }
    ],
    trivia:
      "Googleの最初のサーバーラックの一部は、ハードディスクを安く増設するためカラフルな「レゴブロック」で組み立てられていた。実物は今もスタンフォード大学に展示されている",
    keywords: ["ラリー・ペイジ", "セルゲイ・ブリン", "PageRank", "Android", "YouTube", "Transformer", "Gemini", "AI"],
    accentColor: "#1A73E8",
    motif: "software",
    officialHistoryUrl: "https://about.google/company-info/our-story/",
    officialHistoryLabel: "About Google 公式サイト「Our Story」",
    officialVideo: {
      videoId: "AqduXftWeEE",
      title: "Google — 25 Years in Search: The Most Searched",
      channelName: "Google 公式 (@Google)",
      caption: "Google検索25年の歴史で世界の人々が検索した象徴的な瞬間を振り返るGoogle公式映像"
    }
  }
];

export const GLOBAL_COMPANIES = [...GLOBAL_COMPANIES_BASE, ...GLOBAL_COMPANIES_MORE];

