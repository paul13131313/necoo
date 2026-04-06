# Nec∞ (ネコー) アーキテクチャ設計

## コンセプト
猫のショート動画が無限に流れ続けるWebアプリ。クリック不要・自動再生・ショート動画のみ。

---

## 技術スタック

| レイヤー | 技術 | 理由 |
|---------|------|------|
| フレームワーク | Next.js 14 (App Router) | SSR/ISR対応、画像最適化、デプロイ容易 |
| スタイリング | Tailwind CSS | 高速開発、レスポンシブ |
| 動画プレイヤー | HTML5 `<video>` + Intersection Observer | ネイティブ再生、画面内のみ自動再生 |
| 状態管理 | Zustand | 軽量、フィード状態・音声管理 |
| 動画ソース | 外部API（後述） | 初期はモック → 段階的にAPI接続 |
| デプロイ | Vercel | Next.jsとの親和性 |
| (将来) DB | Supabase or PlanetScale | ユーザーデータ、お気に入り等 |

---

## 動画ソース戦略

### Phase 1: モック動画
- `/public/videos/` にサンプル猫動画を数本配置
- 開発・UI確認用

### Phase 2: 外部API接続
候補:
1. **Pexels API** (推奨) — 無料、猫の動画検索可、MP4直リンク取得可
2. **Pixabay API** — 無料枠あり、動画検索対応
3. **The Cat API** — 画像メイン（動画は限定的）

→ **Pexels API を第一候補** とする。
  - `GET /videos/search?query=cat&per_page=20`
  - レスポンスに MP4 URL あり
  - 無料で月間 200リクエスト（十分）

### Phase 3: 自前コンテンツ管理
- Supabase Storage or Cloudflare R2 に動画アップロード
- 管理画面でキュレーション

---

## アプリ構成

```
necoo/
├── app/
│   ├── layout.tsx          # ルートレイアウト（フォント、メタデータ）
│   ├── page.tsx            # メインフィードページ
│   └── api/
│       └── videos/
│           └── route.ts    # 動画取得API（外部APIラッパー）
├── components/
│   ├── Feed.tsx            # 無限スクロールフィードコンテナ
│   ├── VideoCard.tsx       # 個別動画カード（自動再生ロジック）
│   ├── Logo.tsx            # Nec∞ ロゴ SVG
│   └── Header.tsx          # 固定ヘッダー
├── lib/
│   ├── pexels.ts           # Pexels API クライアント
│   ├── store.ts            # Zustand ストア
│   └── types.ts            # 型定義
├── public/
│   └── videos/             # モック動画（Phase 1）
├── tailwind.config.ts
├── next.config.ts
└── .env.local              # PEXELS_API_KEY
```

---

## コアロジック

### 1. 無限スクロール (Feed.tsx)
```
- Intersection Observer で末尾検知
- 次ページの動画を取得・追加
- ロード中はスケルトン表示
```

### 2. 自動再生 (VideoCard.tsx)
```
- Intersection Observer (threshold: 0.6)
- 画面の中央に来た動画だけ再生
- 画面外に出たら pause + currentTime = 0
- muted 状態で自動再生（ブラウザ制約対応）
- タップで mute/unmute 切り替え
```

### 3. 音声切り替え
```
- スケッチ仕様: 音は画面中央の映像のものに自動で切り替わる
- 実装: アクティブ動画のみ unmute 可能
- グローバル mute 状態を Zustand で管理
```

### 4. ショート動画フィルタ
```
- スケッチ仕様: 1分以上の長尺なし、ショートのみ
- API取得時に duration でフィルタ (< 60秒)
- UI上ではプログレスバー等は不要（スケッチに無い）
```

---

## レスポンシブ設計

| 画面 | レイアウト |
|------|-----------|
| モバイル (< 640px) | フルブリード、動画は画面幅100% |
| タブレット (640-1024px) | 中央寄せ、max-width: 480px |
| デスクトップ (> 1024px) | 中央寄せ、max-width: 420px、スマホ風 |

---

## 実装順序

### Step 1: プロジェクト初期化
- Next.js + Tailwind セットアップ
- 基本ファイル構成作成

### Step 2: フィードUI
- Logo, Header, Feed, VideoCard コンポーネント
- モック動画でシームレススクロール実装

### Step 3: 自動再生ロジック
- Intersection Observer による再生/停止
- 音声の自動切り替え

### Step 4: Pexels API 接続
- API Route でプロキシ
- 実際の猫動画をフィード

### Step 5: 無限スクロール完成
- ページネーション
- ローディング状態

### Step 6: 仕上げ
- パフォーマンス最適化（動画プリロード）
- OGP / メタデータ
- Vercel デプロイ
