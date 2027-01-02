<div align="center">

<img src="./public/images/icon2.JPG" alt="tacky0612 のアイコン" width="120" />

# tacky0612.github.io

[tacky0612](https://github.com/tacky0612) の個人ポートフォリオサイトのソースコードです。

[![Site](https://img.shields.io/badge/site-tacky0612.github.io-00B7FF?style=flat-square&logo=githubpages&logoColor=white)](https://tacky0612.github.io)
[![Storybook](https://img.shields.io/badge/Storybook-catalog-FF4785?style=flat-square&logo=storybook&logoColor=white)](https://tacky0612.github.io/storybook/)

[![Deploy](https://github.com/tacky0612/tacky0612.github.io/actions/workflows/deploy.yml/badge.svg)](https://github.com/tacky0612/tacky0612.github.io/actions/workflows/deploy.yml)
[![PR Validation](https://github.com/tacky0612/tacky0612.github.io/actions/workflows/pr-validation.yml/badge.svg)](https://github.com/tacky0612/tacky0612.github.io/actions/workflows/pr-validation.yml)
[![CodeQL](https://github.com/tacky0612/tacky0612.github.io/actions/workflows/codeql.yml/badge.svg)](https://github.com/tacky0612/tacky0612.github.io/actions/workflows/codeql.yml)
[![Lighthouse CI](https://github.com/tacky0612/tacky0612.github.io/actions/workflows/lighthouse.yml/badge.svg)](https://github.com/tacky0612/tacky0612.github.io/actions/workflows/lighthouse.yml)

[![Node](https://img.shields.io/badge/node-%3E%3D22.12-339933?style=flat-square&logo=nodedotjs&logoColor=white)](./.nvmrc)
[![Dependabot](https://img.shields.io/badge/Dependabot-enabled-025E8C?style=flat-square&logo=dependabot&logoColor=white)](./.github/dependabot.yml)
[![Last commit](https://img.shields.io/github/last-commit/tacky0612/tacky0612.github.io?style=flat-square)](https://github.com/tacky0612/tacky0612.github.io/commits/main)
[![License: MIT (code)](https://img.shields.io/badge/license-MIT%20%28code%29-blue?style=flat-square)](./LICENSE)

</div>

## 目次

- [技術スタック](#技術スタック)
- [Lighthouse スコア](#lighthouse-スコア)
- [アーキテクチャ](#アーキテクチャ)
- [セットアップ](#セットアップ)
- [開発](#開発)
- [コマンド一覧](#コマンド一覧)
- [ディレクトリ構成](#ディレクトリ構成)
- [CI / デプロイ](#ci--デプロイ)
- [ライセンス](#ライセンス)

## 技術スタック

| 技術                                                                                                                                                                                                                                                | 用途                                                  |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| ![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)                                | UI（ルーターを持たない単一ページ構成）                |
| ![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)                                                                                                                                                     | 開発サーバー / ビルド                                 |
| ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)                                                                                                                           | スタイリング（`@tailwindcss/postcss` 経由）           |
| ![Storybook](https://img.shields.io/badge/Storybook-FF4785?style=for-the-badge&logo=storybook&logoColor=white)                                                                                                                                      | コンポーネントカタログ                                |
| ![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white) ![Testing Library](https://img.shields.io/badge/Testing_Library-E33332?style=for-the-badge&logo=testinglibrary&logoColor=white)               | ユニットテスト / アクセシビリティテスト（vitest-axe） |
| ![ESLint](https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white) ![Prettier](https://img.shields.io/badge/Prettier-F7B93E?style=for-the-badge&logo=prettier&logoColor=black)                                   | 静的解析（typescript-eslint）/ 整形                   |
| ![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white) ![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white) | CI / ホスティング                                     |

各バージョンは [`package.json`](./package.json) を参照してください。

## Lighthouse スコア

| Performance | Accessibility | Best Practices |   SEO   |
| :---------: | :-----------: | :------------: | :-----: |
|   **100**   |    **95**     |    **100**     | **100** |

2027 年 1 月にローカルでビルドした `dist/` を Lighthouse の既定設定（モバイル想定）で計測した値です。PR ごとに [Lighthouse CI](./.github/workflows/lighthouse.yml) でも監査しています（accessibility / SEO は 0.9 未満で失敗）。

## アーキテクチャ

ルーターは持たず、`Header` のアンカーとスムーズスクロールでセクション間を移動します。

```mermaid
graph TD
  main["main.tsx"] --> App["App.tsx"]
  App --> Layout["Layout"]
  Layout --> Header["Header"]
  Layout --> HomePage["HomePage"]
  Layout --> Footer["Footer"]
  HomePage --> Profile["Profile"]
  HomePage --> Skills["Skills"]
  HomePage --> Links["Links"]
  Profile & Skills & Links -.-> UI["ui/（Button, Card, Section, SectionBackground, ExternalLink）"]
```

CI / デプロイの流れ:

```mermaid
flowchart LR
  PR["Pull Request"] --> V["PR Validation<br/>lint / typecheck / build<br/>test / format / console"]
  PR --> LH["Lighthouse CI"]
  PR --> CQ["CodeQL"]
  V & LH & CQ --> M["main へマージ"]
  M --> D["Deploy<br/>npm run build"]
  D --> GP["GitHub Pages<br/>（アプリ + /storybook/）"]
  DB["Dependabot（週次）"] -.-> PR
```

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

<details>
<summary>npm scripts の一覧を表示</summary>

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

</details>

PR を出す前に、CI と同じチェックをローカルで実行できます:

```bash
npm run lint && npm run typecheck && npm run test && npm run format:check && npm run build
```

## ディレクトリ構成

```
src/
├── components/
│   ├── ui/         # 汎用プリミティブ（Button, Card, Section, SectionBackground, ExternalLink）
│   ├── sections/   # ページの各セクション（Profile, Skills, Links）。表示内容はここに記述
│   └── layout/     # Header, Footer, Layout
├── pages/          # HomePage（セクションを並べる）
└── test/           # テストのセットアップ
public/images/      # 画像などの静的アセット
.github/
└── workflows/      # CI / デプロイ
```

## CI / デプロイ

- **PR**: lint / typecheck / build、ユニットテスト、整形・`console.*` チェック、依存関係の監査、Lighthouse、CodeQL を実行します。
- **必須チェック**: `main` はルールセットで保護されており、`Lint / Typecheck / Build (22.x)`・`Unit Tests`・`Format / Console` が通らないとマージできません。
- **デプロイ**: `main` への push で GitHub Actions がビルドし、GitHub Pages に公開します。
- **依存関係の更新**: Dependabot が週次で PR を作成します（patch / minor は CI 通過後に自動マージ）。

## ライセンス

ソースコードは [MIT License](./LICENSE) です。ただし、以下は MIT License の対象外です。

- **個人のコンテンツ**: プロフィール画像・イラスト（`public/images/icon1.JPG`, `public/images/icon2.JPG`）と、`src/components/sections/` に記載したプロフィール文・経歴などの個人情報。© tacky0612. All rights reserved.
- **第三者のロゴ・商標**: `public/images/` 内の AtCoder、はてなブログ、HashiCorp Terraform、.NET などのロゴ。それぞれの権利者に帰属し、識別目的でのみ使用しています。
