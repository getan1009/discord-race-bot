# Discord Race Bot

昔の `discord.js` コードを、現在の `discord.js v14` で動く形に整理したBotです。

## できること

- `.g1` : G1レースからランダム表示
- `.g2` : G2レースからランダム表示
- `.g3` : G3レースからランダム表示
- `.all` : 全レースからランダム表示
- `.日本ダービー!!` のように入力 : レース情報を返信
- `出てこい私のウマ娘ちゃん` または `.uma` : ウマ娘ランダム召喚
- `にゃ～ん` / `にゃーん` : `にゃ～ん` と返信
- Botにメンション + `おみくじ` : 全レースからランダム表示

## 1. 必要なもの

- Node.js 20以上
- Discord Bot Token

## 2. インストール

```bash
npm install
```

## 3. `.env` を作る

`.env.example` をコピーして `.env` を作成します。

```bash
cp .env.example .env
```

Windowsの場合は、エクスプローラーで `.env.example` をコピーして、名前を `.env` に変更しても大丈夫です。

`.env` の中身を以下のように変更してください。

```env
DISCORD_BOT_TOKEN=あなたのBotトークン
PORT=3000
```

## 4. Discord Developer Portal の設定

このBotはメッセージ本文を読んで `.g1` などに反応します。

そのため、Discord Developer Portal の Bot 設定で以下を有効にしてください。

- MESSAGE CONTENT INTENT

さらに、Botをサーバーに招待するときは以下の権限が必要です。

- View Channels
- Send Messages
- Read Message History

OAuth2 URL Generator では、Scopes に以下を入れます。

- bot
- applications.commands

## 5. 起動

```bash
npm start
```

コンソールに `Bot準備完了～` と表示されたら起動成功です。

## 6. 動作確認

Discordで以下を入力してください。

```text
.g1
```

G1レース名が返ってくれば成功です。

## 7. Render / Railway などに置く場合

環境変数に以下を設定してください。

```env
DISCORD_BOT_TOKEN=あなたのBotトークン
```

このBotには簡易HTTPサーバーも入っているので、Webサービス型のホスティングでもヘルスチェックできます。
