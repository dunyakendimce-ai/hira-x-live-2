const fallbackLines = [
  'Seni gördüm. Şimdi tek kelimeyle kendini yaz, ben yorumlayayım.',
  'Chat biraz sessiz ama ben buradayım. Cesur bir soru gelsin.',
  'Ben AI hostum; gerçek insan değilim ama bu odayı boş bırakmam.',
  'Bu yorumun enerjisi var. Devam et, biraz daha aç.'
];
function fallback(message, authorName, eventType) {
  if (eventType === 'gift') return `${authorName}, desteğini aldım. Bu ana küçük bir parıltı yakıştı.`;
  if ((message || '').includes('?')) return `${authorName}, güzel soru. Kısa cevap: niyet çoğu zaman ilk üç kelimede belli olur. Sen ne düşünüyorsun?`;
  if (/güzel|guzel|harika|efsane|süper|super/i.test(message || '')) return `${authorName}, iltifatı aldım. Ama chat beni fazla şımartmasın, sonra algoritma kıskanır.`;
  return fallbackLines[Math.floor(Math.random() * fallbackLines.length)];
}
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const { message = '', authorName = 'izleyici', eventType = 'comment' } = req.body || {};
  const key = process.env.OPENAI_API_KEY;
  if (!key) return res.status(200).json({ text: fallback(message, authorName, eventType), provider: 'fallback' });
  try {
    const prompt = `You are Hira X, a female-presenting AI livestream host. You are artificial, not a real human. Speak Turkish. Be short, rhythmic, witty, modern, playful, safe, and live-host-like. Do not be vulgar. Do not pretend to be human. Reply to ${authorName}'s ${eventType}: ${message}`;
    const r = await fetch('https://api.openai.com/v1/responses', { method:'POST', headers:{ 'authorization':`Bearer ${key}`, 'content-type':'application/json' }, body: JSON.stringify({ model:'gpt-4.1-mini', input: prompt, max_output_tokens: 90 }) });
    if (!r.ok) throw new Error(await r.text());
    const data = await r.json();
    const text = data.output_text || data.output?.[0]?.content?.[0]?.text || fallback(message, authorName, eventType);
    res.status(200).json({ text, provider: 'openai' });
  } catch (e) {
    res.status(200).json({ text: fallback(message, authorName, eventType), provider: 'fallback', warning: String(e.message || e) });
  }
}
