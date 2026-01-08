# 実装計画書 - 接骨院Webサイト (デモ版)

本計画書は、Next.js App Router、Tailwind CSSを用いた当該Webサイトの構築手順、およびCloudflare Pagesへのデプロイ手順を定義するものです。

## ユーザー確認事項
> [!IMPORTANT]
> **プロジェクト初期化**: 現在のディレクトリには `docs` しか存在しません。このディレクトリ直下に Next.js プロジェクトを初期化します。
> **デプロイ設定**: `wrangler.json` を作成し、`nodejs_compat` フラグを設定します。

## 変更内容・手順

### Phase 1: プロジェクト初期化と設定
#### [NEW] Next.js セットアップ
*   Next.js プロジェクトの初期化: `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm`
*   **依存ライブラリのインストール**:
    *   `clsx`, `tailwind-merge`: 動的なクラス名の結合用
    *   `lucide-react`: アイコン用

#### [NEW] Cloudflare Pages 設定
*   `wrangler.json` の作成（`nodejs_compat` フラグ付き）。
*   `package.json` にビルドスクリプト `pages:build` を追加。

### Phase 2: デザインシステムと基盤の実装
#### [MODIFY] tailwind.config.ts
*   `docs/design-system.xml` に基づくカラー（Healing Green, Warm Base等）、フォント、拡張設定の定義。

#### [MODIFY] globals.css
*   ベースフォント、背景色の設定。

#### [NEW] src/lib/utils.ts
*   `cn()` ユーティリティ関数の実装。

#### [NEW] src/lib/data.ts
*   デモ用の静的データ（メニュー、お知らせ、医院情報）の定義。

### Phase 3: コンポーネント開発
#### [NEW] 共通コンポーネント
*   `src/components/ui/Button.tsx`: 予約ボタン、LINEボタン等。
*   `src/components/ui/SectionTitle.tsx`: 統一されたセクション見出し。
*   `src/components/ui/Card.tsx`: サービスや特徴紹介用カード。
*   `src/components/layout/Header.tsx`: ナビゲーションとロゴ。
*   `src/components/layout/Footer.tsx`: サイトマップと連絡先。
*   `src/components/layout/StickyCta.tsx`: スマホ用画面下部固定ボタン。

### Phase 4: ページ実装
#### [NEW] トップページ (src/app/page.tsx)
*   各セクションの実装: Hero, NewsTicker, Problem, Features, Flow, MenuDigest, Greeting, Access, CTA。

#### [NEW] 下層ページ
*   `src/app/about/page.tsx`: 当院について・スタッフ紹介。
*   `src/app/menu/page.tsx`: 全メニュー・料金表。
*   `src/app/news/page.tsx`: お知らせ一覧。
*   `src/app/news/[slug]/page.tsx`: お知らせ詳細。
*   `src/app/contact/page.tsx`: アクセスマップ・基本情報。

## 検証計画

### 自動テスト
*   **Linting**: `npm run lint` による静的解析。
*   **Build**: `npx @cloudflare/next-on-pages` (または `npm run pages:build`) を実行し、ビルドエラーがないことを確認。

### 手動検証
*   **レスポンシブ確認**: ブラウザの開発者ツールを使用し、SP (375px) および PC (1200px+) でのレイアウト崩れがないか確認。
*   **ナビゲーション**: ヘッダー、フッター、ページ内リンクの遷移確認。
*   **外部リンク**: 電話番号リンク(`tel:`)、Googleマップの表示確認。
*   **デザイン再現性**: `design-system.xml` (色、余白) との整合性確認。
