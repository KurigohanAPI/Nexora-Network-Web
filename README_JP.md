# Nexora Network 公式サイト
GitHub Pages用の静的Webサイト（HTML / CSS / JavaScript）。Node.js、サーバー設定、APIキーは不要です。

## まず確認
ZIPをすべて展開し、index.htmlをブラウザで開いてください。assetsフォルダは同じ階層に置いてください。
- Java: nexora.xubi.org / 25565
- Bedrock: nexora.wdn.gg / 19132（接続確認済みとの運営報告）
- 公開マップ: https://nationcore.taile32df4.ts.net/
- Discord: https://discord.gg/fYXFSDH6MS
- MinePortal: https://mineportal.jp/servers/48726886-b17b-468d-a3f9-e117a69a8864

## GitHub Pagesで無料公開する
1. https://github.com/new にアクセス。リポジトリ名は nexora-website、Public を選択して作成（GitHub FreeでPagesを利用する場合）。
2. リポジトリの Add file → Upload files を開く。ZIP本体ではなく、展開した index.html、assets フォルダ（中身の階層も保つ）、.nojekyll をリポジトリのルートにアップロードして Commit changes を押す。
   .nojekyll は必須ではないが、あればJekyll処理をスキップできます。README_JP.mdも公開して差し支えありません。
3. Settings → Pages → Build and deployment → Source で Deploy from a branch を選択。
4. Branch: main、フォルダ: / (root) を選んで Save。GitHubが表示する公開URLを開く（数分かかる場合あり）。
5. PC・スマホでリンク、コピー機能、マップの表示を確認する。公開URLをDiscordやMinePortalに掲載。
公式ガイド: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## ファイル構成
- index.html: 本文、接続情報、各リンク
- assets/style.css: スマホ対応レイアウト
- assets/app.js: メニュー、コピー、通知
- assets/realm.png: オリジナル生成の世界観イメージ。実サーバーのスクリーンショットではありません。
- assets/favicon.png: Minecraftで使用していた64×64のNexora Network公式アイコン（ヘッダー・フッター共通）
- .nojekyll: GitHub Pages用

## 運営に合わせて変更する内容
- サーバー説明、ルール、対応バージョンは実際の運用方針に沿って確認してください。ルールは現時点の会話をもとにした基本案です。
- 投票自動報酬は未接続のため準備中と明記しました。
- Minecraft用の既存アイコンに公式サイトのロゴを統一しました。マップ図は説明用のイメージです。
- ライブのオンライン人数、国家ランキング、経済管理機能は本サイトに未実装です。BlueMapへのリンクで領土を見る仕様。
- 公式サイトは静的で、NationCoreの管理APIやBotトークン、DB情報、自宅IPは含めていません。リポジトリへ .env や設定ファイルをアップロードしないでください。

## テスト
静的なアンカー、ローカル画像・JS・CSSパス、提供URL、JS文法を確認。更新時にロゴの参照先と元画像の完全一致を確認。モックDOMでモバイルメニューとJava/統合版/ポートのコピー処理を検査しました。
ブラウザの実行環境でChromiumバイナリが利用できず、PC/スマホでの実レンダリング、OSクリップボード、外部URLの疎通、GitHub Pages上の公開は未検証です。
