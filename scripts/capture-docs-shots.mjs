// capture-docs-shots.mjs - proof-of-concept screenshot pipeline for the Camouflage docs.
//
// WHY THIS EXISTS
//   Hand-captured screenshots drift: different crops, cursor positions, window sizes, and
//   they go stale the moment the admin UI changes. This script drives the *real* admin in a
//   fixed viewport and dumps uniform, optionally-annotated shots straight into .gitbook/assets,
//   so re-capturing a whole tutorial after a UI change is one command, not an afternoon.
//
// ONE-TIME SETUP
//   1. npm i -D playwright && npx playwright install chromium      (run inside this repo)
//   2. Log in to the STANDALONE admin build once and save the session:
//        node scripts/capture-docs-shots.mjs --login
//      A browser opens on /admin/login. Sign in with the demo store's account and tick
//      "Login as user" (merchant view: no staff-only buttons, real plan gating), then
//      press Enter in the terminal. Saved to scripts/.auth.json (gitignored - never commit it).
//      The embedded build (port 3000) only runs inside Shopify admin, so it can't be driven here.
//
// CAPTURE
//   DOCS_PRODUCT_ID=<numeric id of a product with several variants> \
//     node scripts/capture-docs-shots.mjs                        (all flows)
//   node scripts/capture-docs-shots.mjs --only countries         (one flow)
//   node scripts/capture-docs-shots.mjs --headed                 (watch it run)
//   CAMOUFLAGE_ADMIN_URL defaults to http://localhost:7010 (frontend `npm run dev:admin`).
//
// Output: .gitbook/assets/<name>.png at 2x (retina-crisp). Reference it from a page with
//   <figure><img src="../.gitbook/assets/<name>.png" alt="..."><figcaption></figcaption></figure>

import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { existsSync } from 'node:fs';
import { createInterface } from 'node:readline';

const __dirname = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(__dirname, '..');
const ASSETS_DIR = join(REPO_ROOT, '.gitbook', 'assets');
const AUTH_FILE = join(__dirname, '.auth.json');

// Uniform capture surface. Keep these stable so every shot in the docs matches.
const VIEWPORT = { width: 1440, height: 900 };
const DEVICE_SCALE = 2; // retina; halves apparent size in GitBook so text stays sharp

const BASE_URL = process.env.CAMOUFLAGE_ADMIN_URL || 'http://localhost:7010';
// Product the editor shots open (Hide specific variants?id=...). Pick one with a few variants.
const PRODUCT_ID = process.env.DOCS_PRODUCT_ID || '';
const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; };

// ── The shot list. Add a flow, list its steps; `annotate` overlays a numbered badge. ──
// A step's `action` runs BEFORE the screenshot (click/fill the UI into the right state).
// `annotate.target` / `clip`: a CSS selector or (page) => Locator. Admin buttons are Polaris
// web components (text lives in a shadow root), so match them by role + name, not :has-text.
// `replaces` = the old asset a page still references; swap the page's <img src> after review.
const btn = (name) => (page) => page.getByRole('button', { name, exact: typeof name === 'string' }).first();
const EDITOR = () => `/hide-specific-variants?id=${PRODUCT_ID}`;
// The editor opens from ?id=; tick the first variant so the bulk actions are live.
const pickFirstVariant = async (page) => {
  const panel = page.locator('.hsv2-panel');
  await panel.waitFor();
  await panel.getByRole('checkbox', { name: /^Select (?!all variants)/ }).first().click();
};

const FLOWS = {
  setup: [
    { name: 'setup-step1-theme-name', path: '/setup?step=1', replaces: 'image.png',
      annotate: { n: 1, target: '[data-search="setup-theme"]' } },
    { name: 'setup-step2-enable-camouflage', path: '/setup?step=2', replaces: 'image (3).png',
      // reads "Re-open theme editor" once the embed is already on
      annotate: { n: 1, target: (page) => { const name = /Enable Camouflage|Re-open theme editor/; return page.getByRole('link', { name }).or(page.getByRole('button', { name })).first(); } } },
    { name: 'filter-collection-pages-switch', path: '/setup?step=3', replaces: 'image (34).png',
      annotate: { n: 1, target: (page) => page.getByRole('switch', { name: 'Hide sold-out products from collection pages' }) } },
  ],
  countries: [
    { name: 'countries-step3-hide-from-countries', path: EDITOR, replaces: 'image (39).png',
      action: pickFirstVariant, annotate: { n: 3, target: btn(/Hide from countries/) } },
    { name: 'countries-step4-country-dialog', path: EDITOR, replaces: 'image (40).png',
      action: async (page) => { await pickFirstVariant(page); await btn(/Hide from countries/)(page).click(); } },
  ],
  publishing: [
    { name: 'publishing-hsv-unpublish-toggle', path: '/hide-specific-variants', replaces: 'nat-pub-checbox-HSVtab.png',
      annotate: { n: 1, target: '[data-tour="hsv-native-publishing"]' } },
    { name: 'publishing-hsv-channels-count', path: '/hide-specific-variants', replaces: 'nat-pub-sales-channels-count.png',
      clip: '[data-tour="hsv-native-publishing"]' },
    { name: 'publishing-settings-channels-dialog', path: '/publishing?tab=settings', replaces: 'nat-pub-channel-selection.png',
      action: async (page) => { await btn('Manage')(page).click(); } },
    { name: 'publishing-editor-channels', path: EDITOR, replaces: 'individual-variant-channel-selection.png',
      action: async (page) => { await pickFirstVariant(page); await btn(/^Channels ·/)(page).click(); },
      annotate: { n: 1, target: btn(/^Channels ·/) } },
  ],
  // Proof-of-concept flow; no page embeds these yet.
  'schedule-hide': [
    { name: 'schedule-hide-step2-manage-variants', path: '/hide-specific-variants',
      annotate: { n: 2, target: btn('Manage variants') } },
    { name: 'schedule-hide-step4-schedule-button', path: EDITOR,
      action: pickFirstVariant, annotate: { n: 4, target: btn(/Schedule hide/) } },
    { name: 'schedule-hide-step5-date-window', path: EDITOR,
      action: async (page) => { await pickFirstVariant(page); await btn(/Schedule hide/)(page).click(); } },
  ],
};

