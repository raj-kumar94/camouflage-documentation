# Docs tooling - screenshot capture

`capture-docs-shots.mjs` drives the real Camouflage admin in a fixed viewport and writes
uniform, optionally-annotated screenshots straight into `../.gitbook/assets/`. It exists so
tutorial screenshots stay consistent and are cheap to re-capture when the UI changes.

> This folder is tooling, not documentation. It is not in `SUMMARY.md`, so it never publishes
> to the GitBook. `scripts/.auth.json` (your saved admin session) is gitignored - never commit it.

## Setup (once)

```bash
npm i -D playwright
npx playwright install chromium
node scripts/capture-docs-shots.mjs --login   # sign in, then press Enter to save the session
```

The script drives the **standalone admin build** (`cd ../camouflage-app/frontend && npm run dev:admin`,
port 7010, backend running too). The embedded build only works inside Shopify admin. At `/admin/login`,
sign in with the demo store's account and tick **Login as user**, so shots show the merchant view
(no staff-only buttons, real plan gating). Use an Enterprise store with Publishing on, a few sales
channels and at least one product with several variants.

## Capture

```bash
# CAMOUFLAGE_ADMIN_URL defaults to http://localhost:7010
export DOCS_PRODUCT_ID=1234567890                      # product the variant-editor shots open
node scripts/capture-docs-shots.mjs                    # all flows: setup, countries, publishing, schedule-hide
node scripts/capture-docs-shots.mjs --only countries
node scripts/capture-docs-shots.mjs --headed           # watch it run
```

Then reference a shot from a page:

```html
<figure><img src="../.gitbook/assets/countries-step3-hide-from-countries.png" alt="…"><figcaption>…</figcaption></figure>
```

Steps with `replaces` print the old asset they supersede (e.g. `image (39).png`). After reviewing a
new shot, point the page's `<img src>` at it and drop any "older screenshot" caption.

## Adding a flow

Edit the `FLOWS` map in `capture-docs-shots.mjs`. Each step is `{ name, path, action?, annotate?, clip?, replaces? }`:

- **name** - output filename (kebab-case, matches the tutorial: `schedule-hide-step2-…`).
- **path** - admin route to open (string, or a function). Deep links: `/setup?step=2`,
  `/publishing?tab=settings`, `/hide-specific-variants?id=<product id>` (opens the variant editor).
- **action** - optional async fn run before the shot, to click/fill the UI into the right state.
- **annotate** - `{ n, target }` overlays a numbered green badge; `n` matches the tutorial step.
- **clip** - optional target to shoot just one element instead of the whole viewport.
- A **target** is a CSS selector or `(page) => Locator`. Admin buttons are Polaris web components
  whose text sits in a shadow root, so match them with `getByRole('button', { name })`, not `:has-text`.

## Two-track visual strategy (see the `camouflage-docs` skill)

- **Track A - screenshots**: UI walkthroughs, via this script. Uniform 1440×900 @2x.
- **Track B - diagrams**: concept illustrations as inline SVG in `.gitbook/assets/` (no live
  store needed). Match the Polaris palette - green `#008060`, red `#d72c0d`, text `#202223`,
  border `#e1e3e5`. Existing examples: `diagram-before-after-hide.svg`,
  `diagram-soldout-vs-unavailable.svg`, `diagram-schedule-hide-timeline.svg`,
  `diagram-variant-action-choices.svg`.
