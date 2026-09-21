// Capture one clean still of the store-surface map per hiding option, for a
// GitBook tabs block. Uses the sibling repo's puppeteer + Chromium, light theme,
// @2x for crisp docs images. Each screenshot is the .stage element of the full
// explainer, so tabs can differ in height freely.
import { createRequire } from 'module';
import { mkdirSync } from 'fs';
import path from 'path';

const require = createRequire('/Users/raj/workspace/js-apps/camouflage-puppeteer/');
const puppeteer = require('puppeteer');

const HTML = 'file:///Users/raj/workspace/js-apps/camouflage-documentation/.gitbook/assets/hiding-options-explainer.html';
const OUT = '/Users/raj/workspace/js-apps/camouflage-documentation/.gitbook/assets';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const PAGE_HELPERS = () => {
  window.__pick = (id) => { const b = [...document.querySelectorAll('.opt')].find((x) => x.dataset.id === id); if (b) b.click(); };
  window.__native = (on) => { const cb = document.getElementById('nativeToggle'); if (cb.disabled) return; cb.checked = on; cb.dispatchEvent(new Event('change', { bubbles: true })); };
};

// Top-to-bottom order, matching the picker.
const SHOTS = [
  { file: 'hiding-01-always-hide.png',            pick: 'always_hide',   native: false },
  { file: 'hiding-02-always-hide-unpublish.png',  pick: 'always_hide',   native: true },
  { file: 'hiding-03-always-show.png',            pick: 'always_show' },
  { file: 'hiding-04-schedule-hide.png',          pick: 'schedule_hide', native: false },
  { file: 'hiding-05-schedule-hide-unpublish.png', pick: 'schedule_hide', native: true },
  { file: 'hiding-06-hide-countries.png',         pick: 'countries' },
  { file: 'hiding-07-unpublish-markets.png',      pick: 'markets' },
  { file: 'hiding-08-unpublish-b2b.png',          pick: 'b2b' },
];

(async () => {
  mkdirSync(OUT, { recursive: true });
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox', '--force-color-profile=srgb'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1240, height: 1400, deviceScaleFactor: 2 });
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
  await page.goto(HTML, { waitUntil: 'networkidle0' });
  await page.evaluate(PAGE_HELPERS);
  await sleep(300);

  for (const s of SHOTS) {
    await page.evaluate((pick, native) => {
      window.__pick(pick);
      if (native !== undefined) window.__native(native);
    }, s.pick, s.native);
    await sleep(650); // let the tile transitions settle
    const stage = await page.$('.stage');
    await stage.screenshot({ path: path.join(OUT, s.file) });
    console.log('captured', s.file);
  }

  // The "Side by side" comparison table (state-independent reference).
  const matrix = await page.$('.matrix-scroll');
  await matrix.screenshot({ path: path.join(OUT, 'hiding-side-by-side.png') });
  console.log('captured hiding-side-by-side.png');

  await browser.close();
})();
