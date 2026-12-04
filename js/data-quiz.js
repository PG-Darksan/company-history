// 企業歴史4択クイズ（全24問）＆ 制作者（Darksan）の関連アプリ広告データ

export const QUIZ_QUESTIONS = [
  {
    id: "q-kongogumi",
    mode: "japan",
    companyId: "kongogumi",
    question: "西暦578年に聖徳太子の四天王寺建立のために創業し、「現存する世界最古の企業」として知られる日本の会社はどれ？",
    choices: ["金剛組", "三井グループ", "キッコーマン", "資生堂"],
    answer: 0,
    explanation: "大阪の社寺建築専門会社・金剛組は飛鳥時代の578年に宮大工・金剛重光が四天王寺造営のため創業し、1,400年以上にわたり伝統技術を受け継いでいます。"
  },
  {
    id: "q-mitsui",
    mode: "japan",
    companyId: "mitsui",
    question: "1673年に三井高利が江戸の呉服店「越後屋」で始め、江戸の小売に革命を起こした販売方法は？",
    choices: ["現銀掛値なし（現金・定価販売）", "完全会員制の予約販売", "夜間限定のオークション販売", "全国共通の商品券販売"],
    answer: 0,
    explanation: "当時の呉服商は年末まとめ払いの掛売りが常識でしたが、越後屋は店頭での現金・正札価格販売と反物の切り売りを導入して庶民から大支持を得ました。"
  },
  {
    id: "q-kikkoman",
    mode: "origin",
    companyId: "kikkoman",
    question: "「キッコーマン」という名前の由来になった、長寿を願う縁起の良い言葉と紋様はどれ？",
    choices: ["亀甲（亀の甲羅）と「萬」", "鶴の羽と「千」", "松竹梅と「福」", "七福神と「宝」"],
    answer: 0,
    explanation: "「鶴は千年、亀は万年」にちなみ、亀の甲羅の六角形（亀甲）の中に「萬」の字を配した商標がキッコーマンの名の由来です。"
  },
  {
    id: "q-mitsubishi",
    mode: "origin",
    companyId: "mitsubishi",
    question: "三菱の象徴「スリーダイヤ」のマークは、創業家・岩崎家の家紋と、どの家の家紋を組み合わせて生まれた？",
    choices: ["土佐藩主・山内家の「三つ柏」", "徳川家の「三つ葉葵」", "織田家の「木瓜」", "薩摩藩主・島津家の「丸に十文字」"],
    answer: 0,
    explanation: "岩崎家の家紋「三階菱」と、前身の九十九商会に関わった土佐藩主・山内家の家紋「三つ柏」を組み合わせてスリーダイヤが生まれました。"
  },
  {
    id: "q-shiseido",
    mode: "japan",
    companyId: "shiseido",
    question: "1872年に東京・銀座で創業した資生堂の、創業当初の業態は何だった？",
    choices: ["日本初の民間洋風調剤薬局", "フランス直輸入の香水専門店", "西洋式の理髪・美容院", "銀座初の洋菓子カフェ"],
    answer: 0,
    explanation: "海軍病院の薬局長だった福原有信が日本初の民間洋風調剤薬局として創業し、1897年に化粧水「オイデルミン」で化粧品事業へ進出しました。"
  },
  {
    id: "q-yamaha",
    mode: "japan",
    companyId: "yamaha",
    question: "ヤマハ創業者・山葉寅楠が楽器づくりを始めるきっかけになった出来事は？",
    choices: ["浜松の小学校で壊れたオルガンを修理したこと", "ヨーロッパ留学でピアノ工場を見学したこと", "寺の鐘を鋳造する職人だったこと", "蓄音機のレコード針を発明したこと"],
    answer: 0,
    explanation: "医療器械の修理工だった山葉寅楠は、1887年に浜松尋常小学校の壊れた米国製リードオルガンを修理したのを機に国産第1号オルガンを製作しました。"
  },
  {
    id: "q-nintendo",
    mode: "japan",
    companyId: "nintendo",
    question: "1889年に京都で創業した任天堂が、最初に製造・販売していた商品は何？",
    choices: ["花札", "木製の積木", "ブリキのおもちゃ", "将棋盤と駒"],
    answer: 0,
    explanation: "初代・山内房治郎が京都市下京区で手刷りの花札製造「任天堂骨牌」として創業。その後トランプ・玩具を経て、1983年のファミコンで世界のゲーム文化を築きました。"
  },
  {
    id: "q-suntory",
    mode: "origin",
    companyId: "suntory",
    question: "サントリー（Suntory）という社名の「サン（Sun）」は何に由来している？",
    choices: ["ヒット商品「赤玉ポートワイン」の赤い太陽", "創業者・鳥井信治郎が3人兄弟だったこと", "大阪・山崎蒸溜所の朝日の美しさ", "フランス語の「乾杯（サンテ）」"],
    answer: 0,
    explanation: "大ヒットした「赤玉ポートワイン」の赤い玉を太陽（Sun）になぞらえ、創業者・鳥井の姓に「さん」を付けた「サン＋トリー」が社名の由来です。"
  },
  {
    id: "q-panasonic",
    mode: "japan",
    companyId: "panasonic",
    question: "松下幸之助が1918年にパナソニック（松下電気器具製作所）を創業し、初期の大ヒットとなった製品は？",
    choices: ["アタッチメントプラグと二股ソケット", "日本初の電気炊飯器", "家庭用ブラウン管テレビ", "電動ミシン"],
    answer: 0,
    explanation: "電球のソケットから別の家電へ電源を分けられる「アタッチメントプラグ」と「二股ソケット」が安さと便利さで大ヒットし、家電王国の基礎を築きました。"
  },
  {
    id: "q-yamato",
    mode: "japan",
    companyId: "yamato",
    question: "ヤマト運輸が1976年に「宅急便」を開始した初日の取扱荷物の数は、およそ何個だった？",
    choices: ["11個", "1,200個", "1万個", "5万個"],
    answer: 0,
    explanation: "初日の取扱個数はわずか11個からの出発でしたが、小倉昌男の信念と緻密な全国ネットワーク構築によって、日本の暮らしに不可欠なインフラへ成長しました。"
  },
  {
    id: "q-yakult",
    mode: "origin",
    companyId: "yakult",
    question: "「ヤクルト（Yakult）」という名前は、どの言語でヨーグルトを意味する言葉から作られた？",
    choices: ["エスペラント語（Jahurto）", "ラテン語", "ロシア語", "スウェーデン語"],
    answer: 0,
    explanation: "世界共通語を目指して作られた人工言語エスペラント語でヨーグルトを意味する「Jahurto（ヤフルト）」を言いやすくアレンジして「ヤクルト」と名付けられました。"
  },
  {
    id: "q-toyota",
    mode: "origin",
    companyId: "toyota",
    question: "創業家の姓は「豊田（とよだ）」なのに、社名を「トヨタ」とした理由のひとつは？",
    choices: ["濁音がなく爽やかで、カタカナの画数が末広がりの「8画」だから", "海外で「D」の発音が禁止されていたから", "愛知県豊田市の市名に後から合わせたから", "自動織機工場の番地が「104」だったから"],
    answer: 0,
    explanation: "1936年のロゴ公募を機に、濁点がなく響きが爽やかで、カタカナ表記が縁起の良い「8画」になる「トヨタ」を採用しました（市名も後に挙母市から豊田市へ改称されました）。"
  },
  {
    id: "q-sony",
    mode: "origin",
    companyId: "sony",
    question: "1946年創業時のソニーの旧社名は何だった？",
    choices: ["東京通信工業株式会社", "日本音響製作所", "品川電子工業株式会社", "盛田・井深電機"],
    answer: 0,
    explanation: "井深大と盛田昭夫らが日本橋・白木屋の3階で「東京通信工業株式会社」として設立し、1958年に世界展開を見据えて「ソニー株式会社」へ改称しました。"
  },
  {
    id: "q-nissin",
    mode: "japan",
    companyId: "nissin",
    question: "日清食品の創業者・安藤百福が「チキンラーメン」の乾燥製法（瞬間油熱乾燥法）をひらめいたヒントは？",
    choices: ["妻が台所で揚げていた天ぷら", "イタリアの乾燥パスタ工場", "戦時中の乾燥芋づくり", "パン焼き窯の熱風乾燥"],
    answer: 0,
    explanation: "麺を長持ちさせつつお湯ですぐ戻る方法を1年間模索していた安藤百福は、妻が天ぷらを揚げる様子を見て油で水分を飛ばす「瞬間油熱乾燥法」をひらめきました。"
  },
  {
    id: "q-uniqlo",
    mode: "origin",
    companyId: "fastretailing",
    question: "ユニクロの英語表記が「UNICLO」ではなく「UNIQLO」になった意外なきっかけは？",
    choices: ["香港での法人登記の際、担当者が「C」を「Q」と誤記したのを社長が気に入った", "「Quality（品質）」の頭文字を最初から入れた", "海外で既にUNICLOが商標登録されていた", "創業者・柳井正のあだ名がQだった"],
    answer: 0,
    explanation: "1号店「UNIQUE CLOTHING WAREHOUSE」の略称は本来「UNI-CLO」でしたが、1988年の香港法人登記時の誤記「UNIQLO」を柳井正氏が格好良いと気に入り正式表記となりました。"
  },
  {
    id: "q-louisvuitton",
    mode: "global",
    companyId: "louisvuitton",
    question: "1858年にルイ・ヴィトンが発表して旅の常識を変えた、当時画期的だったトランクの特徴は？",
    choices: ["積み重ねできる「平らな蓋」の防水キャンバス製トランク", "車輪と電動アシストが付いた金属トランク", "折りたたんでポケットに入る布製バッグ", "空気で膨らませる超軽量トランク"],
    answer: 0,
    explanation: "馬車時代は雨を流す「丸蓋」が常識でしたが、鉄道・蒸気船の時代を見越して積み重ね可能な「平蓋・軽量防水トランク」を発明し大ヒットしました。"
  },
  {
    id: "q-mercedes",
    mode: "global",
    companyId: "mercedes",
    question: "1888年、カール・ベンツが発明した自動車の信頼性を証明するため、無断で約106kmもの世界初の長距離ドライブを敢行した人物は？",
    choices: ["妻のベルタ・ベンツ（と2人の息子）", "ドイツ皇帝ヴィルヘルム2世", "共同開発者のゴットリープ・ダイムラー", "パリの新聞記者"],
    answer: 0,
    explanation: "妻ベルタ・ベンツが2人の息子を乗せてマンハイムから実家のあるフォルツハイムまで106kmを走破し、途中で薬局で給油した逸話は自動車史の名場面です。"
  },
  {
    id: "q-cocacola",
    mode: "global",
    companyId: "cocacola",
    question: "1899年にコカ・コーラ社が外部の弁護士2人に「瓶詰め販売権（ボトリング権）」を許諾した契約金額はいくらだった？",
    choices: ["わずか1ドル", "100万ドル", "売上の50%前払い", "無料（株式と交換）"],
    answer: 0,
    explanation: "当時は薬局のソーダファウンテン販売が主流と考えられていたためわずか1ドルでボトリング権を許諾しましたが、結果として世界最強のボトラー・フランチャイズ網を生む転機となりました。"
  },
  {
    id: "q-lego",
    mode: "origin",
    companyId: "lego",
    question: "デンマークの玩具メーカー「LEGO（レゴ）」の名前の由来は？",
    choices: ["デンマーク語で「よく遊べ」を意味する「LEg GOdt」", "創業者の住んでいた通りの名前", "北欧神話の職人の神の名", "「ブロックを重ねる」を意味する英語の略"],
    answer: 0,
    explanation: "1934年に創業者オーレ・キアク・クリスチャンセンがデンマーク語の「LEg GOdt（よく遊べ）」を縮めて「LEGO」と命名しました。"
  },
  {
    id: "q-ikea",
    mode: "origin",
    companyId: "ikea",
    question: "「IKEA（イケア）」の4文字は何の頭文字を組み合わせたもの？",
    choices: ["創業者のイニシャル（I・K）＋育った農場（E）と村（A）", "4人の共同創業者のファーストネーム", "スウェーデン語で「安い・丈夫・美しい・軽い」", "創業者が最初に売った4つの商品"],
    answer: 0,
    explanation: "創業者Ingvar Kamprad（I・K）と、育った農場Elmtaryd（E）、最寄りの村Agunnaryd（A）の頭文字を組み合わせた社名です。"
  },
  {
    id: "q-nike",
    mode: "global",
    companyId: "nike",
    question: "ナイキの前身「ブルーリボンスポーツ」が1964年の創業時に輸入・販売していたのは、どこの国のどのメーカーのシューズ？",
    choices: ["日本のオニツカタイガー（現・アシックス）", "ドイツのアディダス", "イタリアのレザー工房", "イギリスの陸上クラブ専用メーカー"],
    answer: 0,
    explanation: "創業者フィル・ナイトが神戸の鬼塚株式会社（現・アシックス）へ直接交渉し、オニツカタイガーの米国販売代理店として事業をスタートさせました。"
  },
  {
    id: "q-tsmc",
    mode: "global",
    companyId: "tsmc",
    question: "1987年にモリス・チャンが台湾でTSMCを創業した際、世界の半導体業界の構造を変えた革新的なビジネスモデルは？",
    choices: ["自社ブランドを持たず製造受託に徹する「専業ファウンドリ」", "設計図を完全無料で公開するオープンソース半導体", "家庭向けPCを工場直販するモデル", "すべての半導体をサブスクリプションで貸し出すモデル"],
    answer: 0,
    explanation: "「顧客と絶対に競合しない」製造専業ファウンドリモデルにより、AppleやNVIDIAなどのファブレス設計企業が急成長する土台を築きました。"
  },
  {
    id: "q-nvidia",
    mode: "global",
    companyId: "nvidia",
    question: "1993年にジェンスン・フアンら3人がNVIDIAの事業計画を練った「聖地」として知られる場所は？",
    choices: ["サンノゼのファミリーレストラン「デニーズ」", "スタンフォード大学の地下倉庫", "ラスベガスのゲームセンター", "自宅の裏庭にある車庫"],
    answer: 0,
    explanation: "ジェンスン・フアンがかつて皿洗いのアルバイトをしていたサンノゼのデニーズのブース席で創業構想を練り、現在も店舗に記念プレートが飾られています。"
  },
  {
    id: "q-google",
    mode: "origin",
    companyId: "google",
    question: "「Google」の社名の由来となった数学用語「googol（グーゴル）」が表す数はどれ？",
    choices: ["1のあとに0が100個並ぶ数（10の100乗）", "円周率の小数点以下100桁", "無限大を意味するギリシャ文字", "2進法で表した地球の人口"],
    answer: 0,
    explanation: "10の100乗を意味する「googol」に由来し、インターネット上の膨大な情報を整理して届けるという創業時のミッションを象徴しています。"
  }
];

