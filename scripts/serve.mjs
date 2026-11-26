import http from 'node:http';
import { createReadStream } from 'node:fs';
import { stat, realpath } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Servidor local sin paquetes externos. Los cambios se ven al recargar la página.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const portArg = args.findIndex((arg) => arg === '--port');
const port = Number(portArg >= 0 ? args[portArg + 1] : process.env.PORT || 3000);
const host = '0.0.0.0';

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  console.error('El puerto debe ser un número entre 1 y 65535.');
  process.exit(1);
}

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8'
};

function insideRoot(filePath) {
  return filePath === root || filePath.startsWith(root + path.sep);
}

async function sendFile(request, response, filePath, statusCode = 200) {
  const resolved = await realpath(filePath);
  if (!insideRoot(resolved)) throw Object.assign(new Error('Forbidden'), { code: 'EACCES' });
  const info = await stat(resolved);
  if (!info.isFile()) throw Object.assign(new Error('Not a file'), { code: 'ENOENT' });
  response.writeHead(statusCode, {
    'Content-Type': mimeTypes[path.extname(resolved).toLowerCase()] || 'application/octet-stream',
    'Content-Length': info.size,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  if (request.method === 'HEAD') return response.end();
  const stream = createReadStream(resolved);
  stream.on('error', () => response.destroy());
  stream.pipe(response);
}

const server = http.createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' });
    return response.end('Método no permitido.');
  }
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  } catch {
    response.writeHead(400);
    return response.end('Dirección no válida.');
  }
  if (pathname.includes('\0') || pathname.split('/').some((part) => part.startsWith('.'))) {
    response.writeHead(403);
    return response.end('Acceso no permitido.');
  }
  let filePath = path.resolve(root, '.' + pathname);
  if (!insideRoot(filePath)) {
    response.writeHead(403);
    return response.end('Acceso no permitido.');
  }
  if (pathname.endsWith('/')) filePath = path.join(filePath, 'index.html');
  try {
    await sendFile(request, response, filePath);
  } catch (error) {
    if (response.headersSent) return response.destroy();
    if (error.code === 'EACCES') {
      response.writeHead(403);
      return response.end('Acceso no permitido.');
    }
    try {
      await sendFile(request, response, path.join(root, '404.html'), 404);
    } catch {
      if (response.headersSent) return response.destroy();
      response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      response.end('Página no encontrada.');
    }
  }
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`El puerto ${port} está ocupado. Prueba: npm run dev -- --port ${port + 1}`);
  } else {
    console.error(error.message);
  }
  process.exitCode = 1;
});

server.listen(port, host, () => {
  console.log(`Portfolio disponible en http://localhost:${port}`);
  console.log('Guarda los cambios y recarga el navegador. Pulsa Ctrl+C para cerrar.');
});
