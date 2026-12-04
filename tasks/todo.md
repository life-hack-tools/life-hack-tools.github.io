## 2026-12-05 Aske Web共有アカウント削除（site #185 integration）
- [x] Aske Issue #185 / ドラフトPR #186 の契約を確認
- [x] ja/en/viの削除ページ・App Check Web初期化・環境契約とPrivacy/Support導線を追加
- [x] 運動履歴・テンプレート・バックアップが残ること、コード/メールをURLやログへ出さないことを明記
- [x] ja/en/viで無効/期限切れ・成功・処理中・失敗の応答表示をChrome headless経由で検証。各送信後コード欄が空、URLにコードなし
- [x] sitemap XML、HTML基本構造、内部リンク、git diff --checkを確認
- [ ] PR #186 API側にはApp Check検証、CORS、log-redactionが実装済み。公開Web App/App Check設定と実Endpointが整うまで送信は無効。public endpointに明示IP rate-limitなし、公開前にabuse運用を確認
- [x] Email Link復旧はPR #186でアプリ/APIに実装済み、Emulatorテストを確認。Webページはコード削除専用で、登録済みメールからの削除はアプリで復旧後に案内
- [ ] ユーザー確認後にマージ・公開URLのHTTP確認（デプロイ・本番Firebase変更なし）

### Review
フォーム送信はFirebase App Check Web tokenを `X-Firebase-AppCheck` に付けてHTTPS endpointへJSON POSTする。現在のAske PRのEmulatorモックではApp Check/CORSが強制されないため、サイトの送信設定は未配置でdisabledのまま。状態遷移検証にはテスト専用ローカルendpointとheadless Chromeを使用し、実データや本番設定には接続していない。登録済みメール方式は実装済みでないため未提供と明記。

## 2026-11-28 ほなびの専用ページ 9 枚と一覧（#238）
- [x] honabi-app origin/main 783d42f のコードでプライバシーの事実を確認（保存先・通知・Sentry・公開データ・権限・削除）
- [x] 紹介・プライバシー・サポート × ja/en/vi を Zobo の型で作成。ストアは「近日公開」の仮ボタン、アイコン欄は出さない
- [x] アプリ一覧 3 言語・sitemap・お問い合わせフォームのアプリ選択 3 言語に追加
- [x] 390px 幅で 12 ページを確認（横はみ出しなし・JS エラーなし）、内部リンク・タグ対応・sitemap XML・git diff --check
- [ ] 締切リマインダーの通知の実機確認（アプリ側）
- [ ] アイコン決定後に一覧・紹介へアイコンを足す、公開後にストアのバッジへ替える
- [ ] ユーザー確認後にマージ・公開ページの照合（本作業ではマージしない）

## 2026-11-24 Pitto 紹介ページの画面写真の差し替えと使い方の動画（#217）
- [x] 画面写真 15 枚（ja/en/vi 各 5 枚、828x1472）を同じファイル名で差し替え。元の素材とバイト一致を確認
- [x] 日本語ページの「How it works」に使い方の動画（縦長 720x1280、36 秒、音なし）を掲載。作りは Word Diary（#210・#214・#216）と同じ
- [x] en / vi には動画を載せない（Word Diary の en / vi が動画なしのため）
- [x] 画面写真に width / height / loading="lazy" を付け、CSS に width: auto を足した
- [x] 3 ページのタグの対応・内部リンク・sitemap XML・git diff --check、PC 幅（1280）とスマホ幅（390）の表示と動画の再生を確認
- [ ] ユーザー確認後にマージ・公開ページの照合（本作業ではマージしない）

## 2026-10-26 NutriShotアクセスコードの処理開示（#178）
- [x] mainのreview-access.tsで実保存フィールドを確認
- [x] 専用・共通privacyのja/en/viを更新。予約と付与成功を区別
- [x] 6ページのHTML言語・内部リンク・ローカルHTTP200/本文一致・共通他アプリ注記維持・git diff --checkを検証
- [ ] PR作成、ユーザー確認後にマージ・公開照合（本作業ではマージしない）

## 2026-10-25 PR #175 競合解消
- [x] 最新mainを取り込み、Aidoなど他アプリの追加を維持
- [x] 共通ポリシー3言語のNutriShot送信先表記を本文と統一
- [x] 9ページのHTML言語・内部リンク・ローカルHTTP200/本文一致、sitemap XML、他アプリ注記維持、git diff --checkを検証
- [ ] ユーザー確認後にマージ・公開内容照合（本作業ではマージしない）

## 2026-10-24 NutriShot Claude移行（#174）
- [x] NutriShot PR #44のコードとAnthropic公式の商用API方針を確認
- [x] ja/en/viの専用privacy・アプリページ・共通privacyの該当箇所を更新
- [x] 9ページのHTML言語/内部リンク/localhost HTTP200と本文一致を確認、専用privacy3言語をChromeで表示確認
- [x] PR #175作成。公開はマージ承認後に確認
- [ ] ユーザーのマージ承認後に公開ページを照合（本作業で勝手にマージしない）

# NutriShot の専用ポリシー（#168 / PR #169）

- [x] NutriShot main / PR #32、Gemini/Firebase/RevenueCat/Expoの公式資料を照合
- [x] ja/en/viの専用ページを追加（同意、写真の処理、証明情報、購入、更新、削除、推定値）
- [x] 共通ポリシーの「第三者共有なし」と外部送信の矛盾を修正
- [x] 最新mainの他アプリ対応を取り込み、サイトマップで両方を維持
- [x] 3言語のローカルリンク、9節構成、sitemap XMLとURL重複なしを検査
- [x] Chromeで日本語表示・EN/VI切替、390px幅のVI表示を確認。公開は未実施
- [ ] 公開前にCEOレビューと#32の最終運用設定・ストア申告を照合
- [ ] ユーザー確認後にマージ・公開URLのHTTP200と本文を確認

アプリ側で専用ページを参照する変更は、専用URLが公開されてからマージする。アプリのカメラ用途説明修正はNutriShot PR #35。

## 2026-11-30 麻雀帖のアイコン修正 #253
- [x] 共通アイコンとOGPに旧「帳」が残っていることを目視確認
- [x] アプリの正式「帖」画像へ差し替え、3言語の参照URLに更新識別子を追加
- [x] 画像寸法・差分・参照先を確認
- [ ] CEO確認後にマージ、本番の画像を照合
