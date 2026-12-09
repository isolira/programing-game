// Accessibility check with axe-core (dev only, needs `npx playwright install chromium`).
// Runs axe on the title screen, the chapter select screen and the Learn screen.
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
  const runAxe = async (label) => {
    await page.addScriptTag({ content: axeSource });
    const result = await page.evaluate(() => axe.run(document, { runOnly: ['wcag2a', 'wcag2aa'] }));
    console.log(label, 'violations:', result.violations.map((v) => `${v.id} (${v.impact}) ${v.help}`).join('\n') || 'none');
    return result.violations.length;
  };
  let bad = await runAxe('title');
  await page.click('#btn-start');
  bad += await runAxe('chapter select');
  await page.click('button[data-chapter="1"]');
  bad += await runAxe('learn');
  if (bad) process.exitCode = 1;
} finally {
  await browser.close();
}
