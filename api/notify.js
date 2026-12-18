// Vercel serverless function: forwards a warning message to your Telegram chat.
// The bot token stays on the server (Vercel environment variables), never in the web page.
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });

  // Only accept calls coming from this same site (blocks casual abuse from other websites)
  const origin = req.headers.origin || '';
  if (origin) {
    try { if (new URL(origin).host !== req.headers.host) return res.status(403).json({ error: 'bad origin' }); }
    catch (e) { return res.status(403).json({ error: 'bad origin' }); }
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return res.status(500).json({ error: 'Telegram env vars not set' });

  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const text = String((body && body.text) || '').slice(0, 1500);
  if (!text.trim()) return res.status(400).json({ error: 'empty text' });

  try {
    const r = await fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text, disable_web_page_preview: true }),
    });
    return res.status(r.ok ? 200 : 502).json({ ok: r.ok });
  } catch (e) {
    return res.status(502).json({ error: 'telegram unreachable' });
  }
};
