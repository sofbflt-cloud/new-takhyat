import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(process.argv[2] ?? path.join(path.dirname(fileURLToPath(import.meta.url)), '../../upstream/Tekhyat/game'));

async function exists(file) {
  try {
    await stat(file);
    return true;
  } catch {
    return false;
  }
}

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...await walk(full));
    else out.push(full);
  }
  return out;
}

const indexPath = path.join(root, 'index.html');
if (!(await exists(indexPath))) throw new Error('Missing game entry point: ' + indexPath);

const html = await readFile(indexPath, 'utf8');
const assetRefs = [...html.matchAll(/(?:src|href)=["']\.\/([^"'#?]+)["']/g)].map(match => match[1]);
for (const ref of assetRefs) {
  const target = path.resolve(root, ref);
  if (!target.startsWith(root + path.sep) || !(await exists(target))) {
    throw new Error('Broken entry asset reference: ' + ref);
  }
}

const files = await walk(root);
const glbCount = files.filter(file => file.toLowerCase().endsWith('.glb')).length;
const mapFiles = ['map/algiers.json', 'map/oran.json'];
for (const relative of mapFiles) {
  if (!(await exists(path.join(root, relative)))) throw new Error('Missing expected map: ' + relative);
}

const jsonFiles = files.filter(file => file.endsWith('.json'));
for (const file of jsonFiles) {
  if (file.includes(path.sep + 'map' + path.sep)) JSON.parse(await readFile(file, 'utf8'));
}

console.log('Game runtime validated: ' + files.length + ' files, ' + glbCount + ' GLB models, ' + jsonFiles.length + ' JSON files.');
console.log('Entry assets validated: ' + assetRefs.join(', '));
