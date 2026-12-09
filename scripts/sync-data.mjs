// Sync script (dev only). Single source of truth is src/data/chapters.json.
// Generates src/js/data.js as a plain <script> (no ES modules, no fetch),
// so the game works when opened directly with file://.
// Usage: node scripts/sync-data.mjs  (or: npm run sync:data)
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const json = fs.readFileSync(path.join(root, 'src', 'data', 'chapters.json'), 'utf8');
JSON.parse(json); // validate
const out = '// Generated from src/data/chapters.json by scripts/sync-data.mjs.\n'
  + '// Do not edit by hand: edit chapters.json, then run `npm run sync:data`.\n'
  + 'window.CHAPTERS = ' + json.trim() + ';\n';
fs.writeFileSync(path.join(root, 'src', 'js', 'data.js'), out);
console.log('wrote src/js/data.js from src/data/chapters.json');