// 制作者（Darksan）自身のアプリ広告・関連Webアプリ一覧
export const RELATED_APPS = [
  {
    id: "hisator-notebook",
    name: "HisatorNotebook",
    badge: "主力アプリ・PR",
    category: "Windows / Android ノート＆AI",
    description:
      "調べた企業史・就活メモ・PDF資料・動画メモをマインドマップとAI連携で一つに整理できるオールインワンワークスペース。",
    url: "https://hisator-notebook.com/",
    featured: true,
    accent: "#12264A"
  },
  {
    id: "nearby-companies",
    name: "周辺企業マップ",
    badge: "関連アプリ",
    category: "地図・企業探索",
    description:
      "現在地から近くにある企業・オフィス・上場企業本社を地図とリストで検索。業種フィルタやCSV出力にも対応。",
    url: "https://pg-darksan.github.io/nearby-companies/",
    featured: false,
    accent: "#0F766E"
  },
  {
    id: "aptitude-test-prep",
    name: "適性検査ラボ",
    badge: "就活・対策",
    category: "SPI・玉手箱・TG-WEB",
    description:
      "企業研究とあわせて使える、SPI・玉手箱・TG-WEB・CAB・GAB・SCOA 厳選280問＆6軸性格診断の無料対策アプリ。",
    url: "https://pg-darksan.github.io/aptitude-test-prep/",
    featured: false,
    accent: "#1D4ED8"
  },
  {
    id: "chigai-zukan",
    name: "違い図鑑",
    badge: "教養・図鑑",
    category: "図解・比較表・クイズ",
    description:
      "「保証・保障・補償」「モデムとONU」など、身の回りの似ている言葉や仕組みの違いを図解と比較表で整理。",
    url: "https://pg-darksan.github.io/chigai-zukan/",
    featured: false,
    accent: "#9A3412"
  },
  {
    id: "furusato",
    name: "ふるさと図鑑",
    badge: "日本地図・図鑑",
    category: "47都道府県・全3,310件",
    description:
      "日本地図から47都道府県の名所・方言・郷土料理・お土産をめぐるインタラクティブ図鑑。企業の発祥地めぐりにも。",
    url: "https://furusato.hisator-notebook.com/",
    featured: false,
    accent: "#A83C54"
  },
  {
    id: "it-lab",
    name: "IT図鑑",
    badge: "IT・資格学習",
    category: "2,295語・67資格・5,109問",
    description:
      "IT用語辞典・214図解・836実装例・実践演習を備えた学習アプリ。テック企業の歴史で出てきた技術の深掘りに。",
    url: "https://it-lab.hisator-notebook.com/",
    featured: false,
    accent: "#304CCA"
  }
];
