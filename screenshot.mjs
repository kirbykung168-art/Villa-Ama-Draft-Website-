// Screenshot helper for the Villa AMA site (macOS, drives cached Chrome via puppeteer-core).
// Usage:
//   node screenshot.mjs http://localhost:3000               -> full-page shot
//   node screenshot.mjs http://localhost:3000 hero          -> labelled
//   node screenshot.mjs http://localhost:3000 hero viewport -> viewport-only (1440x900)
import puppeteer from 'puppeteer-core';
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { execSync } from 'node:child_process';

const url = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] || '';
const mode = process.argv[4] || 'full'; // 'full' | 'viewport'

// find a Chrome binary: cached Chrome for Testing -> system Chrome
function findChrome() {
  const home = process.env.HOME;
  const cacheRoot = `${home}/.cache/puppeteer/chrome`;
  if (existsSync(cacheRoot)) {
    for (const dir of readdirSync(cacheRoot)) {
      const bin = `${cacheRoot}/${dir}/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;
      if (existsSync(bin)) return bin;
      const binX = `${cacheRoot}/${dir}/chrome-mac-x64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing`;
      if (existsSync(binX)) return binX;
    }
  }
  const sys = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
  if (existsSync(sys)) return sys;
  throw new Error('No Chrome binary found');
}

const OUT_DIR = 'temporary screenshots';
mkdirSync(OUT_DIR, { recursive: true });
function nextPath() {
  const nums = readdirSync(OUT_DIR)
    .map(f => (f.match(/^screenshot-(\d+)/) || [])[1])
    .filter(Boolean).map(Number);
  const n = (nums.length ? Math.max(...nums) : 0) + 1;
  return `${OUT_DIR}/screenshot-${n}${label ? '-' + label : ''}.png`;
}

const browser = await puppeteer.launch({
  executablePath: findChrome(),
  headless: true,
  args: ['--no-sandbox', '--hide-scrollbars', '--force-device-scale-factor=2'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
await new Promise(r => setTimeout(r, 1200)); // let entrance animations settle
const out = nextPath();
await page.screenshot({ path: out, fullPage: mode === 'full' });
await browser.close();
console.log('Saved', out);
