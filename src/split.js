// Split the bill and the tip between people — only when the split-bill feature is on.
function showSplit(bill, tip) {
  if (!window.FEATURES || !window.FEATURES.splitBill) return;
  const people = Math.max(1, Math.floor(Number(document.getElementById('people').value) || 1));
  document.getElementById('each').textContent = 'Each pays: ' + ((bill + tip) / people).toFixed(2);
}
if (window.FEATURES && window.FEATURES.splitBill) document.getElementById('split').hidden = false;
if (window.FEATURES && window.FEATURES.analytics) document.getElementById('analytics').hidden = false;
