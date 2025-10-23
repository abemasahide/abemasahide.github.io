# チーム稼働率ダッシュボード

Next.js + TypeScript + Tailwind CSSで作成したチームメンバーの稼働時間を可視化するダッシュボードです。

## 機能

- メンバー別の稼働時間を横棒グラフで表示
- 平均稼働時間、最大稼働時間、チームメンバー数の統計表示
- レスポンシブデザイン対応
- シンプルで見やすいUI

## セットアップ

```bash
cd dashboard
npm install
```

## 開発サーバーの起動

```bash
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

## データのカスタマイズ

`app/page.tsx` の `initialData` を編集することで、メンバー名と稼働時間を変更できます。

```typescript
const initialData: TeamMember[] = [
  { name: '田中太郎', hours: 160 },
  { name: '佐藤花子', hours: 145 },
  // ...
];
```

## ビルド

```bash
npm run build
npm start
```

## 技術スタック

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
