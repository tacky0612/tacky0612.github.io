# tacky0612.github.io

[tacky0612](https://github.com/tacky0612) の個人ポートフォリオサイトのソースコードです。

- サイト: https://tacky0612.github.io
- Storybook: https://tacky0612.github.io/storybook/

## 技術スタック

- **React** + **TypeScript** — UI（トップとキャリアの 2 ページ。ルーターは使わず Vite のマルチページ構成）
- **Vite** — 開発サーバー / ビルド
- **Tailwind CSS** v4 — スタイリング（`@tailwindcss/postcss` 経由。色とフォントは `@theme` で定義）
- **react-icons** — アイコン
- **Storybook** — コンポーネントカタログ
- **Vitest** + **Testing Library** + **vitest-axe** — ユニットテスト / アクセシビリティテスト
- **ESLint**（typescript-eslint）/ **Prettier** — 静的解析 / 整形

各バージョンは [`package.json`](./package.json) を参照してください。

## セットアップ

### 前提条件

- **Node.js 22.12 以上**（Storybook 11 などの要件。[`.nvmrc`](./.nvmrc) で指定）
- npm（`package-lock.json` を使用）

### インストール

```bash
git clone https://github.com/tacky0612/tacky0612.github.io.git
cd tacky0612.github.io

nvm use       # .nvmrc の Node を使う場合
npm install
```

## 開発

```bash
npm run dev          # アプリ (http://localhost:5173) と Storybook (http://localhost:6006) を同時起動
npm run dev:app      # アプリのみ
npm run storybook    # Storybook のみ
```

開発サーバーでは `/storybook` が Storybook にプロキシされます。

## コマンド一覧

| コマンド                                | 内容                                                     |
| --------------------------------------- | -------------------------------------------------------- |
| `npm run build`                         | アプリ + Storybook を `dist/` にビルド（デプロイと同じ） |
| `npm run build:app` / `build:storybook` | 個別にビルド                                             |
| `npm run preview`                       | ビルド成果物のプレビュー                                 |
| `npm run lint` / `lint:fix`             | ESLint                                                   |
| `npm run typecheck`                     | 型チェック（`tsc --noEmit`）                             |
| `npm run format` / `format:check`       | Prettier による整形 / 整形チェック（`src/` 対象）        |
| `npm run test` / `test:watch`           | Vitest（1 回実行 / 監視モード）                          |
| `npm run coverage`                      | カバレッジ付きテスト（`coverage/` に出力）               |

PR を出す前に、CI と同じチェックをローカルで実行できます:

```bash
npm run lint && npm run typecheck && npm run test && npm run format:check
```

## ディレクトリ構成

```
index.html          # トップ（/）
career/index.html   # キャリア（/career/）
src/
├── main.tsx        # トップのエントリ
├── career.tsx      # キャリアのエントリ
├── data/           # 表示内容（プロフィール・スキル・キャリアなど）。内容の変更はここ
├── components/
│   ├── ui/         # 汎用部品（Section, ExternalLink, IconLink, BrandIcon）
│   ├── sections/   # ページの各セクション
│   └── layout/     # Header, Footer, Layout
├── pages/          # HomePage, CareerPage
└── test/           # テストのセットアップ
public/images/      # 画像などの静的アセット
```

## CI / デプロイ

- **PR**: lint / typecheck / build、ユニットテスト、整形・`console.*` チェック、依存関係の監査、Lighthouse、CodeQL を実行します。
- **デプロイ**: `main` への push で GitHub Actions がビルドし、GitHub Pages に公開します。
- **依存関係の更新**: Dependabot が週次で PR を作成します（patch / minor は CI 通過後に自動マージ）。
