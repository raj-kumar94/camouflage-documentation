---
description: >-
  Use Camouflage's Verify Installation tool to check that the app embed is on,
  Camouflage loads on your storefront, and your settings are complete, and
  learn what to do when a check fails.
---

# ✅ Verify your installation

**Verify Installation** tests a real product page on your store and tells you whether Camouflage is set up correctly. Use it:

* **Right after setup**, to confirm Camouflage is working before your shoppers see it.
* **After publishing a new theme or updating your theme**, when the app embed may have been switched off.
* **When sold-out variants still show** and you're not sure why.

## Before you start

1. Finish [Step 1](basic-configuration.md) and [Step 2](activate-camouflage.md).
2. Have a link to a product page on your storefront, ideally one with a sold-out variant. It must be the storefront link (like `yourstore.com/products/t-shirt`), not the Shopify admin link.

## Run Verify Installation

1. Open Camouflage from your Shopify admin (**Apps > Camouflage**) and go to **Setup > 2. Enable Camouflage**.
2. Click **Verify Installation**.
3. Choose the theme to check. Your live theme is selected by default.
4. If your store is password protected, enter your store password. This field only appears when it's needed.
5. Paste a product link from your store.
6. Click **Verify**. After a short wait, each check shows as passed or failed.

## What Verify Installation checks

* **Camouflage enabled in the app embeds** - Camouflage is switched on in the chosen theme, either with the **Camouflage sold variants** app embed or with the Camouflage app block on your product template.
* **Camouflage loading in the Storefront** - Camouflage actually runs on the product page.
* **Store password verification** - the password you entered opens your store (password-protected stores only).
* **Theme configuration check** - Camouflage recognises your theme's variant picker.
* **Plan upgrade required** - whether the product needs a higher plan.
* **Action on sold out/unavailable/specific variants** - you've chosen what happens to sold-out variants.
* **Variant picker setup** - Camouflage knows how to find your variant picker.

## Fix a failed check

<details>

<summary>Camouflage enabled in the app embeds failed</summary>

Camouflage isn't switched on in the theme you chose: the app embed is off and there's no Camouflage app block on your product template. Click the **Enable Camouflage** button shown next to the check, click **Save** in the theme editor, and run **Verify** again. See [Step 2: Activate Camouflage in the theme](activate-camouflage.md).

</details>

<details>

<summary>Camouflage loading in the Storefront failed</summary>

The embed is on, but Camouflage didn't load on the product page.

1. Wait about 5 minutes. Shopify can take a few minutes to show theme changes, then verify again.
2. Check you chose the right theme. If you enabled Camouflage on a draft theme, it won't load on your live store.
3. Still failing? Open the in-app chat and we'll look at your theme.

</details>

<details>

<summary>Store password verification failed</summary>

The store password you entered is incorrect. Find the correct one in Shopify admin under **Online Store > Preferences > Password protection**, enter it, and click **Verify** again.

</details>

<details>

<summary>Theme configuration check failed</summary>

Your theme isn't supported out of the box yet, or its variant picker is set up in an unusual way. Open the in-app chat and our team will make Camouflage compatible with your theme.

</details>

<details>

<summary>Plan upgrade required</summary>

On the Free plan, Camouflage hides sold-out variants for products with 1 product option. Products with 2 or 3 options (for example Size and Color) need a paid plan. Click **Upgrade Now!** or see [Plans and pricing](../overview/plans-and-pricing.md). If a **Preview Product** button is shown, use it to see Camouflage working on that product first.

</details>

<details>

<summary>Action on sold out/unavailable/specific variants is not set</summary>

Your sold-out action is **None**, so Camouflage isn't changing sold-out variants. Go to **Setup > 1. Setup** and pick an action under **When a Variant Sells Out**. See [Choosing what happens to sold-out variants](../overview/choosing-a-sold-out-variant-action.md).

</details>

<details>

<summary>Variant picker setup failed</summary>

Camouflage doesn't know how to find your theme's variant picker yet. Open the in-app chat or email [raj@codecrux.dev](mailto:raj@codecrux.dev) and our team will set it up for you.

</details>

<details>

<summary>Verification process failed with an unexpected error</summary>

Something went wrong while checking your store. Open the product page yourself and check whether sold-out variants behave as expected. If they don't, contact us.

</details>

## If your sold-out action is Unpublish

With **Unpublish**, sold-out variants are removed from your sales channels through Shopify, not hidden by your theme. So Verify Installation still checks your product link, that Camouflage is switched on in the theme (it still powers your other hiding features), your sold-out action and your plan, but skips the storefront, store password and variant picker checks. A note at the top tells you whether Publishing is on. If it's off, nothing is unpublished yet - turn it on from the **Publishing** page.

## Still not working?

Open the in-app chat from your Camouflage dashboard, or email [raj@codecrux.dev](mailto:raj@codecrux.dev) with the product link you tested, and our team will set it up for you.
