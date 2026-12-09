// Build script (dev only). Builds src/code-quest-prototype.html by inlining
// src/css/main.css, src/js/data.js and src/js/main.js into src/index.html,
// so the single-file version always matches the split version.
// Usage: node scripts/build-single-file.mjs  (or: npm run build:single)
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
let html = read('src/index.html');
const css = read('src/css/main.css');
const dataJs = read('src/js/data.js');
const mainJs = read('src/js/main.js');
html = html.replace('<link rel="stylesheet" href="css/main.css">', `<style>\n${css}</style>`);
html = html.replace('<script src="js/main.js"></script>', `<script>\n${dataJs}\n${mainJs}\n</script>`);
// The split version loads data.js separately; the single file must not keep that tag.
html = html.replace('<script src="js/data.js"></script>\n', '');
fs.writeFileSync(path.join(root, 'src', 'code-quest-prototype.html'), html);
console.log('wrote src/code-quest-prototype.html');
