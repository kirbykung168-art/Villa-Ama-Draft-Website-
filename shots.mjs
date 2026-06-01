// Section-by-section capture: scrolls to each anchor (triggering scroll-reveals)
// then screenshots the viewport. Usage: node shots.mjs
import puppeteer from 'puppeteer-core';
import { existsSync, mkdirSync, readdirSync } from 'node:fs';

function findChrome() {
  const cacheRoot = `${process.env.HOME}/.cache/puppeteer/chrome`;
  if (existsSync(cacheRoot)) {
    for (const dir of readdirSync(cacheRoot)) {
      for (const arch of ['chrome-mac-arm64', 'chrome-mac-x64']) {
        const bin = `${cacheRoot}/${dir}/${arch}/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;
        if (existsSync(bin)) return bin;
      }
    }
  }
  return '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
}

const OUT = 'temporary screenshots';
mkdirSync(OUT, { recursive: true });
function next(label) {
  const nums = readdirSync(OUT).map(f => (f.match(/^screenshot-(\d+)/) || [])[1]).filter(Boolean).map(Number);
  const n = (nums.length ? Math.max(...nums) : 0) + 1;
  return `${OUT}/screenshot-${n}-${label}.png`;
}

const sections = process.argv.slice(2);
const targets = sections.length ? sections : ['top', 'essence', 'house', 'setting', 'stay', 'gallery', 'enquire'];

const browser = await puppeteer.launch({
  executablePath: findChrome(), headless: true,
  args: ['--no-sandbox', '--hide-scrollbars'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 1 });
await page.goto('http://localhost:3000', { waitUntil: 'networkidle0', timeout: 60000 });
await new Promise(r => setTimeout(r, 800));

for (const id of targets) {
  await page.evaluate((sel) => {
    const el = sel === 'top' ? document.body : document.getElementById(sel);
    if (el) el.scrollIntoView({ block: 'start' });
    if (sel === 'top') window.scrollTo(0, 0);
  }, id);
  await new Promise(r => setTimeout(r, 1300)); // let reveals + image hovers settle
  const out = next(id);
  await page.screenshot({ path: out });
  console.log('Saved', out);
}
await browser.close();
