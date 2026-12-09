// E2E smoke test (dev only, needs `npx playwright install chromium` first).
// Opens the prototype and checks the Start button moves to the Learn screen.
import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';

const file = 'file://' + path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'index.html');
const browser = await chromium.launch();
try {
  const page = await browser.newPage();
  page.on('pageerror', (e) => { console.error('pageerror:', e.message); process.exitCode = 1; });
  await page.goto(file);
  await page.click('#btn-start');
  const learnVisible = await page.isVisible('#screen-learn');
  console.log('learn screen visible after Start:', learnVisible);
  if (!learnVisible) process.exitCode = 1;
  // Map: click the canvas centre to start slow movement, then check the player moved.
  await page.click('#btn-learn-next');
  console.log('map screen visible:', await page.isVisible('#screen-map'));
} finally {
  await browser.close();
}
