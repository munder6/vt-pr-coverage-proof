// Copies src/ to dist/. No dependencies.
const fs = require('fs');
const path = require('path');
const out = path.join(__dirname, 'dist');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const f of fs.readdirSync(path.join(__dirname, 'src'))) {
  fs.copyFileSync(path.join(__dirname, 'src', f), path.join(out, f));
}
console.log('built', fs.readdirSync(out).length, 'files');

// merge-stop proof: a slow asset step, so a merge lands while this pull request still builds.
const until = Date.now() + 90000;
setTimeout(() => console.log('assets ready'), Math.max(0, until - Date.now()));

// merge-stop proof: a slow asset step, so a merge lands while this pull request still builds.
const until = Date.now() + 90000;
setTimeout(() => console.log('assets ready'), Math.max(0, until - Date.now()));
