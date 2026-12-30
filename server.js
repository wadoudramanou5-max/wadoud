import { access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'vite';

const rootDirectory = path.dirname(fileURLToPath(import.meta.url));
const builtIndex = path.join(rootDirectory, 'dist', 'index.html');

try {
  await access(builtIndex);
} catch {
  console.log('Build frontend absent : lancement de Vite build...');
  await build({ configFile: path.join(rootDirectory, 'vite.config.js') });
}

await import('./server/index.js');
