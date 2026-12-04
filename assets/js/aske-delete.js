(() => {
  const form = document.getElementById('deletion-form'); if (!form) return;
  const codeField = document.getElementById('code'); const button = document.getElementById('submit'); const result = document.getElementById('result'); const config = window.ASKE_DELETE_CONFIG;
  const messages = {
    ja: { ready: '安全な送信設定がありません。コードを送信しないでください。', working: '申請を処理しています…', deleted: '友人共有アカウントの削除が完了しました。端末内のトレーニング履歴は残っています。', pending: '削除処理中です。同じコードでしばらくしてから再確認してください。', invalid: 'コードが無効か期限切れです。コードを確認するか、アプリで再発行してください。', failed: '申請を処理できませんでした。時間をおいてから再度お試しください。', bad: 'コードの形式を確認してください。' },
    en: { ready: 'Secure submission is not configured. Do not submit a code.', working: 'Processing the request…', deleted: 'The friend-sharing account was deleted. Workout history on your device remains.', pending: 'Deletion is still processing. Check again later with the same code.', invalid: 'The code is invalid or expired. Check it or issue a new code in the app.', failed: 'We could not process the request. Please try again later.', bad: 'Check the code format.' },
    vi: { ready: 'Chưa cấu hình gửi yêu cầu an toàn. Không gửi mã.', working: 'Đang xử lý yêu cầu…', deleted: 'Đã xóa tài khoản chia sẻ với bạn bè. Lịch sử tập luyện trên thiết bị vẫn còn.', pending: 'Yêu cầu vẫn đang xử lý. Hãy kiểm tra lại sau bằng cùng mã.', invalid: 'Mã không hợp lệ hoặc đã hết hạn. Hãy kiểm tra hoặc cấp mã mới trong ứng dụng.', failed: 'Không thể xử lý yêu cầu. Vui lòng thử lại sau.', bad: 'Hãy kiểm tra định dạng mã.' },
  };
  const lang = messages[document.documentElement.lang] || messages.en;
  const required = ['apiKey', 'authDomain', 'projectId', 'appId', 'appCheckSiteKey', 'endpoint'];
  if (!config || !required.every((key) => typeof config[key] === 'string' && config[key].trim()) || !window.firebase?.appCheck) { result.textContent = lang.ready; return; }
  try { const app = firebase.apps.length ? firebase.app() : firebase.initializeApp({ apiKey: config.apiKey, authDomain: config.authDomain, projectId: config.projectId, appId: config.appId }); firebase.appCheck(app).activate(new firebase.appCheck.ReCaptchaEnterpriseProvider(config.appCheckSiteKey), true); button.disabled = false; }
  catch { result.textContent = lang.ready; return; }
  form.addEventListener('submit', async (event) => {
    event.preventDefault(); const code = codeField.value.trim();
    if (!/^[A-Za-z0-9_-]{43}$/.test(code)) { result.textContent = lang.bad; codeField.value = ''; return; }
    button.disabled = true; result.textContent = lang.working;
    try { const token = await firebase.appCheck().getToken(false); const response = await fetch(config.endpoint, { method: 'POST', mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer', headers: { 'Content-Type': 'application/json', 'X-Firebase-AppCheck': token.token }, body: JSON.stringify({ code }) }); let body = {}; try { body = await response.json(); } catch { /* generic failure */ } result.textContent = response.status === 200 && body.status === 'deleted' ? lang.deleted : response.status === 202 && body.status === 'in_progress' ? lang.pending : response.status === 400 ? lang.invalid : lang.failed; }
    catch { result.textContent = lang.failed; }
    finally { codeField.value = ''; button.disabled = false; }
  });
})();
