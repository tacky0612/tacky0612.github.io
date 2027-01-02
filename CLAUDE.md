# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 概要

`tacky0612` の個人ポートフォリオサイト。React + TypeScript + Vite で構築し、GitHub Pages に自動デプロイされる静的サイト（トップとキャリアの 2 ページ）。セットアップ・コマンド一覧・ディレクトリ構成など人向けの説明は `README.md` にあり、このファイルは作業時の規約と注意点に絞る。

- **Node.js 22.12 以上が必須**（Storybook 11 などの要件）。`.nvmrc` と `package.json` の `engines` で指定し、CI も `.nvmrc` を参照する。ローカルの Node が新しすぎると CI との差に気づけないので、Node 要件の絡む変更は CI の結果まで確認する。
- パッケージマネージャは npm のみ（`package-lock.json`）。

## コマンド

```bash
npm run dev            # Vite (5173) と Storybook (6006) を同時起動
npm run build          # アプリ + Storybook を dist/ にビルド（デプロイと同じ）
npm run lint           # ESLint（--fix は lint:fix）
npm run typecheck      # tsc --noEmit
npm run format         # Prettier で src/ を整形（format:check で確認のみ）
npm run test           # Vitest（1回実行）。test:watch は監視モード
npm run coverage       # Vitest + カバレッジ（coverage/ に出力）
```

**PR 前には CI で失敗する項目をローカルで確認する:**

```bash
npm run lint && npm run typecheck && npm run test && npm run format:check && npm run build
```

`vite build` と Vitest は型チェックをしない。型エラーは `npm run typecheck` でしか検出されない。

## テスト

**Vitest + Testing Library**（jsdom 環境）。テストは対象と同じ階層に `Xxx.test.tsx` として置く。セットアップは `src/test/setup.ts`（jest-dom マッチャー登録・`cleanup`・`vitest-axe` マッチャー登録）。アクセシビリティ検証は `vitest-axe` の `axe()` + `toHaveNoViolations()` を `*.a11y.test.tsx` で行う。UI の見た目確認は Storybook。

## アーキテクチャ

ルーターを持たない **Vite のマルチページ構成**。ページごとに HTML とエントリがある:

| URL        | HTML                | エントリ         | ページ                     |
| ---------- | ------------------- | ---------------- | -------------------------- |
| `/`        | `index.html`        | `src/main.tsx`   | `src/pages/HomePage.tsx`   |
| `/career/` | `career/index.html` | `src/career.tsx` | `src/pages/CareerPage.tsx` |

ページを追加するときは、HTML・エントリを作り、`vite.config.js` の `build.rollupOptions.input` に足し、`Header` の `navItems` と `PageKey` を更新する。各エントリは `Layout`（`current` で現在のページを渡す）でページを包む。

**表示内容のデータは `src/data/` に型付きで集約**している（型は `src/data/types.ts`）。プロフィール・得意な領域・スキル・個人制作・キャリア/資格を変えるときはコンポーネントではなくここを編集する。キャリアの出来事（`careerEvents`）は新しい順に並べる（`data.test.ts` で検証）。

コンポーネントは 3 層に分離され、それぞれ `ComponentName/ComponentName.tsx` と `ComponentName.stories.tsx` をペアで持つ:

- `src/components/ui/` — 汎用部品（`Section`, `ExternalLink`, `IconLink`, `BrandIcon`）。`Section` は `tone`（white / blue / pale / navy / mist）で背景色を切り替え、色面でセクションにメリハリをつける。
- `src/components/sections/` — ページの各セクション。Home: `Hero` / `Strengths`（得意な領域のカルーセル。CSS の scroll-snap で横に並べ、表示中のスライドは IntersectionObserver で判定する。自動では切り替えない）/ `Skills` / `Projects` / `Certifications` / `CareerHighlights` / `SocialLinks`。キャリア: `CareerTimeline`（PC では中央線の左に学歴・職歴、右に資格。種類で絞り込める）。
- `src/components/layout/` — `Header`（スマホではハンバーガーメニュー）, `Footer`, `Layout`, `SectionNav`（PC 表示＝1280px 以上で右端に出すページ内リンク。表示中の判定は `findActiveSection`。移動先は `src/data/sections.ts` で、各 `Section` の `id` と一致させる）。

アイコンは `react-icons`（`si` = ブランド、`fa` = 汎用）を使う。ブランドアイコンの色は各ブランドの色を `text-[#xxxxxx]` で指定する。公式の配布素材を使うロゴ（OpenTelemetry・Python）と、react-icons にないロゴ（はてなブログ・AtCoder）は `public/images/logos/` に置き、データでは `{ imageSrc }` で指定する。

**ロゴは各社の商標ガイドラインに従う。** ブランドロゴを足すときは、先に各社の規定を確認する:

- AWS・Claude（Anthropic）のロゴは許諾なしでは使えないため、汎用アイコン（`FaCloud`・`FaRobot` など）で表す。AWS 認定は、Credly の正規バッジ（`public/images/logos/aws-certified-solutions-architect-associate.png`）を加工せず、白い背景の上に単独で置く（`CareerEvent.badge`）。
- GitHub・X のロゴは黒か白のみ（`text-black`）。
- Instagram は単色のグリフ（黒を推奨、29px 以上、周りにグリフの半分以上の余白）。YouTube は公式の赤・Almost Black（`#212121`）・白のみ。Storybook は公式素材を自由に使い、カスタマイズしてよい（リンク欄では黒）。
- OpenTelemetry・Python は公式の配色でしか使えない。react-icons の単色アイコンは使わず、公式の配布ファイル（`public/images/logos/`）を使う。濃い背景に置くときは、色を変えずに白い台に載せる。
- ロゴの色は公式の色のままにする（白抜き・色替えをしない）。フッターの商標表記は消さない。

