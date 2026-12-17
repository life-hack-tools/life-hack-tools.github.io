window.addEventListener("hashchange", () => { if (location.hash) location.reload(); });
(async () => {
  const status = document.querySelector('#status');
  const video = document.querySelector('video');
  const button = document.querySelector('button');
  const invalid = 'お送りした専用リンクを、末尾まで含めて開いてください。';
  const key = location.hash.slice(1);
  // Strip the fragment before the analytics scripts execute. Do not persist it.
  if (location.hash || location.search) history.replaceState(null, '', location.pathname);
  if (!/^[A-Za-z0-9_-]{43}$/.test(key)) {
    status.textContent = invalid;
    return;
  }
  if (!crypto.subtle) {
    status.textContent = '専用リンクを最新のSafariまたはChromeで開いてください。';
    return;
  }
  try {
    const raw = atob(key.replace(/-/g, '+').replace(/_/g, '/') + '=');
    const secret = await crypto.subtle.importKey('raw', Uint8Array.from(raw, c => c.charCodeAt(0)),
      'AES-GCM', false, ['decrypt']);
    const response = await fetch('./sample.bin', {credentials:'omit'});
    if (!response.ok) throw Error('Unavailable');
    const data = new Uint8Array(await response.arrayBuffer());
    const clear = await crypto.subtle.decrypt({name:'AES-GCM', iv:data.subarray(0,12)}, secret, data.subarray(12));
    const view = new DataView(clear);
    const start = 8 + view.getUint32(0);
    const end = start + view.getUint32(4);
    const info = JSON.parse(new TextDecoder().decode(clear.slice(8,start)));
    document.querySelector('h1').textContent = info.title;
    for (const id of ['description','duration','transcript']) document.getElementById(id).textContent = info[id];
    video.poster = URL.createObjectURL(new Blob([clear.slice(start,end)], {type:'image/jpeg'}));
    video.src = URL.createObjectURL(new Blob([clear.slice(end)], {type:'video/mp4'}));
    video.addEventListener('error', () => {
      status.hidden = false;
      status.textContent = '再生できませんでした。専用リンクを別のブラウザで開いてください。';
    });
    video.addEventListener('playing', () => { button.hidden = true; });
    button.onclick = () => video.play().catch(() => { button.hidden = true; });
    status.hidden = true;
    document.querySelector('#sample').hidden = false;
  } catch (error) {
    status.textContent = error.name === 'OperationError' ? invalid : '読み込めませんでした。通信環境を確認して専用リンクを開き直してください。';
  }
})();
