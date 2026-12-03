// Serves dist/ on PORT (default 3000). No dependencies.
const http = require('http');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, 'dist');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
http.createServer((req, res) => {
  const name = req.url === '/' ? 'index.html' : req.url.split('?')[0].replace(/^\/+/, '');
  const file = path.join(root, path.normalize(name));
  if (!file.startsWith(root) || !fs.existsSync(file)) {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    return res.end('<!doctype html><title>Not found</title><h1>Page not found</h1><p><a href="/">Back to Tip Jar</a></p>');
  }
  res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'text/plain' });
  fs.createReadStream(file).pipe(res);
}).listen(process.env.PORT || 3000, () => console.log('listening on', process.env.PORT || 3000));
