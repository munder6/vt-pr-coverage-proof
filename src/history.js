// The last five tips worked out on this device, newest first.
const HISTORY_KEY = 'tipjar.history';

function readHistory() {
  try { return JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; } catch { return []; }
}

function addToHistory(line) {
  const list = [line, ...readHistory()].slice(0, 5);
  try { localStorage.setItem(HISTORY_KEY, JSON.stringify(list)); } catch {}
  showHistory();
}

function showHistory() {
  const ul = document.getElementById('history');
  ul.innerHTML = '';
  for (const line of readHistory()) {
    const li = document.createElement('li');
    li.textContent = line;
    ul.appendChild(li);
  }
  document.getElementById('history-empty').hidden = readHistory().length > 0;
}

function clearHistory() {
  try { localStorage.removeItem(HISTORY_KEY); } catch {}
  showHistory();
}
