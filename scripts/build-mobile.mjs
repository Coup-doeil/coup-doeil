import { cp, mkdir, rm } from 'node:fs/promises';

const output = new URL('../www/', import.meta.url);
const root = new URL('../', import.meta.url);

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(new URL('index.html', root), new URL('index.html', output));
await cp(new URL('assets/', root), new URL('assets/', output), { recursive: true });

console.log('Build mobile terminé : les fichiers de CoupD’œil sont dans www/.');
