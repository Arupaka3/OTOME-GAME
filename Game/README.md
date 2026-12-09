# 千葉理工ラプソディ 〜青春のハーモニー〜（試作版）

大学生活を舞台にした乙女ゲームの試作版です。

## 起動方法

```bash
cd Game
npm install
npm run dev
```

ブラウザで `http://localhost:3000` を開くとプレイできます。

## ストーリーの追加・編集方法

### 1. 月のストーリーを編集する

`src/data/story/` にある JSON ファイルを編集します。

```
april.json    → 4月（出会い）
may.json      → 5月（サークルとの出会い）
...
december.json → 12月（クリスマス）
epilogue.json → エピローグ
```

### 2. シーンの構造

```json
{
  "id": "april_01",
  "background": "campus_entrance",
  "bgm": null,
  "characters": [
    { "id": "kujo", "position": "center" }
  ],
  "dialogues": [
    { "type": "narration", "text": "ナレーション文" },
    { "type": "dialogue", "speaker": "kujo", "text": "セリフ" }
  ]
}
```

### 3. 選択肢の追加

```json
{
  "type": "choice",
  "text": "選択のプロンプト",
  "choices": [
    { "text": "選択肢A", "setRoute": "kujo", "nextScene": "scene_id" },
    { "text": "選択肢B", "setRoute": "miyoshi", "nextScene": "scene_id" }
  ]
}
```

### 4. ルート分岐のシーン

シーンに `"route": "kujo"` を追加すると、そのルートでのみ表示されます。

### 5. 新しい月を追加する

1. `src/data/story/` に新しい JSON ファイルを作成
2. `src/data/config.json` の `months` 配列に追加

### 6. 背景の追加

1. `public/assets/images/backgrounds/` に画像を配置
2. `src/data/config.json` の `backgrounds` に追加

### 7. キャラクター画像の差し替え

`public/assets/images/characters/` に画像を配置し、`src/data/characters.json` のパスを更新。

### 8. BGM/SE の追加

`public/assets/bgm/` または `public/assets/se/` にファイルを配置し、ストーリー JSON の `bgm` フィールドにパスを指定。

## ファイル構成

```
Game/
├── public/assets/        ← 画像・音声素材
├── src/
│   ├── data/
│   │   ├── config.json       ← ゲーム設定（タイトル、テーマ色、背景定義）
│   │   ├── characters.json   ← キャラクター設定
│   │   └── story/            ← 月別ストーリーデータ
│   ├── components/           ← 共通UIコンポーネント
│   ├── screens/              ← 各画面
│   ├── stores/gameStore.js   ← ゲーム状態管理
│   └── utils/                ← セーブ管理、音声管理
├── package.json
└── README.md
```

## 仮置き事項

| 項目 | 仮の値 | 備考 |
|------|--------|------|
| ゲームタイトル | 千葉理工ラプソディ | config.json で変更可 |
| 九条の名前 | 九条 蓮 | characters.json で変更可 |
| 三好の名前 | 三好 陽斗 | characters.json で変更可 |
| 松木の名前 | 松木 奏太 | characters.json で変更可 |
| 佐藤花奈の詳細 | 仮設定 | characters.json で変更可 |
| 8月イベント | 夏休み・花火大会 | story/august.json で変更可 |
| 主人公の趣味 | 未設定 | |
| BGM/SE | 無音 | ファイル配置で有効化 |
| 背景画像 | CSS色のプレースホルダー | 画像配置で差し替え |
| ギャラリーCG | 未登録 | |

## 変更履歴

### 2026-12-09 — 修正: ギャラリー・戻るボタン・名前変更・背景クリック・画像更新 (`d7a9b1b`)

| # | 修正内容 | 変更ファイル |
|---|----------|-------------|
| 1 | ギャラリースロットに `aspect-ratio: 16/9` を追加し、サイズを統一 | `styles.css` |
| 2 | 戻るボタン（btn--secondary）を濃紺背景＋白文字に変更し、視認性を向上 | `styles.css` |
| 3 | オプション画面の初期化ボタンで音量スライダーが正しくリセットされるよう Zustand セレクタを修正 | `OptionScreen.jsx` |
| 4 | 主人公のデフォルト名を「佐藤」→「鈴木」に変更（ストーリー台詞も連動修正） | `gameStore.js`, `characters.json`, `PlayerSetupScreen.jsx`, `april.json`, `may.json`, `july.json`, `august.json`, `october.json`, `december.json` |
| 5 | ゲーム画面の背景クリックでダイアログ送りが可能に（メニュー・選択肢ボタンには影響なし） | `GameScreen.jsx` |
| 6 | 佐藤花奈のプロフィールを2年→1年に変更（台詞の「先輩」→「ちゃん」も修正） | `characters.json`, `april.json`, `july.json`, `june.json` |
| 7 | キャラクター画像を `figs/1/` の新 PNG に差し替え、旧 JPG を削除。`figs/` を `Original/` と `1/` のサブディレクトリに整理 | `characters.json`, `characters/kujo.png`, `miyoshi.png`, `matsuki.png` |
