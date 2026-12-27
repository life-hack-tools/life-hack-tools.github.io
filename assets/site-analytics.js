(() => {
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;

  const endpoint = 'https://metrics.lh.tools/event';
  const page = location.pathname;
  const locale = page.match(/^\/(en|vi)(?:\/|$)/)?.[1] || 'ja';

  function record(event, detail = '') {
    const body = JSON.stringify({ event, page, locale, detail });
    fetch(endpoint, { method: 'POST', body, credentials: 'omit', keepalive: true })
      .catch(() => {});
  }

  function recordLink(event) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    const link = event.target.closest?.('a[href]');
    if (!link) return;

    const url = new URL(link.href, location.origin);
    if (url.origin === location.origin && /^\/(?:(?:en|vi)\/)?contact\/?$/.test(url.pathname)) {
      record('contact_click');
    } else if (url.hostname === 'apps.apple.com' ||
               (url.origin === location.origin && /^\/go\/[^/]+\/app-store\/?$/.test(url.pathname))) {
      record('store_click', 'app_store');
    } else if (url.hostname === 'play.google.com' ||
               (url.origin === location.origin && /^\/go\/[^/]+\/google-play\/?$/.test(url.pathname))) {
      record('store_click', 'google_play');
    }
  }

  // Redirect pages have their own page-view metric. Their automatic redirect
  // does not fire a click, and a manual fallback must not double-count it.
  if (!page.startsWith('/go/')) {
    document.addEventListener('click', recordLink);
    document.addEventListener('auxclick', recordLink);
  }

  // Decorative autoplay must not count as a viewer choosing a demo.
  const isDemo = target => target instanceof HTMLVideoElement &&
    !target.matches('[aria-hidden="true"]');
  const playing = new WeakSet();
  const finished = new WeakSet();
  document.addEventListener('playing', ({ target }) => {
    if (!isDemo(target) || playing.has(target)) return;
    playing.add(target);
    record('video_start');
  }, true);
  document.addEventListener('ended', ({ target }) => {
    if (!isDemo(target) || finished.has(target)) return;
    finished.add(target);
    record('video_complete');
  }, true);
})();
