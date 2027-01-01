# AloneCraft Website

AloneCraft の製品紹介とドキュメントのサイト。Astro + Starlight の静的サイト。仕様は [SPEC.md](SPEC.md) を参照。

## コマンド

| コマンド | 内容 |
| --- | --- |
| `npm install` | 依存パッケージを入れる |
| `npm run dev` | 開発サーバー（`http://localhost:4321`） |
| `npm run build` | `dist/` へ静的サイトを出力する |
| `npm run preview` | ビルドした `dist/` を確認する |
| `npm run check:links` | ビルドした `dist/` の内部リンクの切れを検査する |

## 置き場

| パス | 内容 |
| --- | --- |
| `src/pages/` | ブランドページ（トップ、製品紹介）。Starlight を使わない独自のページ |
| `src/i18n/ui.ts` | ブランドページの日英の文言 |
| `src/content/docs/<lang>/` | ドキュメント（Starlight）。`ja` が正本、`en` はその翻訳 |
| `src/assets/` | 画像（ビルド時に最適化される） |
| `src/styles/site.css` | ブランドページのスタイル |
| `src/styles/starlight.css` | ドキュメントの色 |
| `public/docs-menu.css`、`public/docs-menu.js` | Omni の文書以外の、左の目次。中身は `scripts/docs_menu.py` が書き込む |
| `public/docs-tree.css`、`public/docs-tree.js` | 左の目次の幅の調整と、長い名前のツールチップ。Omni を含む全製品の文書で使う |

日本語のページを変えたら、同じ作業で英語のページも直す。

## 「図で分かる」ページ

5 つの製品に、同じ 7 章（何をする物か、はじめての一歩、仕組み、工夫、妥協したこと、限界、これから）のページを置きます。毎章に、動かせる図を 1 つ以上入れます。

| 製品 | URL | 正本 |
| --- | --- | --- |
| Omni | `/Omni/guide/`、`/en/omni/guide/` | この場所の `src/components/OmniGuide.astro`、`src/scripts/omni-guide.js` |
| AIGameEngine | `/AIGameEngine/docs/` | この場所の `src/pages/AIGameEngine/docs/index.astro`、`src/scripts/aigameengine-guide.js` |
| Seamless | `/Seamless/guide.html` | `AloneCraft/Seamless` の `Document/guide.html` |
| ApexPack | `/ApexPack/guide.html` | `AloneCraft/ApexPack` の `docs/guide.html` |
| ContextEncDec | `/ContextEncDec/guide.html` | `AloneCraft/ContextEncDec` の `docs/guide.html` |

1 つの話を深く説明する「しくみを見る」のページは、次の場所にあります。

| 製品 | 公開先 | 正本 |
| --- | --- | --- |
| Omni | `/Omni/how/`、`/en/omni/how/` | この場所の `src/components/omni-how/`、`src/scripts/omni-how/`、`src/layouts/LessonLayout.astro` |
| ApexPack | `/ApexPack/how/index.html` | `AloneCraft/ApexPack` の `docs/how/` |
| ContextEncDec | `/ContextEncDec/how/index.html` | `AloneCraft/ContextEncDec` の `docs/how/` |

見た目（`guide.css`）と共通の部品（`guide-kit.js`）は、ApexPack の `docs/` が正本です。直すときは正本を直し、`src/styles/guide.css`、`src/scripts/guide-kit.js`、Seamless の `Document/`、ContextEncDec の `docs/` へ同じ内容を写します。`src/styles/page-design-tokens.css` は `AloneCraft/PageDesign` v0.1.0 の `tokens/tokens.css` の写しです。

Omni の図だけの決まり（青は Omni、橙は従来の方法、数は右そろえ、備考は図の題の横の (i)）は、`src/styles/omni-figures.css` と `src/scripts/omni-figures.js` に置きます。(i) へ移す段落には `data-tip` を付けます。元の決まりは `AloneCraft/Omni` の `Documentation/Shared/Interactive/figure-kit.js` です。

## Omni のドキュメント

`/<lang>/omni/docs/` の本文は、Omni のリポジトリ（`AloneCraft/Omni`、`Documentation/`）が正本です。この場所で直接は直しません。Omni 側で次を実行して、この場所へ書き出します。

```bash
node Documentation/Tools/docs.mjs export-site <このリポジトリのフォルダ>
```

- ページは `src/content/docs/<lang>/omni/docs/`、素材は `public/omni/docs/shared/`、目次は `src/generated/omni-docs-sidebar.json`、見た目は `src/styles/omni-docs.css` へ出ます。書き出す前に、その場所を消して作り直します。
- 古い URL（`/<lang>/omni/docs/getting-started/*` など、`/<lang>/omni/reference/*`）は、`src/generated/omni-old-redirects.json` で、新しいページへ転送します。
- 数式（KaTeX）の設定は `astro.config.mjs` にあります。
- 旧入門リファレンス（`/Document/Omni/`）は、別のリポジトリ（`AloneCraft/Document`）にあります。この場所からは転送できません。

## Web 版 Studio の配布

サイトは、Cloudflare Workers の静的アセットで `https://alonecraft.com/` へ配信します（`wrangler.jsonc`）。DNS も Cloudflare です。

- `main` へ push すると、GitHub Actions（`.github/workflows/deploy.yml`）が、検査して組み立て、`wrangler deploy` で公開します。資格情報は、このリポジトリの Secrets（`CLOUDFLARE_API_TOKEN`、`CLOUDFLARE_ACCOUNT_ID`）に入れます。
- 配る `dist/` には、Astro の組み立て結果のほかに、Studio（`/AIGameEngine/`）、Moon のデモ（`/Moon/`。`AloneCraft/Moon` の版を固定して取り込む）、旧入門リファレンスの転送（`/Document/Omni/`。`scripts/make_document_redirects.py` と `redirects/document-omni.json`）を足します。
- Cloudflare の静的アセットは Range 要求に応えません。Moon のデータ（`/Moon/MoonPacks/*`）だけ、`worker/index.js` を通して 206 を返します。
- 公開先の台帳は、Omni のリポジトリ（`AloneCraft/Omni`、ブランチ `0.1.0`）の `Docs/PublishedSites.md` です。
共通トップ `/` から `/Omni/` と `/AIGameEngine/` を開けます。旧トップ `/TopPage/` は `/` に転送します。日本語版の旧 Omni 製品ページ `/ja/omni/` は `/Omni/` に転送します。

GitHub Actions は公開済みの AIGameEngine ソースを指定のコミットから取得し、Release の `net10.0-browserwasm` を `-p:WasmShellWebAppBasePath=/AIGameEngine/` 付きで発行します。SharpGLTF が使う型は、Studio のプロジェクトの指定で発行物に残ります。`-p:PublishTrimmed=false` は付けません。付けると、Cloudflare の 1 ファイル 25 MB の上限を超えます。
ローカルで確認するときは、`npm run build` の後に `python3 scripts/install-studio.py <発行先>/wwwroot` を実行すると、同じ配置の `dist/AIGameEngine/` に展開されます。
Studio の説明書（`/AIGameEngine/docs/`）は `src/pages/AIGameEngine/docs/index.astro` で作ります。このページがあると、Studio の上部にリンクが出ます。
配布可能な TopDown デモも同様に `public/AIGameEngine/demo/index.html` を入口とするファイル一式を配置するとリンクが出ます。
