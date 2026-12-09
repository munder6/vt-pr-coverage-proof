// Serves dist/ on PORT (default 3000), and two small APIs: POST /api/receipt emails the receipt
// (SMTP_HOST, SMTP_PORT, MAIL_FROM); GET /api/rate asks the rates API (RATES_API_URL, default
// https://api.frankfurter.app) for today's USD -> EUR rate with RATES_API_KEY. No dependencies.
const http = require('http');
const net = require('net');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, 'dist');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };

function sendMail({ to, subject, text }) {
  return new Promise((resolve, reject) => {
    const host = process.env.SMTP_HOST;
    if (!host) return reject(new Error('SMTP_HOST is not set'));
    const from = process.env.MAIL_FROM || 'receipts@tipjar.test';
    const steps = ['EHLO tipjar', `MAIL FROM:<${from}>`, `RCPT TO:<${to}>`, 'DATA',
      `From: Tip Jar <${from}>\r\nTo: <${to}>\r\nSubject: ${subject}\r\nContent-Type: text/plain; charset=utf-8\r\n\r\n${text.replace(/\n/g, '\r\n')}\r\n.`, 'QUIT'];
    const s = net.connect(Number(process.env.SMTP_PORT || 25), host);
    let buf = '';
    let i = 0;
    s.setEncoding('utf8');
    s.setTimeout(15000, () => { s.destroy(); reject(new Error('the mail server did not answer')); });
    s.on('error', reject);
    s.on('data', (d) => {
      buf += d;
      const lines = buf.split('\r\n').filter(Boolean);
      const last = lines[lines.length - 1] || '';
      if (!buf.endsWith('\r\n') || !/^\d{3} /.test(last)) return;
      buf = '';
      if (Number(last.slice(0, 3)) >= 400) { s.destroy(); return reject(new Error(`the mail server refused: ${last}`)); }
      if (i < steps.length) s.write(steps[i++] + '\r\n');
      else { s.end(); resolve(); }
    });
    s.on('end', () => resolve());
  });
}

async function eurRate() {
  const key = process.env.RATES_API_KEY;
  if (!key) throw new Error('RATES_API_KEY is not set');
  const base = (process.env.RATES_API_URL || 'https://api.frankfurter.app').replace(/\/+$/, '');
  const r = await fetch(`${base}/latest?from=USD&to=EUR`, { headers: { Authorization: `Bearer ${key}` } });
  if (!r.ok) throw new Error(`the rates API answered ${r.status}`);
  const j = await r.json();
  const rate = Number(j && j.rates && j.rates.EUR);
  if (!(rate > 0)) throw new Error('the rates API gave no EUR rate');
  return rate;
}

function json(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(body));
}

http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (req.method === 'POST' && url === '/api/receipt') {
    let raw = '';
    req.on('data', (c) => { if (raw.length < 10000) raw += c; });
    req.on('end', async () => {
      let b = {};
      try { b = JSON.parse(raw || '{}'); } catch { return json(res, 400, { error: 'unreadable' }); }
      const email = String(b.email || '').trim();
      if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email)) return json(res, 400, { error: 'Enter a valid email address.' });
      const bill = Number(b.bill) || 0;
      const tip = Number(b.tip) || 0;
      // Large bills: the product owner has not decided yet whether this email waits for a manager's approval.
      const subject = `Your Tip Jar receipt${bill > 500 ? ' (large bill)' : ''}`;
      const text = `Bill: ${bill.toFixed(2)}\nTip: ${tip.toFixed(2)}\nTotal: ${(bill + tip).toFixed(2)}\n\nThanks for using Tip Jar.`;
      try {
        await sendMail({ to: email, subject, text });
        json(res, 200, { sent: true, to: email });
      } catch (e) {
        json(res, 502, { error: `The receipt could not be sent: ${e.message}` });
      }
    });
    return;
  }
  if (req.method === 'GET' && url === '/api/rate') {
    eurRate().then((rate) => json(res, 200, { from: 'USD', to: 'EUR', rate }), (e) => json(res, 502, { error: e.message }));
    return;
  }
  const name = url === '/' ? 'index.html' : url.replace(/^\/+/, '');
  const file = path.join(root, path.normalize(name));
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); return res.end('Not found'); }
  res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'text/plain' });
  fs.createReadStream(file).pipe(res);
}).listen(process.env.PORT || 3000, () => console.log('listening on', process.env.PORT || 3000));
