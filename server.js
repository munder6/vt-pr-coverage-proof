// Serves dist/ on PORT (default 3000). No dependencies.
// /config.js tells the page which features are switched on (environment variables).
const http = require('http');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, 'dist');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
http.createServer((req, res) => {
  if (req.url.split('?')[0] === '/config.js') {
    const features = { splitBill: process.env.FEATURE_SPLIT_BILL === 'on', analytics: !!process.env.TIP_ANALYTICS_KEY };
    res.writeHead(200, { 'Content-Type': 'text/javascript' });
    return res.end('window.FEATURES = ' + JSON.stringify(features) + ';');
  }
  const name = req.url === '/' ? 'index.html' : req.url.split('?')[0].replace(/^\/+/, '');
  const file = path.join(root, path.normalize(name));
  if (!file.startsWith(root) || !fs.existsSync(file)) { res.writeHead(404); return res.end('Not found'); }
  res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'text/plain' });
  fs.createReadStream(file).pipe(res);
}).listen(process.env.PORT || 3000, () => console.log('listening on', process.env.PORT || 3000));
