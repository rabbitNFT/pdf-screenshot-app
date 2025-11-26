# 📸 PDF自動スクリーンショット

PDFファイルを自動的に画像（PNG）に変換してダウンロードできるWebアプリケーション

[![Demo](https://img.shields.io/badge/Demo-Live-success)](https://your-username.github.io/pdf-screenshot-app/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

![App Screenshot](https://via.placeholder.com/800x400/0f0f23/667eea?text=PDF+Screenshot+App)

## ✨ 機能

- 📁 **簡単アップロード**: ドラッグ&ドロップまたはファイル選択でPDFをアップロード
- 🖼️ **自動変換**: 全ページを高品質なPNG画像に自動変換
- 💾 **個別ダウンロード**: 各ページを個別に保存
- 📦 **一括ダウンロード**: 全ページをZIPファイルで一括取得
- 🎨 **モダンUI**: グラスモーフィズムとアニメーションを使った美しいデザイン
- 📱 **レスポンシブ**: モバイル・デスクトップ完全対応
- 🔗 **Discord埋め込み対応**: iframe内でもスムーズに動作

## 🚀 デモ

[デモを試す](https://your-username.github.io/pdf-screenshot-app/)

Discord埋め込みデモも用意しています:
[Discord埋め込みデモ](https://your-username.github.io/pdf-screenshot-app/discord-embed.html)

## 📦 使い方

### オンラインで使用

1. [アプリにアクセス](https://your-username.github.io/pdf-screenshot-app/)
2. PDFファイルをアップロード
3. 「全ページをスクリーンショット」をクリック
4. 完成した画像をダウンロード

### ローカルで実行

```bash
# リポジトリをクローン
git clone https://github.com/your-username/pdf-screenshot-app.git
cd pdf-screenshot-app

# 開発サーバーを起動
npx serve .

# ブラウザで開く
# http://localhost:3000
```

## 🛠️ 技術スタック

- **PDF処理**: [PDF.js](https://mozilla.github.io/pdf.js/) v3.11.174
- **ZIP生成**: [JSZip](https://stoutner.com/privacy-browser-android/jszip/) v3.10.1
- **ファイル保存**: [FileSaver.js](https://github.com/eligrey/FileSaver.js/) v2.0.5
- **スタイリング**: Vanilla CSS（グラスモーフィズム、グラデーション、アニメーション）
- **フォント**: Google Fonts (Inter)

## 📂 プロジェクト構成

```
pdf-screenshot-app/
├── index.html           # メインHTML
├── style.css            # スタイルシート
├── app.js               # JavaScript（PDF処理・ZIP生成）
├── discord-embed.html   # Discord埋め込みデモ
└── README.md            # このファイル
```

## 💡 Discordでの利用

このアプリはDiscordの埋め込みビューに最適化されています。

1. 公開URLをDiscordチャンネルに貼り付け
2. 埋め込みプレビューが自動表示
3. Discord内で直接利用可能

### デプロイ方法

#### GitHub Pages（推奨）

```bash
# 1. GitHubリポジトリを作成
# 2. コードをプッシュ
git add .
git commit -m "Initial commit"
git push origin main

# 3. Settings > Pages で main ブランチを公開
```

#### Vercel

```bash
npm i -g vercel
vercel
```

#### Netlify

```bash
npm i -g netlify-cli
netlify deploy
```

## 🎨 特徴的なデザイン

- **グラスモーフィズム**: 半透明＋blur効果で洗練された見た目
- **動的グラデーション**: 紫〜ピンク〜ブルーの美しい背景
- **マイクロアニメーション**: ホバー効果、フェードイン、フローティング
- **ダークモード**: 目に優しいダークテーマ

## 🔧 カスタマイズ

### 画像品質の変更

`app.js` の `renderPageToImage` 関数でスケールを調整:

```javascript
const scale = 2.0; // デフォルト: 2.0（高品質）
```

### カラーテーマの変更

`style.css` のCSS変数を編集:

```css
:root {
    --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --dark-bg: #0f0f23;
    /* その他の変数... */
}
```

## 📄 ライセンス

MIT License - 自由に使用・改変・配布できます

## 🤝 コントリビューション

プルリクエスト歓迎！バグ報告や機能提案はIssuesでお願いします。

## 📮 お問い合わせ

質問やフィードバックがあれば、お気軽にIssueを作成してください。

---

Made with ❤️ using PDF.js
