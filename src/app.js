document.getElementById('go').addEventListener('click', () => {
  const bill = Number(document.getElementById('bill').value);
  const pct = Number(document.getElementById('pct').value);
  const tip = bill * pct / 100;
  document.getElementById('out').textContent = 'Tip: ' + tip.toFixed(2);
  document.getElementById('total').textContent = 'Total: ' + (bill + tip).toFixed(2);
});
