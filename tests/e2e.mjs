// E2E smoke test (dev only, needs `npx playwright install chromium` first).
// Opens the prototype and walks the new flow:
// title -> chapter select -> chapter 1 -> learn -> side-view room -> slow movement.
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
  console.log('chapter select visible:', await page.isVisible('#screen-chapters'));
  if (!(await page.isVisible('#screen-chapters'))) process.exitCode = 1;
  // Chapter 2 must start locked (needs chapter 1 cleared); chapter 3+ are "preparing".
  const ch2Disabled = await page.isDisabled('button[data-chapter="2"]');
  const ch3Disabled = await page.isDisabled('button[data-chapter="3"]');
  console.log('chapter 2 locked:', ch2Disabled, '| chapter 3 preparing/disabled:', ch3Disabled);
  if (!ch2Disabled || !ch3Disabled) process.exitCode = 1;
  await page.click('button[data-chapter="1"]');
  console.log('learn screen visible:', await page.isVisible('#screen-learn'));
  await page.click('#btn-learn-next');
  console.log('map screen visible:', await page.isVisible('#screen-map'));
  // Side view: click the right side of the room, the player walks right slowly (90 px/s).
  const before = await page.evaluate(() => window.CODE_QUEST.playerX);
  await page.mouse.click(500, 300); // canvas area, right side
  await page.waitForTimeout(800);
  const after = await page.evaluate(() => window.CODE_QUEST.playerX);
  console.log('player moved right:', before, '->', after);
  if (!(after > before)) process.exitCode = 1;
} finally {
  await browser.close();
}
