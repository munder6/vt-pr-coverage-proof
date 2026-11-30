document.getElementById('go').addEventListener('click', () => {
  const bill = Number(document.getElementById('bill').value);
  const pct = Number(document.getElementById('pct').value);
  document.getElementById('out').textContent = 'Tip: ' + (bill * pct / 100).toFixed(2) + ' (rounded up to a whole number: ' + Math.ceil(bill * pct / 100) + ')';
});
