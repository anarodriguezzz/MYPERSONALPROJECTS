import { access, cp, mkdir, readdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Prepara únicamente los archivos públicos para Vercel.
// No instala paquetes, transpila código ni necesita conexión a Internet.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'dist');

async function exists(filePath) {
  try { await access(filePath); return true; } catch { return false; }
}

if (!(await exists(path.join(root, 'index.html')))) {
  console.error('No se encuentra index.html en la carpeta del proyecto.');
  process.exit(1);
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

const entries = await readdir(root, { withFileTypes: true });
let pages = 0;
for (const entry of entries) {
  if (entry.isFile() && entry.name.endsWith('.html')) {
    await cp(path.join(root, entry.name), path.join(output, entry.name));
    pages += 1;
  }
}

for (const directory of ['assets', 'proyectos']) {
  const source = path.join(root, directory);
  if (await exists(source)) {
    await cp(source, path.join(output, directory), {
      recursive: true,
      filter: (sourcePath) => !path.basename(sourcePath).startsWith('.')
    });
  }
}

console.log(`Preparadas ${pages} páginas principales, las fichas de proyectos y los recursos en dist/.`);
console.log('Vercel publicará esta carpeta con la configuración de vercel.json.');