新規コンポーネント追加時は同じ `Xxx/Xxx.tsx` + `Xxx/Xxx.stories.tsx` の構成に従う（Storybook は `src/**/*.stories.tsx` を自動収集）。

**ストーリーの書き方:** セクションの `Default` ストーリーは、デザイン確認用の仮データ（`src/stories/placeholders.ts`。仮の文言とダミー画像 `public/images/placeholder/`）で表示し、実際の内容は `RealData`（表示名「実データ」）ストーリーで確認する。そのため、セクションは表示するデータを props で受け取り、省略時に `src/data/` の実データを使う作りにする。ページ全体は `Pages/HomePage`・`Pages/CareerPage` で確認できる。

## 規約・注意点

- **スタイリングは Tailwind（v4）のユーティリティクラスのみ**。className を組み立てる際はテンプレートリテラルで結合する。インラインの `style` は使わない（値が実行時に決まるものが必要になったときだけ例外とする）。
- **色とフォントは `src/index.css` の `@theme` にデザイントークンとして定義**している（`ink` / `muted` / `brand` / `brand-dark` / `tint` / `pale` / `mist` / `line` / `rail`、`font-sans`）。`bg-ink`・`text-brand` のように使い、同じ色の16進数を直接書かない。
- スマホ対応は `max-sm:`（640px 未満）、キャリアのタイムラインの 1 列表示は `max-md:`（768px 未満）で切り替える。
- アニメーション（`transition-*` を含む）は `motion-reduce:transition-none` などで止められるようにする。
- フォントは `index.html` / `career/index.html` で Google Fonts を preload で読み込む。使う太さ（Inter 400/700/800/900、Noto Sans JP 400/700/900）以外を足さない。タッチ対象は 44px 以上（`min-h-11` / `size-11`）を確保する。
- **ESLint は `typescript-eslint` 経由で `.js` / `.jsx` / `.ts` / `.tsx` を検査**する。
- TypeScript は `strict` かつ `noUnusedLocals` / `noUnusedParameters` 有効。未使用の import / 変数は typecheck を通らない。
- `src/` に `console.*` を残すと CI が失敗する。
- Vite の `base: './'`（相対パス）で GitHub Pages に対応。`public/` の静的アセットとページ間のリンクは `/images/...`・`/career/` のように絶対パスで書く（サイトはドメイン直下で公開される）。Storybook も `staticDirs: ['../public']` で同じパスを使う。存在しないパスを参照しないこと。
- 開発時、Vite は `/storybook` を 6006 の Storybook にプロキシする（`vite.config.js`）。本番では `dist/storybook/` に Storybook が出力され、`/storybook/` で公開される。
- `.storybook/storybook.lock` は Storybook CLI が書き込むファイル。手で編集せず、CLI が変更したらそのままコミットする。

## CI / デプロイ

- **PR validation** (`pr-validation.yml`): `main` への PR で lint / typecheck / build（アプリ + Storybook）、Vitest カバレッジ、Prettier 整形チェック、`src/` の `console.*` 検出を実行。**整形崩れと `console.*` は CI を失敗させる**（`npm audit` のみ情報提供扱い）。
- **CodeQL** (`codeql.yml`): push / PR / 週次で JS/TS の静的セキュリティ解析。
- **Lighthouse CI** (`lighthouse.yml` + `lighthouserc.json`): PR で `build:app` の `dist/` を監査。accessibility / SEO は 0.9 未満で失敗、performance / best-practices は警告。
- **Deploy** (`deploy.yml`): `main` push で `npm run build` → `dist/` を GitHub Pages へ公開。

### 必須チェック（ルールセット）

`main` はリポジトリのルールセット `main_protection` で保護されており（classic な branch protection ではない。`gh api repos/{owner}/{repo}/rulesets` で確認する）、次のジョブ名が必須チェックになっている:

- `Lint / Typecheck / Build (22.x)`（matrix の値がジョブ名に入る）
- `Unit Tests`
- `Format / Console`

**ジョブ名・matrix の値を変えると、必須チェックが報告されずに全 PR がマージできなくなる。** 変更する場合はルールセット側も同時に更新する。

## Dependabot

`.github/dependabot.yml` で npm / github-actions を週次更新。patch / minor は `dependabot-auto-merge.yml` で自動マージ（グループ PR は含まれる最大の更新種別で判定される）。

- **`storybook` と `@storybook/*` はグループ化し、major も含めて同時に更新する。** peer で同一メジャーを要求するため、片方だけ上げると `npm ci` が ERESOLVE で失敗する。
- **`typescript` の major 更新は ignore 中。** `typescript-eslint` の peer が TypeScript 7 に未対応のため。対応したら ignore を削除する。
- Dependabot PR の CI が全ジョブ失敗している場合は、まず `npm ci` の ERESOLVE（peer の衝突）を疑う。
- 手動でメジャー更新する際、`npm install` がロックファイルの古いエントリに引きずられて ERESOLVE になることがある。その場合は `package-lock.json` から該当パッケージ群（例: `node_modules/@storybook/*`）のエントリを削除して `npm install` し直し、`rm -rf node_modules && npm ci` で再現性を確認する。
