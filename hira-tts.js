export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const { text = '' } = req.body || {};
  const key = process.env.OPENAI_API_KEY;
  if (!key || !text) return res.status(200).json({ fallback: true });
  try {
    const r = await fetch('https://api.openai.com/v1/audio/speech', { method:'POST', headers:{ 'authorization':`Bearer ${key}`, 'content-type':'application/json' }, body: JSON.stringify({ model:'gpt-4o-mini-tts', voice:'nova', input:text, format:'mp3' }) });
    if (!r.ok) throw new Error(await r.text());
    const buf = Buffer.from(await r.arrayBuffer());
    res.status(200).json({ audioBase64: buf.toString('base64'), provider: 'openai' });
  } catch(e) {
    res.status(200).json({ fallback: true, warning: String(e.message || e) });
  }
}
