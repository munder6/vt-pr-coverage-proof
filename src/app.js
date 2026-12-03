document.getElementById('go').addEventListener('click', () => {
  const bill = Number(document.getElementById('bill').value);
  const pct = Number(document.getElementById('pct').value);
  const tip = (bill * pct / 100).toFixed(2);
  document.getElementById('out').textContent = 'Tip: ' + tip;
  // What to pay: the bill plus the tip.
  document.getElementById('total').textContent = 'Total to pay: ' + (bill + tip);
});
