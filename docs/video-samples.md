# 操作案内の限定見本

専用リンクを持つ人が閲覧できる。本人認証・有効期限・転送防止はない。送信前に対象素材の外部利用条件を確認する。履歴から鍵を除くため、再読み込み時は元の専用リンクを開き直す。

- 見本ごとに samples/guide-01 の HTML と JS を新しい slug に複製する。サイトマップや公開ナビには追加しない。
- タイトル（title）、説明（description）、尺と言語（duration）、文字起こし（transcript）を文字列で指定した JSON、JPEG、MP4 はリポジトリの外に置く。
- ルートで `node scripts/pack-video-sample.mjs SLUG metadata.json poster.jpg movie.mp4` を実行。鍵はランダム生成し、配布リンクを ~/.config/lhtz-samples/SLUG.url に保存する。リンクを Git、Issue、PR、ログに載せない。ローカルの鍵を失うと再梱包が必要。
- 動画、ポスター、説明は一括で AES-256-GCM 暗号化。公開するのは sample.bin とプレーヤーのみ。ブラウザが全体を取得して復号するため短い見本用。リンクを取り消す場合は配信ファイルを除去する。取得済みのデータや公開 Git 履歴からは回収できない。
- 再生計測は workers/site-analytics/README.md に従い、パス /samples/guide-01/ の video_start、video_complete を見る。同一ページ表示の再生・終端到達はそれぞれ一度。視聴人数や全編視聴を表す数字ではない。
