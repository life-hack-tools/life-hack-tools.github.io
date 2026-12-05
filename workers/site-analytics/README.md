# lh.tools の閲覧と行動の計測

- **閲覧**は既存の Cloudflare Web Analytics。対象サイト `lh.tools` の Paths でページごとに見る。リダイレクト6ページは既存の閲覧ビーコンをそのまま使う。この数値と下記のストアクリックは同じ操作を数える場合があるため合算しない。
- **行動**は Cloudflare Workers Analytics Engine の `lh_tools_site_events`。動画再生開始と完了は同じページ表示中、動画要素ごとにそれぞれ最初の1回を記録する。問い合わせはリンククリック、ストアは公式App Store・Google Playのリンクや既存のストア中継ページへのクリック。公開サイトの標準のリンクとHTML動画が対象。問い合わせの送信完了、インストール、外部埋め込みプレーヤー内の再生はこの指標に含まれない。
- 行動の送信内容はイベント名、ページパス、言語、ストア種別のみ。クエリ・フラグメント・フォーム入力・紹介元・個人識別子をイベントに含めない。ブラウザからの送信に認証情報を付けず、GPCまたはDNTが有効な場合は行動の送信を停止する。
- AI検索での回答引用は [#271](https://github.com/life-hack-tools/life-hack-tools.github.io/issues/271) で別途計測する。

## 確認と公開

ルートから `python3 scripts/check-site-analytics.py` を実行する。公開HTMLを追加するときは既存のHTMLを参考に、閲覧ビーコンと `/assets/site-analytics.js` を1回ずつ追加する。GitHub Actionsでもタグの過不足を検査する。

公開承認後、このディレクトリの `wrangler.toml` を指定して Worker をデプロイし、`metrics.lh.tools` を確認する。公開ページから許可するオリジンは `https://lh.tools`。ブラウザで動画やリンクを操作し、`POST /event` の 204 を確認してから Analytics Engine の SQL API で集計する。SQL API はアカウントの読み取り権限を付与した認証情報で実行する。

```sql
SELECT
  index1 AS event,
  blob1 AS path,
  blob2 AS locale,
  blob3 AS store,
  SUM(_sample_interval) AS events
FROM lh_tools_site_events
WHERE timestamp >= NOW() - INTERVAL '7' DAY
GROUP BY index1, blob1, blob2, blob3
ORDER BY events DESC
LIMIT 1000
```

[Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/) · [Analytics Engine SQL API](https://developers.cloudflare.com/analytics/analytics-engine/sql-api/)
