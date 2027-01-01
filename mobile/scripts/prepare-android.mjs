import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const manifestPath = path.resolve(here, '../android/app/src/main/AndroidManifest.xml');
let manifest = await readFile(manifestPath, 'utf8');

const activityPattern = /<activity\b(?=[^>]*android:name="\.MainActivity")[^>]*>/s;
const match = manifest.match(activityPattern);
if (!match) throw new Error('Capacitor MainActivity was not found in AndroidManifest.xml');

let openingTag = match[0];
if (!/android:screenOrientation=/.test(openingTag)) {
  openingTag = openingTag.replace(/>$/, ' android:screenOrientation="landscape">');
} else {
  openingTag = openingTag.replace(/android:screenOrientation="[^"]*"/, 'android:screenOrientation="landscape"');
}

manifest = manifest.replace(match[0], openingTag);
await writeFile(manifestPath, manifest);
console.log('Android activity orientation set to landscape.');
