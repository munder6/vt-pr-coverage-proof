document.getElementById('go').addEventListener('click', () => {
  const bill = Number(document.getElementById('bill').value);
  const pct = Number(document.getElementById('pct').value);
  const tip = bill * pct / 10;
  document.getElementById('out').textContent = 'Tip: ' + tip.toFixed(2);
});
