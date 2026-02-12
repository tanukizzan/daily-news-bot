// --- 設定エリア ---
const DISCORD_WEBHOOK_URL = "YOUR_WEBHOOK_URL_HERE";

// 取得したいRSSのリスト
const RSS_FEEDS = [
  {
    name: "Google News: ヘッドライン",
    url: "https://news.google.com/rss/topics/CAAqJggKIiBDQkFTRWdvSUwyMHZNRFZxYUdjU0FtcGhHZ0pLVUNnQVAB?hl=ja&gl=JP&ceid=JP:ja",
    color: 0x4285F4
  },
  {
    name: "Yahoo! News: 主要",
    url: "https://news.yahoo.co.jp/rss/topics/top-picks.xml",
    color: 0xFF0000
  },
];

// まとめて送る記事の上限数
const MAX_ITEMS = 7;
// ------------------

function main() {
  // 設定したRSSリストを順番に処理する
  for (let i = 0; i < RSS_FEEDS.length; i++) {
    const feed = RSS_FEEDS[i];
    
    try {
      processFeed(feed);
    } catch (e) {
      console.error(`${feed.name} の処理中にエラーが発生しました: ${e.toString()}`);
    }

    // Discordのレート制限（連続送信制限）を避けるため、次のRSS処理まで2秒待つ
    Utilities.sleep(2000);
  }
}

// 個別のRSSを処理して送信データを作る関数
function processFeed(feedData) {
  const xml = UrlFetchApp.fetch(feedData.url).getContentText();
  const document = XmlService.parse(xml);
  const root = document.getRootElement();
  const channel = root.getChild('channel');
  const items = channel.getChildren('item');

  if (!items || items.length === 0) {
    console.log(`${feedData.name}: 記事がありませんでした`);
    return;
  }

  // 直近の記事を取得
  const targetItems = items.slice(0, MAX_ITEMS);

  let messageBody = "";

  for (let j = 0; j < targetItems.length; j++) {
    const item = targetItems[j];
    let title = item.getChildText('title');
    if (title) {
      title = title.trim().replace(/[\r\n]+/g, ' ');
    };
    const link = item.getChildText('link');
    
    // 見出し作成 [タイトル](URL)
    messageBody += `▶︎ [${title}](${link})\n`;
  }

  // 送信実行
  postToDiscord(feedData.name, messageBody, feedData.color);
}

// Discord送信関数
function postToDiscord(feedName, descriptionText, colorCode) {
  const embed = {
    "title": `📰 ${feedName}`, // RSSごとの名前を表示
    "description": descriptionText,
    "color": colorCode || 0x4285F4,
    "footer": {
      "text": "Daily News Bot"
    },
    "timestamp": new Date().toISOString()
  };

  const payload = {
    "embeds": [embed]
  };

  const options = {
    "method": "post",
    "contentType": "application/json",
    "payload": JSON.stringify(payload),
    "muteHttpExceptions": true
  };

  try {
    const response = UrlFetchApp.fetch(DISCORD_WEBHOOK_URL, options);
    console.log(`${feedName}: 送信成功 (Response: ${response.getResponseCode()})`);
  } catch (e) {
    console.error(`${feedName}: 送信失敗 - ${e.toString()}`);
  }
}