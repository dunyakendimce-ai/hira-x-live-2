const store = globalThis.__hiraBridgeEvents || [];
globalThis.__hiraBridgeEvents = store;
export default function handler(req, res) {
  if (req.method === 'POST') {
    const body = req.body || {};
    const event = { id: 'evt_' + Math.random().toString(36).slice(2,10), type: body.type || 'comment', user: body.user || body.authorName || 'izleyici', userId: body.userId, text: body.text || body.message || body.type || 'event', timestamp: Date.now() };
    store.push(event);
    while (store.length > 50) store.shift();
    return res.status(200).json({ ok: true, event });
  }
  if (req.method === 'GET') {
    const events = store.splice(0, 10);
    return res.status(200).json({ ok: true, events });
  }
  res.status(405).json({ error: 'GET or POST only' });
}
