// Copy the worked-out tip so it can be pasted into a message.
async function copyResult() {
  const text = document.getElementById('out').textContent;
  const note = document.getElementById('copied');
  try {
    await navigator.clipboard.writeText(text);
    note.textContent = text ? 'Copied' : 'Nothing to copy yet';
  } catch {
    note.textContent = 'Could not copy';
  }
}
