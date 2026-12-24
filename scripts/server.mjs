// Servidor local de desarrollo. Únicamente expone los recursos de la landing.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';

const root = new URL('../', import.meta.url);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
};
const port = Number(process.env.PORT || 3000);
const host = '127.0.0.1';
const server = createServer(async (req, res) => {
  if (!['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  try {
    const path = new URL(req.url, 'http://localhost').pathname;
    const file = path === '/' ? 'index.html' : path.slice(1);
    const type = types[extname(file)];
    if (!type || !/^(index\.html|(?:src|assets)\/[a-zA-Z0-9_/-]+\.[a-z]+)$/.test(file)) {
      res.writeHead(404).end();
      return;
    }
    const bytes = await readFile(new URL(file, root));
    res.writeHead(200, {
      'Content-Type': type,
      'Cache-Control': 'no-store',
      'Content-Length': bytes.length,
    });
    res.end(req.method === 'HEAD' ? undefined : bytes);
  } catch {
    res.writeHead(404).end();
  }
});
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE' && !process.env.PORT) server.listen(0, host);
  else throw err;
});
server.on('listening', () =>
  console.log('Store Flama en http://' + host + ':' + server.address().port + '/'),
);
server.listen(port, host);
