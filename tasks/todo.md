## 2026-12-05 Aske Web共有アカウント削除（site #185 integration）
- [x] Aske Issue #185 / ドラフトPR #186 の契約を確認
- [x] ja/en/viの削除ページ・App Check Web初期化・環境契約とPrivacy/Support導線を追加
- [x] 運動履歴・テンプレート・バックアップが残ること、コード/メールをURLやログへ出さないことを明記
- [x] 旧コード方式の成功/処理中/無効/期限切れ/失敗を、当時のローカルモック画面と3言語で確認。今回の差分ではNode VMモックでコード方式を回帰確認
- [x] PR #186の既存メール本人確認・nonce発行/確定/status callableを用いたWebフローをja/en/viへ追加。新規Authユーザーはクリーンアップし、Auth creation metadata欠落時は削除処理を止め、本人確認後も削除範囲とチェックボックスで明示確定
- [x] メールリンクURLをメモリ内で取得後に履歴から除去。メール、リンク、nonceをWeb Storage/cookieへ保存せず、ログ出力なし
- [x] Node VMモックでメール送信neutral応答、URL除去、既存メール認証、accountHintのマスク表示、明示確定/成功、未登録Authユーザーcleanup・追加情報欠落時のfail closed、期限切れ/再使用リンクの汎用失敗、コード方式/App Checkヘッダー回帰を確認
- [x] sitemap XML、HTML基本構造、内部リンク、静的チェック、`git diff --check` を確認
- [x] 承認済みFirebase Web App/App Check client configを既存手順で読み、値はignoredな `config/aske/web-delete.js` のみにmode 0600で用意。service credential/debug tokenなし。Auth domain/App Check登録は運用記録で承認済みを確認
- [ ] Functions未配備のためsubmitDeletionCode endpointは空のまま。デプロイと公開承認後に正確なasia-northeast1 endpointを設定し、rate-limitなしのabuse運用を確認
- [ ] ユーザー確認後にマージ・公開URLのHTTP確認（デプロイ・本番Firebase変更なし）

### Review
サイトPR #264はコードPOST endpointとメール認証Callableを別経路で使う。Compat APIのregion引数が無視されてus-central1に誤送信していたため、app.functions(asia-northeast1)へ修正し、commit 0684940でドラフトを更新。最新Aske #186 head 01228f9のvalidate/firebase CIは成功。demo-aske Auth/Functions/Firestore emulatorをloopbackに限定し、実Chromeでコード削除とメール認証・nonce発行・明示削除を確認した。期限切れnonceはfailed_precondition表示、使用済みメールリンクはINVALID_OOB_CODEの汎用表示、削除後も端末内履歴と相手のアカウントが残った。App Check providerはモックで実attestationは未検証。承認済みFirebase Web/App Checkの公開クライアント値はignoredなmode 0600設定ファイルのみに保存し、endpointは未配備のため空、ページはSDK初期化前にfail closed。実メール・本番ユーザー操作・デプロイ・公開・マージなし。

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


## 2026-12-05 Aske PR #264 Web client config handoff
- [x] Aske運用記録から公開Web App/App Check client fieldsをignored mode-0600 configへ受け渡し（値をログ・PR・文書へ出さない）
- [x] Aske運用記録とFunctions metadataから全12件ACTIVE、submitDeletionCodeのHTTPS/asia-northeast1/path契約を照合
- [x] 6項目だけを検証してconfig artifactを再生成するscripts/render-aske-web-config.mjsを追加し、同等artifactを一時出力して設定・経路ゲートを検証
- [x] 現行page-loaded configはendpoint空のままfail closedを確認。GitHub Pages Legacy main:/ merge時自動公開と、承認後の別config PRによる有効化順を記録
- [x] docs/aske-web-deletion.md、config/aske/README.md、PR本文へ配備読戻し・差分・QA・将来の実環境QA手順を反映
- [ ] 別途公開承認後、専用dummy accountで実App Check/email/削除QA（実送信・本番ユーザー操作は今回未実施）

### Review
Firebase Management APIから取得済みの公開クライアント項目を維持し、Aske運用記録とCloud Functions metadataの読み取りで全12件ACTIVEおよびsubmitDeletionCode URLのHTTPS・project・asia-northeast1・pathを照合した。値は出力せず、rendererが同じ契約を検証してmode-0600 artifactを/private/tmpに生成し、page-loaded configはendpoint空のままfail closedであることを確認した。GitHub PagesはLegacy main:/でmainへのmerge時に自動公開されるため、今回のPRでは設定artifactを含めず、承認後の別PRで有効化する順序を記録した；実リクエスト・メール・本番操作・公開は未実施。

### CI修正・診断値保護（2026-12-05）
- [x] CI失敗原因は3言語の削除ページにanalytics scriptがなかったこと。認証URLの機微性を優先してタグを加えず、後続項目のとおりcheckerへ安全な除外を追加
- [x] rendererのJSON/URL parse failureを入力を含まない汎用エラーへ置換し、伏せ字fixtureでエラー出力にmarkerが含まれないことを確認
- [x] config診断時は生の例外・ファイル内容・diff・未加工CIログを出さない運用メモを記録

### 認証リンク解析非露出（2026-12-05）
- [x] 既存analytics CIに例外機構はなかったため、3言語の削除ページを明示allowlistで除外し、誤って計測タグを再追加するとCI失敗するよう検査を更新
- [x] 3ページからBeacon/first-party analyticsを除き、inline bootstrapがURL queryを外部script取得前に消去し、Authリンクをメモリだけでアプリへ渡す
- [x] 外部JS失敗時のload handler cleanupと正常なmock本人確認→nonce→明示confirm削除を合成リンクで確認。解析タグ/requestなし・画面URL queryなし

## Word Diary のアカウント削除案内（#282）

- [x] WordDiary の画面文言、削除実装、Azure の保持設定を照合
- [x] 3 言語のサポートページに削除手順と Web からの依頼先を掲載
- [x] Chrome の幅 320 px・1200 px で ja/en/vi の表示、言語切替、問い合わせフォームの初期値を確認

Play に登録する URL は https://lh.tools/support/word-diary/#account-deletion。Azure CLI で Cosmos DB の定期バックアップ保持 8 時間、Blob の論理削除無効、Application Insights と連携先の対象ログテーブルの保持 90 日を確認した。削除前のトークンの再利用を防ぐ Cosmos DB の記録（ハッシュ化アカウント ID と削除日時）は自動削除期限なし。Web からの依頼対応は受付後 30 日以内。
- [x] #313 専用リンクの再生、鍵なし・誤鍵と行動計測を検証。
