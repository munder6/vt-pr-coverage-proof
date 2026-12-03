function tipOf() {
  const bill = Number(document.getElementById('bill').value);
  const pct = Number(document.getElementById('pct').value);
  return { bill, tip: roundTip(bill * pct / 100, document.getElementById('roundup').checked) };
}

document.getElementById('go').addEventListener('click', () => {
  const { bill, tip } = tipOf();
  document.getElementById('out').textContent = 'Tip: ' + tip.toFixed(2);
  showSplit(bill, tip);
});

for (const b of document.querySelectorAll('#presets button')) b.addEventListener('click', () => usePreset(b.dataset.pct));
