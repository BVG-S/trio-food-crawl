// Shared itinerary state for all phones, stored in Netlify Blobs (free, built in).
import { getStore } from '@netlify/blobs';

export default async (req) => {
  const store = getStore('trio');
  if (req.method === 'GET') {
    let data = null;
    try { data = await store.get('shared', { type: 'json' }); } catch { /* empty */ }
    return new Response(JSON.stringify(data || {}), {
      headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
    });
  }
  if (req.method === 'POST') {
    try {
      const body = await req.json();
      await store.setJSON('shared', body);
      return new Response(JSON.stringify({ ok: true }), { headers: { 'content-type': 'application/json' } });
    } catch (e) {
      return new Response(JSON.stringify({ ok: false, error: String(e) }), { status: 500 });
    }
  }
  return new Response('Method not allowed', { status: 405 });
};
