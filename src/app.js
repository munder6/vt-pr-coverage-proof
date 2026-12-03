fillCurrencySelect(document.getElementById('currency'));
showHistory();

document.getElementById('go').addEventListener('click', () => {
  const bill = Number(document.getElementById('bill').value);
  const pct = Number(document.getElementById('pct').value);
  const people = Number(document.getElementById('people').value);
  const code = document.getElementById('currency').value;
  const tip = bill * pct / 10;
  const each = splitAmount(bill + tip, people);
  const line = 'Tip: ' + formatMoney(tip, code) + ' · Each pays: ' + formatMoney(each, code);
  document.getElementById('out').textContent = line;
  addToHistory(line);
});

document.getElementById('clear-history').addEventListener('click', clearHistory);
