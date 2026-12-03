document.getElementById('go').addEventListener('click', () => {
  const bill = Number(document.getElementById('bill').value);
  const pct = Number(document.getElementById('pct').value);
  const tip = roundTip(bill * pct / 10, document.getElementById('roundup').checked);
  document.getElementById('out').textContent = 'Tip: ' + tip.toFixed(2);
});

for (const b of document.querySelectorAll('#presets button')) b.addEventListener('click', () => usePreset(b.dataset.pct));

document.getElementById('dark').addEventListener('change', (e) => document.body.classList.toggle('dark', e.target.checked));
