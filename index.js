const http = require("http");
const {
  ActivityType,
  Client,
  Events,
  GatewayIntentBits,
} = require("discord.js");
require("dotenv").config();

const { raceLists, raceInfo, umaMusumeLines } = require("./data");

const token = process.env.DISCORD_BOT_TOKEN;
const port = process.env.PORT || 3000;

if (!token) {
  console.error("DISCORD_BOT_TOKEN が設定されていません。.env または環境変数に設定してください。");
  process.exit(1);
}

// Webサービスとして起動確認できるようにする簡易HTTPサーバー。
// Render / Railway などでヘルスチェック用に使えます。
http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Discord Bot is active now\n");
  })
  .listen(port, () => {
    console.log(`Health check server is running on port ${port}`);
  });

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once(Events.ClientReady, (readyClient) => {
  console.log(`Bot準備完了～: ${readyClient.user.tag}`);

  readyClient.user.setPresence({
    activities: [{ name: "げーむ", type: ActivityType.Playing }],
    status: "online",
  });
});

client.on(Events.MessageCreate, async (message) => {
  try {
    if (message.author.bot) return;

    const content = message.content.trim();
    const mentioned = message.mentions.has(client.user);

    // にゃ～ん / にゃーん
    if (/にゃ～ん|にゃーん/.test(content)) {
      await message.channel.send("にゃ～ん");
      return;
    }

    // レースおみくじ
    if (/^\.g1\b/.test(content)) {
      await sendLottery(message, raceLists.g1);
      return;
    }

    if (/^\.g2\b/.test(content)) {
      await sendLottery(message, raceLists.g2);
      return;
    }

    if (/^\.g3\b/.test(content)) {
      await sendLottery(message, raceLists.g3);
      return;
    }

    if (/^\.all\b/.test(content) || (mentioned && /おみくじ/.test(content))) {
      await sendLottery(message, raceLists.all);
      return;
    }

    // ウマ娘ランダム召喚
    if (/^出てこい私のウマ娘ちゃん/.test(content) || /^\.uma\b/.test(content)) {
      await sendLottery(message, umaMusumeLines);
      return;
    }

    // レース詳細: 「.日本ダービー!!」のように入力
    if (content.startsWith(".")) {
      const key = content.slice(1);
      if (raceInfo[key]) {
        await message.reply(raceInfo[key]);
        return;
      }
    }

    // メンションだけされた場合
    if (mentioned) {
      await message.reply("呼びましたか？");
      return;
    }

    // ヘルプ
    if (content === ".help" || content === ".ヘルプ") {
      await message.channel.send(
        [
          "使えるコマンドです。",
          "`.g1` : G1レースからランダム",
          "`.g2` : G2レースからランダム",
          "`.g3` : G3レースからランダム",
          "`.all` : 全レースからランダム",
          "`.日本ダービー!!` : レース情報を表示",
          "`出てこい私のウマ娘ちゃん` または `.uma` : ウマ娘ランダム召喚",
          "`にゃ～ん` / `にゃーん` : にゃ～んと返事",
          "Botにメンション + `おみくじ` : 全レースからランダム",
        ].join("\n")
      );
    }
  } catch (error) {
    console.error("messageCreate error:", error);
  }
});

async function sendLottery(message, items) {
  if (!items || items.length === 0) {
    await message.channel.send("候補がありません。");
    return;
  }

  const selected = items[Math.floor(Math.random() * items.length)];
  await message.channel.send(selected);
}

client.login(token);
