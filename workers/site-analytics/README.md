# lh.tools の閲覧と行動の計測

- **閲覧**は既存の Cloudflare Web Analytics。対象サイト `lh.tools` の Paths でページごとに見る。リダイレクト6ページは既存の閲覧ビーコンをそのまま使う。この数値と下記のストアクリックは同じ操作を数える場合があるため合算しない。
- **行動**は Cloudflare D1 の `lh-tools-site-analytics` にUTC日別で集計。動画再生開始と完了は同じページ表示中、動画要素ごとにそれぞれ最初の1回を記録する。問い合わせはリンククリック、ストアは公式App Store・Google Playのリンクや既存のストア中継ページへのクリック。公開サイトの標準のリンクとHTML動画が対象。問い合わせの送信完了、インストール、外部埋め込みプレーヤー内の再生はこの指標に含まれない。
- 行動の送信内容はイベント名、ページパス、言語、ストア種別のみ。クエリ・フラグメント・フォーム入力・紹介元・個人識別子をイベントに含めない。ブラウザからの送信に認証情報を付けず、GPCまたはDNTが有効な場合は行動の送信を停止する。
- AI検索での回答引用は [#271](https://github.com/life-hack-tools/life-hack-tools.github.io/issues/271) で別途計測する。

## 確認と公開

ルートから `python3 scripts/check-site-analytics.py` を実行する。公開HTMLを追加するときは既存のHTMLを参考に、閲覧ビーコンと `/assets/site-analytics.js` を1回ずつ追加する。GitHub Actionsでもタグの過不足を検査する。

公開時はこのディレクトリの `wrangler.toml` を指定して、先に `wrangler d1 migrations apply lh-tools-site-analytics --remote` を実行し、その後 Worker をデプロイする。公開ページから受け付けるオリジンは `https://lh.tools`。

ブラウザで動画やリンクを操作し、`POST /event` の 204 を確認する。Cloudflare Dashboard → Storage & databases → D1 → `lh-tools-site-analytics` → Console で日別集計を確認できる。公開確認に使う `/dev/analytics-smoke/` のイベントは集計表示から除外する。

```sql
SELECT event, path, locale, store, SUM(events) AS total_events
FROM daily_events
WHERE day >= date('now', '-6 days')
  AND path <> '/dev/analytics-smoke/'
GROUP BY event, path, locale, store
ORDER BY total_events DESC
LIMIT 1000;
```

[Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/) · [D1 Console](https://developers.cloudflare.com/d1/get-started/)
