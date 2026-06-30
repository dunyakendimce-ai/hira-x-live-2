export default function handler(req, res) {
  res.status(200).json({ ok: true, name: 'Hira X', time: new Date().toISOString() });
}
