/*
 * Minimal static server for Coditas Lab.
 *
 * The game is a single self-contained HTML file, so this only has to hand it
 * out and answer the lab's health check. No dependencies, nothing to install.
 */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 3000;
const ROOT = __dirname;

// Only these are ever served. Anything else is a 404, so there is no way to
// walk out of the directory.
const FILES = {
  '/': { file: 'index.html', type: 'text/html; charset=utf-8' },
  '/index.html': { file: 'index.html', type: 'text/html; charset=utf-8' },
  '/og-image.png': { file: 'og-image.png', type: 'image/png' },
  '/README.md': { file: 'README.md', type: 'text/markdown; charset=utf-8' }
};

const server = http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];

  if (url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', uptime: process.uptime() }));
    return;
  }

  const entry = FILES[url];
  if (!entry) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
    return;
  }

  fs.readFile(path.join(ROOT, entry.file), (err, body) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Could not read ' + entry.file);
      return;
    }
    res.writeHead(200, {
      'Content-Type': entry.type,
      'Cache-Control': url === '/og-image.png' ? 'public, max-age=86400' : 'no-cache',
      'X-Content-Type-Options': 'nosniff'
    });
    res.end(body);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('Black Hole Escape listening on :' + PORT);
});

for (const sig of ['SIGTERM', 'SIGINT']) {
  process.on(sig, () => server.close(() => process.exit(0)));
}
