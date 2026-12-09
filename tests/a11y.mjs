// Accessibility check with axe-core (dev only, needs `npx playwright install chromium`).
// Runs axe on the title screen and on the Learn screen and prints violations.
import { chromium } from 'playwright';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';

const require = createRequire(import.meta.url);
const axeSource = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const file = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'index.html');
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  await page.goto(file);
  await page.addScriptTag({ content: axeSource });
  const title = await page.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] }));
  console.log('title screen violations:', title.violations.map((v) => `${v.id} (${v.impact}) ${v.help}`).join('\n') || 'none');
  await page.click('#btn-start');
  await page.addScriptTag({ content: axeSource });
  const learn = await page.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] }));
  console.log('learn screen violations:', learn.violations.map((v) => `${v.id} (${v.impact}) ${v.help}`).join('\n') || 'none');
  if (title.violations.length || learn.violations.length) process.exitCode = 1;
} finally {
  await browser.close();
}