const resolve = (page, t) => (typeof t === 'function' ? t(page) : page.locator(t).first());

async function saveLogin() {
  const browser = await chromium.launch({ headless: false });
  const ctx = await browser.newContext({ viewport: VIEWPORT });
  const page = await ctx.newPage();
  await page.goto(BASE_URL + '/admin/login');
  console.log('\n▶ Sign in in the opened window (tick "Login as user" for the merchant view).');
  await new Promise((res) => {
    const rl = createInterface({ input: process.stdin, output: process.stdout });
    rl.question('  Once you see the dashboard, press Enter here to save the session… ', () => { rl.close(); res(); });
  });
  await ctx.storageState({ path: AUTH_FILE });
  await browser.close();
  console.log(`✔ Session saved to ${AUTH_FILE} (gitignored).`);
}

// Overlay a numbered callout badge on an element, so the badge in the image matches the
// numbered step in the tutorial. Baked into the PNG because GitBook has no annotation layer.
// The box comes from Playwright (pierces shadow roots); document.querySelector can't see
// inside Polaris web components and doesn't understand Playwright selectors.
async function drawBadge(page, { n, target }) {
  const r = await resolve(page, target).boundingBox({ timeout: 5000 }).catch(() => null);
  if (!r) { console.warn(`  ⚠ badge ${n}: target not found`); return; }
  await page.evaluate(({ n, r }) => {
    const box = document.createElement('div');
    Object.assign(box.style, {
      position: 'fixed', left: `${r.x - 3}px`, top: `${r.y - 3}px`,
      width: `${r.width + 6}px`, height: `${r.height + 6}px`,
      border: '2.5px solid #008060', borderRadius: '10px',
      boxShadow: '0 0 0 4px rgba(0,128,96,0.15)', zIndex: 2147483646, pointerEvents: 'none',
    });
    const badge = document.createElement('div');
    badge.textContent = n;
    Object.assign(badge.style, {
      position: 'fixed', left: `${r.x - 16}px`, top: `${r.y - 16}px`,
      width: '30px', height: '30px', borderRadius: '50%', background: '#008060',
      color: '#fff', font: '700 16px -apple-system, sans-serif', display: 'flex',
      alignItems: 'center', justifyContent: 'center', zIndex: 2147483647, pointerEvents: 'none',
    });
    document.body.append(box, badge);
  }, { n, r });
}

async function capture() {
  if (!existsSync(AUTH_FILE)) {
    console.error(`\n✖ No saved session at ${AUTH_FILE}. Run with --login first.\n`);
    process.exit(1);
  }
  if (!PRODUCT_ID) console.warn('⚠ DOCS_PRODUCT_ID not set: editor shots (countries, publishing-editor-channels, schedule-hide) will fail.');
  const only = opt('--only');
  const flows = only ? { [only]: FLOWS[only] } : FLOWS;
  if (only && !FLOWS[only]) { console.error(`Unknown flow "${only}". Known: ${Object.keys(FLOWS).join(', ')}`); process.exit(1); }

  const browser = await chromium.launch({ headless: !flag('--headed') });
  const ctx = await browser.newContext({
    viewport: VIEWPORT, deviceScaleFactor: DEVICE_SCALE, storageState: AUTH_FILE,
  });
  const page = await ctx.newPage();

  for (const [flow, steps] of Object.entries(flows)) {
    console.log(`\n● ${flow}`);
    for (const step of steps) {
      const path = typeof step.path === 'function' ? step.path() : step.path;
      // networkidle can time out on pages that poll; the shot is usually still fine
      await page.goto(BASE_URL + path, { waitUntil: 'networkidle' }).catch((e) => console.warn(`  ⚠ ${e.message.split('\n')[0]}`));
      if (/\/(admin\/)?login/.test(new URL(page.url()).pathname)) { console.error('✖ Session expired. Run --login again.'); process.exit(1); }
      if (step.action) { try { await step.action(page); } catch (e) { console.warn(`  ⚠ action failed for ${step.name}: ${e.message}`); } }
      await page.waitForTimeout(400); // let animations settle
      if (step.annotate) await drawBadge(page, step.annotate);
      const out = join(ASSETS_DIR, `${step.name}.png`);
      const target = step.clip ? resolve(page, step.clip) : page;
      await target.screenshot({ path: out });
      console.log(`  ✔ ${step.name}.png${step.replaces ? `  (replaces ${step.replaces})` : ''}`);
    }
  }
  await browser.close();
  console.log(`\nDone. Shots in .gitbook/assets/. Review, then reference them from pages.\n`);
}

if (flag('--login')) await saveLogin();
else await capture();
