# 企業歴史図鑑（Company History Archive）

日本・世界の有名企業や老舗企業 **64社**（日本32社・世界32社）の創業の背景・転機・沿革・イノベーションをわかりやすくまとめた静的Webサイトです。

- **公開URL（カスタムドメイン / GitHub Pages）:** https://company-history.hisator-notebook.com/

## 主な機能

1. **企業一覧（図鑑ビュー）**
   - 日本企業 32社・世界企業 32社（計64社）を収録（西暦578年創業の金剛組から現代のAI半導体・EV企業まで）。
   - 全64社のロゴがひと目で分かるカード（読み込めない時は Simple Icons → 自作の図版に切り替え）。
   - キーワード検索（`/` ショートカット対応）、地域フィルタ（日本／海外）、業種カテゴリフィルタ、並び替え（創業が古い順・新しい順・おすすめ順・名前順）、保存（ブックマーク）機能を搭載。
   - 各企業の詳細リーダー画面では、公式ロゴプレート・創業年モニュメント・歴史スケール図解・公式YouTube埋め込み映像・歴史年表・主なイノベーション・社史トリビア・関連企業リンクを確認可能。
2. **時代年表（クロス企業タイムライン）**
   - 飛鳥・室町・江戸期〜21世紀までを時代ごとに俯瞰。「創業年のみ（64社）」と「歴史的転換点も含める」の切り替えに対応。
3. **社史クイズ（全40問）**
   - 全分野・日本企業編・世界企業編・社名の由来編の4モードで四択クイズに挑戦でき、解説からそのまま該当企業の歴史ページへ移動可能。
4. **HisatorNotebook 広告（Trivia ページ準拠）＆ UID 広告非表示連携**
   - 本文の後の 1 枠とフッターのリンクで [HisatorNotebook](https://hisator-notebook.com/) を紹介（本文の途中・ポップアップには出さない）。
   - `trivia.hisator-notebook.com` と同じ `HisatorNotebook` 利用者 ID (UID) 確認 API（`https://api.hisator-notebook.com/adfree`）により、ログイン済みアカウントで広告非表示に対応。
5. **来客数カウンター**
   - `trivia.hisator-notebook.com` と同様の Abacus API を用いた日次ユニーク計測の累計来訪者数カウンターをフッターに搭載。

## ロゴ・動画の公式埋め込み方針

本サイトでは著作権・商標権に配慮し、以下のルールを徹底しています。

- **企業ロゴ表示:** 全64社についてロゴ画像ファイルをリポジトリへ複製せず、Wikimedia Commons / Simple Icons からの参照表示を使用しています。各ロゴの出典・ライセンス・作者はカード (短い表記) と詳細画面 (リンク付き) に表示し、一覧は `js/logo-credits.js` (Commons の API から取得) にあります。出所の分からない画像 (ファビコン配信など) は使いません。各社のロゴ・商標は各権利者に帰属します。
- **動画埋め込み:** 収録映像は各企業の**公式 YouTube チャンネル**が公開している動画のみを選定し、プライバシー強化モード（`https://www.youtube-nocookie.com/embed/...`）によるクリック読み込み公式埋め込みを使用しています。
- **公式沿革リンク:** 全64社について各企業の公式「沿革・社史・アーカイブ」ページへの直接リンクを掲載しています。

## ディレクトリ構成

```text
.
├── CNAME                   # カスタムドメイン設定（company-history.hisator-notebook.com）
├── robots.txt              # クローラー設定
├── sitemap.xml             # サイトマップ
├── index.html              # エントリーHTML（図鑑・年表・クイズ・詳細モーダル・広告UI・来客数カウンター）
├── css/style.css           # デザインシステム & レスポンシブスタイル（Vanilla CSS）
├── js/
│   ├── app.js              # アプリケーション本体（検索・絞り込み・年表・クイズ・埋め込み・来客数カウンター）
│   ├── logos.js            # 全64社のロゴの参照先と切り替え順
│   ├── logo-credits.js     # ロゴの作者・ライセンス (Wikimedia Commons の API から取得)
│   ├── data-japan.js       # 日本企業32社の歴史データ（基本16社 + 追加16社統合）
│   ├── data-japan-more.js  # 日本企業追加16社の歴史データ
│   ├── data-global.js      # 世界企業32社の歴史データ（基本16社 + 追加16社統合）
│   ├── data-global-more.js # 世界企業追加16社の歴史データ
│   ├── data-quiz.js        # 社史クイズ40問 & 制作者アプリ一覧データ
│   ├── artworks.js         # オリジナルアーカイブ図版・時代スパンSVG生成
│   └── license.js          # HisatorNotebook 広告スケジュール & UID広告非表示判定
├── assets/
│   └── hisator-logo.webp   # HisatorNotebook 公式ロゴアセット
├── favicon.svg             # サイトファビコン
└── .nojekyll               # GitHub Pages 静的配信設定
```

## ローカルでの確認方法

ビルド不要の静的サイト（Vanilla HTML / CSS / ES Modules）のため、任意のローカルHTTPサーバーで確認できます。

```bash
python3 -m http.server 8000
```
