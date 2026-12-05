const origin = 'https://lh.tools';
const maxBytes = 512;
const events = new Set(['contact_click', 'store_click', 'video_start', 'video_complete']);
const stores = new Set(['app_store', 'google_play']);
const pagePath = /^\/(?:[a-z0-9_-]+\/)*(?:[a-z0-9_-]+(?:\.html)?)?$/i;

async function readEvent(request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let size = 0;
  let body = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        return null;
      }
      body += decoder.decode(value, { stream: true });
    }
    return JSON.parse(body + decoder.decode());
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/event') return new Response(null, { status: 404 });
    if (request.headers.get('Origin') !== origin) return new Response(null, { status: 403 });
    const headers = { 'Access-Control-Allow-Origin': origin, 'Cache-Control': 'no-store' };
    if (request.method !== 'POST') return new Response(null, { status: 405, headers });

    const { event, page, locale, detail } = (await readEvent(request)) || {};
    const validDetail = event === 'store_click' ? stores.has(detail) : detail === '';
    if (!events.has(event) || typeof page !== 'string' || page.length > 180 ||
        !pagePath.test(page) || !['ja', 'en', 'vi'].includes(locale) || !validDetail) {
      return new Response(null, { status: 400, headers });
    }

    await env.ANALYTICS.prepare(
      `INSERT INTO daily_events (day, event, path, locale, store)
       VALUES (date('now'), ?, ?, ?, ?)
       ON CONFLICT (day, event, path, locale, store)
       DO UPDATE SET events = events + 1`
    ).bind(event, page, locale, detail).run();
    return new Response(null, { status: 204, headers });
  },
};
