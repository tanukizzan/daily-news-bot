# Daily News Bot

![outputs-example](./outputs-example.png)

RSSから最新ニュースを取得し、見出し付きリンクのリストをDiscordに定期的に通知するGoogle Apps Script (GAS) です。
複数のRSSフィードを登録して、まとめて通知することができます。

## 機能
- 指定したRSSから最新記事を取得
- 複数のRSSに対応
- DiscordのEmbed（埋め込み）で見やすく表示
- 重複投稿防止（設定による）

## 使い方

1. **Discord Webhookの取得**
   - Discordのチャンネル設定 > 連携サービス > ウェブフック から新しいウェブフックURLを作成・コピーします。

2. **Google Apps Scriptの作成**
   - [Google Apps Script](https://script.google.com/) を開き、新しいプロジェクトを作成します。
   - `code.gs` の内容をコピーして貼り付けます。

3. **設定の変更**
   - コード上部の `const DISCORD_WEBHOOK_URL = "YOUR_WEBHOOK_URL_HERE";` の部分を、手順1で取得したURLに書き換えます。
   - 必要に応じて `RSS_FEEDS` リストにお好きなRSS URLを追加・変更してください。
     - colorはDiscordに表示される埋め込みの色を表す16進数の値を指定します。

4. **トリガーの設定**
   - 左メニューの「トリガー（時計マーク）」から、新しいトリガーを作成します。
   - イベントのソース: `時間主導型`
   - タイプ: `時間ベースのタイマー`（例: 1時間おき、または毎日〇時など）
     - 毎朝起きる時間の1時間前に設定すると、朝のニュースを受け取れます。

## ライセンス
MIT License