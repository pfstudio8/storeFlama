import { cp, mkdir, rm } from 'node:fs/promises';
const base = new URL('../', import.meta.url);
const out = new URL('dist/', base);
await rm(out, { recursive: true, force: true });
await mkdir(out);
for (const name of ['index.html', 'src', 'assets']) {
  await cp(new URL(name, base), new URL(name, out), { recursive: true });
}
console.log('La copia publicable está en dist/.');
