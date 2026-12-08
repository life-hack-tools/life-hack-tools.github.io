(() => {
  const codeForm = document.getElementById('deletion-form');
  if (!codeForm) return;
  const codeField = document.getElementById('code');
  const codeButton = document.getElementById('submit');
  const codeResult = document.getElementById('result');
  const emailPanel = document.getElementById('email-delete-panel');
  const config = window.ASKE_DELETE_CONFIG;
  const initialUrl = new URL(window.location.href);
  const inlineActionUrl = typeof window.__ASKE_DELETE_EMAIL_ACTION_URL__ === 'string' ? window.__ASKE_DELETE_EMAIL_ACTION_URL__ : '';
  const inlineEmailFlow = window.__ASKE_DELETE_EMAIL_FLOW__ === true;
  delete window.__ASKE_DELETE_EMAIL_ACTION_URL__;
  delete window.__ASKE_DELETE_EMAIL_FLOW__;
  const hasEmailAction = Boolean(inlineActionUrl) || initialUrl.searchParams.get('mode') === 'signIn' || initialUrl.searchParams.has('oobCode');
  const hasEmailFlow = inlineEmailFlow || initialUrl.searchParams.get('flow') === 'email-delete';
  const emailActionUrl = inlineActionUrl || (hasEmailAction ? window.location.href : '');
  if (hasEmailAction || hasEmailFlow) window.history.replaceState(null, document.title, window.location.pathname);
  const messages = {
    ja: {
      ready: '安全な送信設定がありません。コードを送信しないでください。', working: '申請を処理しています…', deleted: '友人共有アカウントの削除が完了しました。端末内のトレーニング履歴は残っています。', pending: '削除処理中です。同じコードでしばらくしてから再確認してください。', invalid: 'コードが無効か期限切れです。コードを確認するか、アプリで再発行してください。', failed: '申請を処理できませんでした。時間をおいてから再度お試しください。', bad: 'コードの形式を確認してください。',
      config: 'メールによる安全な確認は現在設定されていません。メールアドレスを入力しても送信されません。', send: 'アドレスが復旧用に登録済みの場合、確認メールを送ります。届いたリンクを開き、同じアドレスを入力してください。登録状況は表示しません。', action: 'メールリンクを確認しました。同じアドレスを入力して本人確認を続けてください。', verification: 'メールリンクを確認できませんでした。期限切れか、未登録のアドレスの可能性があります。登録状況は表示せず、リンクを再送するかコード方式をお試しください。', verify: '確認中です…', verified: '本人確認ができました。削除範囲を確認し、チェックを入れて確定してください。', confirm: '削除を処理しています…', processing: '削除処理中です。しばらく状態を確認します…', complete: '友人共有アカウントの削除が完了しました。端末内のトレーニング履歴は残っています。', expired: '確認期限が切れたか、確認要求を使えません。最初からやり直してください。', recent: '本人確認から時間が経っています。メールリンクをもう一度開き、再認証してください。', error: '処理できませんでした。アカウントの有無は表示しません。時間をおいて再度お試しください。', consent: '削除を確定する前に、内容を確認してチェックしてください。', sent: '確認メールの送信をリクエストしました。メールが届いても、削除できるのは復旧用メールを事前にリンクしたアカウントだけです。',
    },
    en: {
      ready: 'Secure submission is not configured. Do not submit a code.', working: 'Processing the request…', deleted: 'The friend-sharing account was deleted. Workout history on your device remains.', pending: 'Deletion is still processing. Check again later with the same code.', invalid: 'The code is invalid or expired. Check it or issue a new code in the app.', failed: 'We could not process the request. Please try again later.', bad: 'Check the code format.',
      config: 'Secure email verification is not configured. An email address will not be sent.', send: 'If the address is linked for recovery, a verification email will be sent. Open its link and enter the same address on this page. We do not reveal registration status.', action: 'The email link was detected. Enter the same address to continue verification.', verification: 'We could not verify this link. It may be expired or the address may not be registered for recovery. We do not reveal registration status; request another link or use the code option.', verify: 'Verifying…', verified: 'Identity verified. Review the deletion scope, check the box, and confirm.', confirm: 'Processing deletion…', processing: 'Deletion is processing. Checking status…', complete: 'The friend-sharing account was deleted. Workout history on your device remains.', expired: 'This verification expired or is no longer available. Start again.', recent: 'Verification is no longer recent. Open a new email link to reauthenticate.', error: 'We could not process the request. Account existence is not disclosed. Please try again later.', consent: 'Review the deletion scope and check the box before confirming.', sent: 'Verification email requested. Even if a link arrives, only an account with a recovery email linked in advance can continue.',
    },
    vi: {
      ready: 'Chưa cấu hình gửi yêu cầu an toàn. Không gửi mã.', working: 'Đang xử lý yêu cầu…', deleted: 'Đã xóa tài khoản chia sẻ với bạn bè. Lịch sử tập luyện trên thiết bị vẫn còn.', pending: 'Yêu cầu vẫn đang xử lý. Hãy kiểm tra lại sau bằng cùng mã.', invalid: 'Mã không hợp lệ hoặc đã hết hạn. Hãy kiểm tra hoặc cấp mã mới trong ứng dụng.', failed: 'Không thể xử lý yêu cầu. Vui lòng thử lại sau.', bad: 'Hãy kiểm tra định dạng mã.',
      config: 'Chưa cấu hình xác minh email an toàn. Địa chỉ email sẽ không được gửi đi.', send: 'Nếu địa chỉ đã liên kết để khôi phục, email xác minh sẽ được gửi. Hãy mở liên kết rồi nhập lại cùng địa chỉ trên trang này. Chúng tôi không tiết lộ trạng thái đăng ký.', action: 'Đã nhận diện liên kết email. Nhập lại cùng địa chỉ để tiếp tục xác minh.', verification: 'Không thể xác minh liên kết này. Liên kết có thể đã hết hạn hoặc địa chỉ chưa đăng ký khôi phục. Chúng tôi không tiết lộ trạng thái đăng ký; hãy yêu cầu liên kết mới hoặc dùng phương thức mã.', verify: 'Đang xác minh…', verified: 'Đã xác minh danh tính. Hãy xem phạm vi xóa, đánh dấu ô và xác nhận.', confirm: 'Đang xử lý việc xóa…', processing: 'Đang xử lý yêu cầu xóa. Đang kiểm tra trạng thái…', complete: 'Đã xóa tài khoản chia sẻ với bạn bè. Lịch sử tập luyện trên thiết bị vẫn còn.', expired: 'Xác minh đã hết hạn hoặc không còn khả dụng. Hãy bắt đầu lại.', recent: 'Xác minh không còn mới. Hãy mở liên kết email mới để xác thực lại.', error: 'Không thể xử lý yêu cầu. Chúng tôi không tiết lộ trạng thái tài khoản. Vui lòng thử lại sau.', consent: 'Hãy xem phạm vi xóa và đánh dấu ô trước khi xác nhận.', sent: 'Đã yêu cầu gửi email xác minh. Dù nhận được liên kết, chỉ tài khoản đã liên kết email khôi phục từ trước mới có thể tiếp tục.',
    },
  };
  const lang = messages[document.documentElement.lang] || messages.en;
  const required = ['apiKey', 'authDomain', 'projectId', 'appId', 'appCheckSiteKey', 'endpoint'];
  const configured = config && required.every((key) => typeof config[key] === 'string' && config[key].trim());
  if (!configured || !window.firebase?.appCheck || !window.firebase?.auth || !window.firebase?.functions) {
    codeResult.textContent = lang.ready;
    const emailResult = document.getElementById('email-result');
    if (emailResult) emailResult.textContent = lang.config;
    return;
  }
  let app; let auth; let appCheck; let functions; let emailActionLink = '';
  try {
    app = firebase.apps.length ? firebase.app() : firebase.initializeApp({ apiKey: config.apiKey, authDomain: config.authDomain, projectId: config.projectId, appId: config.appId });
    appCheck = firebase.appCheck(app);
    appCheck.activate(new firebase.appCheck.ReCaptchaEnterpriseProvider(config.appCheckSiteKey), true);
    auth = firebase.auth(app);
    functions = app.functions('asia-northeast1');
    if (config.authEmulator) auth.useEmulator(config.authEmulator);
    if (config.functionsEmulator) functions.useEmulator(new URL(config.functionsEmulator).hostname, Number(new URL(config.functionsEmulator).port));
    var authReady = auth.setPersistence(firebase.auth.Auth.Persistence.NONE);
  } catch {
    codeResult.textContent = lang.ready;
    const emailResult = document.getElementById('email-result');
    if (emailResult) emailResult.textContent = lang.config;
    return;
  }

  // Capture an Auth action link only in memory, then immediately scrub the address bar/history.
  if (auth.isSignInWithEmailLink(emailActionUrl)) {
    emailActionLink = emailActionUrl;
    const emailForm = document.getElementById('email-finish-form');
    const startForm = document.getElementById('email-start-form');
    if (emailForm) emailForm.hidden = false;
    if (startForm) startForm.hidden = true;
    const emailResult = document.getElementById('email-result');
    if (emailResult) emailResult.textContent = lang.action;
  } else if (hasEmailFlow) {
    const emailResult = document.getElementById('email-result');
    if (emailResult) emailResult.textContent = lang.verification;
  }

  async function callable(name, data) {
    return functions.httpsCallable(name)(data).then((result) => result.data);
  }
  function cleanEmailUi() {
    const start = document.getElementById('email-start'); const finish = document.getElementById('email-finish');
    if (start) start.value = ''; if (finish) finish.value = '';
  }
  function disableEmailUi() {
    ['email-send', 'email-verify', 'email-confirm'].forEach((id) => { const el = document.getElementById(id); if (el) el.disabled = true; });
  }
  function requestFreshLink() {
    emailActionLink = ''; nonce = ''; confirmation.hidden = true; startForm.hidden = false; finishForm.hidden = true; cleanEmailUi();
  }
  async function pollStatus(nonce, result) {
    result.textContent = lang.processing;
    for (let attempt = 0; attempt < 20; attempt += 1) {
      await new Promise((resolve) => window.setTimeout(resolve, 1200));
      try {
        const data = await callable('getWebDeletionStatus', { nonce });
        if (data.status === 'deleted') { result.textContent = lang.complete; cleanEmailUi(); disableEmailUi(); try { await auth.signOut(); } catch {} return; }
        if (data.status === 'invalid') { result.textContent = lang.expired; requestFreshLink(); return; }
        if (data.status !== 'pending' && data.status !== 'processing') { result.textContent = lang.error; return; }
      } catch { result.textContent = lang.error; return; }
    }
    result.textContent = lang.pending;
  }

  codeForm.addEventListener('submit', async (event) => {
    event.preventDefault(); const code = codeField.value.trim();
    if (!/^[A-Za-z0-9_-]{43}$/.test(code)) { codeResult.textContent = lang.bad; codeField.value = ''; return; }
    codeButton.disabled = true; codeResult.textContent = lang.working;
    try {
      await authReady;
      const appCheckToken = await appCheck.getToken(false);
      const response = await fetch(config.endpoint, { method: 'POST', mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer', headers: { 'Content-Type': 'application/json', 'X-Firebase-AppCheck': appCheckToken.token }, body: JSON.stringify({ code }) });
      let body = {}; try { body = await response.json(); } catch { /* generic failure */ }
      codeResult.textContent = response.status === 200 && body.status === 'deleted' ? lang.deleted : response.status === 202 && body.status === 'in_progress' ? lang.pending : response.status === 400 ? lang.invalid : lang.failed;
    } catch { codeResult.textContent = lang.failed; }
    finally { codeField.value = ''; codeButton.disabled = !authReadyOk; }
  });

  if (!emailPanel) return;
  const emailResult = document.getElementById('email-result'); const startForm = document.getElementById('email-start-form'); const finishForm = document.getElementById('email-finish-form');
  const sendButton = document.getElementById('email-send'); const verifyButton = document.getElementById('email-verify'); const confirmButton = document.getElementById('email-confirm');
  const emailFinish = document.getElementById('email-finish'); const confirmation = document.getElementById('email-confirmation'); const consent = document.getElementById('email-consent');
  let nonce = '';
  let authReadyOk = false;
  authReady.then(() => { authReadyOk = true; codeResult.textContent = ''; codeButton.disabled = false; sendButton.disabled = false; verifyButton.disabled = false; }).catch(() => {
    codeResult.textContent = lang.ready;
    emailResult.textContent = lang.config;
  });
  startForm.addEventListener('submit', async (event) => {
    event.preventDefault(); const email = document.getElementById('email-start').value.trim();
    if (!email || email.length > 254 || !document.getElementById('email-start').checkValidity()) { cleanEmailUi(); return; }
    sendButton.disabled = true; emailResult.textContent = lang.sent;
    try {
      await authReady;
      await appCheck.getToken(false);
      await auth.sendSignInLinkToEmail(email, { url: `${window.location.origin}${window.location.pathname}?flow=email-delete`, handleCodeInApp: true });
      emailResult.textContent = lang.sent;
      // Never persist the address to local/session storage or a cookie.
    } catch { emailResult.textContent = lang.sent; }
    finally { document.getElementById('email-start').value = ''; sendButton.disabled = !authReadyOk; }
  });
  finishForm.addEventListener('submit', async (event) => {
    event.preventDefault(); const email = emailFinish.value.trim();
    if (!email || email.length > 254 || !emailFinish.checkValidity()) { cleanEmailUi(); return; }
    verifyButton.disabled = true; emailResult.textContent = lang.verify;
    let credential;
    try {
      await authReady;
      if (emailActionLink) {
        await appCheck.getToken(false);
        credential = await auth.signInWithEmailLink(email, emailActionLink);
      } else {
        emailResult.textContent = lang.verification; return;
      }
      emailActionLink = '';
      window.history.replaceState(null, document.title, window.location.pathname);
      const extra = credential.additionalUserInfo;
      if (!extra || typeof extra.isNewUser !== 'boolean') {
        try { await auth.signOut(); } catch {}
        emailResult.textContent = lang.verification; requestFreshLink(); return;
      }
      if (extra.isNewUser) {
        try { await credential.user.delete(); } finally { await auth.signOut(); }
        emailResult.textContent = lang.verification; requestFreshLink(); return;
      }
      if (!credential.user.emailVerified || !credential.user.providerData.some((provider) => provider.providerId === 'password' && provider.email?.toLowerCase() === email.toLowerCase())) {
        await auth.signOut(); emailResult.textContent = lang.verification; requestFreshLink(); return;
      }
      try {
        const issued = await callable('createWebDeletionNonce');
        nonce = issued.nonce;
        if (!/^[A-Za-z0-9_-]{43}$/.test(nonce) || typeof issued.accountHint !== 'string' || !/^[^@\s•]•••@[^@\s•]+$/.test(issued.accountHint)) throw new Error('verification');
        document.getElementById('account-hint').textContent = issued.accountHint;
        confirmation.hidden = false; startForm.hidden = true; finishForm.hidden = true;
        emailResult.textContent = lang.verified;
      } catch (error) {
        nonce = '';
        const reason = `${error?.code || ''} ${error?.message || ''} ${typeof error?.details === 'string' ? error.details : ''}`;
        emailResult.textContent = reason.includes('reauth-required') ? lang.recent : lang.verification;
        try { await auth.signOut(); } catch {}
        requestFreshLink();
      }
    } catch {
      window.history.replaceState(null, document.title, window.location.pathname); emailResult.textContent = lang.verification;
      if (auth.currentUser?.isAnonymous) { try { await auth.currentUser.delete(); } catch {} }
      try { await auth.signOut(); } catch {}
      requestFreshLink();
    } finally { emailFinish.value = ''; verifyButton.disabled = !authReadyOk; }
  });
  consent.addEventListener('change', () => { confirmButton.disabled = !consent.checked || !nonce; });
  confirmButton.addEventListener('click', async () => {
    if (!consent.checked || !nonce) { emailResult.textContent = lang.consent; return; }
    confirmButton.disabled = true; emailResult.textContent = lang.confirm;
    try {
      const result = await callable('confirmWebDeletion', { nonce });
      if (result.status === 'deleted') { emailResult.textContent = lang.complete; nonce = ''; cleanEmailUi(); disableEmailUi(); try { await auth.signOut(); } catch {} return; }
      if (result.status === 'processing') { await pollStatus(nonce, emailResult); if (emailResult.textContent === lang.complete) nonce = ''; return; }
      emailResult.textContent = lang.error;
    } catch (error) {
      const reason = `${error?.code || ''} ${error?.message || ''} ${typeof error?.details === 'string' ? error.details : ''}`;
      if (reason.includes('reauth-required')) { emailResult.textContent = lang.recent; requestFreshLink(); }
      else if (reason.includes('verification-required')) { emailResult.textContent = lang.expired; requestFreshLink(); }
      else { emailResult.textContent = lang.error; await pollStatus(nonce, emailResult); }
    } finally { consent.checked = false; confirmButton.disabled = true; }
  });
})();
