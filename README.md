# React Router v7 + axios + MSW Demo

React Router v7、axios、MSW（Mock Service Worker）を使用したSPAプロジェクトの雛形です。

## 特徴

- **TypeScript**: 完全な型安全性
- **React Router v7**: 最新のルーティング
- **axios**: HTTPクライアント
- **MSW v2**: APIモック（開発環境）
- **型の共有**: API型定義をMSWとaxiosで共有
- **SPA**: サーバーサイドレンダリングなし

## ディレクトリ構造

```
src/
├── api/
│   ├── types/           # API型定義（MSWとaxiosで共有）
│   │   ├── index.ts
│   │   ├── user.ts
│   │   └── notification.ts
│   ├── endpoints/       # axiosエンドポイント関数
│   │   ├── index.ts
│   │   ├── user.ts
│   │   └── notification.ts
│   ├── client.ts        # axiosインスタンス
│   └── index.ts
├── mocks/
│   ├── data/            # モックデータ
│   │   ├── index.ts
│   │   ├── user.ts
│   │   └── notification.ts
│   ├── handlers/        # MSWハンドラー（エンドポイントごとに分割）
│   │   ├── index.ts
│   │   ├── user.ts
│   │   └── notification.ts
│   └── browser.ts       # MSWワーカー設定
├── pages/
│   └── DemoPage.tsx     # デモページ
├── App.tsx
├── main.tsx
└── index.css
```

## セットアップ

```bash
# 依存関係のインストール
npm install

# MSWワーカーの生成
npx msw init public/ --save

# 開発サーバーの起動
npm run dev
```

## 使用方法

### API型定義の追加

1. `src/api/types/` に新しい型定義ファイルを作成
2. `src/api/types/index.ts` でエクスポート

### APIエンドポイントの追加

1. `src/api/endpoints/` に新しいエンドポイントファイルを作成
2. `src/api/endpoints/index.ts` でエクスポート

### MSWハンドラーの追加

1. `src/mocks/data/` にモックデータを作成
2. `src/mocks/handlers/` にハンドラーを作成
3. `src/mocks/handlers/index.ts` でハンドラーをインポート・結合

## 型の共有について

API型定義は `src/api/types/` に一元管理されており、以下の両方で使用されます：

- **axiosエンドポイント関数**: リクエスト/レスポンスの型付け
- **MSWハンドラー**: モックレスポンスの型付け

これにより、型の不整合を防ぎ、開発効率を向上させます。

## スクリプト

- `npm run dev` - 開発サーバー起動
- `npm run build` - プロダクションビルド
- `npm run preview` - ビルド結果のプレビュー
- `npm run lint` - ESLintの実行
