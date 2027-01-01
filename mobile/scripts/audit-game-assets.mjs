import { readdir, readFile, stat, open } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(process.argv[2] ?? 'upstream/Tekhyat/game');

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const output = [];
  for (const entry of entries) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) output.push(...await walk(file));
    else output.push(file);
  }
  return output;
}

function fail(message) {
  console.error('[asset-audit] ERROR: ' + message);
  process.exitCode = 1;
}

function requireFile(file, description) {
  if (!filesSet.has(path.resolve(file))) fail('Missing ' + description + ': ' + path.relative(root, file));
}

const rootStat = await stat(root).catch(() => null);
if (!rootStat?.isDirectory()) {
  throw new Error('Game asset directory not found: ' + root);
}

const files = await walk(root);
const filesSet = new Set(files.map(file => path.resolve(file)));
const relative = file => path.relative(root, file).split(path.sep).join('/');
const bytes = files.reduce((sum, file) => sum + (files.find ? 0 : 0), 0);

for (const required of [
  'index.html',
  'assets/index-BKADp_PW.js',
  'assets/index-DsxnDef8.css'
]) {
  requireFile(path.join(root, required), 'game runtime file');
}

const mapDirectory = path.join(root, 'map');
const mapFiles = files.filter(file => path.dirname(file) === mapDirectory);
const mapJson = mapFiles.filter(file => file.endsWith('.json'));
const mapBin = mapFiles.filter(file => file.endsWith('.bin'));

if (mapJson.length === 0) fail('No map JSON files found in game/map');
const expectedBinNames = new Set();

for (const file of mapJson) {
  let data;
  try {
    data = JSON.parse(await readFile(file, 'utf8'));
  } catch (error) {
    fail('Invalid map JSON ' + relative(file) + ': ' + error.message);
    continue;
  }

  const name = path.basename(file, '.json');
  const bin = path.join(mapDirectory, name + '.bin');
  expectedBinNames.add(path.basename(bin));
  requireFile(bin, 'binary terrain companion for ' + name);

  if (!Number.isInteger(data.nx) || data.nx < 2 ||
      !Number.isInteger(data.ny) || data.ny < 2) {
    fail(relative(file) + ' must contain integer nx/ny dimensions >= 2');
    continue;
  }
  if (!Array.isArray(data.roads) || data.roads.length === 0) {
    fail(relative(file) + ' must contain a non-empty roads array');
  }
  if (!Array.isArray(data.box) || data.box.length !== 4) {
    fail(relative(file) + ' must contain a four-value box');
  }

  const binStat = await stat(bin).catch(() => null);
  if (binStat) {
    // The runtime reads two 16-bit terrain arrays before the building payload.
    const minimumBytes = data.nx * data.ny * 4;
    if (binStat.size < minimumBytes) {
      fail(relative(bin) + ' is too small for map dimensions; expected at least ' +
        minimumBytes + ' bytes, got ' + binStat.size);
    }
  }
}

for (const file of mapBin) {
  const expectedJson = path.join(mapDirectory, path.basename(file, '.bin') + '.json');
  requireFile(expectedJson, 'map JSON companion for ' + relative(file));
}

const glbFiles = files.filter(file => file.toLowerCase().endsWith('.glb'));
let glbBytes = 0;
for (const file of glbFiles) {
  const info = await stat(file);
  glbBytes += info.size;
  if (info.size < 12) {
    fail(relative(file) + ' is too small to be a GLB file');
    continue;
  }
  const handle = await open(file, 'r');
  const header = Buffer.alloc(12);
  try {
    await handle.read(header, 0, 12, 0);
  } finally {
    await handle.close();
  }
  const magic = header.toString('ascii', 0, 4);
  const version = header.readUInt32LE(4);
  const declaredLength = header.readUInt32LE(8);
  if (magic !== 'glTF') fail(relative(file) + ' has invalid GLB magic header');
  if (version !== 2) fail(relative(file) + ' uses unsupported GLB version ' + version + ' (expected 2)');
  if (declaredLength !== info.size) {
    fail(relative(file) + ' declares ' + declaredLength + ' bytes but contains ' + info.size);
  }
}

const orphanBins = mapBin.filter(file =>
  !expectedBinNames.has(path.basename(file))
);
if (orphanBins.length) {
  for (const file of orphanBins) fail('Orphan map binary without matching JSON: ' + relative(file));
}

const summary = {
  root,
  totalFiles: files.length,
  mapJson: mapJson.length,
  mapBin: mapBin.length,
  glbModels: glbFiles.length,
  glbMiB: +(glbBytes / 1048576).toFixed(2),
  checks: {
    runtimeEntry: filesSet.has(path.join(root, 'index.html')),
    pairedMaps: mapJson.length === mapBin.length,
    glbHeaders: glbFiles.length > 0
  }
};

if (process.exitCode) {
  console.error('[asset-audit] FAILED', JSON.stringify(summary, null, 2));
  process.exit(process.exitCode);
}
console.log('[asset-audit] PASSED', JSON.stringify(summary, null, 2));
