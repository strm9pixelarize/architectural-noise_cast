# cast.architectural-n.net 自作トップページ

「ねるるの日常(健全版)」(AzuraCast ステーション id 11) の公開トップページ。
このリポジトリは本番フォルダそのもので、ホストの
`/DATA/AppData/architectural-noise-cast/` に clone して使う。

## 構成

| パス | 内容 |
|---|---|
| `html/` | 公開ファイル一式 (nginx のルート) |
| `html/index.html` | トップページ |
| `html/style/style.css` | スタイル |
| `html/script/script.js` | プレイヤー・番組表・放送内容の表示 |
| `html/script/i18n.js` | 多言語対応の辞書と切替 (日英。文言はここに集約) |
| `html/links.json` | 一番下のリンク欄の設定 (title / url / description / image) |
| `html/artists.json` | アーティスト情報カードの設定 (再生中の曲のアーティストと一致したら表示) |
| `html/switch.json` | #Castation* アプリの通常 / ALL DAY 切替が読む定義 |
| `html/directory.json` | #Castation* アプリの探索タブに出す世界の局一覧 |
| `html/data/` | リポジトリには何も置かない。放送内容 JSON の受け口 (下記) |
| `conf.d/nginx.conf` | nginx 設定 (CSP と /data/ の JSON 公開を含む) |

- Stack: Portainer で nginx:alpine、コンテナ名 `architectural-noise_cast`、ホスト 3104 番
- compose のマウント: `html:/usr/share/nginx/html`、`conf.d:/etc/nginx/conf.d:ro`、
  `/DATA/AppData/azuracast_program/output:/radio-output:ro` (放送内容 JSON 用)
- 公開は Cloudflare Tunnel のパス振り分け (このパスだけ 3104 へ、他は AzuraCast)。
  正規表現 (2026-12-06 に拡張子でまとめる形へ短縮):
  `^/($|index\.html$|[^/]+\.(json|jpg|png|webp)$|(style|script)/.+|data/program_(12|15|18|21)_latest\.json$)`
  ルート直下の json / 画像は拡張子で一括して拾うので、ファイルを足しても
  正規表現の変更は基本不要
- `html/favicon.ico` は Tunnel の振り分け対象外で、/favicon.ico へのアクセスは
  AzuraCast 側のアイコンが返る (ページは favicon-cast-c-v4.png を宣言しているので実害なし)

## 運用メモ

- 番組表データ (script.js の SCHEDULE / PLANNED) は、ラジオ側リポジトリの
  `schedule/*.yaml` の実グリッドに合わせる。将来のテーマ番組は PLANNED 側に置き、
  放送が始まったら SCHEDULE へ移す
- style.css / script.js は7日キャッシュ対象。更新時は index.html の参照側の
  ?v= を「最終変更日 (JST) + その日の何件目か」= YYYYMMDD-N の形式で上げる
  (本家サイトと同じ方式。例: 20261127-3)
- 放送内容セクションは `/data/program_<枠>_latest.json` (生成側のサイドカー) を
  読む。JSON が無い枠ではセクションごと隠れる

## 多言語対応 (2026-12-10 追加)

- 辞書式 i18n。文言は `html/script/i18n.js` の辞書に集約し、静的HTMLは
  `data-i18n` 属性、JS生成文は `castTr("key", {var: 値})` で引く
- 初期言語は localStorage `cast-lang` > ブラウザ言語 (ja 以外は en)。
  ヘッダーの EN / 日本語 ボタンで切替
- 訳が無いキーは日本語にフォールバックする。文言を変えたら辞書の
  ja / en 両方を直すこと (片方だけでも壊れない)
- `links.json` / `artists.json` は `title_en` / `description_en` /
  `name_en` を足すと英語表示でそちらが使われる (無ければ日本語)
- 曲名・アーティスト名・歌詞・放送内容のお題など、生成データ由来の
  文言は翻訳対象外 (そのまま表示)
