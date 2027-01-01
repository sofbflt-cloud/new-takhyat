import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const mobileRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const source = path.resolve(mobileRoot, '../upstream/Tekhyat/game');
const output = path.join(mobileRoot, 'www');
const extensions = path.join(mobileRoot, 'extensions');

await rm(output, { recursive: true, force: true });
await cp(source, output, { recursive: true });
await mkdir(path.join(output, 'extensions'), { recursive: true });
await cp(path.join(extensions, 'mobile-runtime.js'), path.join(output, 'extensions/mobile-runtime.js'));
await cp(path.join(extensions, 'mobile-runtime.css'), path.join(output, 'extensions/mobile-runtime.css'));
await cp(path.join(extensions, 'control-settings.mjs'), path.join(output, 'extensions/control-settings.mjs'));

const indexPath = path.join(output, 'index.html');
let html = await readFile(indexPath, 'utf8');
if (!html.includes('extensions/mobile-runtime.css')) {
  html = html.replace('</head>', '  <link rel="stylesheet" href="./extensions/mobile-runtime.css">' + '\n</head>');
}
if (!html.includes('extensions/mobile-runtime.js')) {
  html = html.replace('</body>', '  <script type="module" src="./extensions/mobile-runtime.js"></script>' + '\n</body>');
}
if (!html.includes('extensions/mobile-runtime.js')) throw new Error('Unable to inject mobile runtime extension');
await writeFile(indexPath, html);
console.log('Prepared isolated Android web bundle at ' + output);
