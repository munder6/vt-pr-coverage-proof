// Email the receipt, and show the tip in euros (both through the server's APIs).
function currentTip() {
  const bill = Number(document.getElementById('bill').value);
  const pct = Number(document.getElementById('pct').value);
  return { bill, tip: roundTip(bill * pct / 100, document.getElementById('roundup').checked) };
}

document.getElementById('send').addEventListener('click', async () => {
  const out = document.getElementById('sent');
  const { bill, tip } = currentTip();
  const r = await fetch('/api/receipt', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email: document.getElementById('email').value, bill, tip }) });
  const j = await r.json();
  out.textContent = r.ok ? `Receipt sent to ${j.to} — check your inbox` : j.error;
});

document.getElementById('eur').addEventListener('click', async () => {
  const out = document.getElementById('eurout');
  const r = await fetch('/api/rate');
  const j = await r.json();
  out.textContent = r.ok ? `Tip in euros: €${(currentTip().tip * j.rate).toFixed(2)}` : `Could not get the rate: ${j.error}`;
});
